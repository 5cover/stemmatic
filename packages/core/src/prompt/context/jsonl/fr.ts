import type { RecapPromptModuleDefinition } from '../../../recap-prompt.js'

export const definition = {
  description: 'Décrit le format JSON Lines compressé des preuves. Toujours inclus.',
  prompt: [
    `## Format du contexte\n\nLe fichier .jsonl.gz joint est un flux JSON Lines UTF-8 compressé avec gzip. Décompressez-le en fichier .jsonl temporaire pour les recherches répétées ou à accès aléatoire. Chaque ligne est un objet JSON indépendant. Les types d'enregistrement sont manifest, analytics, metrics, conversation, message et omission. Les trois premiers contiennent la sélection, les statistiques de la période et les mesures dérivées. Un enregistrement conversation ouvre un bloc contigu de ses messages et omissions. Chaque message porte conversationId et scope : selected désigne la période demandée; context désigne les preuves antérieures. Une omission indique combien de messages antérieurs ont été écartés. Les identifiants des messages et parentId permettent de reconstruire les branches; l'ordre de parcours de l'arbre source n'est pas chronologique. Les titres peuvent être périmés. Les messages de la personne établissent son activité; les réponses du modèle ne prouvent pas à elles seules qu'une proposition a été adoptée. Interprétez les fictions et jeux de rôle dans leur contexte.`,
    `Ce format conserve les statistiques agrégées et les mesures dérivées, mais marque l'analyse des expressions répétées comme désactivée dans selection.repeatedPhrases; des listes vides ne prouvent donc pas l'absence de répétitions.`,
  ],
} as const satisfies RecapPromptModuleDefinition
