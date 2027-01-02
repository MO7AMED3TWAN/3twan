# Mohamed Atwan · AI & Cloud Solution Architect

[Portfolio](https://www.3twan.com/) · [محمد عطوان بالعربية](https://www.3twan.com/ar/) · [Experience at Huawei Cloud](https://www.3twan.com/experience/)

This repository powers my personal site. I write about building and evaluating AI agents, Arabic speech recognition and retrieval systems. The site pairs an interactive React homepage with standalone articles and project pages that work without JavaScript.

## Selected work

| Topic | English | العربية |
| --- | --- | --- |
| Speech recognition | [Noisy Egyptian dialogue at MTC-AIC2](https://www.3twan.com/projects/arabic-asr/) | [تحويل حوار الأفلام المصرية إلى نص](https://www.3twan.com/ar/projects/arabic-asr/) |
| Retrieval | [Arabic Hadith Assistant with RAG](https://www.3twan.com/projects/hadith-ai/) | [البحث الدلالي في الحديث النبوي](https://www.3twan.com/ar/projects/hadith-ai/) |
| AI agents | [When should a chatbot become an AI agent?](https://www.3twan.com/blog/agentic-ai/) | [كيف تختار بين روبوت محادثة ووكيل ذكاء اصطناعي؟](https://www.3twan.com/ar/blog/agentic-ai/) |

## Run locally

Use Node.js 24 and npm. The static build needs no service credentials.

```sh
npm ci
npm run lint
npm run build
npm run preview
```

Use `npm run dev` for the interactive homepage. Use the production build and preview commands above to inspect the static pages. The browser assistant needs the separate Vercel function at `/api/atwan`.

## Publishing an article

1. Add the English article to `src/articles.ts`. Its slug determines the public URL.
2. For an Arabic edition, add an entry in `arabicPages.ts` with the corresponding English path. Keep both URLs directly accessible and check the language switch in both directions.
3. Run the build. The search plugin prerenders the homepage, writes the static pages, sitemap and text directory, then checks metadata, authorship, links and language pairs in the generated files.
4. For a new route family, check `vercel.json` so alternate paths redirect to the canonical trailing-slash URL without redirecting the API.
