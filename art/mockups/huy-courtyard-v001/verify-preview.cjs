// Local browser verification; no dependencies or network services.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'huy-preview-'));
const browser = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
  '--disable-extensions', '--disable-gpu', '--no-sandbox', 'about:blank'
], { windowsHide: true, stdio: 'ignore' });
let socket;
let browserSocket;
let requestId = 0;
const pending = new Map();
function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    ws.addEventListener('open', () => resolve(ws), { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
}
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++requestId;
    const timeout = setTimeout(() => { pending.delete(id); reject(new Error(`Timeout: ${method}`)); }, 15000);
    pending.set(id, { resolve, reject, timeout });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
async function navigate(url) {
  await send('Page.navigate', { url });
  for (let attempt = 0; attempt < 100; attempt++) {
    const ready = await evaluate('document.documentElement.dataset.ready || ""');
    if (ready === 'error') throw new Error('Image failed to load');
    if (ready === 'true') return;
    await delay(100);
  }
  throw new Error('Preview did not become ready');
}
async function screenshot(filename, clip) {
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, ...(clip ? { clip } : {}) });
  const destination = path.join(__dirname, filename);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, Buffer.from(result.data, 'base64'));
}
(async () => {
  try {
    const portFile = path.join(profile, 'DevToolsActivePort');
    let endpoint;
    for (let i = 0; i < 150; i++) {
      try {
        const candidate = fs.readFileSync(portFile, 'utf8').trim().split(/\r?\n/);
        if (candidate.length === 2 && candidate[1].startsWith('/devtools/')) { endpoint = candidate; break; }
      } catch (error) {
        if (!['ENOENT', 'EBUSY'].includes(error.code)) throw error;
      }
      await delay(100);
    }
    if (!endpoint) throw new Error('Browser debugging endpoint unavailable');
    const [port, browserPath] = endpoint;
    browserSocket = await connect(`ws://127.0.0.1:${port}${browserPath}`);
    const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    socket = await connect(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
    socket.addEventListener('message', event => {
      const message = JSON.parse(event.data);
      const handler = pending.get(message.id);
      if (!handler) return;
      clearTimeout(handler.timeout); pending.delete(message.id);
      if (message.error) handler.reject(new Error(JSON.stringify(message.error)));
      else handler.resolve(message.result);
    });
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1200, deviceScaleFactor: 1, mobile: false });
    const url = pathToFileURL(path.join(__dirname, 'index.html')).href;
    await navigate(url);
    const loaded = await evaluate('[...document.images].map(i => ({w:i.naturalWidth,h:i.naturalHeight,ok:i.complete && i.naturalWidth>0}))');
    assert.equal(loaded.length, 7); assert(loaded.every(i => i.ok));
    const expressions = ['neutral', 'happy', 'laugh', 'surprised', 'sad', 'annoyed'];
    const boxes = [];
    for (const key of expressions) {
      boxes.push(await evaluate(`(() => {
        document.querySelector('[data-pick="${key}"]').click();
        const s=document.querySelector('.sprite.active'), r=s.getBoundingClientRect();
        if(s.dataset.expression!=='${key}' || document.querySelectorAll('.sprite.active').length!==1) throw Error('Wrong expression');
        if(document.querySelectorAll('[data-pick][aria-pressed="true"]').length!==1) throw Error('Button state');
        return [r.x,r.y,r.width,r.height];
      })()`));
    }
    assert(boxes.every(box => JSON.stringify(box) === JSON.stringify(boxes[0])));
    await evaluate(`(() => {
      const t=document.querySelector('#sample-text'); t.value='<b>Thử tiếng Việt: Hưng, Huy.</b>'; t.dispatchEvent(new Event('input'));
      if(document.querySelector('#dialogue-text').textContent!==t.value || document.querySelector('#dialogue-text b')) throw Error('Text rendering');
      const c=document.querySelector('#show-dialogue'); c.click();
      if(!document.querySelector('.dialogue').hidden) throw Error('Dialogue visibility');
      const s=document.querySelector('#scale'); s.value='100'; s.dispatchEvent(new Event('input'));
      const p=document.querySelector('#position'); p.value='60'; p.dispatchEvent(new Event('input'));
      if(document.querySelector('.scene').style.getPropertyValue('--sprite-height')!=='100%') throw Error('Scale control');
      if(document.querySelector('.scene').style.getPropertyValue('--sprite-x')!=='60%') throw Error('Position control');
      document.querySelector('#reset').click();
      if(document.querySelector('.dialogue').hidden || document.querySelector('#dialogue-text').textContent!=='...') throw Error('Reset');
      document.querySelector('#cycle').click();
    })()`);
    await delay(1050);
    assert.equal(await evaluate('document.querySelector(".scene").dataset.expression'), 'happy');
    await evaluate('document.querySelector("#reset").click()');
    await screenshot('archive/checks/preview-controls.png');
    await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false });
    await navigate(`${url}?capture=1`);
    await screenshot('preview-scene.png', { x: 0, y: 0, width: 1600, height: 900, scale: 1 });
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await navigate(url);
    assert(await evaluate('document.documentElement.scrollWidth <= innerWidth'));
    await screenshot('archive/checks/preview-mobile.png');
    fs.writeFileSync(path.join(__dirname, 'verification.json'), JSON.stringify({
      sevenImagesLoaded: true, sixExpressionButtonsPassed: true,
      identicalSpriteElementBounds: true, textInputSafeAndFunctional: true,
      dialogueToggleAndResetPassed: true, sizeAndPositionControlsPassed: true,
      autoCyclePassed: true, mobileHasNoHorizontalOverflow: true,
      note: 'DOM bounds match; individual source PNG pixels may differ outside the face.'
    }, null, 2));
    console.log('PASS: images, six expressions, layout bounds, controls, auto-cycle, mobile; three screenshots saved.');
  } finally {
    if (socket) socket.close();
    if (browserSocket && browserSocket.readyState === WebSocket.OPEN) {
      browserSocket.send(JSON.stringify({id:999999, method:'Browser.close'}));
      await delay(300); browserSocket.close();
    }
    browser.kill();
    // Keep temporary browser profile outside the project; never touch a user profile.
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
