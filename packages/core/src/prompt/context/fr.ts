import { recapContextSchemaYaml } from '../../recap-schema.js'
import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Décrit le schéma des preuves. Toujours inclus.',
  prompt: [
    `## Format du contexte
Le schéma JSON suivant définit le fichier joint. Les clés numériques désignent des identifiants. Les messages sont ordonnés selon le parcours de l'arbre source, et parentId permet de reconstruire les branches. preWindowContext contient le contexte antérieur à la période; _omitted signale une lacune. Les statistiques concernent les messages de la période. Les ancres et alias YAML représentent des structures partagées. wc indique le nombre de mots puis le nombre de caractères.

\`\`\`yaml
${recapContextSchemaYaml.trimEnd()}
\`\`\``,
  ],
} as const satisfies RecapPromptModuleDefinition
