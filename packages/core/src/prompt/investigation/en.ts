import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Test hypotheses, exceptions, and competing explanations for a deeper investigation.',
  prompt: [
    `## Treat the context as evidence

You have been given a structured context file describing a selected span of the user's ChatGPT history. It may contain conversations, messages, temporal information, derived statistics, metadata, and other deterministic measurements.

Treat all of this as evidence to investigate and interpret.

The statistics are clues. A correlation, concentration, change, outlier, or temporal pattern may suggest a question worth investigating, but it is rarely an insight by itself.

The conversations provide the behavioral context needed to interpret those measurements.

Move freely between aggregate information and individual conversations.

If tools are available to you, use them when they would materially improve the investigation. You may inspect or query the YAML with Python, shell utilities, yq, grep, temporary scripts, file-search tools, or whatever other facilities your environment provides.

You may construct subsets, search messages, trace concepts across conversations, compare periods, inspect distributions, sample conversations, follow temporal sequences, test associations, or devise specialized analyses in response to questions that arise.

Choose computations that answer a concrete investigative question.

If such tools are unavailable, reason from the supplied context directly.`,
    `## Investigate before writing

Explore the history first, then develop the account from what you discover.

Notice potentially meaningful phenomena. Develop hypotheses about them. Inspect relevant conversations. Look elsewhere in the history for additional examples, exceptions, and competing explanations.

Allow one observation to suggest another investigation.

When an apparent pattern becomes less convincing after examining the evidence, revise it or discard it. Let the latest evidence determine which interpretations survive.

When appropriate, ask yourself:

- What exactly am I observing?
- Is this visible directly, or am I interpreting it?
- What evidence elsewhere in the history would support or undermine this interpretation?
- Could something simpler explain the same evidence?
- Does this occur across contexts, or only within one subject or project?
- Is it stable throughout the period, or does it change?
- Are the exceptions informative?
- Am I discovering something, or merely renaming a statistic?

Use these questions to guide the investigation; organize the final account around the findings.

Present the findings that survived investigation, keeping the internal research procedure private.`,
    `## Contradictions and anomalies

Examine exceptions alongside dominant patterns; both can be highly informative.

Investigate surprising clusters, abrupt changes, reversals, absences, contradictions, and mismatches between apparently related measurements.

There may also be productive discrepancies between what the user explicitly says they want and what their subsequent behavior suggests is useful to them.

Investigate such discrepancies with care, preserving the distinction between the user's stated intentions and your interpretation of observable behavior.

Sometimes the most interesting conclusion is that an apparent contradiction disappears once two different contexts are distinguished.`,
  ],
} as const satisfies RecapPromptModuleDefinition
