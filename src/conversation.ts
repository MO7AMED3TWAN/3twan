export type Language = 'ar' | 'en'
function normalize(input: string) {
  return input
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\u064b-\u065fـ]/g, '')
    .replace(/[?؟!.,،;:…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
export function languageOf(input: string, previous: Language = 'en'): Language {
  const s = normalize(input)
  if (
    /^(?:english(?: please)?$|بالانجليزي|انجليزي)|(?:reply|answer|speak|switch|respond|continue) (?:to |in )?english|(?:رد|جاوب|كلمني|اتكلم).*انجليزي/.test(
      s,
    )
  )
    return 'en'
  if (
    /^(?:arabic(?: please)?$|بالعربي|عربي)|(?:reply|answer|speak|switch|respond|continue) (?:to |in )?(?:egyptian )?arabic/.test(
      s,
    )
  )
    return 'ar'
  const arabic = s.match(/\p{Script=Arabic}+/gu)?.length || 0
  const english = s.match(/[a-z]+/g)?.length || 0
  if (
    arabic &&
    english &&
    /\b(what|where|can you|tell me|how|who|do you|are you|could you)\b/.test(
      s,
    ) &&
    english > arabic
  )
    return 'en'
  return arabic ? 'ar' : english ? 'en' : previous
}
