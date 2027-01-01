// Server-only. Use Vercel environment overrides, then redeploy.
export const config = {
  chat: process.env.GEMINI_CHAT_MODEL || 'gemini-3.1-flash-lite',
  voice: process.env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-tts',
  speaker: process.env.GEMINI_VOICE || 'Charon',
  rpm: Math.min(60, Math.max(1, Number(process.env.GEMINI_RPM) || 4)),
  timeout: 12500,
  endpoint: 'https://generativelanguage.googleapis.com/v1beta/interactions',
}
// https://ai.google.dev/gemini-api/docs/available-regions and Gemini API Terms.
// Fail closed for unknown locations.
const supported = new Set(
  'AD AE AI AL AM AO AQ AR AS AT AU AW AX AZ BB BD BE BF BG BH BI BJ BM BN BO BQ BR BT BW BZ CA CC CF CH CK CL CM CO CR CW CX DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GN GQ GR GT GU GW GY HN HR HT HU ID IE IL IM IN IO IQ IS IT JE JM JO JP KE KG KH KI KM KR KW KY KZ LA LB LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MN MP MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PG PH PK PL PN PR PS PT PW PY QA RE RO RS RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS SV SY SZ TD TG TH TJ TK TL TM TN TO TR TV TW TZ UA UG US UY UZ VA VE VG VI VN VU WS XK YE ZA ZM ZW AG BS BA CV CI CZ CD GM HM CY CG BL SH KN LC PM VC ST GS TT TC UM WF'.split(
    ' ',
  ),
)
const paidOnly = new Set(
  'AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH AX GF GP MQ RE YT MF'.split(
    ' ',
  ),
)
export function regionBlock(country: string) {
  if (!country) return 'UNKNOWN_LOCATION'
  if (!supported.has(country)) return 'UNSUPPORTED_REGION'
  if (paidOnly.has(country) && process.env.GEMINI_TIER !== 'paid')
    return 'PAID_REGION'
  return null
}

// Groq Free. Set GROQ_API_KEY server-side, then redeploy.
export const fallback = {
  enabled: process.env.ATWAN_FALLBACK !== 'off',
  model: process.env.ATWAN_FALLBACK_MODEL || 'openai/gpt-oss-120b',
  endpoint: 'https://api.groq.com/openai/v1/chat/completions',
  timeout: 10500,
}

export const backupAudio = {
  stt: process.env.GROQ_STT_MODEL || 'whisper-large-v3-turbo',
  ar: {
    model: process.env.GROQ_AR_TTS_MODEL || 'canopylabs/orpheus-arabic-saudi',
    voice: process.env.GROQ_AR_VOICE || 'fahad',
  },
  en: {
    model: process.env.GROQ_EN_TTS_MODEL || 'canopylabs/orpheus-v1-english',
    voice: process.env.GROQ_EN_VOICE || 'daniel',
  },
}
