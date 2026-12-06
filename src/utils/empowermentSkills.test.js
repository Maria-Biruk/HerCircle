import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  findSkillCategory,
  findSkillSection,
  getSkillCategories,
  getSkillSections,
} from './empowermentSkills.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const skillsData = JSON.parse(
  readFileSync(join(root, 'data/empowerment_skills.json'), 'utf8'),
)

describe('empowermentSkills', () => {
  it('exposes the three main sections in order', () => {
    expect(getSkillSections(skillsData).map((s) => s.id)).toEqual([
      'vocational',
      'financial_literacy',
      'digital_skills',
    ])
  })

  it('has 6 categories under Vocational & Trade Skills with individual skills', () => {
    const categories = getSkillCategories(skillsData, 'vocational')
    expect(categories).toHaveLength(6)
    for (const category of categories) {
      expect(category.skills.length).toBeGreaterThanOrEqual(4)
    }
    expect(findSkillCategory(skillsData, 'vocational', 'tailoring-fashion')?.title.en).toBe(
      'Tailoring & Fashion',
    )
  })

  it('has 8 categories under Digital Skills with individual skills', () => {
    const categories = getSkillCategories(skillsData, 'digital_skills')
    expect(categories).toHaveLength(8)
    for (const category of categories) {
      expect(category.skills.length).toBeGreaterThanOrEqual(4)
    }
    expect(findSkillCategory(skillsData, 'digital_skills', 'digital-safety')?.title.en).toBe(
      'Digital Safety',
    )
  })

  it('returns null for unknown sections or categories', () => {
    expect(findSkillSection(skillsData, 'unknown')).toBeNull()
    expect(findSkillCategory(skillsData, 'vocational', 'unknown')).toBeNull()
  })
})
