/**
 * Published info cards for a pillar. Does not alter card text.
 *
 * @param {{ cards?: Array<Record<string, unknown>> } | null | undefined} data
 * @param {string} pillar e.g. 'know_your_rights'
 */
export function getPublishedCardsForPillar(data, pillar) {
  const cards = Array.isArray(data?.cards) ? data.cards : []
  return cards.filter(
    (card) => card.pillar === pillar && card.publish === true,
  )
}

/**
 * Find a card by id (published or not — detail route can 404 if missing/unpublished).
 */
export function getCardById(data, cardId) {
  const cards = Array.isArray(data?.cards) ? data.cards : []
  return cards.find((card) => card.id === cardId) ?? null
}

/**
 * Short preview taken from the body text as written (no paraphrase).
 * Cuts at a word boundary when possible.
 */
export function previewFromBody(bodyText, maxLength = 140) {
  const text = typeof bodyText === 'string' ? bodyText.trim() : ''
  if (!text) return ''
  if (text.length <= maxLength) return text

  const slice = text.slice(0, maxLength)
  const lastSpace = slice.lastIndexOf(' ')
  const cut = lastSpace > 40 ? slice.slice(0, lastSpace) : slice
  return `${cut.trim()}…`
}
