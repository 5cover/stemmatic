import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Identify recurring subjects and what conversations in a project have in common.',
  prompt: [
    '## Recurring topics\nList recurring subjects and projects, supported by concrete examples. Explain meaningful changes and the significance of recurring subjects.',
    'Use projectId to group conversations and projectName as a label, not as proof of intent. For a broadly named project, compare conversations within it: what recurring question, activity, or purpose explains why they might belong together? Cite examples and note exceptions. If no pattern is clear in the selected evidence, say so.',
  ],
} as const satisfies RecapPromptModuleDefinition
