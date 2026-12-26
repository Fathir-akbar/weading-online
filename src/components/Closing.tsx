import { wedding } from '../data/wedding'
import { FloralMotif } from './FloralMotif'
import { Ornament } from './Section'

export function Closing() {
  const { groom, bride, closingPhoto, hashtag } = wedding

  return (
    <section
      id="closing"
      className="grain relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-moss-dark px-6 py-24 text-center text-cream"
    >
      <img
        src={closingPhoto}
        alt="Foto penutup"
        loading="lazy"
        className="photo-tone absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />
      <FloralMotif className="text-cream opacity-[0.06]" />

      <div className="relative z-10 mx-auto max-w-lg pb-16">
        <Ornament light />
        <p className="mt-8 font-serif text-2xl leading-relaxed font-light italic text-cream sm:text-3xl">
          “Terima kasih atas doa dan restu yang telah diberikan. Semoga menjadi keberkahan bagi kami
          berdua.”
        </p>

        <p className="eyebrow mt-10 text-cream">Kami yang berbahagia</p>
        <p className="mt-4 font-serif text-4xl font-light sm:text-5xl">
          {groom.shortName} <span className="text-gold-light">&</span> {bride.shortName}
        </p>
        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-cream">{hashtag}</p>

        <p className="mt-14 text-[0.58rem] uppercase tracking-[0.28em] text-cream/90">
          {wedding.credit} · 2027
        </p>
      </div>
    </section>
  )
}
