import type { RecapPromptModuleDefinition } from '../../../recap-prompt.js'

export const definition = {
  description:
    'Investigate the JSON Lines context systematically with tools and verify conclusions against source messages.',
  prompt: [
    `# Analyze the recap context

Treat the attached .jsonl.gz as a typed JSON Lines dataset. Decompress it to a temporary .jsonl file, parse one object per line, and use programs to inventory and query the records. The manifest, analytics, and metrics records establish scope and statistical leads. Conversation records begin contiguous blocks of message and omission records.

Build coverage across every conversation before selecting examples. Preserve conversationId, message id, parentId, scope, role, and record order. Use parentId to trace branches, and use timestamps to reconstruct chronology. Distinguish selected-period messages from earlier context and omitted material. Verify record counts and important findings against the original message records. Treat assistant output as evidence of what the model proposed or produced; establish user adoption from subsequent user messages or other direct evidence.

Use temporary indexes or partitions when they improve navigation. Map sessions, topic shifts, digressions, returns, branches, and progression before synthesizing cross-conversation findings. Investigate counterexamples and scope conclusions to the records actually examined.`,
  ],
} as const satisfies RecapPromptModuleDefinition
