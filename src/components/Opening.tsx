import { wedding } from '../data/wedding'
import { useInviteMode } from '../hooks/useInviteMode'
import { Ornament, Section } from './Section'

export function Opening({ guestName }: { guestName: string }) {
  const mode = useInviteMode()
  return (
    <Section id="opening" tone="cream" className="overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative text-center">
        <p className="eyebrow text-gold">Assalamu&apos;alaikum</p>
        <div className="mt-6">
          <Ornament />
        </div>
        <blockquote className="mt-8 font-serif text-xl leading-relaxed font-light text-ink italic sm:text-2xl">
          “{wedding.quote.text}”
        </blockquote>
        <p className="mt-5 text-xs uppercase tracking-[0.28em] text-ink/85">{wedding.quote.source}</p>

        <div className="mt-10 border border-ink/20 bg-sand px-6 py-6">
          <p className="eyebrow text-ink/85">Kepada</p>
          <p className="mt-2 font-serif text-2xl leading-snug text-ink">{guestName}</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/90">
            {mode === 'invite' ? (
              <>
                <strong className="font-medium">Kami Mengundang</strong> Bapak/Ibu/Saudara/i untuk
                hadir dan berbagi kebahagiaan di hari pernikahan kami.
              </>
            ) : (
              <>
                <strong className="font-medium">Kami Meminta Doa</strong> restu
                Bapak/Ibu/Saudara/i untuk kelancaran dan keberkahan acara pernikahan kami.
              </>
            )}
          </p>
        </div>
      </div>
    </Section>
  )
}
