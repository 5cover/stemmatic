import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: "Examine les langues, formats et habitudes d'instruction.",
  prompt: [
    "## Façon de formuler les demandes\nAnalysez les langues, formats, contraintes et habitudes d'instruction, ainsi que leur évolution pendant la période. Appuyez vos conclusions sur les messages réels.",
  ],
} as const satisfies RecapPromptModuleDefinition
