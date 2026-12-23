import type { RecapPromptModuleDefinition } from '../../../recap-prompt.js'

export const definition = {
  description: "Met à l'épreuve les hypothèses et explications concurrentes dans les preuves JSON Lines.",
  prompt: [
    `## Enquêter dans les preuves JSONL

Utilisez les enregistrements JSONL décompressés comme source de chaque enquête. Interrogez les enregistrements agrégés pour trouver des pistes, puis examinez les conversations et messages pertinents. Construisez des sous-ensembles par conversationId, scope, rôle, date ou sujet. Suivez parentId lorsque la structure d'une branche compte et conservez les identifiants pour vérifier les résultats.

Explorez l'inventaire avant de rédiger. Formulez des hypothèses, recherchez des exemples supplémentaires et des exceptions, comparez les explications concurrentes et révisez les affirmations lorsque les messages les affaiblissent. Une statistique est une piste, pas une conclusion. Distinguez ce que la personne a dit, ce que le modèle a produit, ce qui a changé dans l'échange et ce qui reste incertain. Présentez seulement les résultats qui résistent à cette enquête.`,
  ],
} as const satisfies RecapPromptModuleDefinition
