import { motion } from 'framer-motion'
import { wedding } from '../data/wedding'
import { FloralMotif } from './FloralMotif'
import { ease, Ornament } from './Section'

export function Cover({ guestName, onOpen }: { guestName: string; onOpen: () => void }) {
  const { groom, bride, openingPhoto, openingBgPhoto, dateLabel } = wedding

  return (
    <section
      id="home"
      className="grain relative flex h-[100svh] items-center justify-center overflow-hidden bg-cream px-6 py-8 text-ink"
    >
      <img
        src={openingBgPhoto}
        alt=""
        aria-hidden
        className="photo-tone pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-[50%_35%] opacity-20 blur-3xl"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-cream/90 via-cream/80 to-sand/90" />
      <FloralMotif className="text-gold opacity-[0.08]" />
      <div className="pointer-events-none absolute inset-3 border border-gold/35 sm:inset-5" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="eyebrow text-gold"
        >
          Save The Date
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="mt-4 font-serif text-[clamp(2.3rem,10.5vw,3.75rem)] leading-none font-light tracking-tight whitespace-nowrap text-ink"
        >
          {groom.shortName}
          <span className="mx-1.5 inline-block align-baseline text-[0.82em] text-gold italic sm:mx-2">
            &amp;
          </span>
          {bride.shortName}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.65, ease }}
          className="relative mt-5 h-44 w-44 shrink-0 sm:mt-6 sm:h-60 sm:w-60"
        >
          <span className="absolute -inset-3 rounded-full border border-gold/45" />
          <span className="absolute -inset-1 rounded-full border border-gold/25" />
          <img
            src={openingPhoto}
            alt={`${groom.shortName} & ${bride.shortName}`}
            className="photo-tone relative h-full w-full rounded-full border-[3px] border-cream object-cover shadow-[0_18px_45px_-18px_rgba(44,42,38,0.55)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease }}
          className="mt-5 w-full"
        >
          <Ornament />
          <p className="mt-4 text-xs uppercase tracking-[0.28em] text-ink/85">Kepada</p>
          <p className="mt-1 font-serif text-2xl leading-snug text-ink sm:text-3xl">
            Yth. {guestName}
          </p>
          <p className="mx-auto mt-2 max-w-xs text-[0.7rem] leading-relaxed text-ink/85">
            Mohon maaf apabila ada kesalahan penulisan nama dan gelar.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onOpen}
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-moss px-9 py-3 text-[0.68rem] uppercase tracking-[0.3em] text-cream shadow-[0_14px_30px_-14px_rgba(49,59,46,0.8)] transition-colors hover:bg-moss-dark"
        >
          Buka Undangan
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.15, ease }}
          className="mt-4 flex items-center gap-3 text-ink/85"
        >
          <span className="h-px w-8 bg-ink/35" />
          <p className="text-[0.65rem] uppercase tracking-[0.24em]">{dateLabel}</p>
          <span className="h-px w-8 bg-ink/35" />
        </motion.div>
      </div>
    </section>
  )
}
