import { chromium } from 'playwright'
const out = 'C:/Users/morad/AppData/Local/Temp/claude/s/024353221888/scratchpad/fresh_'
const B = 'http://localhost:3336'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const page = await (await browser.newContext({ viewport: { width: 1366, height: 900 } })).newPage()
const errors = []
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.request().method()} ${r.url()}`) })
page.on('dialog', (d) => { errors.push('dialog: ' + d.message()); d.accept() })
const shot = (n) => page.screenshot({ path: out + n + '.png' })
try {
  await page.goto(B + '/login')
  await page.fill('#email', 'ana@clinicanova.test')
  await page.fill('#password', 'senha-forte-123')
  await Promise.all([page.waitForURL(/worklist/), page.click('#form button[type=submit]')])
  await page.goto(B + '/settings'); await page.waitForTimeout(600)
  await page.fill('#p-crm', '123456'); await page.fill('#p-rqe', '7890'); await page.fill('#p-spec', 'Neurofisiologia Clínica')
  await page.click('[data-action="save-profile"]'); await page.waitForTimeout(500)
  await page.goto(B + '/worklist'); await page.waitForTimeout(800)
  const code = await page.getAttribute('#rows tr[data-row]', 'data-row')
  console.log('exam', code)
  await page.goto(B + '/viewer?id=' + code); await page.waitForTimeout(2500); await shot('8_viewer')
  await page.click('#side [data-modal-open="write"]'); await page.waitForTimeout(500)
  await page.click('.ql-editor')
  await page.keyboard.type('Atividade de base organizada, sem atividade epileptiforme. EEG normal para a idade.')
  await page.waitForTimeout(1500); await shot('9_write')
  await page.click('[data-modal="write"] [data-modal-close]'); await page.waitForTimeout(400)
  await page.click('#sign-area [data-action="open-sign"]'); await page.waitForTimeout(400)
  await page.check('#s-confirm'); await shot('10_sign')
  await Promise.all([page.waitForURL(/report/, { timeout: 15000 }), page.click('#sign-modal [data-action="sign"]')])
  await page.waitForTimeout(2000); await shot('11_report')
  const verifyHref = await page.locator('a[href*="/verify"]').first().getAttribute('href').catch(() => null)
  console.log('verify link', verifyHref)
  await page.goto(B + '/worklist'); await page.waitForTimeout(800); await shot('12_worklist_after')
  if (verifyHref) { await page.goto(new URL(verifyHref, B).href); await page.waitForTimeout(1000); await shot('13_verify') }
} catch (e) { console.log('FAIL', e.message); await shot('fail') }
console.log(errors.join('\n'))
await browser.close()
