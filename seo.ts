import { alternatives } from './arabicPages.ts'
import { verifySearch } from './verifySearch.ts'
import { origin, pages, profilePage } from './searchPages.ts'
import { createServer, type Plugin } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

export function portfolioSearch(): Plugin {
  return {
    name: 'portfolio-search',
    apply: 'build',
    generateBundle() {
      for (const page of pages) {
        this.emitFile({
          type: 'asset',
          fileName: page.path.slice(1) + 'index.html',
          source: page.html,
        })
      }
      const directory = [
        '# Mohamed Atwan — AI & Cloud Solution Architect',
        '',
        '> Mohamed Atwan (محمد عطوان) works in cloud and AI presales at Huawei Cloud in Cairo, Egypt. His engineering work includes AI agents, Arabic retrieval and speech recognition.',
        '',
        '[Portfolio](' +
          origin +
          '/) · [CV](' +
          origin +
          '/Mohamed_Atwan_Master_CV.pdf)',
        '',
        ...pages.map(
          (p) =>
            '- [' + p.title + '](' + origin + p.path + '): ' + p.description,
        ),
      ]
      this.emitFile({
        type: 'asset',
        fileName: 'llms.txt',
        source: directory.join('\n') + '\n',
      })
      const urls = ['/', ...pages.map((p) => p.path)].map(
        (path) => '<url><loc>' + origin + path + '</loc></url>',
      )
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
          urls.join('\n') +
          '</urlset>',
      })
    },
    writeBundle({ dir }) {
      if (dir) verifySearch(dir, origin)
    },
    async transformIndexHtml(html) {
      const server = await createServer({
        configFile: false,
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true },
      })
      try {
        const { default: App } = await server.ssrLoadModule('/src/App.tsx')
        const home = renderToString(createElement(App)).replace(
          /<link [^>]+>/g,
          '',
        )
        if (!/<h1[ >]/.test(home) || !html.includes('<div id="root"></div>'))
          throw Error('Missing homepage markup')
        // Provide a useful path to the text pages if scripts are unavailable.
        const links = `<noscript><style>.portal,.brainHint,.switch,.actions .primary,#sections,.toolSky,.tracks{display:none!important}*{animation:none!important}</style><nav aria-label="More information" style="padding:1rem;text-align:center;background:#061219;color:#8cebd9"><a href="/skills/">Technical skills</a> · <a href="/projects/">All projects</a> · <a href="/testimonials/">Recommendations</a></nav></noscript>`
        return html
          .replace('<body>', '<body>' + links)
          .replace(
            '</head>',
            alternatives(origin, '/') + profilePage + '</head>',
          )
          .replace(
            '<div id="root"></div>',
            () => '<div id="root">' + home + '</div>',
          )
      } finally {
        await server.close()
      }
    },
  }
}
