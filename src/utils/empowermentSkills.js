/**
 * Helpers for navigating Build Your Future skill sections, categories, and skills.
 */
export function getSkillSections(data) {
  return Array.isArray(data?.sections) ? data.sections : []
}

export function findSkillSection(data, sectionId) {
  return getSkillSections(data).find((section) => section.id === sectionId) ?? null
}

export function getSkillCategories(data, sectionId) {
  const section = findSkillSection(data, sectionId)
  return Array.isArray(section?.categories) ? section.categories : []
}

export function findSkillCategory(data, sectionId, categoryId) {
  return (
    getSkillCategories(data, sectionId).find(
      (category) => category.id === categoryId,
    ) ?? null
  )
}
