import { useEffect, useState } from 'react'

/**
 * Load a static JSON file from /data/*.json.
 * No caching of user choices. Tracks when the fetch completed for "Last synced".
 *
 * @param {string} path Absolute public path, e.g. '/data/services.json'
 */
export function useJsonData(path) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(Boolean(path))
  const [lastSynced, setLastSynced] = useState(null)

  useEffect(() => {
    if (!path) {
      setData(null)
      setError(null)
      setLoading(false)
      setLastSynced(null)
      return undefined
    }

    const controller = new AbortController()
    let cancelled = false

    setLoading(true)
    setError(null)

    // Default fetch mode lets the service worker serve cached JSON when offline.
    fetch(path, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Failed to load ${path} (${response.status})`)
        }
        const json = await response.json()
        if (cancelled) return
        setData(json)
        setLastSynced(new Date())
        setLoading(false)
      })
      .catch((err) => {
        if (cancelled || err.name === 'AbortError') return
        setData(null)
        setError(err)
        setLoading(false)
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [path])

  return { data, error, loading, lastSynced }
}
