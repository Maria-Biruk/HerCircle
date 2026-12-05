/**
 * Find an audio clip for a card in the requested language.
 * A playable clip requires a non-null file path.
 *
 * @param {{ clips?: Array<Record<string, unknown>> } | null | undefined} data
 * @param {string} cardId
 * @param {'en' | 'am'} language
 */
export function findClipForCard(data, cardId, language) {
  const clips = Array.isArray(data?.clips) ? data.clips : []
  return (
    clips.find(
      (clip) => clip.card_id === cardId && clip.language === language,
    ) ?? null
  )
}

/**
 * True when the clip has an audio file the player can load.
 */
export function isPlayableClip(clip) {
  return Boolean(clip && typeof clip.file === 'string' && clip.file.trim() !== '')
}
