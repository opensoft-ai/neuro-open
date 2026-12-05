import { chromium } from 'playwright'
const out = 'C:/Users/morad/AppData/Local/Temp/claude/s/024353221888/scratchpad/fresh_'
const B = 'http://localhost:3336'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const page = await (await browser.newContext({ viewport: { width: 1366, height: 900 } })).newPage()
const errors = []
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`) })
await page.goto(B + '/login')
await page.fill('#email', 'ana@clinicanova.test')
await page.fill('#password', 'senha-forte-123')
await Promise.all([page.waitForURL(/worklist/), page.click('#form button[type=submit]')])
await page.goto(B + '/report?id=EX-2413'); await page.waitForTimeout(1500)
await page.screenshot({ path: out + '14_report_fixed.png' })
await page.click('[data-action="download"]').catch((e) => errors.push(e.message))
console.log(errors.join('\n') || 'no errors')
await browser.close()
