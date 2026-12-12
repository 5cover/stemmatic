import type { TemporalMessageRole } from '@stemmatic/core'
import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import { scopeKey, type AnalysisScope } from './analysis-scope.js'
import { formatNumber } from './format.js'
import corpora from './reference-corpora.json'
import { Status } from './ui.js'
import { useDebouncedValue } from './use-debounced-value.js'
import { useWorkerQuery } from './use-worker-query.js'
import type { WorkerClient } from './worker-client.js'
import {
  wordFrequencyPageSize,
  type WordFrequencyExportRequest,
  type WordFrequencySelection,
  type WordFrequencySort,
} from './worker-protocol.js'

const targetSort = {
  targetCount: 'Target count (highest first)',
  targetPpm: 'Target frequency (highest first)',
  word: 'Word (A to Z)',
} satisfies Partial<Record<WordFrequencySort, string>>
const referenceSort = {
  referenceCount: 'Reference count (highest first)',
  referencePpm: 'Reference frequency (highest first)',
  overrepresented: 'Most overrepresented',
  underrepresented: 'Most underrepresented',
} satisfies Partial<Record<WordFrequencySort, string>>
const decimal = new Intl.NumberFormat(undefined, { maximumSignificantDigits: 4 })
const percentage = new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 1 })
const languageNames = new Intl.DisplayNames('en', { type: 'language' })
const languages = [...new Set(corpora.map(corpus => corpus.language))]

export function WordFrequencyView({ scope, client }: { scope: AnalysisScope; client: WorkerClient }) {
  const [population, setPopulation] = useState<TemporalMessageRole>('user')
  const [language, setLanguage] = useState('')
  const [corpusId, setCorpusId] = useState('')
  const [search, setSearch] = useState('')
  const [minimum, setMinimum] = useState('1')
  const [includeUnlisted, setIncludeUnlisted] = useState(false)
  const [sort, setSort] = useState<WordFrequencySort>('targetCount')
  const query = useDebouncedValue(search.trim().toLowerCase())
  const threshold = Math.max(1, Math.ceil(Number(minimum) || 1))
  const choices = corpora.filter(candidate => !language || candidate.language === language)
  const corpus = choices.find(candidate => candidate.id === corpusId)
  const scopeAndRole = JSON.stringify([scopeKey(scope), population, language])
  const comparisonKey = JSON.stringify([scopeAndRole, corpusId])
  const selection = useMemo(
    () => ({ scope, population, language: language || undefined, corpusId: corpus?.id }),
    [scope, population, language, corpus]
  )
  const chooseCorpus = (id: string) => {
    setCorpusId(id)
    if (!id && !(sort in targetSort)) setSort('targetCount')
  }

  return (
    <section class="word-frequency-view" aria-label="Word frequency analysis">
      <div class="filters">
        <label>
          Population
          <select
            value={population}
            onChange={event => setPopulation(event.currentTarget.value === 'assistant' ? 'assistant' : 'user')}>
            <option value="user">User messages</option>
            <option value="assistant">Assistant responses</option>
          </select>
        </label>
        <label>
          Target language
          <select
            aria-describedby="frequency-language-note"
            value={language}
            onChange={event => {
              const next = event.currentTarget.value
              setLanguage(next)
              if (next && corpus?.language !== next) chooseCorpus('')
            }}>
            <option value="">Mixed or unspecified</option>
            {languages.map(code => (
              <option key={code} value={code}>
                {languageNames.of(code)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Reference corpus
          <select value={corpusId} onChange={event => chooseCorpus(event.currentTarget.value)}>
            <option value="">None</option>
            {choices.map(item => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p class="comparison-note" id="frequency-language-note">
        Target language limits reference choices, not which conversation words are counted.
      </p>
      {corpus && (
        <p class="comparison-note">
          {corpus.category} &middot; <a href={corpus.sourceUrl}>{corpus.source}</a> &middot;{' '}
          <a href={corpus.licenseUrl}>{corpus.license}</a>. {corpus.coverage} The reference tokenizer may split words
          differently from the conversation tokenizer.
        </p>
      )}
      <div class="filters">
        <FrequencyDownloads
          key={scopeAndRole}
          client={client}
          selection={{ scope, population, language: selection.language }}
        />
        {corpus && <FrequencyDownloads key={comparisonKey} client={client} selection={selection} />}
      </div>
      <div class="filters">
        <label>
          Search words
          <input type="search" value={search} onInput={event => setSearch(event.currentTarget.value)} />
        </label>
        <label>
          {corpus ? 'Minimum count in either population' : 'Minimum count'}
          <input
            type="number"
            min="1"
            step="1"
            value={minimum}
            onInput={event => setMinimum(event.currentTarget.value)}
          />
        </label>
        <label>
          Sort by
          <select value={sort} onChange={event => setSort(event.currentTarget.value as WordFrequencySort)}>
            {Object.entries(corpus ? { ...targetSort, ...referenceSort } : targetSort).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {corpus && (
          <label>
            <input
              type="checkbox"
              checked={includeUnlisted}
              onChange={event => setIncludeUnlisted(event.currentTarget.checked)}
            />{' '}
            Include words not listed in the reference
          </label>
        )}
      </div>
      <WordFrequencyTable
        key={JSON.stringify([comparisonKey, query, threshold, sort, includeUnlisted])}
        client={client}
        selection={selection}
        query={query}
        minimum={threshold}
        sort={sort}
        includeUnlisted={includeUnlisted}
      />
      {corpus && (
        <p class="comparison-note">
          Rates use all counted target words, even when the table only shows reference words. An infinite ratio means
          the word is not listed in the reference.
        </p>
      )}
    </section>
  )
}

function WordFrequencyTable({
  client,
  selection,
  query,
  minimum,
  sort,
  includeUnlisted,
}: {
  client: WorkerClient
  selection: WordFrequencySelection
  query: string
  minimum: number
  sort: WordFrequencySort
  includeUnlisted: boolean
}) {
  const [page, setPage] = useState({ offset: 0, knownTotal: 0 })
  const { corpusId } = selection
  const request = useMemo(
    () => ({
      type: 'word-frequency-page' as const,
      ...selection,
      query,
      minimum,
      sort,
      includeUnlisted,
      offset: page.offset,
    }),
    [selection, query, minimum, sort, includeUnlisted, page]
  )
  const result = useWorkerQuery(client, request)
  if (result.kind === 'error')
    return (
      <>
        <Status title="Word frequencies unavailable" detail={result.message} error />
        <button class="ui-button" type="button" onClick={() => setPage({ ...page })}>
          Retry word frequencies
        </button>
      </>
    )

  const corpus = corpora.find(candidate => candidate.id === corpusId)
  const label = corpus ? 'Word frequency comparison' : 'Raw word frequencies'
  const value = result.kind === 'ready' && result.value.offset === page.offset ? result.value : undefined
  const total = value?.total ?? page.knownTotal
  const next = page.offset + wordFrequencyPageSize

  return (
    <div class="evidence-table" aria-busy={!value}>
      <p class="comparison-note" role="status">
        {value ? (
          <>
            {formatNumber(value.targetWords)} target words ({formatNumber(value.targetVocabulary)} distinct)
            {corpus && `; ${formatNumber(corpus.totalWords)} reference words`}.
            {value.targetWordsListed !== undefined && value.targetWords > 0 && (
              <>
                {' '}
                {percentage.format(value.targetWordsListed / value.targetWords)} of target words are listed in this
                reference.
              </>
            )}
          </>
        ) : (
          'Loading word frequencies...'
        )}
      </p>
      <div class="table-wrap" role="region" tabIndex={0} aria-label={`${label}, scrollable table`}>
        <table class="word-frequency-table">
          <caption>{label}</caption>
          <thead>
            <tr>
              <th scope="col" class="left">
                Word
              </th>
              <th scope="col">Target count</th>
              <th scope="col">Target per million</th>
              {corpus && (
                <>
                  <th scope="col">Reference count</th>
                  <th scope="col">Reference per million</th>
                  <th scope="col">Ratio</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {value?.rows.map(row => (
              <tr key={row.word}>
                <th scope="row" class="left">
                  {row.word}
                </th>
                <td>{formatNumber(row.targetCount)}</td>
                <td>{row.targetPpm === undefined ? 'N/A' : decimal.format(row.targetPpm)}</td>
                {corpus && (
                  <>
                    <td>{formatNumber(row.referenceCount)}</td>
                    <td>{row.referencePpm === undefined ? 'N/A' : decimal.format(row.referencePpm)}</td>
                    <td>
                      {row.ratio === undefined
                        ? 'N/A'
                        : row.ratio === Infinity
                          ? 'Infinite'
                          : `${decimal.format(row.ratio)}x`}
                    </td>
                  </>
                )}
              </tr>
            ))}
            {value?.total === 0 && (
              <tr>
                <td colSpan={corpus ? 6 : 3}>No matching words in this scope.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {total > wordFrequencyPageSize && (
        <nav class="pagination" aria-label={`${label} pages`}>
          <button
            type="button"
            class="ui-button"
            disabled={page.offset === 0}
            onClick={() => setPage({ offset: page.offset - wordFrequencyPageSize, knownTotal: total })}>
            Previous
          </button>
          <span role="status">{`${page.offset + 1}-${Math.min(next, total)} of ${formatNumber(total)}`}</span>
          <button
            type="button"
            class="ui-button"
            disabled={next >= total}
            onClick={() => setPage({ offset: next, knownTotal: total })}>
            Next
          </button>
        </nav>
      )}
    </div>
  )
}

function FrequencyDownloads({ client, selection }: { client: WorkerClient; selection: WordFrequencySelection }) {
  const active = useRef<AbortController>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => () => active.current?.abort(), [])
  const save = async (format: WordFrequencyExportRequest['format']) => {
    const controller = new AbortController()
    active.current = controller
    setBusy(true)
    setError('')
    try {
      const { file, filename } = await client.request(
        { type: 'word-frequency-export', format, ...selection },
        { signal: controller.signal }
      )
      if (controller.signal.aborted) return
      const url = URL.createObjectURL(file)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch (error) {
      if (!controller.signal.aborted) setError(error instanceof Error ? error.message : String(error))
    } finally {
      if (!controller.signal.aborted) setBusy(false)
    }
  }
  const label = selection.corpusId ? 'comparison' : 'raw'
  return (
    <div class="frequency-downloads" aria-busy={busy}>
      <button
        class="ui-button"
        type="button"
        disabled={busy}
        onClick={() => {
          void save('csv')
        }}>
        Download {label} CSV
      </button>
      <button
        class="ui-button"
        type="button"
        disabled={busy}
        onClick={() => {
          void save('metadata')
        }}>
        Download {label} metadata
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}
