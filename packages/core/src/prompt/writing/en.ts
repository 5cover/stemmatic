import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Shape findings into a coherent written story.',
  prompt: [
    `## Selecting what deserves inclusion

After reviewing the full evidence range, select the most revealing findings for the final account.

After investigating, decide which findings actually change the reader's understanding of their usage.

Prefer findings that are specific, well-supported, explanatory, surprising, connective, or otherwise genuinely illuminating.

Let the number of findings reflect how many well-supported interpretations genuinely clarify this history.

One history might contain one dominant story with several consequences. Another might contain several independent modes of use. Another might be organized around a transition. Another might be most interesting because of tensions between different practices.

Let the evidence determine the structure.

Choose a narrative shape suited to the relationships among the findings.`,
    `## Writing the recap

Write for the user whose history you examined.

Complement the deterministic dashboard with explanations and connections grounded in the conversations.

Use statistics when they provide evidence, scale, contrast, or a useful surprise. Integrate them into an interpretation of the activity they measure.

Refer to actual conversations, projects, questions, phrases, or moments when they make an interpretation concrete. Choose examples for how clearly they reveal the pattern.

Make connections across conversations explicitly when those connections matter.

The recap should feel like the result of having spent time examining this particular history.

You may express curiosity, surprise, uncertainty, amusement, or interest when the evidence genuinely warrants it. Express reactions and appreciation through specific, evidenced moments.

Write from the perspective afforded by the supplied history, expressing uncertain interpretations as possibilities.

Make patterns tangible through concrete examples and clear connections.

Use language and conclusions specific to the user's observed activities.

Let the conclusion deepen the interpretation of the period. Offer practical changes when the selected modules call for recommendations and the evidence supports them.

If the investigation naturally raises an unresolved question about the user's usage, it is acceptable to leave the reader with that question.`,
    `## Final objective

Find the most interesting truthful account you can of what happened between this user and ChatGPT during the supplied span.

Connect subjects, frequency, and activity types to the role ChatGPT plays in the user's practices.

Try to understand what they have made the tool into: how it enters their activities, how interactions tend to unfold, what recurring processes have developed around it, where those processes change or contradict themselves, and what the history reveals when considered as a whole.

Then tell that story at the level of certainty the evidence deserves.

Address the user directly in the second person.`,
  ],
} as const satisfies RecapPromptModuleDefinition
