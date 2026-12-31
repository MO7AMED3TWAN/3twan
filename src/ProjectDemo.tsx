import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Upload, AudioLines, BookOpen } from 'lucide-react'

// Public endpoint URLs only. Credentials and model calls belong on the API server.
// Hadith POST JSON {question} -> {answer}. Speech POST multipart audio -> {transcript}.
const hadithUrl = import.meta.env.VITE_HADITH_API_URL
const speechUrl = import.meta.env.VITE_ASR_API_URL

function useInference() {
  const request = useRef<AbortController | null>(null)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState('')
  const [error, setError] = useState('')
  useEffect(() => () => {
    request.current?.abort()
    request.current = null
  }, [])
  function reset() {
    request.current?.abort()
    request.current = null
    setResult('')
    setBusy(false)
    setError('')
  }
  async function submit(input: string | File) {
    reset()
    const controller = new AbortController()
    request.current = controller
    setBusy(true)
    const timeout = window.setTimeout(() => controller.abort(), 90000)
    try {
      const speech = typeof input !== 'string'
      const body = new FormData()
      if (speech) body.append('audio',input)
      const res = await fetch(speech ? speechUrl : hadithUrl, {
        method:'POST', signal:controller.signal, credentials:'omit',
        headers:speech ? {} : {'Content-Type':'application/json'},
        body:speech ? body : JSON.stringify({question:input}),
      })
      if (!res.ok) throw Error()
      const data = await res.json()
      const text = speech ? data.transcript : data.answer
      if (typeof text !== 'string' || !text.trim()) throw Error()
      if (request.current === controller) setResult(text)
    } catch {
      if (request.current === controller)
        setError('No response from the project. Please try again.')
    } finally {
      clearTimeout(timeout)
      if (request.current === controller) setBusy(false)
    }
  }
  return {busy, submit, reset, feedback:<div role="status">
    {error && <p>{error}</p>}
    {result && <p dir="auto" className="folioOutput">{result}</p>}
  </div>}
}

const steps = [
  ['Prepare','Build the collection','I curated and cleaned a collection of authenticated hadiths for retrieval and model training.'],
  ['Retrieve','Find a passage by meaning','I optimized embeddings for semantic search. LangChain coordinates retrieval from Qdrant so a question can match a passage even when the wording differs.'],
  ['Explain','Generate an explanation','I fine-tuned Qwen 2.5 (1.5B) with LoRA to generate explanations and practical lessons using the retrieved context.'],
]
export function Reader() {
  const [chapter,setChapter] = useState(0)
  const [question,setQuestion] = useState('')
  const api = useInference()
  return <section className="folioDemo">
    <h4><BookOpen/> Inside the assistant</h4>
    <div className="folioSteps">
      {steps.map(([name],i)=><button key={name} aria-pressed={i===chapter} onClick={()=>setChapter(i)}>
        <span>0{i+1}</span> {name}
      </button>)}
    </div>
    <div aria-live="polite">
      <strong>{steps[chapter][1]}</strong>
      <p>{steps[chapter][2]}</p>
    </div>
    {hadithUrl ? <form onSubmit={e=>{e.preventDefault();if(question.trim())void api.submit(question.trim())}}>
      <label>Ask the assistant
        <textarea required maxLength={700} dir="auto" value={question} disabled={api.busy}
          onChange={e=>{setQuestion(e.target.value);api.reset()}}/>
      </label>
      <button className="folioRun" disabled={api.busy||!question.trim()}>{api.busy?'Retrieving…':'Send question'} <ArrowRight/></button>
      {api.feedback}
    </form> : <p className="folioNote">Interactive walkthrough · Live questions coming soon</p>}
  </section>
}

async function peaks(file: File) {
  const ctx = new AudioContext()
  try {
    const buffer = await ctx.decodeAudioData(await file.arrayBuffer())
    const samples = buffer.getChannelData(0)
    return Array.from({length:112},(_,i)=>{
      let peak=0
      for(let j=Math.floor(i*samples.length/112);j<(i+1)*samples.length/112;j++)
        peak=Math.max(peak,Math.abs(samples[j]))
      return Math.max(.025,peak)
    })
  } finally { void ctx.close() }
}
export function Studio() {
  const [file,setFile] = useState<File>()
  const [url,setUrl] = useState('')
  const [wave,setWave] = useState<number[]>([])
  const [error,setError] = useState('')
  const [fraction,setFraction] = useState(0)
  const api = useInference()
  useEffect(()=>{
    if(!file) return
    const src = URL.createObjectURL(file)
    let current=true
    peaks(file).then(values=>{
      if(current){setWave(values);setUrl(src)}
    }).catch(()=>{if(current)setError('Could not decode this recording. Try another WAV or MP3.')})
    return ()=>{current=false;URL.revokeObjectURL(src)}
  },[file])
  function choose(f:File) {
    api.reset()
    setFraction(0)
    setWave([])
    setUrl('')
    const valid = f.size>0 && f.size<=10*1024*1024 && /\.(wav|mp3)$/i.test(f.name)
    setFile(valid?f:undefined)
    setError(valid?'':'Select a WAV or MP3 up to 10 MB.')
  }
  return <section className="folioDemo">
    <h4><AudioLines/> Audio studio</h4>
    <label className="folioUpload">
      <Upload/>{file ? file.name : 'Choose a speech recording'}
      <span>{file ? 'Change file' : 'WAV or MP3 · Up to 10 MB'}</span>
      <input type="file" accept=".wav,.mp3" aria-label="Choose audio" onChange={e=>{
        const f=e.target.files?.[0]
        if(f)choose(f)
        e.target.value=''
      }}/>
    </label>
    {error ? <p role="alert">{error}</p> : file && !url && <p role="status">Reading audio…</p>}
    {url && file && <>
      <svg viewBox="0 0 448 76" width="100%" aria-hidden="true">
        {wave.map((v,i)=><rect key={i} x={4*i} y={38-36*v} width="2.7" rx="1" height={72*v}
          fill={i/wave.length<fraction?'var(--accent)':'var(--jade)'}/>)}
      </svg>
      <audio controls src={url} aria-label="Recording preview" onTimeUpdate={e=>{
        const a=e.currentTarget
        setFraction(a.currentTime/a.duration || 0)
      }}/>
      {speechUrl && <button className="folioRun" disabled={api.busy} onClick={()=>void api.submit(file)}>
        {api.busy?'Transcribing…':'Upload and transcribe'} <ArrowRight/>
      </button>}
      {api.feedback}
    </>}
    <p className="folioNote">{speechUrl ? 'Preview locally. Only “Upload and transcribe” sends audio to the speech service.' : 'Preview the waveform and play audio on this device. No upload. Transcription coming soon.'}</p>
  </section>
}
