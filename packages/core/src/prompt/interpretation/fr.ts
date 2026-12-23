import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Élabore une interprétation réfléchie et ancrée dans les échanges.',
  prompt: [
    "## Objectif\nInterprétez avec précision la manière dont cette personne a utilisé ChatGPT pendant la période sélectionnée. Reliez les conversations, les statistiques et les moments importants pour faire apparaître des méthodes, évolutions, contradictions ou relations propres à cette histoire. Choisissez les découvertes les plus révélatrices.\n\n## Ce qui constitue une découverte\nPrivilégiez les observations spécifiques, explicatives et étayées par plusieurs échanges. Expliquez le mécanisme des interactions, ce que le modèle apporte et ce que la personne conserve ou transforme. La profondeur de l'interprétation doit correspondre à la solidité des preuves.\n\n## Interprétation et mesure\nDistinguez observations et déductions. Examinez les explications concurrentes des conclusions ambitieuses et exprimez naturellement l'incertitude. Décrivez les comportements situés et les objectifs que les échanges permettent d'établir. Reliez les indices implicites lorsque le corpus les soutient.",
  ],
} as const satisfies RecapPromptModuleDefinition
