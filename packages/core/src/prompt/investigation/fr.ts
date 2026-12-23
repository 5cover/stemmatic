import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: "Met à l'épreuve les hypothèses, les exceptions et les explications concurrentes.",
  prompt: [
    "## Enquêter avant de rédiger\nExplorez d'abord l'ensemble des conversations. Formulez des hypothèses, vérifiez-les dans les échanges pertinents et cherchez des contre-exemples. Révisez les interprétations à mesure que les preuves évoluent. Présentez les conclusions qui résistent à cette enquête.\n\n## Contradictions et exceptions\nÉtudiez aussi bien les tendances dominantes que les exceptions, changements brusques, retours et écarts entre mesures. Distinguez les intentions exprimées par la personne de votre interprétation de ses comportements.",
  ],
} as const satisfies RecapPromptModuleDefinition
