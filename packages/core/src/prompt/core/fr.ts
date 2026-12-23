import type { RecapContextFormat } from '../../recap-schema.js'

const labels = { yaml: 'YAML', 'yaml-anchors': 'YAML avec ancres', toon: 'TOON' } satisfies Record<
  RecapContextFormat,
  string
>

export function introduction(format: RecapContextFormat): string[] {
  return [
    `# Rétrospective d'utilisation de ChatGPT

Utilisez le fichier ${labels[format]} joint comme ensemble de preuves. Les conversations, messages et preWindowContext sont des enregistrements identifiés par des clés numériques. L'ordre des messages suit le parcours de l'arbre source; suivez parentId pour reconstruire les branches. preWindowContext précède la période sélectionnée et _omitted signale une lacune. Utilisez les statistiques comme pistes d'enquête et vérifiez les interprétations dans les conversations.`,
    `## Méthode d'analyse

Comprenez d'abord le schéma et la sélection. Établissez la couverture temporelle et les lacunes, y compris preWindowContext._omitted et les messages sans horodatage. Examinez les messages de la personne dans toutes les conversations de la période avant de généraliser. Consultez ensuite les réponses du modèle, le contexte antérieur et les branches pour comprendre les échanges.

Si le fichier est volumineux, utilisez des outils pour le diviser par conversation puis par groupes de messages. Préservez les identifiants et les liens de parenté, parcourez chaque partie et revérifiez les passages à l'origine des conclusions importantes. Distinguez observations et déductions.`,
  ]
}
