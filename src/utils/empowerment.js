/**
 * Categories for the interest picker — taken only from empowerment_resources.json.
 */
export function getInterestCategories(data) {
  return Array.isArray(data?.categories) ? data.categories : []
}

/**
 * Published empowerment resources only.
 */
export function getPublishedResources(data) {
  const resources = Array.isArray(data?.resources) ? data.resources : []
  return resources.filter((resource) => resource.is_published === true)
}

/**
 * Resources shown in Build Your Future.
 * Demo mode also shows unpublished placeholder rows (no separate demo JSON exists).
 */
export function getResourcesForDisplay(data, { demoMode = false } = {}) {
  const resources = Array.isArray(data?.resources) ? data.resources : []
  if (demoMode) return resources
  return resources.filter((resource) => resource.is_published === true)
}

/**
 * Match resources whose category is in the selected interest ids.
 */
export function filterResourcesByInterests(resources, interestIds) {
  if (!Array.isArray(interestIds) || interestIds.length === 0) return []
  const selected = new Set(interestIds)
  return resources.filter((resource) => selected.has(resource.category))
}

export function findCategoryById(categories, id) {
  return categories.find((category) => category.id === id) ?? null
}
