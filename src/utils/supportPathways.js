import { localize } from './localize.js'
import { localizeKeyPoints } from './infoCards.js'

export function getPathways(data) {
  return Array.isArray(data?.pathways) ? data.pathways : []
}

export function getPathwayById(data, id) {
  return getPathways(data).find((p) => p.id === id) ?? null
}

export function localizePathway(pathway, language) {
  if (!pathway) return null
  return {
    id: pathway.id,
    icon: pathway.icon,
    status: pathway.status,
    directoryCategory: pathway.directory_category ?? null,
    directoryPath: pathway.directory_path ?? null,
    title: localize(pathway.title, language).text,
    tagline: localize(pathway.tagline, language).text,
    whatItMeans: localize(pathway.what_it_means, language).text,
    whatTheyHelpWith: localizeKeyPoints(pathway.what_they_help_with, language),
    whatToExpect: localize(pathway.what_to_expect, language).text,
    whoProvides: localize(pathway.who_provides, language).text,
    pepCallout: pathway.pep_callout
      ? localize(pathway.pep_callout, language).text
      : null,
  }
}
