import type { RecapPromptModuleDefinition } from '../../../recap-prompt.js'

export const definition = {
  description: 'Documents the compressed JSON Lines evidence format. Always included.',
  prompt: [
    `## Context format\n\nThe attached .jsonl.gz file is a gzip-compressed UTF-8 JSON Lines stream. Decompress it to a temporary .jsonl file for repeated or random-access queries. Parse each line as an independent JSON object. Record types are manifest, analytics, metrics, conversation, message, and omission. The first three records contain selection metadata, in-range statistics, and derived measures. A conversation record begins a contiguous block of its message and omission records. Each message has conversationId and scope: selected means activity in the requested period; context means earlier evidence. An omission record marks skipped earlier messages and gives their count. Message IDs and parentId values reconstruct branches; source-tree order is not chronological order. Conversation titles may be stale. User-authored messages establish user activity; assistant text is evidence of the response, not automatically of an adopted outcome. Interpret fictional or role-play material in its conversational context.`,
    `The compressed format keeps aggregate analytics and metrics while marking repeated-phrase analysis as disabled in selection.repeatedPhrases; empty repeated-phrase lists are therefore not evidence of absence.`,
  ],
} as const satisfies RecapPromptModuleDefinition
