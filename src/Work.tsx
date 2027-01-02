import { openPanel } from './openPanel'
import { ArrowLeft, ArrowUpRight, Award, GraduationCap, Github } from 'lucide-react'
import { projects } from './portfolio'
import { Manuscript, Soundscape } from './ProjectArt'
import { Reader, Studio } from './ProjectDemo'
import './Work.css'

const designs = {
  'hadith-ai': {
    title:'Arabic', emphasis:'Hadith Assistant', Icon:GraduationCap, Art:Manuscript,
    label:'Graduation project', period:'Sep 2024 – Jun 2025', Demo:Reader,
    summary:projects[0].summary, story:projects[0].description, stack:projects[0].technologies, source:projects[0].github,
  },
  'arabic-asr': {
    title:'Arabic', emphasis:'Speech Recognition', Icon:Award, Art:Soundscape,
    label:'5th place · MTC-AIC2', period:'May – Sep 2024', Demo:Studio,
    summary:projects[1].summary, story:projects[1].description+' I cleaned the transcripts, reduced noise and extracted acoustic features.', stack:projects[1].technologies, source:projects[1].github,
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
        return <a key={id} href={'/projects/'+id+'/'} onClick={openPanel} className="folioCard" data-project={id}>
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
