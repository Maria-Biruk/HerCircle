import { describe, expect, it } from 'vitest'
import { canShowCallButton } from './canShowCallButton.js'

const valid = {
  status: 'verified',
  phone: '7711',
  is_published: true,
  verification: { contact_verified: true },
}

describe('canShowCallButton', () => {
  it('returns true only when all four conditions pass', () => {
    expect(canShowCallButton(valid)).toBe(true)
  })

  it('returns false when status is not verified', () => {
    expect(canShowCallButton({ ...valid, status: 'unverified' })).toBe(false)
    expect(canShowCallButton({ ...valid, status: 'demo' })).toBe(false)
    expect(canShowCallButton({ ...valid, status: 'verified ' })).toBe(false)
  })

  it('returns false when contact is not verified', () => {
    expect(
      canShowCallButton({
        ...valid,
        verification: { contact_verified: false },
      }),
    ).toBe(false)
    expect(canShowCallButton({ ...valid, verification: {} })).toBe(false)
    expect(canShowCallButton({ ...valid, verification: undefined })).toBe(false)
  })

  it('returns false when phone is null, undefined, or blank', () => {
    expect(canShowCallButton({ ...valid, phone: null })).toBe(false)
    expect(canShowCallButton({ ...valid, phone: undefined })).toBe(false)
    expect(canShowCallButton({ ...valid, phone: '' })).toBe(false)
    expect(canShowCallButton({ ...valid, phone: '   ' })).toBe(false)
  })

  it('returns false when is_published is not true', () => {
    expect(canShowCallButton({ ...valid, is_published: false })).toBe(false)
    expect(canShowCallButton({ ...valid, is_published: undefined })).toBe(false)
  })

  it('returns false for null or non-object input', () => {
    expect(canShowCallButton(null)).toBe(false)
    expect(canShowCallButton(undefined)).toBe(false)
    expect(canShowCallButton('verified')).toBe(false)
  })

  it('requires every condition together (pairwise failures)', () => {
    expect(
      canShowCallButton({
        status: 'verified',
        phone: '7711',
        is_published: true,
        verification: { contact_verified: false },
      }),
    ).toBe(false)
    expect(
      canShowCallButton({
        status: 'unverified',
        phone: '7711',
        is_published: true,
        verification: { contact_verified: true },
      }),
    ).toBe(false)
  })
})
