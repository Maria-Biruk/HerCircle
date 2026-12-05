/**
 * Safety-critical: tap-to-call is allowed only when ALL four conditions are true.
 * No exceptions. Confirming an organization exists does not confirm its number.
 *
 * @param {{ status?: string, phone?: string | null, is_published?: boolean, verification?: { contact_verified?: boolean } } | null | undefined} record
 * @returns {boolean}
 */
export function canShowCallButton(record) {
  if (!record || typeof record !== 'object') {
    return false
  }

  const statusVerified = record.status === 'verified'
  const contactVerified = record.verification?.contact_verified === true
  const phonePresent = record.phone !== null && record.phone !== undefined && String(record.phone).trim() !== ''
  const isPublished = record.is_published === true

  return statusVerified && contactVerified && phonePresent && isPublished
}
