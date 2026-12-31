import { ArrowLeft, ArrowUpRight, Award, GraduationCap, Github } from 'lucide-react'
import { projects } from './portfolio'
import { Manuscript, Soundscape } from './ProjectArt'
import { Reader, Studio } from './ProjectDemo'
import './Work.css'

const designs = {
  'hadith-ai': {
    title:'Hadith', emphasis:'Retrieval Assistant', Icon:GraduationCap, Art:Manuscript,
    label:'Graduation project', period:'Sep 2024 – Jun 2025', Demo:Reader,
    summary:'Find authenticated hadiths by meaning and explore their explanations and practical lessons.',
    story:'I led the team building a chatbot that pairs semantic search with a fine-tuned language model. My work spanned dataset preparation, retrieval and generation.',
    stack:['LangChain','Qdrant','Qwen 2.5','Python','Hugging Face','PEFT · LoRA'],
    source:'https://github.com/MO7AMED3TWAN/Protofolio/tree/main/Graduation%20Project%20',
  },
  'arabic-asr': {
    title:'Arabic', emphasis:'Speech Recognition', Icon:Award, Art:Soundscape,
    label:'5th place · MTC-AIC2', period:'May – Sep 2024', Demo:Studio,
    summary:'Transcribe Modern Standard Arabic and Egyptian speech in noisy street conversations and films.',
    story:'I led the team that placed fifth at MTC-AIC2. I built a pipeline to reduce noise, remove silence and extract speech features for a DeepSpeech 2 model that combines CNNs with GRU and LSTM layers.',
    stack:['DeepSpeech 2','CNN','GRU','LSTM','MFCC','Spectrograms'],
    source:projects.find(p=>p.slug==='arabic-asr')!.github,
  },
}
function Cover({id}:{id:keyof typeof designs}) {
  const {Art,Icon,label}=designs[id]
  return <div className="folioCover">
    <Art/>
    <span><Icon/>{label}</span>
  </div>
}
export default function Work({slug}:{slug?:string}) {
  if(slug!=='hadith-ai' && slug!=='arabic-asr')
    return <div className="folioShelf">
      {(Object.keys(designs) as (keyof typeof designs)[]).map(id=>{
        const d=designs[id]
        return <a key={id} href={'#projects/'+id} className="folioCard" data-project={id}>
          <Cover id={id}/>
          <div className="folioCopy">
            <h3>{d.title} <em>{d.emphasis}</em></h3>
            <p>{d.summary}</p>
            <div className="folioMeta"><span>{d.stack.slice(0,3).join('  ·  ')}</span><b>Explore <ArrowUpRight/></b></div>
          </div>
        </a>
      })}
    </div>
  const d=designs[slug]
  return <article className="folioCase" data-project={slug}>
    <nav>
      <a href="#projects"><ArrowLeft/>All projects</a>
      <a href={d.source} target="_blank" rel="noreferrer"><Github/>Project on GitHub<ArrowUpRight/></a>
    </nav>
    <div className="folioSpread">
      <div className="folioStory">
        <div>
        <small>Team leader &nbsp; · &nbsp; {d.period}</small>
        <h3>{d.title} <em>{d.emphasis}</em></h3>
        <p>{d.summary}</p>
        </div>
        <div className="folioRole">
        <p>{d.story}</p>
        <ul>{d.stack.map(t=><li key={t}>{t}</li>)}</ul>
        </div>
      </div>
      <div className="folioConsole">
        <Cover id={slug}/>
        <d.Demo/>
      </div>
    </div>
  </article>
}
