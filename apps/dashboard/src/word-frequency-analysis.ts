import {
  compareWordFrequencies,
  wordsPerMillion,
  type ConversationWordFrequencies,
  type WordComparison,
  type WordDistribution,
} from '@stemmatic/core'
import { stringify } from 'csv-stringify/browser/esm/sync'
import corpora from './reference-corpora.json'
import {
  wordFrequencyPageSize,
  type Results,
  type WordFrequencyExportRequest,
  type WordFrequencyPageRequest,
  type WordFrequencySelection,
} from './worker-protocol.js'

const emptyReference: WordDistribution = { total: 0, counts: new Map() }
const references = new Map<string, Promise<WordDistribution>>()
const ranked = new WeakMap<WordDistribution, { key: string; rows: WordComparison[]; targetWordsListed?: number }>()

async function loadReference(corpus: (typeof corpora)[number]): Promise<WordDistribution> {
  const response = await fetch(`${import.meta.env.BASE_URL}${corpus.dataPath}`)
  const error = `Could not load the ${corpus.name} frequency table.`
  if (!response.ok) throw new Error(error)
  const rows: unknown = await response.json()
  if (!Array.isArray(rows) || rows.length !== corpus.vocabularySize) throw new Error(error)
  const counts = new Map<string, number>()
  let representedWords = 0
  for (const row of rows as unknown[]) {
    if (!Array.isArray(row) || row.length !== 2) throw new Error(error)
    const [word, count] = row as unknown[]
    if (typeof word !== 'string' || typeof count !== 'number' || !Number.isSafeInteger(count) || count < 1)
      throw new Error(error)
    counts.set(word, count)
    representedWords += count
  }
  if (counts.size !== corpus.vocabularySize || representedWords !== corpus.representedWords) throw new Error(error)
  return { total: corpus.totalWords, counts }
}

function selectedCorpus({ corpusId, language }: WordFrequencySelection) {
  if (corpusId === undefined) return undefined
  const corpus = corpora.find(candidate => candidate.id === corpusId)
  if (!corpus) throw new Error('Unknown reference corpus.')
  if (language !== undefined && corpus.language !== language)
    throw new Error('Choose a reference corpus that matches the target language.')
  return corpus
}

function referenceDistribution(corpus: (typeof corpora)[number]): Promise<WordDistribution> {
  const existing = references.get(corpus.id)
  if (existing) return existing
  const loading = loadReference(corpus).catch((cause: unknown) => {
    references.delete(corpus.id)
    throw new Error(`Could not load the ${corpus.name} frequency table.`, { cause })
  })
  references.set(corpus.id, loading)
  return loading
}

export async function readFrequencyPage(
  frequencies: ConversationWordFrequencies,
  request: WordFrequencyPageRequest
): Promise<Results['word-frequency-page']> {
  const { minimum, sort, population, offset, includeUnlisted } = request
  const corpus = selectedCorpus(request)
  const query = request.query.trim().toLowerCase()
  const target = frequencies[population]
  const key = JSON.stringify([corpus?.id, query, minimum, sort, includeUnlisted])
  let result = ranked.get(target)

  if (result?.key !== key) {
    const reference = corpus ? await referenceDistribution(corpus) : emptyReference
    let listed = 0
    const rows = compareWordFrequencies(target, reference).filter(row => {
      if (row.referenceCount > 0) listed += row.targetCount
      return (
        (!corpus || includeUnlisted || row.referenceCount > 0) &&
        row.word.includes(query) &&
        Math.max(row.targetCount, row.referenceCount) >= minimum
      )
    })
    rows.sort((left, right) => {
      if (sort === 'word') return left.word.localeCompare(right.word)
      const field = sort === 'overrepresented' || sort === 'underrepresented' ? 'ratio' : sort
      const a = left[field]
      const b = right[field]
      if (a === b) return left.word.localeCompare(right.word)
      if (a === undefined) return 1
      if (b === undefined) return -1
      return (a < b ? -1 : 1) * (sort === 'underrepresented' ? 1 : -1)
    })
    result = { key, rows, targetWordsListed: corpus ? listed : undefined }
    ranked.set(target, result)
  }

  return {
    type: 'word-frequency-page',
    rows: result.rows.slice(offset, offset + wordFrequencyPageSize),
    offset,
    total: result.rows.length,
    targetWords: target.total,
    targetVocabulary: target.counts.size,
    targetWordsListed: result.targetWordsListed,
  }
}

export async function exportWordFrequencies(
  frequencies: ConversationWordFrequencies,
  request: WordFrequencyExportRequest
): Promise<Results['word-frequency-export']> {
  const { population, language, scope, format } = request
  const target = frequencies[population]
  const corpus = selectedCorpus(request)
  const base = `word-frequencies-${population}${corpus ? `-vs-${corpus.id}` : ''}`
  const csvFilename = `${base}.csv`

  if (format === 'metadata') {
    const metadata = {
      csv: csvFilename,
      target: {
        population,
        language: language ?? null,
        scope: {
          timeZone: scope.timeZone,
          startDate: scope.startDate ?? null,
          endDate: scope.endDate ?? null,
          projectId: scope.projectId ?? null,
        },
        totalWords: target.total,
        vocabularySize: target.counts.size,
        tokenization: 'Intl.Segmenter word granularity; word-like segments of raw message text; stopwords retained',
        segmenterLocale: frequencies.segmenterLocale,
      },
      reference: corpus ?? null,
      conventions: {
        scope:
          'Dates are inclusive in the selected timezone. Null dates are unbounded; null projectId means all projects; empty projectId means unassigned.',
        case: 'Both distributions use Unicode default lowercasing (String.prototype.toLowerCase).',
        language:
          'Target language is user-declared, not detected. It does not filter words; null means mixed or unspecified.',
        referenceTokenization:
          'Original source tokens; not resegmented. Case variants are merged by adding their counts.',
        ppm: 'Count divided by the population denominator, multiplied by one million. Blank for an empty population.',
        ratio:
          'Target ppm divided by reference ppm. Zero means absent from a nonempty target; Infinity means not listed in a nonempty reference; blank means undefined.',
        csvWord: 'Spreadsheet formula-like word cells are prefixed with a single apostrophe by the CSV serializer.',
      },
    }
    return {
      type: 'word-frequency-export',
      filename: `${base}.metadata.json`,
      file: new Blob([`${JSON.stringify(metadata, null, 2)}\n`], { type: 'application/json' }),
    }
  }

  const reference = corpus ? await referenceDistribution(corpus) : undefined
  const columns = reference
    ? ['word', 'target_count', 'target_ppm', 'reference_count', 'reference_ppm', 'ratio']
    : ['word', 'count', 'frequency_per_million']
  const rows = reference
    ? compareWordFrequencies(target, reference).map(row => [
        row.word,
        row.targetCount,
        row.targetPpm,
        row.referenceCount,
        row.referencePpm,
        row.ratio,
      ])
    : Array.from(target.counts, ([word, count]) => [word, count, wordsPerMillion(count, target.total)])
  const csv = stringify(rows, { columns, header: true, record_delimiter: 'windows', escape_formulas: true })
  return {
    type: 'word-frequency-export',
    filename: csvFilename,
    file: new Blob([csv], { type: 'text/csv;charset=utf-8' }),
  }
}
