import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { MusicIcon, MusicOffIcon } from './icons'

export function AudioPlayer({ src, autoStart, showButton = true }: { src: string; autoStart: boolean; showButton?: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.volume = 0.45
  }, [])

  useEffect(() => {
    if (!autoStart) return
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.45
    const attempt = audio.play()
    if (attempt) attempt.catch(() => setPlaying(false))
  }, [autoStart])

  function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      void audio.play().catch(() => setAvailable(false))
    } else {
      audio.pause()
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setAvailable(false)}
      />
      {available && showButton ? (
        <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        onClick={toggle}
        aria-label={playing ? 'Matikan musik' : 'Nyalakan musik'}
        className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-moss-dark/70 text-cream shadow-lg backdrop-blur-md transition-colors hover:bg-moss-dark"
      >
        {playing ? (
          <MusicIcon className="h-4 w-4 animate-[spin_6s_linear_infinite]" />
        ) : (
          <MusicOffIcon className="h-4 w-4 opacity-70" />
        )}
      </motion.button>
      ) : null}
    </>
  )
}
