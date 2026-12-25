import { wedding } from '../data/wedding'
import { useCountdown } from '../hooks/useCountdown'
import { Ornament, Reveal, Section, SectionTitle } from './Section'

const pad = (n: number) => String(n).padStart(2, '0')

export function SaveTheDate() {
  const countdown = useCountdown(wedding.mainDate)
  const units = [
    { label: 'Hari', value: countdown.days },
    { label: 'Jam', value: countdown.hours },
    { label: 'Menit', value: countdown.minutes },
    { label: 'Detik', value: countdown.seconds },
  ]

  const date = new Date(wedding.mainDate)
  const day = date.getDate()
  const month = date.toLocaleDateString('id-ID', { month: 'long' })
  const year = date.getFullYear()

  return (
    <Section id="date" tone="moss" className="overflow-hidden">
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full border border-cream/10" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full border border-cream/10" />

      <SectionTitle eyebrow="Save The Date" title="Hitung Harinya" light />

      <Reveal className="mt-10 flex items-center justify-center gap-5 text-cream">
        <div className="text-right">
          <p className="eyebrow text-cream">Bulan</p>
          <p className="mt-1 font-serif text-xl">{month}</p>
        </div>
        <div className="flex items-center gap-2 border-y border-cream/35 px-6 py-2">
          <span className="font-serif text-6xl leading-none font-light sm:text-7xl">{day}</span>
        </div>
        <div className="text-left">
          <p className="eyebrow text-cream">Tahun</p>
          <p className="mt-1 font-serif text-xl">{year}</p>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        {countdown.isPast ? (
          <p className="text-center font-serif text-2xl text-cream">
            Alhamdulillah, kami telah menikah. Terima kasih atas doanya.
          </p>
        ) : (
          <div className="mx-auto grid max-w-md grid-cols-4 gap-2 sm:gap-3">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="border border-cream/30 bg-cream/10 px-1 py-4 text-center backdrop-blur-sm"
              >
                <p className="font-serif text-2xl font-light sm:text-3xl">{pad(unit.value)}</p>
                <p className="mt-1 text-[0.58rem] uppercase tracking-[0.18em] text-cream">
                  {unit.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </Reveal>

      <div className="mt-12">
        <Ornament light />
      </div>
    </Section>
  )
}
