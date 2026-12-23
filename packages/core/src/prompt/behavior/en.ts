import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Identify recurring mental models and working modes across activities.',
  prompt: [
    '## Mental models\nExtrapolate recurring mental models through usage patterns, associating them with topics or activity classes. Cross broad classifications (study, research, ideation...) and topic classes (writing, software engineering, politics...), associating them with particular chats or projects. Identify the extent at which the user behaves differently in these different activities; analyze how characteristics such as prompt style, specificity (does the prompt specify something precise or leave several unknowns, and of what kind?) and length, feedback loops, and salience: how does the user progress throughout the conversation, does it remain on its original topics or evolve, what abstractions or findings appear.',
  ],
} as const satisfies RecapPromptModuleDefinition
