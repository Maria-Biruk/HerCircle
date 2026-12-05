/**
 * Resolve bilingual content with English fallback when Amharic is empty.
 * Does not invent or paraphrase content — returns the string as stored in data.
 *
 * @param {string | { en?: string, am?: string } | null | undefined} value
 * @param {'en' | 'am'} lang
 * @returns {{ text: string, usedFallback: boolean }}
 */
export function localize(value, lang) {
  if (value == null) {
    return { text: '', usedFallback: false }
  }

  if (typeof value === 'string') {
    return { text: value, usedFallback: false }
  }

  const en = typeof value.en === 'string' ? value.en : ''
  const am = typeof value.am === 'string' ? value.am.trim() : ''

  if (lang === 'am') {
    if (am !== '') {
      return { text: value.am, usedFallback: false }
    }
    return { text: en, usedFallback: true }
  }

  return { text: en, usedFallback: false }
}

/**
 * Look up a UI string key with Amharic → English fallback.
 *
 * @param {{ en?: Record<string, string>, am?: Record<string, string> } | null | undefined} strings
 * @param {string} key
 * @param {'en' | 'am'} lang
 * @returns {{ text: string, usedFallback: boolean }}
 */
export function t(strings, key, lang) {
  if (!strings) {
    return { text: key, usedFallback: false }
  }

  const en = strings.en?.[key] ?? ''
  const amRaw = strings.am?.[key]
  const am = typeof amRaw === 'string' ? amRaw.trim() : ''

  if (lang === 'am') {
    if (am !== '') {
      return { text: amRaw, usedFallback: false }
    }
    return { text: en || key, usedFallback: true }
  }

  return { text: en || key, usedFallback: false }
}
