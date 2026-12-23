import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Examine languages, formats, and instruction habits to understand prompt craft.',
  prompt: [
    '## Prompting style\nAnalyze languages, recurring formats, constraints, instruction patterns, and how prompting changes across the period. Ground claims in actual prompts.',
  ],
} as const satisfies RecapPromptModuleDefinition
