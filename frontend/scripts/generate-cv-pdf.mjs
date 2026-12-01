/**
 * Generates public/Kelvin-Leonard-Mikida-CV.pdf from the print-optimised /cv page.
 *
 * Usage:  npm run build && npm run cv:pdf
 * Needs Chrome or Edge installed (override with CHROME_PATH=...).
 */
import { spawn, execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const output = path.join(root, 'public', 'Kelvin-Leonard-Mikida-CV.pdf')
const port = 4179

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const browser = candidates.find((candidate) => existsSync(candidate))
if (!browser) {
  console.error('No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser.')
  process.exit(1)
}

if (!existsSync(path.join(root, 'dist', 'index.html'))) {
  console.error('dist/ not found. Run `npm run build` first.')
  process.exit(1)
}

const preview = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(port), '--strictPort'], {
  cwd: root,
  stdio: 'ignore',
})

const waitForServer = async () => {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://localhost:${port}/cv`)
      if (res.ok) return
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('Preview server did not start')
}

try {
  await waitForServer()
  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-pdf-header-footer',
      '--virtual-time-budget=10000',
      `--print-to-pdf=${output}`,
      `http://localhost:${port}/cv`,
    ],
    { stdio: 'inherit' },
  )
  console.log(`CV written to ${path.relative(root, output)}`)
} finally {
  preview.kill()
}
