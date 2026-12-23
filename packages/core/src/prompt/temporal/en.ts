import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Explain temporal patterns where the span and evidence support comparison.',
  prompt: [
    `## Temporal interpretation

The context specifies the span being analyzed. Interpret time relative to that span and to the density of activity.

Assess recurrence, change, phases, and intervals relative to the selected span and density of activity.

A separation that is meaningful within a dense month of activity may be insignificant within several years of history.

Look for temporal structure when it exists: emergence, disappearance, return, acceleration, stabilization, experimentation, abandonment, rediscovery, or changes in how an existing activity is approached.

Consider whether the user's relationship with ChatGPT itself appears to evolve.

For example, a capability might first be discovered in one context and later generalized elsewhere. A repeated failure might alter subsequent prompting behavior. Something initially delegated to the model might later be retained by the user, or vice versa. Elaborate prompting practices might become unnecessary as the user develops a more economical interaction style.

Treat these as possibilities to investigate according to the evidence.

Represent stability, discontinuity, and independent episodes as faithfully as development when the evidence supports them.`,
    `## Usage intensity and time

Investigate what actually made the user's usage intensive during the period. Connect message, word, and session counts to the interaction processes that produced them.

Use intermediate message timestamps and session records to identify concentrated conversations, sustained sequences, pauses, returns, and observed elapsed spans. These can show how a conversation occupied part of the period, but observed span is not a direct measure of time spent reading, thinking, or working away from ChatGPT.

Ask what tends to produce the next turn. Look for loops that keep a conversation going: a response that creates a new problem, a draft that invites revision, an implementation that exposes a failure, a comparison that opens a new distinction, or another mechanism supported by the evidence.

Distinguish high-volume interaction from sustained work. Explain what the user appears to be spending attention on, how the model participates, and why particular conversations continue, while preserving uncertainty where the record does not establish an answer.`,
  ],
} as const satisfies RecapPromptModuleDefinition
