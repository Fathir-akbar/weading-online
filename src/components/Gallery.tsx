import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { wedding } from '../data/wedding'
import { CloseIcon } from './icons'
import { Reveal, Section, SectionTitle } from './Section'

// Pola mozaik: setiap 8 foto mengisi penuh 2 kolom (HP) dan 4 kolom (layar lebar).
// HP: lebar, tinggi, kotak, kotak, kotak, kotak, lebar, lebar.
// Lebar: besar (2x2), tinggi, kotak, kotak, lebar, tinggi, lebar, tinggi.
const spans = [
  'col-span-2 sm:row-span-2',
  'row-span-2',
  '',
  '',
  'sm:col-span-2',
  'sm:row-span-2',
  'col-span-2',
  'col-span-2 sm:col-span-1 sm:row-span-2',
]

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <Section id="gallery" tone="cream">
      <SectionTitle eyebrow="Gallery" title="Momen Kami" subtitle="Beberapa potret perjalanan yang kami simpan baik-baik." />

      <div className="mt-12 grid grid-flow-row-dense auto-rows-[8rem] grid-cols-2 gap-1.5 sm:auto-rows-[10rem] sm:grid-cols-4 sm:gap-2">
        {wedding.gallery.map((src, index) => (
          <Reveal
            key={src}
            delay={(index % 4) * 0.05}
            y={16}
            className={`${spans[index % spans.length]} h-full`}
          >
            <button
              type="button"
              onClick={() => setActive(index)}
              className="group relative block h-full w-full overflow-hidden bg-moss/10"
            >
              <img
                src={src}
                alt={`Foto ${index + 1}`}
                loading="lazy"
                className="photo-tone h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-moss-dark/0 transition-colors duration-300 group-hover:bg-moss-dark/20" />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-5 backdrop-blur-sm"
          >
            <button
              type="button"
              aria-label="Tutup"
              className="absolute right-5 top-5 text-cream transition-colors hover:text-cream"
              onClick={() => setActive(null)}
            >
              <CloseIcon className="h-7 w-7" />
            </button>
            <motion.img
              key={active}
              src={wedding.gallery[active]}
              alt={`Foto ${active + 1}`}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full object-contain shadow-2xl"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Section>
  )
}
