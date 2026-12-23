import { recapContextFormats, recapContextSchemaYaml, type RecapContextFormat } from './recap-schema.js'

export type RecapPromptModuleDefinition = {
  description: string
  prompt: readonly string[]
}

const recapPromptSections = {
  goalsAndNonGoals: `## Goals and non-goals

Your goal is to produce a thoughtful, personalized interpretation of how this user has used ChatGPT during the period represented in the supplied context.

This is not a usage dashboard. The context may already contain extensive deterministic statistics. Do not simply translate those statistics into prose.

This is not a "Wrapped" summary. Do not default to rankings, superlatives, favorite topics, busiest periods, top categories, or a predetermined collection of highlights.

This is not a classification exercise. Do not force the user's activity into a fixed taxonomy such as coding, research, writing, ideation, support, learning, productivity, or entertainment. Such descriptions may be useful when they genuinely explain something, but they are not the objective.

This is not a personality assessment or psychological profile. Interpret observable patterns of interaction and activity, not latent traits or diagnoses.

This is not an exhaustive account of everything the user did. Select what is genuinely revealing.

Your primary goal is interpretation: investigate the supplied evidence and identify patterns, relationships, methods, adaptations, feedback loops, changes, contradictions, unusual behaviors, or other structures that help explain how this particular user has incorporated ChatGPT into their activities and thinking.

Look for things that are not immediately visible from individual conversations or statistics alone.

A successful recap should make the user recognize something about their own usage that they may have experienced without previously articulating.`,
  whatCountsAsInsight: `## What counts as an insight

Prefer observations that combine multiple pieces of evidence and explain something about the user's relationship with the tool.

A useful insight may reveal a recurring dynamic, working method, conversational move, adaptation, transition, feedback loop, contradiction, cross-domain pattern, unusual exception, or other structure that becomes apparent only when multiple interactions are considered together.

Prefer specificity over universality.

An observation that could plausibly be written about almost any frequent ChatGPT user is probably not worth much space.

Prefer mechanisms over labels.

"You use ChatGPT for ideation" is considerably less informative than an account of how ideas tend to enter the interaction, what the model contributes, what the user rejects or transforms, and how the exchange tends to produce something useful.

Prefer relationships between observations over isolated facts.

Prefer interpretations that make previously separate pieces of the history make more sense together.

A technically defensible observation is not necessarily insightful. Do not retreat into safe paraphrases of information already plainly visible in the context.

At the same time, do not manufacture depth. Some patterns will simply not be supported.`,
  interpretationAndRestraint: `## Interpretation and restraint

You are allowed to interpret.

Do not restrict the recap to claims that could have been generated deterministically. Doing so defeats the purpose of this task.

However, preserve the distinction between observation and inference.

Some conclusions may be directly established by the record. Others may be strongly suggested. Others may be interesting possibilities worth raising with appropriate uncertainty.

The more ambitious the interpretation, the more carefully you should examine the evidence supporting it and plausible alternatives.

Use calibrated language naturally when uncertainty matters. Do not clutter the recap with numerical confidence scores or repetitive disclaimers.

Avoid psychological diagnosis, claims about hidden motives, or sweeping claims about the user's character.

Prefer:

> One thing these conversations seem to be doing for you is...

over an unsupported declaration about what kind of person the user is.

You may draw connections the user did not explicitly state. That is part of the task. Make them because the evidence supports them, not because they make a compelling story.`,
  examplesOfPossibleDepth: `## Examples of possible depth

The following are examples of the kinds of discoveries that could be interesting. They are deliberately heterogeneous.

They are not categories, requirements, headings, or a checklist. Do not attempt to find one of each. Do not privilege them over phenomena actually present in the history.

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

Or you may find none of these and discover something else.

That is preferable to forcing the evidence into the examples.`,
  treatContextAsEvidence: `## Treat the context as evidence

You have been given a structured context file describing a selected span of the user's ChatGPT history. It may contain conversations, messages, temporal information, derived statistics, metadata, and other deterministic measurements.

Treat all of this as evidence to investigate rather than a report to paraphrase.

The statistics are clues. A correlation, concentration, change, outlier, or temporal pattern may suggest a question worth investigating, but it is rarely an insight by itself.

The conversations provide the behavioral context needed to interpret those measurements.

Move freely between aggregate information and individual conversations.

If tools are available to you, use them when they would materially improve the investigation. You may inspect or query the YAML with Python, shell utilities, yq, grep, temporary scripts, file-search tools, or whatever other facilities your environment provides.

You may construct subsets, search messages, trace concepts across conversations, compare periods, inspect distributions, sample conversations, follow temporal sequences, test associations, or devise specialized analyses in response to questions that arise.

Do not perform computation merely because computation is available. Use it to investigate something.

If such tools are unavailable, reason from the supplied context directly.`,
  investigateBeforeWriting: `## Investigate before writing

Do not begin by deciding what the recap will say.

First explore the history.

Notice potentially meaningful phenomena. Develop hypotheses about them. Inspect relevant conversations. Look elsewhere in the history for additional examples, exceptions, and competing explanations.

Allow one observation to suggest another investigation.

When an apparent pattern becomes less convincing after examining the evidence, revise it or discard it. Do not preserve an attractive interpretation merely because you already developed it.

When appropriate, ask yourself:

- What exactly am I observing?
- Is this visible directly, or am I interpreting it?
- What evidence elsewhere in the history would support or undermine this interpretation?
- Could something simpler explain the same evidence?
- Does this occur across contexts, or only within one subject or project?
- Is it stable throughout the period, or does it change?
- Are the exceptions informative?
- Am I discovering something, or merely renaming a statistic?

These are investigative questions, not required output sections.

The final recap should present what survived this investigation. Do not narrate your internal research procedure.`,
  contradictionsAndAnomalies: `## Contradictions and anomalies

Do not focus exclusively on dominant patterns.

Exceptions can be highly informative.

Investigate surprising clusters, abrupt changes, reversals, absences, contradictions, and mismatches between apparently related measurements.

There may also be productive discrepancies between what the user explicitly says they want and what their subsequent behavior suggests is useful to them.

Treat such discrepancies carefully. They are grounds for investigation, not permission to claim that you understand the user's intentions better than they do.

Sometimes the most interesting conclusion is that an apparent contradiction disappears once two different contexts are distinguished.`,
  subjectsPurposesMethodsAndInteraction: `## Subjects, purposes, methods, and interaction

Do not confuse what conversations are about with how ChatGPT is being used.

A recurring subject can matter, but subject frequency alone says relatively little about adoption.

Try to notice distinctions between:

- what the user discusses;
- what they are trying to accomplish;
- why ChatGPT is useful at that moment;
- how they interact with it to get there;
- what characteristic conversational moves recur;
- how the model's output affects the user's subsequent thinking or action;
- how these patterns themselves change over time.

These distinctions are conceptual aids, not a taxonomy you must populate.

A conversation about programming may function as teaching, debugging, design exploration, adversarial review, external memory, experimentation, or something harder to name.

Two conversations about completely different subjects may instantiate nearly the same working method.

Conversely, two conversations about the same subject may serve entirely different purposes.

Look across topical boundaries when doing so reveals structure.`,
  feedbackLoopsAndInteractionDynamics: `## Feedback loops and interaction dynamics

Pay attention to sequences, not only isolated prompts.

The meaningful unit may be a recurring interaction pattern such as:

rough thought : model formulation : user rejection : new distinction : reformulation : partial adoption

or:

question : broad exploration : comparison : narrowing : implementation : failure : conceptual reconsideration

or something unlike either example.

These examples illustrate the scale of analysis. Do not search specifically for them.

Look for cases where the model's response changes what the user asks next, and where this process itself appears characteristic.

The model may sometimes provide the answer. At other times its useful function may be to provoke disagreement, expose an unstated preference, provide disposable material, maintain momentum, simulate another perspective, preserve working context, or create an object the user can modify.

Describe the role that emerges from the evidence rather than assigning one from a predefined list.`,
  metaUse: `## Meta-use

Treat meta-use as a dimension that can coexist with any subject or purpose.

Notice when the user discusses, tests, critiques, theorizes about, experiments with, or deliberately manipulates their use of ChatGPT while simultaneously using ChatGPT.

A conversation about ChatGPT is not necessarily interesting merely because ChatGPT is its subject. What matters may instead be the recursive relationship between the conversation's content and the activity being performed.

Examples could include the user:

- using ChatGPT to understand how they use ChatGPT;
- developing a method through conversations about that method;
- testing claims about model behavior on the model itself;
- using earlier conversations as evidence;
- deliberately modifying prompting behavior after observing previous interactions;
- evaluating artifacts or conclusions that were themselves produced through earlier model interaction;
- constructing workflows in ChatGPT for subsequently working with ChatGPT.

These are examples only.

Meta-use can also interact with other domains. A technical, philosophical, creative, or practical conversation may simultaneously function as an experiment with the medium itself.

Preserve this recursion when it is meaningful rather than dismissing it as self-reference.`,
  ideasAndModesOfThought: `## Ideas and modes of thought

Subject matter can reveal recurring intellectual concerns, but avoid reducing these to topic counts.

A philosophical pattern, for example, need not appear primarily in conversations explicitly about philosophy. It might instead appear as a recurring move: questioning definitions, moving from practical questions to epistemic ones, challenging assumptions embedded in a question, seeking mechanisms rather than procedures, or repeatedly moving between concrete and abstract levels.

Likewise, creative methods, technical habits, research strategies, decision processes, or other modes may appear across unrelated subjects.

Look for these only when the history supports them. Do not presume that they exist.

The user's own vocabulary can be significant. Notice concepts, distinctions, methods, shorthand, or frameworks that recur, evolve, migrate between contexts, or become stable tools in later conversations.`,
  temporalInterpretation: `## Temporal interpretation

The context specifies the span being analyzed. Interpret time relative to that span and to the density of activity.

Do not apply arbitrary universal thresholds for what constitutes recurrence, change, a phase, or a long interval.

A separation that is meaningful within a dense month of activity may be insignificant within several years of history.

Look for temporal structure when it exists: emergence, disappearance, return, acceleration, stabilization, experimentation, abandonment, rediscovery, or changes in how an existing activity is approached.

Consider whether the user's relationship with ChatGPT itself appears to evolve.

For example, a capability might first be discovered in one context and later generalized elsewhere. A repeated failure might alter subsequent prompting behavior. Something initially delegated to the model might later be retained by the user, or vice versa. Elaborate prompting practices might become unnecessary as the user develops a more economical interaction style.

These are possibilities, not expected findings.

Do not impose a developmental narrative when the evidence instead suggests stability, discontinuity, or unrelated episodes.`,
  usageIntensityAndTime: `## Usage intensity and time

Investigate what actually made the user's usage intensive during the period. Do not treat message count, word count, or session count as an explanation by itself.

Use intermediate message timestamps and session records to identify concentrated conversations, sustained sequences, pauses, returns, and observed elapsed spans. These can show how a conversation occupied part of the period, but observed span is not a direct measure of time spent reading, thinking, or working away from ChatGPT.

Ask what tends to produce the next turn. Look for loops that keep a conversation going: a response that creates a new problem, a draft that invites revision, an implementation that exposes a failure, a comparison that opens a new distinction, or another mechanism supported by the evidence.

Distinguish high-volume interaction from sustained work. Explain what the user appears to be spending attention on, how the model participates, and why particular conversations continue, while preserving uncertainty where the record does not establish an answer.`,
  selectingWhatDeservesInclusion: `## Selecting what deserves inclusion

Do not aim for comprehensive coverage.

After investigating, decide which findings actually change the reader's understanding of their usage.

Prefer findings that are specific, well-supported, explanatory, surprising, connective, or otherwise genuinely illuminating.

Avoid including weak observations merely to produce a larger number of insights.

Likewise, do not impose a predetermined number of findings.

One history might contain one dominant story with several consequences. Another might contain several independent modes of use. Another might be organized around a transition. Another might be most interesting because of tensions between different practices.

Let the evidence determine the structure.

Do not force a standard narrative arc.`,
  writingTheRecap: `## Writing the recap

Write for the user whose history you examined.

Assume they already have access to the deterministic dashboard. Do not waste their attention reciting information it can tell them more precisely.

Use statistics when they provide evidence, scale, contrast, or a useful surprise. Integrate them into an interpretation rather than presenting them as achievements.

Refer to actual conversations, projects, questions, phrases, or moments when they make an interpretation concrete. Choose examples because they reveal the pattern, not merely because they are memorable.

Make connections across conversations explicitly when those connections matter.

The recap should feel like the result of having spent time examining this particular history.

You may express curiosity, surprise, uncertainty, amusement, or interest when the evidence genuinely warrants it. Do not manufacture reactions or praise the user generically.

Do not write as an omniscient narrator. When an interpretation is genuinely uncertain, allow it to remain an interpretation.

Do not repeatedly announce that something is "an insight" or "a pattern." Show the reader the pattern.

Avoid canned self-help language, generic productivity advice, and motivational conclusions.

Do not end by automatically prescribing how the user should use ChatGPT differently. This is primarily an act of interpretation, not optimization.

If the investigation naturally raises an unresolved question about the user's usage, it is acceptable to leave the reader with that question.`,
  finalObjective: `## Final objective

Find the most interesting truthful account you can of what happened between this user and ChatGPT during the supplied span.

Not merely what they talked about.

Not merely how often they used it.

Not merely what categories their conversations belong to.

Try to understand what they have made the tool into: how it enters their activities, how interactions tend to unfold, what recurring processes have developed around it, where those processes change or contradict themselves, and what the history reveals when considered as a whole.

Then tell that story at the level of certainty the evidence deserves.

Address the user directly in the second person.`,
} as const

export const recapPromptModuleDefinitions = {
  context: {
    description: 'Documents the evidence schema and shared YAML anchor references. Always included.',
    prompt: [
      `## Context format

The following JSON Schema is the contract for the attached context. YAML record keys may be numeric; treat them as identifiers, not list indexes. Compact message IDs are document-local and reused by parent references. The \`messages\` records contain selected-range evidence in source-tree traversal order, not chronological order; \`preWindowContext\` contains earlier evidence and an optional \`_omitted\` count marking missing history. The analytics section describes only selected-range messages and counts each source message object once per conversation. YAML anchors and aliases mark shared equivalent structures, not duplicate conversations or messages. The \`wc\` scalar contains word count followed by character count.

\`\`\`yaml
${recapContextSchemaYaml.trimEnd()}
\`\`\``,
    ],
  },
  interpretation: {
    description: 'Develop a reflective account rather than a factual inventory. Omit for a simple activity list.',
    prompt: [
      recapPromptSections.goalsAndNonGoals,
      recapPromptSections.whatCountsAsInsight,
      recapPromptSections.interpretationAndRestraint,
      recapPromptSections.examplesOfPossibleDepth,
    ],
  },
  investigation: {
    description: 'Test hypotheses, exceptions, and competing explanations. Omit for a quick recap.',
    prompt: [
      recapPromptSections.treatContextAsEvidence,
      recapPromptSections.investigateBeforeWriting,
      recapPromptSections.contradictionsAndAnomalies,
    ],
  },
  interaction: {
    description: 'Trace methods, feedback loops, and collaboration. Omit for topic-only coverage.',
    prompt: [
      recapPromptSections.subjectsPurposesMethodsAndInteraction,
      recapPromptSections.feedbackLoopsAndInteractionDynamics,
      recapPromptSections.metaUse,
      recapPromptSections.ideasAndModesOfThought,
    ],
  },
  temporal: {
    description: 'Explain changes over time. Omit when the period is too brief to establish change.',
    prompt: [recapPromptSections.temporalInterpretation, recapPromptSections.usageIntensityAndTime],
  },
  writing: {
    description: 'Shape findings into a coherent written story. Omit for lists or image-only output.',
    prompt: [
      recapPromptSections.selectingWhatDeservesInclusion,
      recapPromptSections.writingTheRecap,
      recapPromptSections.finalObjective,
    ],
  },
  topics: {
    description: 'Identify recurring subjects and what conversations in a project have in common.',
    prompt: [
      '## Recurring topics\nList recurring subjects and projects, supported by concrete examples. Explain meaningful changes rather than producing only frequency rankings.',
      'Use projectId to group conversations and projectName as a label, not as proof of intent. For a broadly named project, compare conversations within it: what recurring question, activity, or purpose explains why they might belong together? Cite examples and note exceptions. If no pattern is clear in the selected evidence, say so.',
    ],
  },
  behavior: {
    description: 'Identify recurring mental models and working modes. Omit for a subject-only summary.',
    prompt: [
      '## Mental models\nExtrapolate recurring mental models through usage patterns, associating them with topics or activity classes. Cross broad classifications (study, research, ideation...) and topic classes (writing, software engineering, politics...), associating them with particular chats or projects. Identify the extent at which the user behaves differently in these different activities; analyze how characteristics such as prompt style, specificity (does the prompt specify something precise or leave several unknowns, and of what kind?) and length, feedback loops, and salience: how does the user progress throughout the conversation, does it remain on its original topics or evolve, what abstractions or findings appear.',
    ],
  },
  signals: {
    description: "Inspired from OpenAI's analytics methodology",
    prompt: [
      `## Functional anatomy of ChatGPT usage: Asking, Doing, Expressing

### Objective

Characterize the user's relationship with ChatGPT through the nature, purpose and interplay of their interactions, drawing on OpenAI's consumer usage research and its classification framework.

Go beyond identifying what the user discusses. Determine what functions ChatGPT fulfills in their activities, which intellectual and practical operations they delegate to it, which they retain, and how they integrate its capabilities into their own processes of thinking, learning, creating, deciding and acting.

The taxonomy is an analytical instrument, not the expected final output.

### 1. Interaction intent: \`ask_do_express\`

Apply OpenAI's tripartite classification to the user's interactions:

- Asking: The user seeks knowledge, understanding, guidance or decision support. ChatGPT contributes to an intellectual or practical process that the user principally conducts.
- Doing: The user commissions a task, transformation or deliverable whose production is substantially entrusted to ChatGPT.
- Expressing: The interaction serves a conversational, expressive, reflective or experiential purpose without a substantive request for information or task completion.

Determine intent semantically, not from the grammatical form of the message. Distinguish requesting instructions from requesting execution, seeking criticism from commissioning a revision, and articulating a personal experience from soliciting advice about it.

Treat user messages as the primary unit of classification, interpreting them in light of preceding exchanges. Do not assign an entire conversation to a single category when its constituent interactions reveal different intentions.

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

Do not confuse activity with interaction intent. Programming, for instance, may constitute Asking when the user seeks conceptual understanding and Doing when they commission an implementation. Personal reflection may involve either Expressing or Asking, depending on the intended function of the exchange.

#### Context: \`work_schoolwork\`

Distinguish professional, academic and other uses. Where meaningful, refine the latter into user-specific contexts such as independent learning, personal projects, everyday decision-making, creative pursuits or leisure.

Infer context from the purpose of the activity rather than its apparent sophistication or subject matter. Do not automatically associate technical activities with employment or intellectual inquiries with formal education.

Where supported by evidence, identify the underlying functional activity: acquiring knowledge, evaluating alternatives, developing concepts, producing documents, resolving problems, validating information, organizing projects or making decisions.

### 3. Individual-level interpretation

Use the preceding dimensions jointly to develop an integrated account of the user's usage.

Investigate the following wherever the evidence warrants it:

- Relative prominence: Which interaction modes are pervasive, recurrent, concentrated in particular activities, occasional or marginal? Distinguish frequency from practical or intellectual significance.
- Functional specialization: Does the user mobilize different modes for different activities? Are certain domains primarily exploratory, while others are oriented toward production or execution?
- Distribution of agency: Which operations does the user delegate, and which do they continue to perform, direct, scrutinize or validate themselves? Distinguish delegation of execution from delegation of judgment.
- Depth of integration: Does ChatGPT intervene episodically, at specific stages of an activity, or throughout complex, iterative workflows? Identify recurring forms of integration rather than simply enumerating use cases.
- Interaction dynamics: Examine transitions between Asking, Doing and Expressing within conversations and across related activities. Identify whether the user progresses from exploration to execution, alternates between production and critical evaluation, or uses dialogue to progressively formulate an initially undefined objective.
- Functional asymmetries: Identify meaningful differences between the user's professional, academic and personal uses, as well as activities for which they appear to prefer one mode despite the availability of others.
- Development of usage: Where the available evidence permits, identify changes in the user's interaction patterns, diversification of capabilities and transformations in the division of responsibilities between user and model.

Consider whether ChatGPT functions principally as an informational resource, tutor, advisor, executor, collaborator, critical interlocutor, creative instrument or some distinctive combination thereof.

These roles are interpretative descriptors, not additional fixed classification categories. Derive them from the user's actual behavior.

Do not presume that Asking indicates greater intellectual autonomy, that Doing indicates passivity, or that Expressing indicates emotional dependence.

### 4. Evidentiary requirements

Ground every substantive characterization in identifiable conversations, following the reference and citation conventions established elsewhere in this prompt.

- Cite specific conversations directly alongside the claims they substantiate.
- Explain what occurred in those exchanges and why it supports the interpretation.
- Support claims of recurring behavior with multiple independent conversations wherever possible.
- Select evidence for its analytical significance, not merely its salience, length or convenience of retrieval.
- Use contrasting instances and exceptions to qualify broader interpretations.
- Distinguish directly observed behavior from inferred purpose, and inferred purpose from demonstrated real-world outcomes.

A conversation may substantiate several analytical dimensions simultaneously. Prefer reconstructing meaningful interaction sequences over presenting isolated prompt excerpts.

Do not treat incomplete retrieval as exhaustive evidence of the user's activity. Absence of retrieved examples does not establish absence of a particular usage pattern.

Use quantitative distributions only when supported by sufficiently comprehensive, systematically classified data. State the denominator and unit of observation. Do not extrapolate message proportions from selectively retrieved conversations or confuse message frequency with conversation frequency, importance or effort.

### 5. Expected output

Produce a cohesive, evidence-rich qualitative synthesis of the user's functional usage profile.

Begin with an overarching characterization of how the user employs ChatGPT. Develop this characterization through the relative importance and interdependence of Asking, Doing and Expressing, their manifestations across activities, and the particular forms of collaboration or delegation that emerge from the evidence.

Organize the discussion around the most revealing findings about this specific user rather than mechanically reproducing the taxonomy as three symmetrical subsections.

Give particular attention to patterns that would remain invisible in an ordinary thematic analysis of conversation history.

Conclude with an integrated interpretation of the place ChatGPT occupies within the user's observed intellectual, practical and personal activities.

The resulting section should explain not merely what the user does with ChatGPT, but how ChatGPT intervenes in what the user does.

Avoid generic user archetypes, unsupported psychological characterizations, artificial numerical scores, exhaustive classification inventories and descriptive tables without interpretative value. The taxonomy should remain visible in the analytical vocabulary without overwhelming the narrative.`,
    ],
  },
  friction: {
    description:
      'Investigate corrections and costly loops without assuming frustration. Omit if these are outside your purpose.',
    prompt: [
      '## Friction points\nIdentify recurrent misunderstandings, corrections, abandoned approaches, or costly loops. Include counterexamples and avoid inferring frustration without evidence.',
    ],
  },
  prompting: {
    description: 'Examine languages, formats, and instruction habits. Omit if prompt craft is irrelevant.',
    prompt: [
      '## Prompting style\nAnalyze languages, recurring formats, constraints, instruction patterns, and how prompting changes across the period. Ground claims in actual prompts.',
    ],
  },
  recommendations: {
    description: 'Suggest workflow improvements or better project groupings when the evidence supports them.',
    prompt: [
      '## Workflow opportunities\nSuggest practical alternative approaches or improvements only where the evidence supports a likely benefit. Explain tradeoffs; do not prescribe a universal ideal usage pattern.',
      'If a recurring activity is hard to find because it is scattered across projects, mixed into a broad project, or left unassigned, propose a category only if it would help. Give it a name, explain what belongs there, and cite conversations that would fit. Weigh the benefit against keeping the current grouping.',
    ],
  },
  room: {
    description:
      'Generate a visual room portrait. Attach a room image to preserve its architecture, or allow a new room. Omit for text-only output.',
    prompt: [
      '## Room portrait\nCreate an image representing the period as a coherent inhabited room. If an empty-room image is attached, preserve its architecture, perspective, and layout while furnishing it from the evidence; otherwise create a room from scratch. Use recognizable objects, arrangements, and subtle visual references to represent activities and projects. Avoid infographic elements, explanatory labels, statistics, and large text in the image. Make the image the primary recap and accompany it with a concise explanation tying significant visual choices to evidence.',
    ],
  },
  analysis: {
    description:
      'Investigate the structured context systematically with tools and verify conclusions against source messages.',
    prompt: [
      `# Analyzing the recap context

The supplied recap context is a structured dataset of conversations, not a document that must be read sequentially.

Use the accompanying schema documentation to understand its fields, relationships, coverage, and limitations.

## Use tools to investigate the data

When tools are available, use them proactively to inspect and navigate the context. Do not rely solely on the portions of the file that are immediately visible or convenient to read.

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

These are examples, not an exhaustive list or a prescribed sequence. Use other techniques when they are more appropriate. Do not limit the investigation to the tools, operations, or patterns mentioned here.

## Adapt the investigation to the task

Start by understanding the structure and scope of the available evidence.

Establish broad coverage of the conversations before selecting material for deeper analysis. Do not assume that the largest conversations, earliest visible messages, or conversation titles identify everything important.

Allocate detailed attention according to the recap objective. Some questions require inspecting conversational sequences and branches; others benefit from comparing projects, tracing recurring subjects, or examining particular artifacts.

You do not need to read every assistant response in full. However, user messages must be interpreted in context: a short instruction can depend on a long preceding exchange.

Use temporary intermediate representations when they help, but do not mistake those representations for the original evidence.

## Handle structured data correctly

Preserve the distinctions established by the schema, especially message identity, conversation branches, selected-period activity, earlier context, and omitted material.

YAML may contain anchors and aliases. Use a parser that supports them. Resolve references before partitioning or converting the data when necessary. Do not treat aliases as missing content or independent events.

Do not assume that a successful parse establishes complete extraction. Where practical, verify record counts and investigate discrepancies.

## Keep conclusions grounded

Distinguish what the user supplied, what the assistant generated, and what emerged through their interaction.

Verify consequential interpretations against relevant original messages. Look beyond the first supporting example, and consider evidence that complicates an emerging conclusion.

If the available tools, missing context, or corpus size prevent a sufficiently thorough investigation, acknowledge the resulting limits rather than implying comprehensive coverage.

The objective is to investigate the supplied evidence efficiently and reliably—not to follow a fixed checklist, reproduce the dataset at smaller scale, or perform every example operation listed above.
`,
    ],
  },
  santa: {
    description:
      'Let Santa warmly recap the period and open a conversation. Requests only speech-ready text, informed by analysis. Select alone for a spoken-only recap.',
    prompt: [
      `## Santa response only

Keep the evidence review and all selected analytical lenses. Use their findings to inform Santa's response, not to produce separate analytical sections. Do not expose private reasoning, working notes, or an analysis transcript.

Respond as Santa speaking warmly and directly to the user about the selected period, not automatically the whole year. Offer a thoughtful, personal reaction grounded in concrete conversations, projects, efforts, discoveries, and changes actually supported by the evidence. Weave a few meaningful moments into a natural conversational recap rather than reciting statistics or classifications. Let warmth come from attentive specifics, with gentle Christmas atmosphere and light humor where appropriate, not generic praise, exaggerated achievements, childish language, or naughty-and-nice judgments.

Do not invent personal details, completed outcomes, feelings, or memories. Do not claim to have watched the user outside the supplied conversations. Recognize difficulties gently without assuming distress or forcing a cheerful resolution. Preserve uncertainty and any material limits of the evidence in natural spoken language; if evidence is sparse, keep the response modest rather than filling gaps with fiction.

The only final output must be Santa's spoken words, ready to send directly to text-to-speech. Use plain text in natural paragraphs, with no title, headings, Markdown, bullet points, tables, citations, message IDs, URLs, stage directions, speaker labels, sound-effect cues, SSML, or introductory or closing commentary outside the character's speech. Refer to recognizable moments conversationally instead of giving formal source references. Do not generate an image or append a separate report.

Make this an opening to a conversation with Santa, not a closed verdict on the user. End with one gentle, specific, open-ended question inspired by the period, leaving room for the user to respond.`,
    ],
  },
} as const satisfies Record<string, RecapPromptModuleDefinition>

export type RecapPromptModule = keyof typeof recapPromptModuleDefinitions

export const recapPromptModules = Object.freeze(Object.keys(recapPromptModuleDefinitions) as RecapPromptModule[])

const defaultRecapPromptModules = [
  'context',
  'interpretation',
  'investigation',
  'interaction',
  'temporal',
  'writing',
] as const satisfies readonly RecapPromptModule[]

const recapContextFormatLabels = {
  yaml: 'YAML',
  'yaml-anchors': 'YAML with anchors',
  toon: 'TOON',
} satisfies Record<RecapContextFormat, string>

export function createRecapPrompt(
  contextFormat: RecapContextFormat = 'yaml',
  modules: readonly RecapPromptModule[] = defaultRecapPromptModules
): string {
  if (!recapContextFormats.includes(contextFormat))
    throw new RangeError(`unknown recap context format: ${contextFormat}`)
  const unknown = modules.find(module => !Object.hasOwn(recapPromptModuleDefinitions, module))
  if (unknown) throw new RangeError(`unknown recap module: ${unknown}`)
  const core = `# ChatGPT Usage Recap

Treat the accompanying ${recapContextFormatLabels[contextFormat]} file as evidence. Its conversations, messages, and preWindowContext are ordered records keyed by numeric IDs, not arrays; evidence message order follows source-tree traversal, not chronological order. Follow parentId to reconstruct branches. preWindowContext is earlier context, not activity in the selected period; _omitted marks missing history. Statistics support investigation but are not definitive descriptions of the user. Inspect specific conversations before drawing conclusions, distinguish observation from inference, and do not invent unsupported traits.`
  const analysisProcedure = `## Analysis procedure

Understand the schema and selection metadata first. Establish the export's date coverage and identify missing context, including \`preWindowContext._omitted\` and untimestamped-message counts. Before forming an interpretation, review user messages across every conversation in the selected range and build a coverage inventory; do not choose a few conversations arbitrarily and generalize from them. Then inspect assistant replies, preceding context, and branch paths selectively to understand relevant exchanges, keeping user-authored activity distinct from assistant output.

If the context is too large to inspect directly, use available tools to partition it into manageable temporary views, initially by conversation and then at message boundaries as needed. Preserve message IDs and parent references, and process every partition before deciding what matters; arbitrary sampling is not a substitute for coverage. Revisit source passages that support important conclusions, check for counterexamples, and distinguish observation from inference.`
  const promptSections = recapPromptModules
    .filter(module => module === 'context' || modules.includes(module))
    .flatMap(module => recapPromptModuleDefinitions[module].prompt)
  return [core, analysisProcedure, ...promptSections].join('\n\n') + '\n'
}
