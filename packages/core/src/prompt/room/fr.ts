import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Représente la période comme une pièce habitée.',
  prompt: [
    "## Portrait sous forme de pièce\nCréez une image représentant la période comme une pièce cohérente et habitée. Si une image de pièce vide est jointe, conservez son architecture, sa perspective et sa disposition en la meublant à partir des preuves. Sinon, créez une pièce. Représentez les activités et projets par des objets, des relations spatiales, des matériaux et une atmosphère évocatrice. Faites de l'image la rétrospective principale, accompagnée d'une brève explication des choix visuels fondés sur les échanges.",
  ],
} as const satisfies RecapPromptModuleDefinition
