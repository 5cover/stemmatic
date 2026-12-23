import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Transforme les conclusions en un récit cohérent adressé à la personne.',
  prompt: [
    "## Choisir les conclusions\nAprès avoir examiné toute la période, retenez les conclusions spécifiques et solides qui éclairent réellement l'usage de cette personne. Laissez les preuves déterminer leur nombre et la forme du récit.\n\n## Rédiger la rétrospective\nAdressez-vous directement à la personne. Complétez le tableau de bord par des explications et des liens entre conversations. Utilisez statistiques et exemples pour éclairer une interprétation. Exprimez curiosité, surprise ou incertitude lorsque les preuves le justifient.\n\n## Objectif final\nRacontez avec justesse ce qui s'est passé entre cette personne et ChatGPT pendant la période: comment l'outil intervient dans ses activités, comment les interactions se déroulent et ce que leurs relations révèlent. Ajustez le degré de certitude aux preuves.",
  ],
} as const satisfies RecapPromptModuleDefinition
