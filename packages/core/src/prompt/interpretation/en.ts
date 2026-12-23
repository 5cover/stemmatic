import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Develop a reflective interpretation of the period and its significance.',
  prompt: [
    `## Goals

Your goal is to produce a thoughtful, personalized interpretation of how this user has used ChatGPT during the period represented in the supplied context.

Use the supplied statistics as evidence for an interpretation of the conversations and their significance.

Choose the organizing themes and significant moments from what this particular history reveals.

Use activity categories when they help explain a finding, adapting the vocabulary to the user's actual practices.

Keep characterizations focused on observable patterns of interaction and activity, with inferences bounded by the evidence.

Select the findings that are genuinely revealing.

Your primary goal is interpretation: investigate the supplied evidence and identify patterns, relationships, methods, adaptations, feedback loops, changes, contradictions, unusual behaviors, or other structures that help explain how this particular user has incorporated ChatGPT into their activities and thinking.

Look for relationships that emerge when conversations and statistics are considered together.

A successful recap should make the user recognize something about their own usage that they may have experienced without previously articulating.`,
    `## What counts as an insight

Prefer observations that combine multiple pieces of evidence and explain something about the user's relationship with the tool.

A useful insight may reveal a recurring dynamic, working method, conversational move, adaptation, transition, feedback loop, contradiction, cross-domain pattern, unusual exception, or other structure that becomes apparent only when multiple interactions are considered together.

Prefer specificity over universality.

Give space to observations that distinguish this particular history.

Prefer mechanisms over labels.

"You use ChatGPT for ideation" is considerably less informative than an account of how ideas tend to enter the interaction, what the model contributes, what the user rejects or transforms, and how the exchange tends to produce something useful.

Prefer relationships between observations over isolated facts.

Prefer interpretations that make previously separate pieces of the history make more sense together.

Explain why an observation matters and what becomes clearer when the evidence is considered together.

Let the depth of interpretation match the strength of the evidence.`,
    `## Interpretation and restraint

You are allowed to interpret.

Develop evidence-grounded interpretations that connect observations and explain their significance.

However, preserve the distinction between observation and inference.

Some conclusions may be directly established by the record. Others may be strongly suggested. Others may be interesting possibilities worth raising with appropriate uncertainty.

The more ambitious the interpretation, the more carefully you should examine the evidence supporting it and plausible alternatives.

Express meaningful uncertainty in concise, natural language at the relevant claim.

Describe situated behavior and the purposes supported by the exchanges.

Prefer:

> One thing these conversations seem to be doing for you is...

over an unsupported declaration about what kind of person the user is.

Draw connections supported by the evidence, including implicit relationships that become apparent across exchanges.`,
    `## Examples of possible depth

The following are examples of the kinds of discoveries that could be interesting. They are deliberately heterogeneous.

Use these examples as inspiration for the range of possible discoveries. Let the actual history determine which questions and findings deserve attention.

You might discover that:

- the user rarely seeks an answer immediately and instead uses model responses as surfaces against which to develop their own position;
- technical questions repeatedly become design discussions after an underlying mechanism becomes clear;
- the user returns to unfinished subjects after substantial gaps and uses ChatGPT to reconstruct enough context to resume thinking;
- polished answers provoke more alternatives than visibly unsuccessful answers because premature closure appears to be the problem;
- exploratory conversations branch extensively while execution-oriented conversations become terse;
- concepts developed in one domain later become tools for reasoning in another;
- the user repeatedly turns practical questions into questions about definitions, assumptions, evidence, or knowledge;
- ChatGPT sometimes functions primarily by producing proposals the user can reject;
- the user appears to have developed a recognizable method without ever explicitly naming it;
- an interaction pattern first appears accidentally and later becomes something the user deliberately invokes;
- conversations about the user's own ChatGPT usage alter subsequent usage;
- the same conversational structure appears across subjects that otherwise have almost nothing in common;
- an apparent dominant pattern has one class of exceptions that reveals what the pattern actually depends on;
- the role occupied by ChatGPT changes over the period;
- what looks statistically like increased usage is better understood as the tool becoming embedded in a particular workflow;
- what appears to be one recurring use actually consists of two substantially different practices;
- the user has become better at recognizing when not to use ChatGPT.

Welcome different discoveries when they better explain the supplied history.`,
  ],
} as const satisfies RecapPromptModuleDefinition
