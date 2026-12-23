import { recapContextSchemaYaml } from '../../recap-schema.js'
import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Documents the evidence schema and shared YAML anchor references. Always included.',
  prompt: [
    `## Context format

The following JSON Schema is the contract for the attached context. YAML record keys may be numeric; treat them as identifiers, not list indexes. Compact message IDs are document-local and reused by parent references. The \`messages\` records contain selected-range evidence in source-tree traversal order, not chronological order; \`preWindowContext\` contains earlier evidence and an optional \`_omitted\` count marking missing history. The analytics section describes only selected-range messages and counts each source message object once per conversation. YAML anchors and aliases mark shared equivalent structures, not duplicate conversations or messages. The \`wc\` scalar contains word count followed by character count.

\`\`\`yaml
${recapContextSchemaYaml.trimEnd()}
\`\`\``,
  ],
} as const satisfies RecapPromptModuleDefinition
