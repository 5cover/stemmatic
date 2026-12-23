import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: "Identifie les sujets récurrents et les liens entre conversations d'un projet.",
  prompt: [
    "## Sujets récurrents\nIdentifiez les thèmes et projets récurrents avec des exemples concrets. Expliquez leurs évolutions et leur importance. Utilisez projectId pour regrouper les conversations et projectName comme étiquette. Comparez les conversations d'un projet large pour comprendre leur question ou leur objectif commun; citez des exemples et mentionnez les exceptions.",
  ],
} as const satisfies RecapPromptModuleDefinition
