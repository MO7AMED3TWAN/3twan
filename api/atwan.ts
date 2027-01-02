import { speechPayload } from '../server/speech.js'
import { gemini, Failure, voiceRetrySeconds } from '../server/gemini.js'
import { randomUUID } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { providers, groq } from '../server/chat.js'
import { languageOf } from '../src/conversation.js'
import { transcribe } from '../server/audio.js'
import {
  instructions,
  retrieve,
  routes,
  validationIssue,
} from '../server/knowledge.js'

type Req = IncomingMessage & { body?: unknown }
export default async function handler(req: Req, res: ServerResponse) {
  const id = randomUUID().slice(0, 8)
  res.setHeader('Cache-Control', 'private, no-store')
  res.setHeader('Content-Type', 'application/json')
  function end(status: number, data: object) {
    res.statusCode = status
    res.end(JSON.stringify(data))
  }
  const country = String(req.headers['x-vercel-ip-country'] || '')
  const access = providers(country)
  const { enabled, voiceEnabled, token } = access
  const reason = enabled ? null : 'UNAVAILABLE'
  if (reason)
    console.info(
      JSON.stringify({ event: 'atwan.status', id, reason, method: req.method }),
    )
  if (req.method === 'GET')
    return end(200, {
      enabled,
      chatProvider: enabled ? 'groq' : null,
      voiceEnabled,
      geminiEnabled: voiceEnabled,
      fallbackEnabled: false,
      reason,
      voiceRetry: voiceEnabled ? voiceRetrySeconds() : 0,
    })
  if (req.method !== 'POST') return end(405, { error: 'METHOD' })
  if (
    !req.headers.origin ||
    req.headers.origin !== 'https://' + req.headers.host ||
    !req.headers['content-type']?.startsWith('application/json')
  )
    return end(403, { error: 'ORIGIN' })
  if (!token) return end(503, { error: 'LOCAL_ONLY', reason, id })
  if (Number(req.headers['content-length']) > 1500000)
    return end(413, { error: 'SIZE' })
  const b = req.body
  if (!b || typeof b !== 'object') return end(400, { error: 'INPUT' })
  const {
    question,
    audio,
    history,
    voice,
    consent,
    offeredContact,
    topic: lastTopic,
  } = b as Record<string, unknown>
  if (
    consent !== true ||
    typeof question !== 'string' ||
    question.length > 700 ||
    (!question.trim() && !audio) ||
    !Array.isArray(history) ||
    history.length > 3 ||
    history.some((h) => typeof h !== 'string' || h.length > 1700)
  )
    return end(400, { error: 'INPUT' })
  if (
    audio !== undefined &&
    (typeof audio !== 'string' ||
      question ||
      audio.length > 1400000 ||
      !/^UklGR[A-Za-z0-9+/]+=*$/.test(audio))
  )
    return end(400, { error: 'AUDIO' })

  const wantsVoice = voice === true && voiceEnabled && !voiceRetrySeconds()
  const topic =
    history.length && typeof lastTopic === 'string' && routes.has(lastTopic)
      ? lastTopic
      : ''
  res.setHeader('Content-Type', 'application/x-ndjson')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  try {
    const previous = history.map((h) => h.split(' → ').slice(1).join(' → '))
    const transcript = audio
      ? await transcribe(token, String(audio), id).catch(() => {
          throw new Failure(422, 'TYPE_INSTEAD')
        })
      : ''
    if (audio && !transcript) return end(422, { error: 'UNCLEAR', id })
    const current = question || transcript
    const context = retrieve(current, topic, history[history.length - 1] || '')
    const language = languageOf(current)
    const prompt = instructions(current, language, context)
    let correction = ''
    for (let attempt = 0; attempt < 2; attempt++) {
      const reply = await groq(
        token,
        prompt +
          (correction ? '\nCorrection required: ' + correction + '.' : ''),
        JSON.stringify({
          history,
          answerLanguage: language === 'ar' ? 'Egyptian Arabic' : 'English',
          topic,
          offeredContact: offeredContact === true,
          voiceRequested: wantsVoice,
          question: current,
        }),
        id,
      )
      correction = validationIssue(
        question || transcript,
        {
          answer: reply.answer,
          target: reply.target,
          evidence: reply.evidence,
        },
        previous,
        context,
      )
      if (correction) {
        console.info(
          JSON.stringify({
            event: 'atwan.filter',
            id,
            attempt,
            reason: correction,
          }),
        )
        continue
      }
      res.write(
        JSON.stringify({
          answer: reply.answer,
          target: reply.target,
          transcript,
          id,
        }) + '\n',
      )
      if (voice === true && !res.destroyed) {
        try {
          if (!voiceEnabled) throw new Failure(503, 'VOICE_DISABLED', 60)
          const wait = voiceRetrySeconds()
          if (wait) throw new Failure(429, 'LIMIT', wait)
          const clip = await gemini(
            'voice',
            speechPayload(reply.answer, language),
            id,
          )
          res.write(JSON.stringify(clip) + '\n')
        } catch (e) {
          // The text has already been delivered. Never mark the chat as failed.
          const err = e instanceof Failure ? e : new Failure(502, 'FAILED')
          if (!res.destroyed)
            res.write(
              JSON.stringify({
                id,
                kind: 'voice',
                error: err.status === 429 ? 'LIMIT' : 'UNAVAILABLE',
                retryAfter: err.delay || 12,
              }) + '\n',
            )
        }
      }
      return res.end()
    }
    return end(422, { error: 'UNVERIFIED', id })
  } catch (e) {
    const err = e instanceof Failure ? e : new Failure(502, 'FAILED')
    if (err.message === 'TYPE_INSTEAD')
      return end(422, { error: 'TYPE_INSTEAD', id })
    if (!res.headersSent) {
      res.statusCode = err.status === 429 ? 429 : 502
      if (err.delay) res.setHeader('Retry-After', err.delay)
    }
    res.end(
      JSON.stringify({
        id,
        kind: 'chat',
        error: err.status === 429 ? 'LIMIT' : 'UNAVAILABLE',
        retryAfter: err.delay,
      }) + '\n',
    )
  }
}
