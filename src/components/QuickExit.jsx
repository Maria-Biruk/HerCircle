import './QuickExit.css'

const OFFLINE_NEUTRAL_PATH = '/neutral.html'

/**
 * Quick Exit: location.replace so Back does not return to the app.
 * Never describe this as deleting browser history.
 * When offline, use the cached local neutral page (external sites are unreachable).
 */
export function QuickExit({
  neutralUrl,
  label = 'Quick Exit',
  note = 'Quick Exit leaves this page. It does not erase your browser history.',
}) {
  function handleExit() {
    const offline =
      typeof navigator !== 'undefined' && navigator.onLine === false

    if (offline) {
      window.location.replace(OFFLINE_NEUTRAL_PATH)
      return
    }

    if (neutralUrl) {
      window.location.replace(neutralUrl)
      return
    }

    window.location.replace(OFFLINE_NEUTRAL_PATH)
  }

  return (
    <div className="quick-exit">
      <button
        type="button"
        className="quick-exit__button"
        onClick={handleExit}
        aria-label={label}
        title={note}
      >
        {label}
      </button>
    </div>
  )
}
