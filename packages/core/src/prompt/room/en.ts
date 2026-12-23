import type { RecapPromptModuleDefinition } from '../../recap-prompt.js'

export const definition = {
  description:
    'Generate a visual room portrait. Attach a room image to preserve its architecture, or allow a new room.',
  prompt: [
    "## Room portrait\nCreate an image representing the period as a coherent inhabited room. If an empty-room image is attached, preserve its architecture, perspective, and layout while furnishing it from the evidence; otherwise create a room from scratch. Use recognizable objects, arrangements, and subtle visual references to represent activities and projects. Express meaning visually through the room's furnishings, spatial relationships, materials, and atmosphere. Make the image the primary recap and accompany it with a concise explanation tying significant visual choices to evidence.",
  ],
} as const satisfies RecapPromptModuleDefinition
