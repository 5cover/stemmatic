import iso6391 from 'iso-639-1'
import { recapContextFormats, type RecapContextFormat } from './recap-schema.js'
import { introduction as introductionEn } from './prompt/core/en.js'
import { introduction as introductionFr } from './prompt/core/fr.js'
import { definition as contextEn } from './prompt/context/en.js'
import { definition as contextFr } from './prompt/context/fr.js'
import { definition as jsonlContextEn } from './prompt/context/jsonl/en.js'
import { definition as jsonlContextFr } from './prompt/context/jsonl/fr.js'
import { definition as interpretationEn } from './prompt/interpretation/en.js'
import { definition as interpretationFr } from './prompt/interpretation/fr.js'
import { definition as investigationEn } from './prompt/investigation/en.js'
import { definition as investigationFr } from './prompt/investigation/fr.js'
import { definition as interactionEn } from './prompt/interaction/en.js'
import { definition as interactionFr } from './prompt/interaction/fr.js'
import { definition as temporalEn } from './prompt/temporal/en.js'
import { definition as temporalFr } from './prompt/temporal/fr.js'
import { definition as writingEn } from './prompt/writing/en.js'
import { definition as writingFr } from './prompt/writing/fr.js'
import { definition as topicsEn } from './prompt/topics/en.js'
import { definition as topicsFr } from './prompt/topics/fr.js'
import { definition as behaviorEn } from './prompt/behavior/en.js'
import { definition as behaviorFr } from './prompt/behavior/fr.js'
import { definition as signalsEn } from './prompt/signals/en.js'
import { definition as signalsFr } from './prompt/signals/fr.js'
import { definition as frictionEn } from './prompt/friction/en.js'
import { definition as frictionFr } from './prompt/friction/fr.js'
import { definition as promptingEn } from './prompt/prompting/en.js'
import { definition as promptingFr } from './prompt/prompting/fr.js'
import { definition as recommendationsEn } from './prompt/recommendations/en.js'
import { definition as recommendationsFr } from './prompt/recommendations/fr.js'
import { definition as roomEn } from './prompt/room/en.js'
import { definition as roomFr } from './prompt/room/fr.js'
import { definition as analysisEn } from './prompt/analysis/en.js'
import { definition as analysisFr } from './prompt/analysis/fr.js'
import { definition as analysisJsonlEn } from './prompt/analysis/jsonl/en.js'
import { definition as analysisJsonlFr } from './prompt/analysis/jsonl/fr.js'
import { definition as investigationJsonlEn } from './prompt/investigation/jsonl/en.js'
import { definition as investigationJsonlFr } from './prompt/investigation/jsonl/fr.js'
import { definition as santaEn } from './prompt/santa/en.js'
import { definition as santaFr } from './prompt/santa/fr.js'

export type RecapPromptModuleDefinition = {
  description: string
  prompt: readonly string[]
}

export const recapPromptModuleDefinitions = {
  context: contextEn,
  interpretation: interpretationEn,
  investigation: investigationEn,
  interaction: interactionEn,
  temporal: temporalEn,
  writing: writingEn,
  topics: topicsEn,
  behavior: behaviorEn,
  signals: signalsEn,
  friction: frictionEn,
  prompting: promptingEn,
  recommendations: recommendationsEn,
  room: roomEn,
  analysis: analysisEn,
  santa: santaEn,
} as const satisfies Record<string, RecapPromptModuleDefinition>

const frenchDefinitions = {
  context: contextFr,
  interpretation: interpretationFr,
  investigation: investigationFr,
  interaction: interactionFr,
  temporal: temporalFr,
  writing: writingFr,
  topics: topicsFr,
  behavior: behaviorFr,
  signals: signalsFr,
  friction: frictionFr,
  prompting: promptingFr,
  recommendations: recommendationsFr,
  room: roomFr,
  analysis: analysisFr,
  santa: santaFr,
} as const satisfies Record<keyof typeof recapPromptModuleDefinitions, RecapPromptModuleDefinition>

export type RecapPromptModule = keyof typeof recapPromptModuleDefinitions
export const recapPromptModules = Object.freeze(Object.keys(recapPromptModuleDefinitions) as RecapPromptModule[])
export const recapPromptLanguages = Object.freeze(
  iso6391.getLanguages(iso6391.getAllCodes()).sort((a, b) => a.name.localeCompare(b.name, 'en'))
)

const defaultRecapPromptModules = [
  'context',
  'interpretation',
  'investigation',
  'interaction',
  'temporal',
  'writing',
] as const satisfies readonly RecapPromptModule[]

export function createRecapPrompt(
  contextFormat: RecapContextFormat = 'yaml',
  modules: readonly RecapPromptModule[] = defaultRecapPromptModules,
  language = 'en'
): string {
  if (!recapContextFormats.includes(contextFormat))
    throw new RangeError(`unknown recap context format: ${contextFormat}`)
  const unknown = modules.find(module => !Object.hasOwn(recapPromptModuleDefinitions, module))
  if (unknown) throw new RangeError(`unknown recap module: ${unknown}`)
  if (!iso6391.validate(language)) throw new RangeError(`unknown recap language: ${language}`)
  const definitions = language === 'fr' ? frenchDefinitions : recapPromptModuleDefinitions
  const introduction = language === 'fr' ? introductionFr : introductionEn
  const promptSections = recapPromptModules
    .filter(module => module === 'context' || modules.includes(module))
    .flatMap(module => {
      if (contextFormat !== 'jsonl.gz') return definitions[module].prompt
      const jsonlDefinitions =
        language === 'fr'
          ? { context: jsonlContextFr, analysis: analysisJsonlFr, investigation: investigationJsonlFr }
          : { context: jsonlContextEn, analysis: analysisJsonlEn, investigation: investigationJsonlEn }
      return Object.hasOwn(jsonlDefinitions, module)
        ? jsonlDefinitions[module as keyof typeof jsonlDefinitions].prompt
        : definitions[module].prompt
    })
  const closing =
    language === 'en' || language === 'fr'
      ? []
      : [`Respond in ${iso6391.getName(language)} (${iso6391.getNativeName(language)}).`]
  return [...introduction(contextFormat), ...promptSections, ...closing].join('\n\n') + '\n'
}
