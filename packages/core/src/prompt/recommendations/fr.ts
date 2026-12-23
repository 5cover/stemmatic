import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Propose des améliorations pratiques lorsque les preuves les justifient.',
  prompt: [
    "## Possibilités d'amélioration\nProposez des méthodes ou regroupements utiles lorsque les échanges suggèrent un bénéfice probable. Expliquez les compromis selon les objectifs et contraintes observés. Si une activité récurrente se trouve dispersée entre projets, proposez une catégorie adaptée, avec son nom, ses limites et des conversations exemples.",
  ],
} as const satisfies RecapPromptModuleDefinition
