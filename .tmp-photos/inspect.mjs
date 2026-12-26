import { spawn } from 'node:child_process'

const [url, w, h] = process.argv.slice(2)
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const port = 9700 + Math.floor(Math.random() * 200)
const proc = spawn(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  `--remote-debugging-port=${port}`, '--user-data-dir=' + process.env.TEMP + '/cdp-' + port, 'about:blank',
], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let targets
for (let i = 0; i < 40; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); break } catch { await sleep(250) }
}
const page = targets.find((t) => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))
let id = 0
const pending = new Map()
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data)
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id) }
})
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })) })

await send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 2, mobile: +w < 600 })
await send('Page.enable')
await send('Page.navigate', { url })
await sleep(2500)
await send('Runtime.evaluate', { expression: `(() => { const b = [...document.querySelectorAll('button')].find(x => /Buka Undangan/i.test(x.textContent)); if (b) b.click(); return !!b })()` })
await sleep(1500)
await send('Runtime.evaluate', { expression: `document.querySelector('iframe').scrollIntoView({ block: 'center' })` })
await sleep(4000)
const r = await send('Runtime.evaluate', {
  expression: `JSON.stringify((() => { const f = document.querySelector('iframe'); const p = f.parentElement; return { frame: f.getBoundingClientRect(), parent: p.getBoundingClientRect(), style: f.getAttribute('style'), computed: { width: getComputedStyle(f).width, height: getComputedStyle(f).height, transform: getComputedStyle(f).transform } } })())`,
  returnByValue: true,
})
console.log(r.result.result.value)
ws.close()
proc.kill()
process.exit(0)
