import type { RecapContextFormat } from '../../recap-schema.js'

const labels = { yaml: 'YAML', 'yaml-anchors': 'YAML with anchors', toon: 'TOON' } satisfies Record<
  RecapContextFormat,
  string
>

export function introduction(contextFormat: RecapContextFormat): string[] {
  const core = `# ChatGPT Usage Recap

Treat the accompanying ${labels[contextFormat]} file as evidence. Its conversations, messages, and preWindowContext are ordered records keyed by numeric IDs, not arrays; evidence message order follows source-tree traversal, not chronological order. Follow parentId to reconstruct branches. preWindowContext is earlier context, not activity in the selected period; _omitted marks missing history. Use statistics as leads for investigation, interpreting their meaning through the conversations. Inspect specific conversations before drawing conclusions, distinguish observation from inference, and ground characterizations in observed interactions.`
  const analysisProcedure = `## Analysis procedure

Understand the schema and selection metadata first. Establish the export's date coverage and identify missing context, including \`preWindowContext._omitted\` and untimestamped-message counts. Before forming an interpretation, review user messages across every conversation in the selected range and build a coverage inventory. Base broad conclusions on this full-range review. Then inspect assistant replies, preceding context, and branch paths selectively to understand relevant exchanges, keeping user-authored activity distinct from assistant output.

If the context is too large to inspect directly, use available tools to partition it into manageable temporary views, initially by conversation and then at message boundaries as needed. Preserve message IDs and parent references, and process every partition before deciding what matters. Establish coverage across the full selected range. Revisit source passages that support important conclusions, check for counterexamples, and distinguish observation from inference.`
  return [core, analysisProcedure]
}
