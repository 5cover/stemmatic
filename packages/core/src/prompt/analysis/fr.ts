import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Examine systématiquement le contexte structuré et vérifie les conclusions.',
  prompt: [
    "# Analyser le contexte\nTraitez le fichier comme un ensemble structuré de conversations. Comprenez son schéma, sa portée et ses lacunes.\n\n## Utiliser les outils\nLorsque des outils sont disponibles, parcourez toute la période et établissez un inventaire des conversations. Selon la question, analysez les enregistrements, suivez les branches et parentId, recherchez des termes, comparez des échanges et vérifiez les statistiques. Choisissez les opérations qui apportent une réponse concrète.\n\n## Adapter l'enquête\nExaminez d'abord largement les messages de la personne, puis approfondissez les séquences pertinentes et leurs réponses. Conservez les identifiants et vérifiez les résultats extraits dans les messages d'origine.\n\n## Respecter la structure\nLes clés numériques sont des identifiants. Les ancres et alias YAML désignent des structures partagées; résolvez-les avec un parseur adapté. Distinguez les messages de la période du contexte antérieur et des lacunes. Vérifiez la complétude de l'extraction séparément de la réussite du parsing.\n\n## Ancrer les conclusions\nDistinguez les contributions de la personne, celles du modèle et ce qui naît de leur interaction. Vérifiez les interprétations importantes et leurs contre-exemples. Ajustez la portée des conclusions au corpus effectivement examiné.",
  ],
} as const satisfies RecapPromptModuleDefinition
