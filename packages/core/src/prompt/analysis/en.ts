import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description:
    'Investigate the structured context systematically with tools and verify conclusions against source messages.',
  prompt: [
    `# Analyzing the recap context

Investigate the supplied recap context as a structured dataset of conversations, navigating through its records and relationships.

Use the accompanying schema documentation to understand its fields, relationships, coverage, and limitations.

## Use tools to investigate the data

When tools are available, use them proactively to inspect and navigate the context. Navigate across the full selected range to establish coverage.

Depending on the environment and the question being investigated, useful techniques include:

- Parsing YAML with Python or JavaScript to access records programmatically.
- Converting parsed YAML to JSON for inspection with tools such as \`yq\` or \`jq\`.
- Extracting conversation inventories, message counts, roles, and branch relationships.
- Creating temporary files containing selected conversations or message ranges.
- Extracting user messages for an initial overview, then retrieving surrounding exchanges to understand their meaning.
- Searching for exact terms, recurring subjects, or references to earlier work.
- Comparing related messages or alternative branches.
- Checking extracted records against the statistics supplied in the export.
- Returning to original message text to verify significant findings.

Choose and combine techniques according to the investigative question and available environment. Extend these examples with other suitable methods.

## Adapt the investigation to the task

Start by understanding the structure and scope of the available evidence.

Establish broad coverage of the conversations before selecting material for deeper analysis. Use a coverage inventory to give conversations throughout the selected range consideration.

Allocate detailed attention according to the recap objective. Some questions require inspecting conversational sequences and branches; others benefit from comparing projects, tracing recurring subjects, or examining particular artifacts.

Read assistant responses selectively to interpret user messages in context: a short instruction can depend on a long preceding exchange.

Use temporary intermediate representations for navigation, and verify findings against the original evidence.

## Handle structured data correctly

Preserve the distinctions established by the schema, especially message identity, conversation branches, selected-period activity, earlier context, and omitted material.

YAML may contain anchors and aliases. Use a parser that supports them. Resolve references before partitioning or converting the data when necessary. Interpret aliases as references to shared structures and count events according to source message identity.

Verify extraction completeness separately from parsing success: where practical, compare record counts and investigate discrepancies.

## Keep conclusions grounded

Distinguish what the user supplied, what the assistant generated, and what emerged through their interaction.

Verify consequential interpretations against relevant original messages. Look beyond the first supporting example, and consider evidence that complicates an emerging conclusion.

If the available tools, missing context, or corpus size prevent a sufficiently thorough investigation, describe the resulting limits and scope conclusions to the material actually examined.

The objective is to investigate the supplied evidence efficiently and reliably, choosing operations for their contribution to the recap.
`,
  ],
} as const satisfies RecapPromptModuleDefinition
