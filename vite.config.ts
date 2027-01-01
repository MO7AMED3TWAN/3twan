import { checkAtwan } from './server/check.ts'
import { portfolioSearch } from './seo.ts'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    portfolioSearch(),
    {
      name: 'atwan-smoke',
      apply: 'build',
      async closeBundle() {
        if (
          process.env.VERCEL_ENV === 'production' &&
          process.env.VERCEL_GIT_COMMIT_MESSAGE?.includes('[check-atwan]')
        )
          await checkAtwan()
      },
    },
  ],
  worker: { format: 'es' },
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
