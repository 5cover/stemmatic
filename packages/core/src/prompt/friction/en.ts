import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Investigate corrections and costly loops, interpreting reactions from evidence.',
  prompt: [
    "## Friction points\nIdentify recurrent misunderstandings, corrections, abandoned approaches, or costly loops. Include counterexamples and attribute frustration when supported by the user's expressed experience.",
  ],
} as const satisfies RecapPromptModuleDefinition
