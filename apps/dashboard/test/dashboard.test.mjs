import assert from 'node:assert/strict'
import { before, after, beforeEach, afterEach, test } from 'node:test'
import { spawn } from 'node:child_process'
import { mkdir, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright-core'
import AxeBuilder from '@axe-core/playwright'
import { strToU8, zipSync } from 'fflate'
import { syntheticExport } from './fixtures.mjs'
const directory = fileURLToPath(new URL('..', import.meta.url))
const baseURL = `http://127.0.0.1:4178${process.env.GITHUB_ACTIONS ? '/stemmatic/' : '/'}`
let server, browser, context, page
let errors = []
before(async () => {
  let output = ''
  server = spawn(
    process.execPath,
    [
      fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url)),
      'preview',
      '--host',
      '127.0.0.1',
      '--port',
      '4178',
      '--strictPort',
    ],
    {
      cwd: directory,
      stdio: ['ignore', 'pipe', 'pipe'],
    }
  )
  server.stdout.on('data', data => {
    output += data
  })
  server.stderr.on('data', data => {
    output += data
  })
  let started = false
  for (let index = 0; index < 150; index++) {
    if (server.exitCode !== null) throw new Error(output)
    try {
      const response = await fetch(baseURL)
      if (response.ok) {
        started = true
        break
      }
    } catch {
      /* Wait for the local server. */
    }
    await delay(100)
  }
  if (!started) throw new Error(`Dashboard server did not start: ${output}`)
  browser = await chromium.launch({
    ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}),
    headless: true,
    args: ['--no-sandbox'],
  })
})
after(async () => {
  await browser?.close()
  server?.kill('SIGTERM')
})
beforeEach(async () => {
  context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, timezoneId: 'Europe/Paris' })
  page = await context.newPage()
  page.setDefaultTimeout(8000)
  errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(baseURL)
})
afterEach(async () => {
  if (process.env.DASHBOARD_ARTIFACT_DIR) {
    await mkdir(process.env.DASHBOARD_ARTIFACT_DIR, { recursive: true })
    await page.screenshot({ path: `${process.env.DASHBOARD_ARTIFACT_DIR}/${Date.now()}.png` })
  }
  await context?.close()
  assert.deepEqual(errors, [], 'No unhandled application errors')
})
async function uploadData(records = syntheticExport()) {
  const buffer = Buffer.from(zipSync({ 'conversations.json': strToU8(JSON.stringify(records)) }))
  await page
    .locator('input[type=file]')
    .first()
    .setInputFiles({ name: 'synthetic-export.zip', mimeType: 'application/zip', buffer })
}
async function importData(records = syntheticExport()) {
  await uploadData(records)
  try {
    await page.locator('.summary-grid').first().waitFor()
  } catch {
    assert.fail(`Import did not complete: ${await page.locator('main').innerText()}`)
  }
  await page.getByRole('button', { name: 'Apply scope', exact: true }).waitFor()
}
async function navigate(name) {
  await page
    .getByRole('navigation', { name: 'Dashboard', exact: true })
    .getByRole('link', { name, exact: true })
    .click()
}
async function applyPeriod(start, end) {
  const controls = page.getByRole('form', { name: 'Analysis scope' })
  await controls.getByLabel('From', { exact: true }).fill(start)
  await controls.getByLabel('Through', { exact: true }).fill(end)
  await controls.getByRole('button', { name: 'Apply scope' }).click()
  await page.waitForFunction(
    ([start, end]) => document.querySelector('.applied-scope')?.textContent.includes(`${start} through ${end}`),
    [start, end]
  )
  await page.waitForFunction(() => !document.querySelector('.page-content')?.inert)
}
test(
  'period resets, comparisons, project scope, and recap inheritance use the same evidence',
  { timeout: 30000 },
  async () => {
    await importData()
    assert.equal(await page.locator('.summary-grid').first().locator('.metric').count(), 4)
    await applyPeriod('2026-02-01', '2026-02-28')
    assert.match(await page.locator('.comparison-note').innerText(), /2026-01-04 through 2026-01-31/)
    assert.match(await page.locator('.driver-note').innerText(), /active days/)
    const controls = page.getByRole('form', { name: 'Analysis scope' })
    await controls.getByRole('combobox', { name: 'Project', exact: true }).selectOption('id:project-writing')
    await controls.getByRole('button', { name: 'Apply scope' }).click()
    await page.waitForFunction(() => document.querySelector('.applied-scope')?.textContent.includes('project-writing'))
    await navigate('Recap')
    assert.match(await page.locator('.recap-settings').innerText(), /2026-02-01 through 2026-02-28/)
    assert.match(await page.locator('.recap-settings').innerText(), /project-writing/)
    await navigate('Overview')
    await controls.getByRole('button', { name: 'All time', exact: true }).click()
    await page.waitForFunction(() => !document.querySelector('.scope-controls input[type=date]')?.value)
    assert.equal(await controls.getByLabel('Through', { exact: true }).inputValue(), '')
    assert.match(page.url(), /project=project-writing/)
  }
)
test(
  'search clears, content loads independently, disclosures collapse, and timeline reveals evidence',
  { timeout: 30000 },
  async () => {
    await importData()
    await page.evaluate(() => {
      location.hash = '#/conversations/chat-69'
    })
    const search = page.getByLabel('Search message text', { exact: true })
    await search.fill('not-a-real-phrase')
    await page.getByText('0 matching turns.', { exact: true }).waitFor()
    await search.fill('')
    await page.getByText('2 matching turns.', { exact: true }).waitFor()
    const timestamp = page.locator('.message-meta time').first()
    assert.equal(await timestamp.getAttribute('datetime'), '2026-03-11T12:00:00.000Z')
    assert.equal(
      await timestamp.innerText(),
      await page.evaluate(() =>
        new Intl.DateTimeFormat(undefined, {
          timeZone: 'Europe/Paris',
          dateStyle: 'medium',
          timeStyle: 'short',
        }).format(new Date('2026-03-11T12:00:00.000Z'))
      )
    )
    assert.match(await page.locator('.message-evidence').last().locator('.message-meta').innerText(), /synthetic-model/)
    await page.locator('.message-trigger').evaluateAll(buttons => buttons.forEach(button => button.click()))
    await page.waitForFunction(() => document.querySelectorAll('.message-evidence pre').length === 2)
    await page.locator('.message-trigger').first().click()
    await page.locator('.message-evidence').first().locator('pre').waitFor({ state: 'detached' })
    await page.getByText('Message outline', { exact: true }).click()
    await page.getByRole('combobox', { name: 'Jump to turns', exact: true }).selectOption('1')
    await search.waitFor({ state: 'visible' })
    assert.equal(await search.inputValue(), '')
    await page.getByText('Investigate repeated language', { exact: true }).click()
    await page.getByRole('button', { name: 'Inspect occurrences', exact: true }).first().waitFor()
  }
)
test(
  'project naming is keyboard accessible, validated, reactive, and preserves valid saved entries',
  { timeout: 30000 },
  async () => {
    await page.evaluate(() =>
      localStorage.setItem(
        'stemmatic/project-names/v1',
        JSON.stringify({ 'project-research': 'Research', invalid: 'x'.repeat(201) })
      )
    )
    await importData()
    await navigate('Projects')
    await page.getByText(/invalid saved names were ignored/).waitFor()
    const rename = page.getByRole('button', { name: 'Rename project Research', exact: true })
    await rename.focus()
    await page.keyboard.press('Enter')
    const input = page.getByLabel('Name for project project-research', { exact: true })
    assert.equal(await input.getAttribute('maxlength'), '200')
    await input.fill('Science')
    await page.keyboard.press('Enter')
    await page.getByRole('button', { name: 'Rename project Science', exact: true }).waitFor()
    assert.equal(
      await page
        .getByRole('button', { name: 'Rename project Science' })
        .evaluate(element => element === document.activeElement),
      true
    )
    await navigate('Overview')
    assert.equal(
      await page
        .getByRole('form', { name: 'Analysis scope' })
        .getByRole('combobox', { name: 'Project', exact: true })
        .locator('option:checked')
        .innerText(),
      'All projects'
    )
    assert.ok(await page.getByRole('link', { name: 'Science', exact: true }).count())
    await navigate('Projects')
    const projectRow = page.locator('.evidence-table tbody tr').filter({ hasText: 'Science' })
    await projectRow.locator('td').nth(2).click()
    await page.getByRole('button', { name: 'Rename project Science', exact: true }).waitFor()
    const openProject = page.getByRole('link', { name: 'Open project in ChatGPT', exact: true })
    assert.equal(await openProject.getAttribute('href'), 'https://chatgpt.com/g/project-research')
    assert.equal(await openProject.getAttribute('title'), 'Open project in ChatGPT')
    await navigate('Projects')
    await page.getByRole('button', { name: 'Import names', exact: true }).focus()
    assert.equal(
      await page.getByRole('button', { name: 'Import names' }).evaluate(element => element === document.activeElement),
      true
    )
  }
)
test('module changes retain evidence and copy feedback tracks prompt changes', { timeout: 30000 }, async () => {
  await importData()
  await navigate('Recap')
  await page.getByRole('button', { name: 'Generate evidence' }).click()
  const download = page.getByRole('link', { name: /Download recap-context/ })
  await download.waitFor()
  const href = await download.getAttribute('href')
  const contextModule = page.getByRole('checkbox', { name: 'Context format', exact: true })
  assert.equal(await contextModule.isDisabled(), true)
  assert.match(await page.locator('.recap-prompt').innerText(), /## Context format/)
  const responseLanguage = page.getByLabel('Response language')
  await responseLanguage.selectOption('fr')
  assert.match(await page.locator('.recap-prompt').innerText(), /## Format du contexte/)
  assert.equal(await download.getAttribute('href'), href)
  await responseLanguage.selectOption('de')
  assert.match(await page.locator('.recap-prompt').innerText(), /Respond in German \(Deutsch\)\./)
  assert.equal(await download.getAttribute('href'), href)
  await responseLanguage.selectOption('en')
  await page.getByRole('checkbox', { name: 'Room portrait', exact: true }).check()
  assert.equal(await download.getAttribute('href'), href)
  assert.match(await page.locator('.recap-prompt').innerText(), /Room portrait/)
  const santa = page.getByRole('checkbox', { name: 'Santa', exact: true })
  await santa.check()
  const santaPrompt = await page.locator('.recap-prompt').innerText()
  assert.match(santaPrompt, /## Santa response only/)
  assert.match(santaPrompt, /## Analysis procedure/)
  assert.match(santaPrompt, /## Room portrait/)
  assert.equal(await download.getAttribute('href'), href)
  await santa.uncheck()
  assert.match(await page.locator('.recap-prompt').innerText(), /## Room portrait/)
  assert.doesNotMatch(await page.locator('.recap-prompt').innerText(), /## Santa response only/)
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('button', { name: 'Copy prompt', exact: true }).click()
  await page.locator('.recap-prompt-card .action-status').getByText('Copied', { exact: true }).waitFor()
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    await page.locator('.recap-prompt').innerText()
  )
  await page.getByRole('checkbox', { name: 'Room portrait', exact: true }).uncheck()
  await page.waitForFunction(() => document.querySelector('.recap-prompt-card .action-status')?.textContent === '')
  assert.equal(await download.getAttribute('href'), href)
  await page.locator('.recap-settings select').nth(1).selectOption('yaml-anchors')
  await page.getByRole('button', { name: 'Generate evidence' }).click()
  await download.waitFor()
  assert.match(await download.getAttribute('download'), /\.yaml$/)
  assert.match(
    await page.evaluate(async value => await (await fetch(value)).text(), await download.getAttribute('href')),
    /&a\d+/
  )
  await page.getByRole('checkbox', { name: 'Use a different evidence scope' }).check()
  await page.locator('.recap-settings').getByLabel('From', { exact: true }).fill('2026-02-01')
  await download.waitFor({ state: 'detached' })
})
test('recap exclusions remove only selected conversations and their statistics', { timeout: 30000 }, async () => {
  const records = syntheticExport()
  records[68].title = records[69].title = 'Quarterly notes'
  records[69].mapping['chat-69-user'].message.content.parts = ['Sensitive synthetic evidence']
  await importData(records)
  await page.setViewportSize({ width: 390, height: 844 })
  await navigate('Recap')
  const generate = page.getByRole('button', { name: 'Generate evidence' })
  const download = page.getByRole('link', { name: /Download recap-context/ })
  await generate.click()
  await download.waitFor()
  const originalHref = await download.getAttribute('href')
  const exclusions = page.locator('summary').filter({ hasText: 'Exclude conversations' })
  await exclusions.click()
  const results = page.getByRole('list', { name: 'Matching conversations' })
  await results.waitFor()
  assert.equal(await results.getByRole('checkbox').count(), 8)
  await page.getByRole('button', { name: 'Next', exact: true }).click()
  await results.getByRole('checkbox', { name: /^Exclude Research workflow 61 / }).waitFor()
  const search = page.getByRole('searchbox', { name: 'Search conversations by title or project' })
  await search.fill('quarterly NOTES')
  await search.press('Enter')
  assert.equal(await download.getAttribute('href'), originalHref)
  const privateChat = results.getByRole('checkbox', { name: /Quarterly notes.*project-writing.*2026-03-11/ })
  const otherChat = results.getByRole('checkbox', { name: /Quarterly notes.*project-research.*2026-03-10/ })
  await privateChat.check()
  assert.equal(await otherChat.isChecked(), false)
  await download.waitFor({ state: 'detached' })
  assert.equal(
    await page.evaluate(async href => (await fetch(href).catch(() => undefined)) !== undefined, originalHref),
    false
  )

  await search.fill('nothing matches')
  await page.getByText('No matching conversations in the evidence scope.').waitFor()
  const review = page.getByRole('list', { name: 'Excluded conversations' })
  assert.match(await review.innerText(), /Quarterly notes.*project-writing/s)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  assert.deepEqual(
    (await new AxeBuilder({ page }).analyze()).violations.map(issue => issue.id),
    []
  )
  await navigate('Conversations')
  await page.getByRole('searchbox', { name: 'Find conversation' }).fill('Quarterly notes')
  assert.equal(await page.getByRole('link', { name: 'Quarterly notes', exact: true }).count(), 2)
  await navigate('Recap')
  assert.match(await exclusions.innerText(), /1 excluded/)
  await generate.click()
  await download.waitFor()
  const content = await page.evaluate(async href => (await fetch(href)).text(), await download.getAttribute('href'))
  assert.doesNotMatch(content, /Sensitive synthetic evidence/)
  assert.match(content.split('\nconversations:\n').at(-1), /title: Quarterly notes/)
  assert.match(content, /summary:\n\s+chats: 69\n\s+messages: 138/)
  assert.match(content, /requestedDateRange:\n\s+startDate: ""\n\s+endDate: ""/)
  assert.match(content, /resolvedDateRange:\n\s+startDate: 2026-01-01\n\s+endDate: 2026-03-11/)

  await exclusions.click()
  await page.getByRole('checkbox', { name: 'Use a different evidence scope' }).check()
  await page.locator('.recap-settings').getByLabel('From', { exact: true }).fill('2026-03-11')
  await otherChat.waitFor({ state: 'detached' })
  await privateChat.waitFor()
  assert.equal(await results.getByRole('checkbox').count(), 1)
  assert.equal(await privateChat.isChecked(), true)
  await generate.click()
  await page.getByText(/All conversations in the evidence scope are excluded/).waitFor()
  await review.getByRole('button', { name: /^Include Quarterly notes/ }).click()
  assert.equal(await search.evaluate(element => element === document.activeElement), true)
  assert.equal(await privateChat.isChecked(), false)
  await generate.click()
  await download.waitFor()
  assert.match(
    await page.evaluate(async href => (await fetch(href)).text(), await download.getAttribute('href')),
    /Sensitive synthetic evidence/
  )
})
test(
  'charts resize, retain actual zoom while updating plotted data, and expose keyboard day selection',
  { timeout: 30000 },
  async () => {
    await importData()
    await page.getByLabel('Inspect day', { exact: true }).fill('2026-02-02')
    await page.getByRole('heading', { name: 'Conversations on 2026-02-02', exact: true }).waitFor()
    const initialViewport = await page.locator('output[aria-label="Chart viewport"]').innerText()
    const overlay = page.locator('.u-over').first()
    const box = await overlay.boundingBox()
    await page.mouse.move(box.x + box.width * 0.25, box.y + 60)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 0.7, box.y + 60, { steps: 10 })
    await page.mouse.up()
    const ticks = await page.locator('output[aria-label="Chart viewport"]').innerText()
    assert.notEqual(ticks, initialViewport)
    const previousCanvas = await page
      .locator('.chart canvas')
      .first()
      .evaluate(canvas => canvas.toDataURL())
    await page.getByRole('radio', { name: 'Prompts', exact: true }).check()
    await delay(100)
    assert.equal(await page.locator('output[aria-label="Chart viewport"]').innerText(), ticks)
    assert.notEqual(
      await page
        .locator('.chart canvas')
        .first()
        .evaluate(canvas => canvas.toDataURL()),
      previousCanvas
    )
    await page.setViewportSize({ width: 390, height: 844 })
    await page.waitForFunction(() =>
      [...document.querySelectorAll('.chart')].every(
        element => element.querySelector('.uplot')?.getBoundingClientRect().width <= element.clientWidth + 1
      )
    )
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
    await navigate('Time and rhythm')
    await page.getByText('Calendar rhythm', { exact: true }).click()
    await page.getByRole('button', { name: /2026-03-11.*Inspect conversations/ }).waitFor()
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
  }
)
test(
  'tables bound rendered rows and session evidence preserves all contributing conversations',
  { timeout: 30000 },
  async () => {
    await importData()
    await navigate('Conversations')
    assert.equal(await page.locator('tbody tr').count(), 50)
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    assert.equal(await page.locator('tbody tr').count(), 20)
    await navigate('Time and rhythm')
    await page.getByRole('table', { name: 'Sessions in scope', exact: true }).getByRole('link').first().click()
    await page.getByRole('heading', { name: 'Contributing conversations', exact: true }).waitFor()
    assert.ok(
      await page
        .locator('main')
        .getByRole('link', { name: /Research workflow/ })
        .count()
    )
  }
)
test('malformed routes recover and schema diagnostics are inspectable', { timeout: 30000 }, async () => {
  await page.goto(`${baseURL}#/conversations/%`)
  await page.getByRole('heading', { name: 'Page not found' }).waitFor()
  await page.getByRole('link', { name: 'Return to Overview.' }).click()
  await importData([...syntheticExport(3), { unexpected: true }])
  await page.getByText('Import coverage and diagnostics', { exact: true }).click()
  assert.match(await page.locator('main').innerText(), /1 records could not be imported/)
  assert.match(await page.locator('main').innerText(), /record 4/)
})

test(
  'time-slice evidence shares scope, combines text units, and loads independent messages',
  { timeout: 30000 },
  async () => {
    await importData()
    await navigate('Time and rhythm')
    await page.locator('.heatmap-cell a').first().click()
    await page.getByRole('heading', { name: 'Time-slice evidence', exact: true }).waitFor()
    await page.locator('.message-trigger').first().waitFor()
    assert.equal(await page.locator('.summary-grid .metric').count(), 4)
    assert.match(await page.locator('.summary-grid .metric').last().innerText(), /words[\s\S]*characters/)
    await page.locator('.message-trigger').evaluateAll(buttons => buttons.slice(0, 2).forEach(button => button.click()))
    await page.waitForFunction(() => document.querySelectorAll('.message-evidence pre').length === 2)
    await page.getByRole('combobox', { name: 'Conversation', exact: true }).selectOption({ index: 1 })
    await page.waitForFunction(() => document.querySelectorAll('.message-trigger').length === 1)
  }
)
test('a cross-conversation session links to every contributor, not only the first', { timeout: 30000 }, async () => {
  const source = syntheticExport()
  const parallel = JSON.parse(JSON.stringify(source.at(-1)).replaceAll('chat-69', 'parallel-chat'))
  parallel.title = 'Parallel activity'
  await importData([...source, parallel])
  await navigate('Time and rhythm')
  await page.getByRole('table', { name: 'Sessions in scope', exact: true }).getByRole('link').first().click()
  await page.getByRole('heading', { name: 'Contributing conversations', exact: true }).waitFor()
  assert.equal(await page.locator('main').getByRole('link', { name: 'Parallel activity', exact: true }).count(), 1)
  assert.equal(await page.locator('main').getByRole('link', { name: 'Research workflow 69', exact: true }).count(), 1)
})
test('worker startup failures are announced and a fresh import recovers', { timeout: 30000 }, async () => {
  await context.route('**/stats-worker-*', route => route.abort())
  await uploadData()
  await page
    .getByText('The analysis worker stopped unexpectedly. Import your export again to restart it.', { exact: true })
    .waitFor()
  await context.unroute('**/stats-worker-*')
  await importData()
  assert.equal(await page.getByRole('heading', { name: 'Overview', exact: true }).count(), 1)
})

test(
  'word frequencies honor scope, language choices, baseline coverage, and independent downloads',
  { timeout: 30000 },
  async () => {
    const records = syntheticExport(2)
    records[0].mapping['chat-0-user'].message.content.parts = ['THE the **research** qzxqstemmatic']
    records[0].mapping['chat-0-assistant'].message.content.parts = ['The answer']
    const assetRequests = []
    context.on('request', request => {
      if (new URL(request.url()).pathname.includes('/corpora/')) assetRequests.push(request.url())
    })
    const download = async name => {
      const [file] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name, exact: true }).click(),
      ])
      return { name: file.suggestedFilename(), content: await readFile(await file.path(), 'utf8') }
    }

    await importData(records)
    await applyPeriod('2026-01-01', '2026-01-02')
    const scope = page.getByRole('form', { name: 'Analysis scope' })
    await scope.getByRole('combobox', { name: 'Project', exact: true }).selectOption('id:project-research')
    await scope.getByRole('button', { name: 'Apply scope' }).click()
    await page.waitForFunction(() => document.querySelector('.applied-scope')?.textContent.includes('project-research'))
    await navigate('Word frequency')
    const row = word => page.getByRole('rowheader', { name: word, exact: true })
    await row('qzxqstemmatic').waitFor()
    assert.equal(await row('carefully').count(), 0)
    const raw = await download('Download raw CSV')
    assert.equal(
      raw.content,
      'word,count,frequency_per_million\r\nthe,2,500000\r\nresearch,1,250000\r\nqzxqstemmatic,1,250000\r\n'
    )
    assert.deepEqual(assetRequests, [])

    const language = page.getByRole('combobox', { name: 'Target language', exact: true })
    const reference = page.getByRole('combobox', { name: 'Reference corpus', exact: true })
    await language.selectOption({ label: 'English' })
    assert.equal(await reference.locator('option', { hasText: 'German news' }).count(), 0)
    await reference.selectOption({ label: 'English Wikipedia' })
    const table = page.getByRole('table', { name: 'Word frequency comparison' })
    await table.getByRole('rowheader', { name: 'the', exact: true }).waitFor()
    await page.getByText('75% of target words are listed in this reference.', { exact: false }).waitFor()
    assert.equal(await row('qzxqstemmatic').count(), 0)
    const the = table.getByRole('row').filter({ has: row('the') })
    const wikiCount = await the.getByRole('cell').nth(2).innerText()
    await page.getByRole('button', { name: 'Next', exact: true }).click()
    await page.getByText(/^51-100 of /).waitFor()
    await page.getByRole('button', { name: 'Previous', exact: true }).click()
    await table.getByRole('rowheader', { name: 'the', exact: true }).waitFor()

    await reference.selectOption({ label: 'English subtitles' })
    await the.getByRole('cell').nth(2).waitFor()
    assert.notEqual(await the.getByRole('cell').nth(2).innerText(), wikiCount)
    assert.deepEqual(
      assetRequests.map(url => new URL(url).pathname.split('/').at(-1)),
      ['leipzig-en-wikipedia-2012-v1.json', 'frequencywords-en-subtitles-2018-v1.json']
    )

    await page.getByLabel('Include words not listed in the reference').check()
    const search = page.getByLabel('Search words', { exact: true })
    await search.fill('QZXQSTEMMATIC')
    const targetOnly = table.getByRole('row').filter({ has: row('qzxqstemmatic') })
    await targetOnly.waitFor()
    assert.deepEqual(await targetOnly.getByRole('cell').allInnerTexts(), ['1', '250,000', '0', '0', 'Infinite'])
    await page.getByLabel('Minimum count in either population').fill('2')
    await page.getByText('No matching words in this scope.').waitFor()

    const comparison = await download('Download comparison CSV')
    assert.match(comparison.content, /^word,target_count,target_ppm,reference_count,reference_ppm,ratio\r\n/)
    assert.match(comparison.content, /\r\nqzxqstemmatic,1,250000,0,0,Infinity\r\n/)
    const referenceOnly = comparison.content.match(/\r\n(you,[^\r\n]*)/)?.[1]
    assert.match(referenceOnly ?? '', /^you,0,0,28787591,39700\.\d+,0$/)
    const metadata = JSON.parse((await download('Download comparison metadata')).content)
    assert.equal(metadata.csv, comparison.name)
    assert.equal(metadata.target.language, 'en')
    assert.equal(metadata.target.scope.projectId, 'project-research')
    assert.equal(metadata.target.totalWords, 4)
    assert.equal(metadata.reference.language, 'en')
    assert.equal(metadata.reference.totalWords, 725119374)

    await search.fill('')
    await page.getByLabel('Minimum count in either population').fill('1')
    await page.getByRole('combobox', { name: 'Sort by' }).selectOption({ label: 'Most underrepresented' })
    await page.waitForFunction(() => document.querySelector('.word-frequency-table tbody td')?.textContent === '0')
    await page.getByRole('combobox', { name: 'Population', exact: true }).selectOption({ label: 'Assistant responses' })
    assert.equal(
      (await download('Download raw CSV')).content,
      'word,count,frequency_per_million\r\nthe,1,500000\r\nanswer,1,500000\r\n'
    )
    await language.selectOption({ label: 'German' })
    assert.equal(await reference.inputValue(), '')
    assert.deepEqual(await reference.locator('option').allTextContents(), ['None', 'German news'])

    await language.selectOption({ label: 'Mixed or unspecified' })
    await reference.selectOption({ label: 'English Wikipedia' })
    await page.setViewportSize({ width: 390, height: 844 })
    await table.getByRole('rowheader', { name: 'the', exact: true }).waitFor()
    const width = await page.evaluate(() => document.documentElement.scrollWidth)
    assert.ok(width <= 390, `Expected the comparison table to scroll within the page (page width ${width}px).`)
    assert.deepEqual(
      (await new AxeBuilder({ page }).analyze()).violations.map(issue => issue.id),
      []
    )
  }
)

test(
  'rendered pages expose accessible names, states, landmarks, and readable contrast',
  { timeout: 30000 },
  async () => {
    await importData()
    for (const name of [
      'Overview',
      'Time and rhythm',
      'Projects',
      'Conversations',
      'Word frequency',
      'Recap',
      'About',
    ]) {
      await navigate(name)
      const results = await new AxeBuilder({ page }).analyze()
      assert.deepEqual(
        results.violations.map(issue => ({
          id: issue.id,
          impact: issue.impact,
          nodes: issue.nodes.map(node => node.target),
        })),
        [],
        name
      )
    }
    await page.setViewportSize({ width: 390, height: 844 })
    await navigate('Time and rhythm')
    await page.getByText('Calendar rhythm', { exact: true }).click()
    const result = await new AxeBuilder({ page }).analyze()
    assert.deepEqual(
      result.violations.map(issue => ({
        id: issue.id,
        nodes: issue.nodes.slice(0, 2).map(node => ({ html: node.html, checks: node.any.map(check => check.data) })),
      })),
      []
    )
  }
)
