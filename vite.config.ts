import { writeFileSync } from 'node:fs'
import { speechPayload } from './server/speech.ts'
import { config } from './server/config.ts'
import { execFileSync } from 'node:child_process'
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
        if (process.env.VERCEL_ENV === 'production' && process.env.VERCEL_GIT_COMMIT_MESSAGE?.includes('[record-intro]')) {
          const key = process.env.GEMINI_API_KEY || process.env.Gemini_API_Key
          if (!key) throw Error('Missing voice configuration')
          for (const model of new Set([config.voice,'gemini-3.1-flash-tts-preview','gemini-2.5-flash-preview-tts'])) {
          const legacy = model !== config.voice
          const payload = speechPayload('السلام عليكم، أنا محمد عطوان، مهندس حلول الذكاء الاصطناعي والكلاود في هواوي كلاود. بساعد الشركات تختار الحل المناسب، وبنجرّبه سوا على شغلهم عشان نتأكد من الأداء والتكلفة قبل التنفيذ. تحب تعرف أكتر عن مشاريعي، ولا عندك فكرة حابب نتكلم فيها؟','ar')
          const response = await fetch(legacy ? 'https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent' : config.endpoint, {
            method:'POST', signal:AbortSignal.timeout(60000),
            headers:{'x-goog-api-key':key,'Content-Type':'application/json','Api-Revision':'2026-05-20'},
            body: JSON.stringify(legacy ? {contents:[{parts:[{text:payload.input[0].content[0].annotations[0].style+' Read only this text in Egyptian Arabic: '+payload.input[0].content[0].text}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:'Charon'}}}}} : {model,store:false,...payload})
          })
          if (!response.ok) {
            const err = await response.json() as {error?:{status?:string,message?:string,details?:{violations?:{quotaId:string}[]}[]}}
            console.warn('Voice',model,response.status,err.error?.status,err.error?.message?.replace(/AIza[\w-]+/g,'[hidden]').slice(0,115),err.error?.details?.flatMap(d=>d.violations?.map(v=>v.quotaId)||[]))
            continue
          }
          type Clip = {type:string,data?:string,content?:Clip[]}
          const result = await response.json() as {candidates?:{content:{parts:{inlineData?:{data:string}}[]}}[],steps?:Clip[],outputs?:Clip[]}
          const parts = result.steps?.filter(s=>s.type==='model_output').flatMap(s=>s.content||[]) || result.outputs || []
          const audio = result.candidates?.[0]?.content?.parts[0]?.inlineData?.data || parts.find(p=>p.type==='audio')?.data
          if (!audio || audio.length < 100000 || audio.length > 3000000) throw Error('Invalid intro')
          const chunks = audio.match(/.{1,12000}/g)!
          writeFileSync('dist/intro-count.txt', String(chunks.length))
          chunks.forEach((v,i)=>writeFileSync('dist/intro-'+i+'.txt',v))
          console.log('Recorded',model)
          return
          }
          throw Error('No voice available')
        }
        if (
          process.env.VERCEL_ENV === 'production' &&
          process.env.VERCEL_GIT_COMMIT_MESSAGE?.includes('[call-test]')
        ) {
          try {
            execFileSync(process.execPath, ['call-test.mjs'], {
              stdio: 'inherit',
              timeout: 205000,
            })
          } catch {
            console.warn('atwan.call test unavailable')
          }
        }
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
