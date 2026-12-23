import type { RecapPromptModuleDefinition } from '../../../recap-prompt.js'

export const definition = {
  description: 'Test hypotheses and competing explanations against the JSON Lines evidence.',
  prompt: [
    `## Investigate the JSONL evidence

Use the decompressed JSONL records as the source for every investigation. Query the aggregate records to find leads, then inspect the relevant conversation and message records. Construct subsets by conversationId, scope, role, date, or topic when useful. Follow parentId when a claim depends on branch structure, and retain message IDs in working notes so findings can be checked.

Explore the full inventory before writing. Develop hypotheses, seek additional examples and exceptions, compare competing explanations, and revise claims when the message evidence weakens them. A statistic is a lead rather than an insight. Distinguish what the user said, what the assistant generated, what changed in the exchange, and what remains uncertain. Present only findings that survived this investigation.`,
  ],
} as const satisfies RecapPromptModuleDefinition
