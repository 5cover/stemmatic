import type { RecapContextFormat } from '../../recap-schema.js'

const labels = {
  yaml: 'YAML',
  'yaml-anchors': 'YAML with anchors',
  toon: 'TOON',
  'jsonl.gz': 'gzip-compressed JSON Lines',
} satisfies Record<RecapContextFormat, string>

export function introduction(contextFormat: RecapContextFormat): string[] {
  if (contextFormat === 'jsonl.gz')
    return [
      `# ChatGPT Usage Recap\n\nTreat the accompanying gzip-compressed JSON Lines file as evidence. Unpack it in your execution environment, then inspect its records with programs. The manifest defines the selected period, analytics and metrics provide statistical leads, and conversation and message records provide the evidence. Use the statistics as leads for investigation, interpreting their meaning through the conversations. Inspect source messages before drawing conclusions, distinguish observation from inference, and ground characterizations in observed interactions.`,
      `## Analysis procedure\n\nRead the manifest and establish the export's date coverage. Build a conversation inventory from the records. For each conversation, inspect all selected user messages and enough assistant messages to map its sessions, topic shifts, digressions, returns, branches, and progression. Create a compact conversation map that preserves message IDs and distinguishes user goals, assistant proposals, established outcomes, and unresolved questions. Record where earlier context is partial or omitted. Use those maps to identify cross-conversation patterns, then revisit the original message records for important claims and possible counterexamples. Review the inventory for conversations or topics left out of the synthesis.`,
    ]
  const core = `# ChatGPT Usage Recap

Treat the accompanying ${labels[contextFormat]} file as evidence. Its conversations, messages, and preWindowContext are ordered records keyed by numeric IDs, not arrays; evidence message order follows source-tree traversal, not chronological order. Follow parentId to reconstruct branches. preWindowContext is earlier context, not activity in the selected period; _omitted marks missing history. Use statistics as leads for investigation, interpreting their meaning through the conversations. Inspect specific conversations before drawing conclusions, distinguish observation from inference, and ground characterizations in observed interactions.`
  const analysisProcedure = `## Analysis procedure

Understand the schema and selection metadata first. Establish the export's date coverage and identify missing context, including \`preWindowContext._omitted\` and untimestamped-message counts. Before forming an interpretation, review user messages across every conversation in the selected range and build a coverage inventory. Base broad conclusions on this full-range review. Then inspect assistant replies, preceding context, and branch paths selectively to understand relevant exchanges, keeping user-authored activity distinct from assistant output.

If the context is too large to inspect directly, use available tools to partition it into manageable temporary views, initially by conversation and then at message boundaries as needed. Preserve message IDs and parent references, and process every partition before deciding what matters. Establish coverage across the full selected range. Revisit source passages that support important conclusions, check for counterexamples, and distinguish observation from inference.`
  return [core, analysisProcedure]
}
