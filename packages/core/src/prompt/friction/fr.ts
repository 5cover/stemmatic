import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description: 'Étudie corrections et boucles coûteuses à partir des réactions observées.',
  prompt: [
    "## Points de friction\nIdentifiez les malentendus récurrents, corrections, approches abandonnées et boucles coûteuses. Incluez les contre-exemples et attribuez la frustration lorsque la personne l'exprime.",
  ],
} as const satisfies RecapPromptModuleDefinition
