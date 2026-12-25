import { motion } from 'framer-motion'
import {
  CalendarIcon,
  CameraIcon,
  GiftIcon,
  HeartIcon,
  HomeIcon,
  SendIcon,
} from './icons'

const items = [
  { href: '#home', label: 'Awal', Icon: HomeIcon },
  { href: '#couple', label: 'Mempelai', Icon: HeartIcon },
  { href: '#events', label: 'Acara', Icon: CalendarIcon },
  { href: '#gallery', label: 'Galeri', Icon: CameraIcon },
  { href: '#gift', label: 'Hadiah', Icon: GiftIcon },
  { href: '#rsvp', label: 'RSVP', Icon: SendIcon },
]

export function FloatingNav() {
  return (
    <motion.nav
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-sm -translate-x-1/2 pb-[env(safe-area-inset-bottom)]"
      aria-label="Navigasi undangan"
    >
      <div className="flex items-center justify-between gap-0.5 rounded-full border border-cream/35 bg-moss-dark/95 px-1.5 py-1.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.65)] backdrop-blur-md">
        {items.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            className="group flex flex-1 flex-col items-center gap-0.5 rounded-full px-0.5 py-1.5 text-cream transition-colors hover:bg-cream/15 hover:text-cream"
          >
            <Icon className="h-4 w-4" />
            <span className="text-[0.5rem] uppercase tracking-[0.1em]">{label}</span>
          </a>
        ))}
      </div>
    </motion.nav>
  )
}
