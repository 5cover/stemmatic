import assert from 'node:assert/strict'
import test from 'node:test'
import { collectAnalytics, collectWordFrequencies, compareWordFrequencies } from '../dist/index.js'

test('word frequencies use the scoped word counter and separate raw message text by role', () => {
  const createTime = Date.UTC(2025, 0, 1, 23, 30)
  const answer = { role: 'assistant', body: 'THE answer', createTime, children: [] }
  const chats = [
    {
      id: 'chat',
      title: 'Word frequencies',
      messages: [
        { role: 'user', body: 'The **THE** [link](example) `CODE`', createTime, children: [answer] },
        { role: 'user', body: 'outdated', createTime: createTime - 86_400_000, children: [] },
        { role: 'user', body: 'untimed', children: [answer] },
        { role: 'system', body: 'hidden', createTime, children: [] },
      ],
    },
  ]
  const scope = { startDate: '2025-01-02', endDate: '2025-01-02', timeZone: 'Europe/Paris' }
  const frequencies = collectWordFrequencies(chats, scope)
  const { summary } = collectAnalytics(chats, scope)

  assert.deepEqual(
    frequencies.user.counts,
    new Map([
      ['the', 2],
      ['link', 1],
      ['example', 1],
      ['code', 1],
    ])
  )
  assert.deepEqual(
    frequencies.assistant.counts,
    new Map([
      ['the', 1],
      ['answer', 1],
    ])
  )
  assert.equal(frequencies.user.total, summary.input.words)
  assert.equal(frequencies.assistant.total, summary.output.words)
  assert.equal(collectWordFrequencies(chats).user.counts.get('untimed'), 1)
})

test('comparison uses corpus totals and distinguishes one-sided absence from an empty population', () => {
  const target = {
    total: 4,
    counts: new Map([
      ['shared', 3],
      ['target', 1],
    ]),
  }
  const reference = {
    total: 100,
    counts: new Map([
      ['shared', 25],
      ['reference', 20],
    ]),
  }
  const rows = new Map(compareWordFrequencies(target, reference).map(row => [row.word, row]))
  assert.deepEqual(rows.get('shared'), {
    word: 'shared',
    targetCount: 3,
    targetPpm: 750_000,
    referenceCount: 25,
    referencePpm: 250_000,
    ratio: 3,
  })
  assert.equal(rows.get('target').referencePpm, 0)
  assert.equal(rows.get('target').ratio, Infinity)
  assert.equal(rows.get('reference').targetPpm, 0)
  assert.equal(rows.get('reference').ratio, 0)

  const empty = { total: 0, counts: new Map() }
  assert.ok(
    compareWordFrequencies(empty, reference).every(row => row.targetPpm === undefined && row.ratio === undefined)
  )
  assert.deepEqual(compareWordFrequencies(empty, empty), [])
})
