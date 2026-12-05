import { useEffect, useId, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { isPlayableClip } from '../utils/audioClips.js'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const whole = Math.floor(seconds)
  const m = Math.floor(whole / 60)
  const s = whole % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

/**
 * Tap-to-play audio only. Never autoplays.
 * Hidden when clip has no file. App still works if playback fails (transcript).
 */
export function AudioPlayer({ clip }) {
  const { t, language } = useLanguage()
  const audioRef = useRef(null)
  const progressId = useId()
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(
    typeof clip?.duration_seconds === 'number' ? clip.duration_seconds : 0,
  )
  const [failed, setFailed] = useState(false)

  const playable = isPlayableClip(clip)

  useEffect(() => {
    setPlaying(false)
    setCurrentTime(0)
    setFailed(false)
    setDuration(
      typeof clip?.duration_seconds === 'number' ? clip.duration_seconds : 0,
    )
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
  }, [clip?.id, clip?.file, clip?.duration_seconds])

  if (!playable) {
    return null
  }

  const transcript =
    typeof clip.transcript === 'string' && clip.transcript.trim() !== ''
      ? clip.transcript
      : null

  async function togglePlay() {
    const audio = audioRef.current
    if (!audio || failed) return

    try {
      if (audio.paused) {
        await audio.play()
        setPlaying(true)
      } else {
        audio.pause()
        setPlaying(false)
      }
    } catch {
      setFailed(true)
      setPlaying(false)
    }
  }

  function handleSeek(event) {
    const audio = audioRef.current
    if (!audio || !duration) return
    const next = Number(event.target.value)
    audio.currentTime = next
    setCurrentTime(next)
  }

  const playLabel = t('play_audio').text
  const pauseLabel = t('pause_audio').text
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <section
      className="bg-[#FDF7F2] rounded-2xl border border-[#E85D04]/25 p-4 space-y-3"
      aria-label={playLabel}
    >
      <audio
        ref={audioRef}
        src={clip.file}
        preload="metadata"
        onLoadedMetadata={(event) => {
          if (Number.isFinite(event.currentTarget.duration)) {
            setDuration(event.currentTarget.duration)
          }
        }}
        onTimeUpdate={(event) => {
          setCurrentTime(event.currentTarget.currentTime)
        }}
        onEnded={() => {
          setPlaying(false)
          setCurrentTime(0)
        }}
        onError={() => {
          setFailed(true)
          setPlaying(false)
        }}
      />

      <p className="text-[11px] text-[#5C524B]">{t('audio_note').text}</p>

      {failed ? (
        <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-2.5" role="status">
          {t('audio_unavailable').text}
        </p>
      ) : (
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="w-12 h-12 min-h-12 min-w-12 rounded-2xl bg-[#E85D04] text-white flex items-center justify-center shrink-0 shadow-xs active:scale-95"
            onClick={togglePlay}
            aria-label={playing ? pauseLabel : playLabel}
          >
            {playing ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>

          <div className="flex-1 min-w-0 space-y-1.5">
            <label className="sr-only" htmlFor={progressId}>
              {t('audio_progress').text}
            </label>
            <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E85D04] rounded-full transition-[width]"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <input
              id={progressId}
              className="w-full accent-[#E85D04]"
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
              disabled={!duration}
            />
            <div className="flex justify-between text-[10px] text-stone-500 font-semibold" aria-hidden="true">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      )}

      {transcript ? (
        <div className="bg-white rounded-xl p-3 border border-[#F3DFD1]">
          <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-[#E85D04] mb-1.5">
            {t('transcript').text}
          </h3>
          <p
            className="text-xs text-[#5C524B] leading-relaxed whitespace-pre-wrap"
            lang={language === 'am' ? 'am' : undefined}
          >
            {transcript}
          </p>
        </div>
      ) : null}
    </section>
  )
}
