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
 * Shows transcript even when the audio file is missing so content still works.
 */
export function AudioPlayer({ clip, durationLabel = null }) {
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
  const transcript =
    typeof clip?.transcript === 'string' && clip.transcript.trim() !== ''
      ? clip.transcript
      : null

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

  if (!clip || (!playable && !transcript)) {
    return null
  }

  async function togglePlay() {
    const audio = audioRef.current
    if (!audio || failed || !playable) return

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
  const displayDuration =
    durationLabel ||
    (duration > 0 ? formatTime(duration) : null)

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <section
      className="bg-[#FDF7F2] rounded-2xl p-4 border border-[#E85D04]/25 space-y-3"
      aria-label={t('listen_audio').text}
    >
      {playable ? (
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
      ) : null}

      {playable ? (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            disabled={failed}
            aria-label={playing ? pauseLabel : playLabel}
            className="w-12 h-12 rounded-2xl bg-[#E85D04] text-[#1F1F1F] flex items-center justify-center shrink-0 shadow-xs active:scale-95 disabled:opacity-50"
          >
            {playing ? (
              <Pause className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
            )}
          </button>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-extrabold text-[#1F1F1F]">
              {t('listen_audio').text}
            </div>
            <div className="text-[11px] text-[#5C524B]">
              {failed
                ? t('audio_unavailable').text
                : displayDuration
                  ? t('audio_tap_play').text.replace('{duration}', displayDuration)
                  : t('audio_note').text}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-[#5C524B]">{t('audio_unavailable').text}</p>
      )}

      {playable && !failed ? (
        <div className="space-y-1.5">
          <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#E85D04] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <label className="sr-only" htmlFor={progressId}>
            {t('audio_progress').text}
          </label>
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
          <div className="flex justify-between text-[10px] text-[#5C524B]" aria-hidden="true">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      ) : null}

      {transcript ? (
        <div className="bg-white rounded-xl p-3 border border-[#F3DFD1] text-xs text-[#5C524B] leading-relaxed">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#9A3412] mb-1">
            {t('transcript').text}
          </div>
          <p lang={language === 'am' ? 'am' : undefined}>{transcript}</p>
        </div>
      ) : null}
    </section>
  )
}
