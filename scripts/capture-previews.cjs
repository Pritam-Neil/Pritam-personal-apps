const { chromium } = require('/tmp/preview-tools/node_modules/playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const root = path.resolve('site');
const out = path.join(root, 'assets', 'previews');
fs.mkdirSync(out, { recursive: true });
const server = spawn('python3', ['-m', 'http.server', '4173', '--bind', '127.0.0.1', '--directory', root], { stdio: 'ignore' });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
(async () => {
  let browser;
  try {
    let ready = false;
    for (let i=0; i<40; i++) {
      try { await fetch('http://127.0.0.1:4173/'); ready = true; break; } catch { await sleep(250); }
    }
    if (!ready) throw new Error('Preview server did not start');
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 980 }, deviceScaleFactor: 1 });
    page.setDefaultTimeout(15000);
    const apps = [
      ['agentlab','AgentLab'],['careeros','CareerOS'],['ridepack','Ridepack'],
      ['jarvis','JARVIS'],['wealthpilot','WealthPilot'],['games/pattern','Pattern'],['games/arcade','Playroom Arcade']
    ];
    for (const [route,name] of apps) {
      const response = await page.goto('http://127.0.0.1:4173/'+route+'/', { waitUntil: 'networkidle' });
      if (!response || !response.ok()) throw new Error(name+' preview failed to load');
      await page.evaluate(() => document.fonts.ready);
      await sleep(450);
      const filename = route.replaceAll('/','-')+'.png';
      await page.screenshot({ path: path.join(out, filename), type: 'png', animations: 'disabled' });
      const stat = fs.statSync(path.join(out,filename));
      if (stat.size < 12000) throw new Error(name+' screenshot looks unexpectedly small ('+stat.size+' bytes)');
      console.log(name+': captured '+filename+' ('+stat.size+' bytes)');
    }
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
})().catch(error => { console.error(error); process.exit(1); });
