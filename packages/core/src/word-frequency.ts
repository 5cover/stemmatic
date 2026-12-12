export type WordDistribution = {
  total: number
  counts: ReadonlyMap<string, number>
}

export type WordComparison = {
  word: string
  targetCount: number
  targetPpm: number | undefined
  referenceCount: number
  referencePpm: number | undefined
  ratio: number | undefined
}

export function wordsPerMillion(count: number, total: number): number | undefined {
  return total === 0 ? undefined : (count / total) * 1_000_000
}

export function compareWordFrequencies(target: WordDistribution, reference: WordDistribution): WordComparison[] {
  const words = new Set(target.counts.keys())
  for (const word of reference.counts.keys()) words.add(word)

  return Array.from(words, word => {
    const targetCount = target.counts.get(word) ?? 0
    const referenceCount = reference.counts.get(word) ?? 0
    const targetPpm = wordsPerMillion(targetCount, target.total)
    const referencePpm = wordsPerMillion(referenceCount, reference.total)
    const ratio =
      targetPpm === undefined || referencePpm === undefined || (targetCount === 0 && referenceCount === 0)
        ? undefined
        : targetPpm / referencePpm
    return { word, targetCount, targetPpm, referenceCount, referencePpm, ratio }
  })
}
