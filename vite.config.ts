import {writeFileSync} from 'node:fs'
import {apiKey} from './server/gemini.ts'
import {config} from './server/config.ts'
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
        if(process.env.VERCEL_ENV==='production' && process.env.VERCEL_GIT_COMMIT_MESSAGE?.includes('[record-intro]') && apiKey){
          const res=await fetch(config.endpoint,{method:'POST',signal:AbortSignal.timeout(55000),headers:{'x-goog-api-key':apiKey,'Content-Type':'application/json','Api-Revision':'2026-05-20'},body:JSON.stringify({
           model:config.voice,store:false,
           input:[{type:'user_input',content:[{type:'text',text:'السلام عليكم، أنا محمد عَطْوان، مهندس ذكاء اصطناعي. في هواوي كلاود بساعد الشركات تصمّم وتختبر حلول الذكاء الاصطناعي. ببني مساعدين يجاوبوا من مستنداتك، وبطوّر أنظمة بتفهم الكلام المصري حتى وسط الدوشة. كيف بقدر أساعدك اليوم؟',annotations:[{type:'speech_metadata',style:'Warm, confident young Egyptian male engineer speaking naturally to one person in conversational Egyptian Arabic, Cairo accent. Friendly, brisk and clear. No background sound.'}]}]}],
           response_format:{type:'audio'},generation_config:{speech_config:[{voice:config.speaker}]}
          })})
          const body=await res.json() as {steps?:{type:string,content?:{type:string,data?:string}[]}[],error?:{status?:string}}
          const wav=body.steps?.find((x:{type:string})=>x.type==='model_output')?.content?.find((x:{type:string})=>x.type==='audio')?.data
          if(!wav?.startsWith('UklGR'))throw new Error('Intro generation failed '+res.status+' '+body.error?.status)
          writeFileSync('dist/atwan-intro.wav',Buffer.from(wav,'base64'))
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
