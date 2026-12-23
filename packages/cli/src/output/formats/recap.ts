import {
  buildRecap,
  createRecapPrompt,
  recapEvidence,
  serializeRecapToon,
  serializeRecapJsonlGzip,
  serializeRecapYaml,
  serializeRecapYamlWithAnchors,
  type RecapContextFormat,
  type RecapOptions,
} from '@stemmatic/core'
import type { ArtifactTree, Chat, OutputFormat } from '../../types.js'
import { artifactTree } from '../artifact-tree.js'

export default class RecapOutput implements OutputFormat {
  constructor(
    private readonly options: RecapOptions,
    private readonly contextFormat: RecapContextFormat = 'yaml'
  ) {}

  async render(chats: AsyncIterable<Chat>): Promise<ArtifactTree> {
    const source: Chat[] = []
    for await (const chat of chats) source.push(chat)
    const document = buildRecap(
      source,
      this.contextFormat === 'jsonl.gz'
        ? { ...this.options, repeatedPhrases: { ...this.options.repeatedPhrases, enabled: false } }
        : this.options,
      this.contextFormat !== 'jsonl.gz'
    )
    const root = artifactTree()
    const extension = this.contextFormat === 'yaml-anchors' ? 'yaml' : this.contextFormat
    const contextName = `recap-context.${extension}`
    const context =
      this.contextFormat === 'jsonl.gz'
        ? await serializeRecapJsonlGzip(
            document,
            recapEvidence(source, {
              resolvedStart: document.selection.resolvedDateRange.startDate,
              resolvedEnd: document.selection.resolvedDateRange.endDate,
              timeZone: document.selection.timezone,
              strategy: document.selection.context.strategy,
              maxMessages: document.selection.context.maxMessages,
              projectNames: this.options.projectNames,
            })
          )
        : this.contextFormat === 'yaml'
          ? serializeRecapYaml(document)
          : this.contextFormat === 'yaml-anchors'
            ? serializeRecapYamlWithAnchors(document)
            : serializeRecapToon(document)
    root.set(contextName, context)
    root.set('recap-prompt.md', createRecapPrompt(this.contextFormat))
    return root
  }
}
