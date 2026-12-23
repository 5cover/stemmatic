import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import {
  createRecapPrompt,
  recapPromptLanguages,
  recapPromptModuleDefinitions,
  recapPromptModules,
} from '../dist/index.js'

test('selected modules follow fixed order and do not duplicate the evidence core', () => {
  const prompt = createRecapPrompt('yaml', ['room', 'topics'])
  assert.ok(prompt.includes('parentId'))
  assert.ok(prompt.indexOf('## Recurring topics') < prompt.indexOf('## Room portrait'))
  assert.ok(prompt.split('preWindowContext').length - 1 >= 2)
  assert.ok(prompt.includes('If an empty-room image is attached'))
  assert.ok(prompt.includes('otherwise create a room from scratch'))
})

test('the default prompt composes the established recap modules', () => {
  const prompt = createRecapPrompt('toon')
  assert.ok(prompt.startsWith('# ChatGPT Usage Recap'))
  assert.ok(prompt.includes('## Goals'))
  assert.ok(prompt.includes('## Analysis procedure'))
  assert.ok(prompt.includes('## Final objective'))
  assert.ok(prompt.includes('TOON'))
  assert.ok(!prompt.includes('## Santa response only'))
  assert.throws(() => createRecapPrompt('yaml', ['unknown']), RangeError)
})

test('Santa composes with all selected modules without suppressing their instructions', () => {
  for (const format of ['yaml', 'yaml-anchors', 'toon', 'jsonl.gz']) {
    const prompt = createRecapPrompt(format, [...recapPromptModules, 'santa'])
    assert.ok(prompt.includes('## Context format'))
    assert.ok(prompt.includes('## Analysis procedure'))
    assert.ok(
      prompt.includes(format === 'jsonl.gz' ? '# Analyze the recap context' : '## Use tools to investigate the data')
    )
    assert.ok(prompt.includes('## Functional anatomy of ChatGPT usage'))
    assert.ok(prompt.includes('## Writing the recap'))
    assert.ok(prompt.includes('## Room portrait'))
    assert.equal(prompt.split('## Santa response only').length - 1, 1)
    assert.ok(prompt.indexOf('## Santa response only') > prompt.indexOf('## Keep conclusions grounded'))
    assert.match(prompt, /only final output must be Santa's spoken words/)
    assert.match(prompt, /End with one gentle, specific, open-ended question/)
  }
  const minimal = createRecapPrompt('yaml', ['santa'])
  assert.ok(minimal.includes('## Analysis procedure'))
  assert.ok(minimal.includes('## Context format'))
  assert.ok(minimal.includes('## Santa response only'))
})

test('context format schema is always present and cannot be deselected', () => {
  const prompt = createRecapPrompt('yaml', [])
  assert.ok(prompt.includes('## Context format'))
  assert.ok(prompt.includes('required:'))
  assert.ok(prompt.includes('parentId'))
  assert.ok(prompt.includes('## Analysis procedure'))
  assert.ok(prompt.includes('every partition'))
  assert.match(createRecapPrompt('yaml-anchors', []), /YAML with anchors file/)
})

test('JSONL prompts use JSONL investigation instructions throughout', () => {
  const prompt = createRecapPrompt('jsonl.gz', ['analysis', 'investigation'])
  assert.match(prompt, /Decompress it to a temporary \.jsonl file/)
  assert.match(prompt, /Investigate the JSONL evidence/)
  assert.doesNotMatch(prompt, /Parsing YAML|query the YAML|YAML may contain anchors/)
})

test('prompt module keys and dashboard descriptions come from one complete definition', () => {
  assert.deepEqual(recapPromptModules, Object.keys(recapPromptModuleDefinitions))
  assert.equal(new Set(recapPromptModules).size, recapPromptModules.length)
  assert.ok(recapPromptModules.every(module => recapPromptModuleDefinitions[module].description.length > 0))
  assert.match(recapPromptModuleDefinitions.analysis.prompt.join('\n'), /## Use tools to investigate the data/)
})

test('French authors every selected module while other languages retain English with a final response instruction', () => {
  const french = createRecapPrompt('yaml', recapPromptModules, 'fr')
  assert.match(french, /^# Rétrospective d'utilisation de ChatGPT/)
  assert.match(french, /## Format du contexte/)
  assert.match(french, /## Réponse du père Noël/)
  assert.match(french, /## Fonctions de ChatGPT/)
  assert.doesNotMatch(french, /## Santa response only/)
  assert.equal(french.split('## Format du contexte').length - 1, 1)

  const english = createRecapPrompt('yaml', ['santa'])
  const german = createRecapPrompt('yaml', ['santa'], 'de')
  assert.ok(german.startsWith(english))
  assert.match(german, /Respond in German \(Deutsch\)\.\n$/)
  assert.equal(createRecapPrompt('yaml', ['santa'], 'en'), english)
  assert.ok(recapPromptLanguages.some(language => language.code === 'de' && language.name === 'German'))
  assert.throws(() => createRecapPrompt('yaml', ['santa'], 'invalid'), /unknown recap language/)
})
