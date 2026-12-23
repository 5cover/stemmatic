import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: "Explique les évolutions et les rythmes que la période permet d'observer.",
  prompt: [
    "## Évolution temporelle\nInterprétez les changements relativement à la durée et à la densité de la période. Étudiez émergences, retours, stabilités, ruptures et changements de méthode lorsque les échanges les révèlent.\n\n## Intensité et temps\nReliez les nombres de messages, de mots et de sessions aux processus qui les ont produits. Utilisez les horodatages pour repérer les séquences, pauses et reprises. Distinguez la durée observable d'une conversation du temps réellement passé à lire ou travailler. Expliquez ce qui semble susciter les tours suivants.",
  ],
} as const satisfies RecapPromptModuleDefinition
