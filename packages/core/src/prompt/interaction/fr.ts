import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Suit les méthodes, les boucles de rétroaction et la collaboration.',
  prompt: [
    "## Sujets, objectifs et méthodes\nDistinguez le sujet d'une conversation de la fonction que ChatGPT y remplit. Examinez ce que la personne cherche à accomplir, comment elle dialogue avec le modèle, ce qu'elle reprend ou rejette et comment ces pratiques évoluent. Comparez les méthodes entre sujets différents.\n\n## Dynamique des échanges\nReplacez les messages dans leurs séquences. Cherchez les réponses qui modifient la question suivante, les cycles de révision et les rôles que le modèle occupe effectivement.\n\n## Réflexivité\nRepérez les situations où la personne examine ou modifie sa manière d'utiliser ChatGPT en utilisant ChatGPT. Expliquez cette relation lorsqu'elle éclaire l'activité.\n\n## Idées et modes de pensée\nSuivez les concepts, distinctions, habitudes de recherche et méthodes qui reviennent ou migrent entre domaines, selon ce que le corpus permet d'établir.",
  ],
} as const satisfies RecapPromptModuleDefinition
