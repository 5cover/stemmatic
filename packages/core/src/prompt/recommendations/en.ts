import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Suggest workflow improvements or better project groupings when the evidence supports them.',
  prompt: [
    "## Workflow opportunities\nSuggest practical alternative approaches or improvements only where the evidence supports a likely benefit. Explain tradeoffs in relation to this user's observed goals and constraints.",
    'If a recurring activity is hard to find because it is scattered across projects, mixed into a broad project, or left unassigned, propose a category only if it would help. Give it a name, explain what belongs there, and cite conversations that would fit. Weigh the benefit against keeping the current grouping.',
  ],
} as const satisfies RecapPromptModuleDefinition
