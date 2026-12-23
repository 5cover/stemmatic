import type { RecapContextFormat } from '../../recap-schema.js'

const labels = {
  yaml: 'YAML',
  'yaml-anchors': 'YAML avec ancres',
  toon: 'TOON',
  'jsonl.gz': 'JSON Lines compressé avec gzip',
} satisfies Record<RecapContextFormat, string>

export function introduction(format: RecapContextFormat): string[] {
  if (format === 'jsonl.gz')
    return [
      `# Rétrospective d'utilisation de ChatGPT\n\nUtilisez le fichier JSON Lines compressé avec gzip comme ensemble de preuves. Décompressez-le dans votre environnement d'exécution, puis inspectez les enregistrements à l'aide de programmes. Le manifeste définit la période, analytics et metrics fournissent des pistes statistiques, et les enregistrements de conversations et de messages constituent les preuves. Vérifiez les interprétations dans les messages, en distinguant observations et déductions.`,
      `## Méthode d'analyse\n\nLisez le manifeste et établissez la couverture temporelle. Dressez l'inventaire des conversations. Pour chacune, examinez tous les messages de la personne dans la période et suffisamment de réponses du modèle pour cartographier les sessions, changements de sujet, digressions, retours, branches et progressions. Construisez une carte concise qui préserve les identifiants des messages et distingue objectifs de la personne, propositions du modèle, résultats établis et questions ouvertes. Signalez les lacunes du contexte antérieur. Recherchez les motifs entre conversations, puis revérifiez les messages d'origine et les contre-exemples pour les conclusions importantes. Contrôlez l'inventaire pour repérer les conversations ou sujets omis de la synthèse.`,
    ]
  return [
    `# Rétrospective d'utilisation de ChatGPT

Utilisez le fichier ${labels[format]} joint comme ensemble de preuves. Les conversations, messages et preWindowContext sont des enregistrements identifiés par des clés numériques. L'ordre des messages suit le parcours de l'arbre source; suivez parentId pour reconstruire les branches. preWindowContext précède la période sélectionnée et _omitted signale une lacune. Utilisez les statistiques comme pistes d'enquête et vérifiez les interprétations dans les conversations.`,
    `## Méthode d'analyse

Comprenez d'abord le schéma et la sélection. Établissez la couverture temporelle et les lacunes, y compris preWindowContext._omitted et les messages sans horodatage. Examinez les messages de la personne dans toutes les conversations de la période avant de généraliser. Consultez ensuite les réponses du modèle, le contexte antérieur et les branches pour comprendre les échanges.

Si le fichier est volumineux, utilisez des outils pour le diviser par conversation puis par groupes de messages. Préservez les identifiants et les liens de parenté, parcourez chaque partie et revérifiez les passages à l'origine des conclusions importantes. Distinguez observations et déductions.`,
  ]
}
