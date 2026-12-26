import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { AudioPlayer } from './components/AudioPlayer'
import { Closing } from './components/Closing'
import { Couple } from './components/Couple'
import { Cover } from './components/Cover'
import { Events } from './components/Events'
import { FloatingNav } from './components/FloatingNav'
import { Gallery } from './components/Gallery'
import { Gift } from './components/Gift'
import { Opening } from './components/Opening'
import { SaveTheDate } from './components/SaveTheDate'
import { Story } from './components/Story'
import { wedding } from './data/wedding'
import { useGuestName } from './hooks/useGuestName'

export default function App() {
  const guestName = useGuestName()
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  function open() {
    window.scrollTo({ top: 0 })
    const audio = document.querySelector('audio')
    if (audio) {
      audio.volume = 0.45
      void audio.play().catch(() => {})
    }
    setOpened(true)
  }

  return (
    <>
      {!opened ? <Cover guestName={guestName} onOpen={open} /> : null}

      {opened ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <main id="home">
            <Opening guestName={guestName} />
            <Couple />
            <SaveTheDate />
            <Events />
            <Story />
            <Gallery />
            <Gift />
            <Closing />
          </main>

          <FloatingNav />
        </motion.div>
      ) : null}

      <AudioPlayer src={wedding.audio} autoStart={false} showButton={opened} />
    </>
  )
}
