import type { RecapPromptModuleDefinition } from '../../../recap-prompt.js'

export const definition = {
  description: 'Analyse systématiquement le contexte JSON Lines et vérifie les conclusions dans les messages.',
  prompt: [
    `# Analyser le contexte

Traitez le fichier .jsonl.gz joint comme un jeu de données JSON Lines typé. Décompressez-le en fichier .jsonl temporaire, analysez une ligne à la fois et utilisez des programmes pour inventorier et interroger les enregistrements. Les enregistrements manifest, analytics et metrics définissent la portée et les pistes statistiques. Un enregistrement conversation ouvre un bloc contigu de messages et d'omissions.

Établissez la couverture de toutes les conversations avant de choisir des exemples. Préservez conversationId, id, parentId, scope, role et l'ordre des enregistrements. Utilisez parentId pour suivre les branches et les horodatages pour reconstruire la chronologie. Distinguez les messages de la période, le contexte antérieur et les éléments omis. Vérifiez les nombres et les conclusions importantes dans les messages d'origine. Les réponses du modèle prouvent ce qu'il a proposé ou produit; l'adoption par la personne doit être établie par des messages ultérieurs ou d'autres preuves directes.

Créez des index ou partitions temporaires si cela facilite la navigation. Cartographiez les sessions, changements de sujet, digressions, retours, branches et progressions avant la synthèse entre conversations. Cherchez des contre-exemples et limitez les conclusions aux enregistrements effectivement examinés.`,
  ],
} as const satisfies RecapPromptModuleDefinition
