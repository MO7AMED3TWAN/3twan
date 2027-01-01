// Opt-in only. Exercise the public deployment before promotion with synthetic microphone input.
// Install test-only dependencies outside the app; never pass production credentials to Chromium.
import { mkdtempSync, rmSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
if (!process.env.CALL_RUNNER) {
  const dir = mkdtempSync(join(tmpdir(), 'atwan-call-'))
  try {
    const env = {
      PATH: process.env.PATH,
      VERCEL: process.env.VERCEL,
      HOME: dir,
      TMPDIR: dir,
      CALL_RUNNER: '1',
    }
    copyFileSync(new URL(import.meta.url), join(dir, 'call-test.mjs'))
    execFileSync(
      'npm',
      [
        'install',
        '--no-fund',
        '--no-audit',
        '--ignore-scripts',
        '--fetch-retries=1',
        'playwright-core@1.66.1',
        '@sparticuz/chromium@158.0.1',
      ],
      { cwd: dir, env, timeout: 65000 },
    )
    execFileSync(process.execPath, ['call-test.mjs'], {
      cwd: dir,
      env,
      timeout: 130000,
      stdio: 'inherit',
    })
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
} else {
  const { chromium } = await import('playwright-core')
  const { default: binary } = await import('@sparticuz/chromium')
  for (const mobile of [false, true]) {
    let browser
    try {
      browser = await chromium.launch({
        executablePath: await binary.executablePath(),
        args: [
          ...binary.args.filter(
            (flag) =>
              !/disable-web-security|disable-site-isolation|allow-running-insecure-content/.test(
                flag,
              ),
          ),
          '--disable-webgl',
        ],
      })
      const p = await browser.newPage({
        viewport: mobile
          ? { width: 390, height: 844 }
          : { width: 1440, height: 900 },
        isMobile: mobile,
        hasTouch: mobile,
      })
      p.setDefaultTimeout(12000)
      await p.route('**/*', (r) =>
        new URL(r.request().url()).hostname === 'www.3twan.com'
          ? r.continue()
          : r.abort(),
      )
      await p.addInitScript(() => {
        const mark = () => performance.now()
        const m = (window.metrics = {})
        // Use the greeting's first phrase as a repeatable, short Arabic test utterance.
        navigator.mediaDevices.getUserMedia = async () => {
          const ctx = new AudioContext()
          await ctx.resume()
          const buffer = await ctx.decodeAudioData(
            await (await fetch('/atwan-eg.mp3')).arrayBuffer(),
          )
          const source = ctx.createBufferSource(),
            dest = ctx.createMediaStreamDestination()
          source.buffer = buffer
          source.connect(dest)
          source.start(ctx.currentTime + 0.4, 0, 0.84)
          m.end = mark() + 1120
          return dest.stream
        }
        const raw = window.fetch
        window.fetch = async (...args) => {
          const post = args[0] === '/api/atwan' && args[1]?.method === 'POST'
          if (post) m.upload = mark()
          const res = await raw(...args)
          if (post) m.http = res.status
          return res
        }
        document.addEventListener(
          'playing',
          (e) => {
            if (m.upload && e.target instanceof HTMLAudioElement)
              m.play = mark()
          },
          true,
        )
        const original = HTMLMediaElement.prototype.play
        HTMLMediaElement.prototype.play = function () {
          if (m.upload)
            this.addEventListener('playing', () => (m.play = mark()), {
              once: true,
            })
          return original.call(this)
        }
        new MutationObserver(() => {
          if (!m.text && document.querySelector('.atReply')) m.text = mark()
        }).observe(document, { subtree: true, childList: true })
      })
      await p.goto('https://www.3twan.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 22000,
      })
      await p.locator('.actions .primary').click()
      await p.locator('.atConsent input').waitFor()
      await p.waitForTimeout(500)
      await p.locator('.atConsent input').evaluate((el) => el.click())
      await p.locator('[aria-label="Speak"]').evaluate((el) => el.click())
      await p
        .waitForFunction(
          () => window.metrics.play || document.querySelector('.atNotice'),
          undefined,
          { timeout: 35000 },
        )
        .catch(() => {})
      const metrics = await p.evaluate(() => {
        const { end, upload, http, text, play } = window.metrics
        const ms = (t) => (t && end ? Math.round(t - end) : null)
        return {
          http,
          upload: ms(upload),
          text: ms(text),
          play: ms(play),
          notice: document
            .querySelector('.atNotice')
            ?.textContent?.slice(0, 100),
          reply: document.querySelector('.atReply')?.textContent?.slice(0, 90),
        }
      })
      console.log(
        'atwan.call',
        mobile ? 'mobile' : 'desktop',
        JSON.stringify(metrics),
      )
    } catch (e) {
      console.log(
        'atwan.call',
        mobile ? 'mobile' : 'desktop',
        String(e)
          .split('\n')
          .filter((l) => !l.includes('launching>'))
          .join(' ')
          .slice(0, 620),
      )
    } finally {
      await browser?.close()
    }
  }
}
