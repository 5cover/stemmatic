import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Étudie les modèles mentaux et les façons de travailler.',
  prompt: [
    '## Modèles mentaux\nRepérez les façons de raisonner et de travailler qui reviennent selon les sujets et les activités. Comparez style, précision et longueur des demandes, boucles de retour et évolution des conversations. Reliez ces caractéristiques à des échanges ou projets précis et expliquez les différences entre activités.',
  ],
} as const satisfies RecapPromptModuleDefinition
