import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Trace methods, feedback loops, and collaboration across exchanges.',
  prompt: [
    `## Subjects, purposes, methods, and interaction

Distinguish the subject of a conversation from the function ChatGPT serves in it.

A recurring subject can matter, but subject frequency alone says relatively little about adoption.

Try to notice distinctions between:

- what the user discusses;
- what they are trying to accomplish;
- why ChatGPT is useful at that moment;
- how they interact with it to get there;
- what characteristic conversational moves recur;
- how the model's output affects the user's subsequent thinking or action;
- how these patterns themselves change over time.

Use these distinctions flexibly to clarify the observed practices.

A conversation about programming may function as teaching, debugging, design exploration, adversarial review, external memory, experimentation, or something harder to name.

Two conversations about completely different subjects may instantiate nearly the same working method.

Conversely, two conversations about the same subject may serve entirely different purposes.

Look across topical boundaries when doing so reveals structure.`,
    `## Feedback loops and interaction dynamics

Interpret prompts within the sequences of interaction they belong to.

The meaningful unit may be a recurring interaction pattern such as:

rough thought : model formulation : user rejection : new distinction : reformulation : partial adoption

or:

question : broad exploration : comparison : narrowing : implementation : failure : conceptual reconsideration

or something unlike either example.

These examples illustrate the scale of analysis. Discover the sequences characteristic of the supplied history.

Look for cases where the model's response changes what the user asks next, and where this process itself appears characteristic.

The model may sometimes provide the answer. At other times its useful function may be to provoke disagreement, expose an unstated preference, provide disposable material, maintain momentum, simulate another perspective, preserve working context, or create an object the user can modify.

Describe the role that emerges from the evidence in terms suited to the observed interaction.`,
    `## Meta-use

Treat meta-use as a dimension that can coexist with any subject or purpose.

Notice when the user discusses, tests, critiques, theorizes about, experiments with, or deliberately manipulates their use of ChatGPT while simultaneously using ChatGPT.

Examine how a conversation about ChatGPT relates to the activity being performed with it; this recursive relationship can make meta-use significant.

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

Explain this recursion when it contributes to understanding the activity.`,
    `## Ideas and modes of thought

Explore how recurring intellectual concerns manifest through the way subjects are approached.

A philosophical pattern, for example, may emerge across subjects through a recurring move: questioning definitions, moving from practical questions to epistemic ones, challenging assumptions embedded in a question, seeking mechanisms rather than procedures, or repeatedly moving between concrete and abstract levels.

Likewise, creative methods, technical habits, research strategies, decision processes, or other modes may appear across unrelated subjects.

Develop these interpretations where the history supports them.

The user's own vocabulary can be significant. Notice concepts, distinctions, methods, shorthand, or frameworks that recur, evolve, migrate between contexts, or become stable tools in later conversations.`,
  ],
} as const satisfies RecapPromptModuleDefinition
