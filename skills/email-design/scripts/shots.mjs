#!/usr/bin/env node
// Captures an email as one image per file: the wide (680 px) and narrow (375 px) renderings side by side, full height.
// Drives the installed Chrome, Chromium or Edge; adds no dependencies. Set CHROME_PATH for an unusual location.
// Usage: node shots.mjs <files.html> [--dark] [--height 1600] [--out dir]

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isMainScript } from './lib/main.mjs';
import { readArgs } from './lib/args.mjs';
import { localImages } from './lib/local-images.mjs';

export const WIDE = 680;
export const NARROW = 375;
const GAP = 24;

export function findChrome(env = process.env, platform = process.platform) {
  if (env.CHROME_PATH) return existsSync(env.CHROME_PATH) ? env.CHROME_PATH : null;
  const candidates = {
    darwin: ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'],
    linux: ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'],
    win32: [
      `${env.PROGRAMFILES || 'C:\\Program Files'}\\Google\\Chrome\\Application\\chrome.exe`,
      `${env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)'}\\Microsoft\\Edge\\Application\\msedge.exe`,
      `${env.LOCALAPPDATA || ''}\\Google\\Chrome\\Application\\chrome.exe`,
    ],
  };
  return (candidates[platform] ?? []).find((p) => existsSync(p)) ?? null;
}

// Both widths live in one page. Frames are used because headless Chrome will not open a window as narrow as a phone.
export function sheet(html, dark) {
  const doc = html.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const frame = (w) => `<iframe width="${w}" srcdoc="${doc}" scrolling="no" style="border:0;width:${w}px;height:100px;flex:none;background:${dark ? '#1e1e1e' : '#fff'}"></iframe>`;
  return `<!doctype html><meta charset="utf-8"><meta name="color-scheme" content="light dark"><style>body{margin:0;padding:${GAP}px;display:flex;gap:${GAP}px;align-items:flex-start;background:#8a8f98}</style>${frame(WIDE)}${frame(NARROW)}<script>
addEventListener('load',()=>{let h=0;for(const f of document.querySelectorAll('iframe')){const d=f.contentDocument;const x=Math.max(d.documentElement.scrollHeight,d.body?d.body.scrollHeight:0);f.style.height=x+'px';h=Math.max(h,x)}
document.documentElement.dataset.height=h;document.documentElement.dataset.overflow=[...document.querySelectorAll('iframe')].map(f=>f.contentDocument.documentElement.scrollWidth-f.clientWidth).join(',')})</script>`;
}

export function run(chrome, args, done, timeoutMs = 25_000) {
  return new Promise((ok, fail) => {
    const child = spawn(chrome, args, { stdio: ['ignore', 'pipe', 'ignore'], detached: process.platform !== 'win32' });
    let out = '';
    const finish = (result, error) => {
      clearInterval(timer);
      try {
        if (process.platform === 'win32') child.kill();
        else process.kill(-child.pid, 'SIGKILL');
      } catch {
        // already closed
      }
      if (error) fail(error);
      else ok(result);
    };
    const started = Date.now();
    const timer = setInterval(() => {
      const result = done(out);
      if (result) finish(result);
      else if (Date.now() - started > timeoutMs) finish(null, new Error('timed out'));
    }, 200);
    child.stdout.on('data', (d) => (out += d));
    child.on('error', (e) => finish(null, e));
  });
}

// The name of each image: that of the file, with its folder in front when several files are called the same.
export function imageName(file, files) {
  const name = (f) => basename(f).replace(/\.html?$/i, '');
  return files.filter((f) => name(f) === name(file)).length > 1 ? `${basename(dirname(resolve(file)))}-${name(file)}` : name(file);
}

const WORKERS = 4;

export async function shoot(files, { dark = false, darkToo = () => false, desktopOnly = () => false, height = null, out = null } = {}) {
  const chrome = findChrome();
  if (!chrome) {
    console.error('No Chrome, Chromium or Edge found (set CHROME_PATH). Open the files by hand at 680 and 375 px, light and dark.');
    return false;
  }
  const work = mkdtempSync(join(tmpdir(), 'email-shots-'));
  let ok = true;
  try {
    const jobs = files.flatMap((file) => (darkToo(file) ? [false, true] : [dark]).map((isDark) => ({ file, isDark })));
    const capture = async ({ file, isDark }, worker) => {
      const page = join(work, `sheet-${worker}.html`);
      writeFileSync(page, sheet(localImages(readFileSync(file, 'utf8'), dirname(file)), isDark));
      const url = pathToFileURL(page).href;
      const common = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', `--user-data-dir=${join(work, `profile-${worker}`)}`, `--blink-settings=preferredColorScheme=${isDark ? 0 : 1}`];
      const target = resolve(join(out ?? dirname(file), `${out ? imageName(file, files) : basename(file).replace(/\.html?$/i, '')}${isDark ? '-dark-system' : ''}.png`));
      mkdirSync(dirname(target), { recursive: true });
      try {
        const width = WIDE + NARROW + GAP * 3;
        let tall = height;
        let overflow = '';
        if (!tall) {
          const dom = await run(chrome, [...common, `--window-size=${width},1200`, '--virtual-time-budget=4000', '--dump-dom', url], (text) => (/data-height="\d+"/.test(text) && text) || null);
          tall = Math.min(12000, Number(dom.match(/data-height="(\d+)"/)[1]) + GAP * 2);
          overflow = dom.match(/data-overflow="([^"]*)"/)?.[1] ?? '';
        }
        rmSync(target, { force: true });
        let last = -1;
        await run(chrome, [...common, `--window-size=${width},${tall}`, '--virtual-time-budget=4000', `--screenshot=${target}`, url], () => {
          const size = existsSync(target) ? statSync(target).size : 0;
          const stable = size > 0 && size === last;
          last = size;
          return stable;
        });
        const [wide, narrow] = overflow.split(',').map(Number);
        const warn = [wide > 0 && `wide overflows by ${wide}px`, narrow > 0 && !desktopOnly(file) && `narrow overflows by ${narrow}px`].filter(Boolean).join(', ');
        console.log(`✓ ${target}${warn ? `  (${warn})` : ''}`);
      } catch (error) {
        ok = false;
        console.error(`✗ ${file}: ${error.message}`);
      }
    };
    await Promise.all(Array.from({ length: Math.min(WORKERS, jobs.length) }, async (_, worker) => {
      while (jobs.length) await capture(jobs.shift(), worker);
    }));
  } finally {
    rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
  return ok;
}

if (isMainScript(import.meta.url)) {
  const { files, flags, values } = readArgs(process.argv.slice(2), ['height', 'out']);
  if (!files.length) {
    console.error('Usage: node shots.mjs <files.html> [--dark] [--height 1600] [--out dir]');
    process.exit(2);
  }
  process.exit((await shoot(files, { dark: flags.has('dark'), height: values.height ? Number(values.height) : null, out: values.out })) ? 0 : 1);
}
