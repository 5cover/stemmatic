import { mkdir, writeFile } from 'node:fs/promises'

const leipzig = 'https://api.wortschatz-leipzig.de/ws'
const frequencyWords = 'https://github.com/hermitdave/FrequencyWords'
const frequencyWordsVersion = '525f9b560de45753a5ea01069454e72e9aa541c6'
const datasets = [
  {
    id: 'leipzig-en-wikipedia-2012-v1',
    name: 'English Wikipedia',
    language: 'en',
    category: 'Encyclopedia',
    source: 'Leipzig Corpora Collection, Leipzig University',
    sourceUrl: `${leipzig}/swagger-ui/index.html`,
    version: 'eng_wikipedia_2012_1M',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    rows: 25_000,
    totalWords: 19_473_552,
    coverage:
      'Top 25,000 source entries; frequencies use all reported corpus words. Unlisted words may occur in the corpus.',
    format: 'leipzig',
  },
  {
    id: 'frequencywords-en-subtitles-2018-v1',
    name: 'English subtitles',
    language: 'en',
    category: 'Film and TV subtitles',
    source: 'FrequencyWords by Hermit Dave, derived from OPUS OpenSubtitles 2018',
    sourceUrl: `${frequencyWords}/blob/${frequencyWordsVersion}/content/2018/en/en_50k.txt`,
    version: `OpenSubtitles 2018 / ${frequencyWordsVersion}`,
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    rows: 50_000,
    coverage:
      'Top 50,000 source entries; frequencies use only the words represented in this list. Unlisted words may occur in the corpus.',
    format: 'frequencywords',
  },
  {
    id: 'leipzig-de-news-2010-v1',
    name: 'German news',
    language: 'de',
    category: 'News',
    source: 'Leipzig Corpora Collection, Leipzig University',
    sourceUrl: `${leipzig}/swagger-ui/index.html`,
    version: 'deu_news_2010_10K',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    rows: 40_982,
    totalWords: 171_989,
    coverage: 'Complete word list for the 10,000-sentence sample; frequencies use all reported corpus words.',
    format: 'leipzig',
  },
]

const destination = new URL('../public/corpora/', import.meta.url)
const prepared = await Promise.all(
  datasets.map(async ({ format, rows, totalWords, ...metadata }) => {
    const url =
      format === 'leipzig'
        ? `${leipzig}/words/${metadata.version}/wordlist/?limit=${rows}`
        : `https://raw.githubusercontent.com/hermitdave/FrequencyWords/${frequencyWordsVersion}/content/2018/en/en_50k.txt`
    const response = await fetch(url, { signal: AbortSignal.timeout(30_000) })
    if (!response.ok) throw new Error(`${metadata.id}: ${response.status} fetching ${url}`)

    const entries =
      format === 'leipzig'
        ? (await response.json()).map(({ word, freq }) => [word, freq])
        : (await response.text())
            .trimEnd()
            .split(/\r?\n/)
            .map(line => {
              const split = line.lastIndexOf(' ')
              return [line.slice(0, split), Number(line.slice(split + 1))]
            })
    if (entries.length !== rows) throw new Error(`${metadata.id}: expected ${rows} rows, received ${entries.length}`)

    const counts = new Map()
    let representedWords = 0
    for (const [word, count] of entries) {
      if (typeof word !== 'string' || !word.trim() || !Number.isSafeInteger(count) || count < 1)
        throw new Error(`${metadata.id}: invalid frequency entry ${JSON.stringify([word, count])}`)
      const key = word.toLowerCase()
      counts.set(key, (counts.get(key) ?? 0) + count)
      representedWords += count
    }
    if (totalWords !== undefined && representedWords > totalWords)
      throw new Error(`${metadata.id}: frequencies exceed the corpus total`)

    const file = `${metadata.id}.json`
    const data = JSON.stringify([...counts]).replaceAll(
      /[\u0080-\uFFFF]/g,
      character => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`
    )
    return {
      file,
      data,
      metadata: {
        ...metadata,
        dataSource: url,
        totalWords: totalWords ?? representedWords,
        representedWords,
        vocabularySize: counts.size,
        dataPath: `corpora/${file}`,
      },
    }
  })
)

await mkdir(destination, { recursive: true })
await Promise.all(prepared.map(({ file, data }) => writeFile(new URL(file, destination), `${data}\n`)))
await writeFile(
  new URL('../src/reference-corpora.json', import.meta.url),
  `${JSON.stringify(
    prepared.map(({ metadata }) => metadata),
    null,
    2
  )}\n`
)
