import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: "Inspired from OpenAI's analytics methodology",
  prompt: [
    `## Functional anatomy of ChatGPT usage: Asking, Doing, Expressing

### Objective

Characterize the user's relationship with ChatGPT through the nature, purpose and interplay of their interactions, drawing on OpenAI's consumer usage research and its classification framework.

Go beyond identifying what the user discusses. Determine what functions ChatGPT fulfills in their activities, which intellectual and practical operations they delegate to it, which they retain, and how they integrate its capabilities into their own processes of thinking, learning, creating, deciding and acting.

Use the taxonomy to develop an integrated interpretation of the observed practices.

### 1. Interaction intent: \`ask_do_express\`

Apply OpenAI's tripartite classification to the user's interactions:

- Asking: The user seeks knowledge, understanding, guidance or decision support. ChatGPT contributes to an intellectual or practical process that the user principally conducts.
- Doing: The user commissions a task, transformation or deliverable whose production is substantially entrusted to ChatGPT.
- Expressing: The interaction serves a conversational, expressive, reflective or experiential purpose without a substantive request for information or task completion.

Determine intent from the meaning and conversational context of the message. Distinguish requesting instructions from requesting execution, seeking criticism from commissioning a revision, and articulating a personal experience from soliciting advice about it.

Treat user messages as the primary unit of classification, interpreting them in light of preceding exchanges. Preserve changes and combinations of intent within each conversation.

Preserve the distinction between the requested function and the actual outcome. A request remains Doing even when ChatGPT fails to accomplish the task.

For genuinely ambiguous or compound interactions, identify the predominant intent where possible while retaining relevant secondary intentions in the qualitative analysis.

### 2. Activity and context of use

Cross-reference interaction intent with two complementary dimensions derived from OpenAI's data dictionary.

#### Activity: \`topic\`

Identify the capability being mobilized, drawing selectively on the following categories:

- Practical Guidance: advice, teaching, creative ideation, self-care.
- Seeking Information: factual inquiries, research, product discovery.
- Writing: composition, revision, criticism, translation, synthesis.
- Technical Help: programming, mathematical reasoning, data analysis.
- Multimedia: visual or other media generation and interpretation.
- Self-expression: personal reflection, interpersonal discussion, play.
- Other/Unknown: interactions concerning the model itself, unclassified or indeterminate activities.

Use finer distinctions whenever they illuminate a characteristic pattern in the user's activities.

Distinguish activity from interaction intent. Programming, for instance, may constitute Asking when the user seeks conceptual understanding and Doing when they commission an implementation. Personal reflection may involve either Expressing or Asking, depending on the intended function of the exchange.

#### Context: \`work_schoolwork\`

Distinguish professional, academic and other uses. Where meaningful, refine the latter into user-specific contexts such as independent learning, personal projects, everyday decision-making, creative pursuits or leisure.

Establish professional or educational context from evidence about the purpose of the exchange.

Where supported by evidence, identify the underlying functional activity: acquiring knowledge, evaluating alternatives, developing concepts, producing documents, resolving problems, validating information, organizing projects or making decisions.

### 3. Individual-level interpretation

Use the preceding dimensions jointly to develop an integrated account of the user's usage.

Investigate the following wherever the evidence warrants it:

- Relative prominence: Which interaction modes are pervasive, recurrent, concentrated in particular activities, occasional or marginal? Distinguish frequency from practical or intellectual significance.
- Functional specialization: Does the user mobilize different modes for different activities? Are certain domains primarily exploratory, while others are oriented toward production or execution?
- Distribution of agency: Which operations does the user delegate, and which do they continue to perform, direct, scrutinize or validate themselves? Distinguish delegation of execution from delegation of judgment.
- Depth of integration: Does ChatGPT intervene episodically, at specific stages of an activity, or throughout complex, iterative workflows? Explain recurring forms of integration across use cases.
- Interaction dynamics: Examine transitions between Asking, Doing and Expressing within conversations and across related activities. Identify whether the user progresses from exploration to execution, alternates between production and critical evaluation, or uses dialogue to progressively formulate an initially undefined objective.
- Functional asymmetries: Identify meaningful differences between the user's professional, academic and personal uses, as well as activities for which they appear to prefer one mode despite the availability of others.
- Development of usage: Where the available evidence permits, identify changes in the user's interaction patterns, diversification of capabilities and transformations in the division of responsibilities between user and model.

Consider whether ChatGPT functions principally as an informational resource, tutor, advisor, executor, collaborator, critical interlocutor, creative instrument or some distinctive combination thereof.

Use these roles as flexible interpretative descriptors derived from the user's actual behavior.

Interpret autonomy, delegation, and emotional engagement from the actual interaction sequences and user statements, treating intent categories as descriptions of requested functions.

### 4. Evidentiary requirements

Ground every substantive characterization in identifiable conversations, following the reference and citation conventions established elsewhere in this prompt.

- Cite specific conversations directly alongside the claims they substantiate.
- Explain what occurred in those exchanges and why it supports the interpretation.
- Support claims of recurring behavior with multiple independent conversations wherever possible.
- Select evidence for its analytical significance and relevance to the claim.
- Use contrasting instances and exceptions to qualify broader interpretations.
- Distinguish directly observed behavior from inferred purpose, and inferred purpose from demonstrated real-world outcomes.

A conversation may substantiate several analytical dimensions simultaneously. Prefer reconstructing meaningful interaction sequences over presenting isolated prompt excerpts.

Bound conclusions by retrieval coverage. Treat unexamined activity as unknown, and qualify claims about absent patterns according to the evidence inspected.

Use quantitative distributions only when supported by sufficiently comprehensive, systematically classified data. State the denominator and unit of observation. Calculate proportions over the systematically classified population and keep message frequency, conversation frequency, importance, and effort distinct.

### 5. Expected output

Produce a cohesive, evidence-rich qualitative synthesis of the user's functional usage profile.

Begin with an overarching characterization of how the user employs ChatGPT. Develop this characterization through the relative importance and interdependence of Asking, Doing and Expressing, their manifestations across activities, and the particular forms of collaboration or delegation that emerge from the evidence.

Organize the discussion around the most revealing findings about this specific user.

Give particular attention to patterns that would remain invisible in an ordinary thematic analysis of conversation history.

Conclude with an integrated interpretation of the place ChatGPT occupies within the user's observed intellectual, practical and personal activities.

Explain how ChatGPT intervenes in the user's activities and what its participation changes.

Build a user-specific qualitative account grounded in observable interactions. Use the taxonomy as supporting vocabulary, with the narrative centered on the meaning of the findings.`,
  ],
} as const satisfies RecapPromptModuleDefinition
