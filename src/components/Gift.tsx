import { useState } from 'react'
import { wedding } from '../data/wedding'
import { CheckIcon, CopyIcon, GiftIcon, MapPinIcon } from './icons'
import { Reveal, Section, SectionTitle } from './Section'

function AccountCard({
  bank,
  number,
  holder,
  color,
}: {
  bank: string
  number: string
  holder: string
  color: string
}) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(number)
    } catch {
      const input = document.createElement('textarea')
      input.value = number
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative overflow-hidden rounded-sm border border-ink/20 bg-cream p-5" style={{ color }}>
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-[0.07]"
        style={{ background: color }}
      />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.24em] opacity-85">Bank</p>
          <p className="mt-1 font-serif text-2xl">{bank}</p>
        </div>
        <GiftIcon className="h-6 w-6 opacity-60" />
      </div>

      <p className="mt-6 font-mono text-lg tracking-[0.14em] text-ink">{number}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink/85">a.n. {holder}</p>

      <button
        type="button"
        onClick={copy}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/40 py-2.5 text-[0.62rem] uppercase tracking-[0.2em] text-ink/90 transition-colors hover:border-moss hover:text-moss"
      >
        {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
        {copied ? 'Tersalin' : 'Salin Nomor'}
      </button>
    </div>
  )
}

export function Gift() {
  const { gift } = wedding

  return (
    <Section id="gift" tone="sand">
      <SectionTitle eyebrow="Wedding Gift" title="Tanda Kasih" subtitle={gift.note} />

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {gift.accounts.map((account, index) => (
          <Reveal key={account.id} delay={index * 0.08}>
            <AccountCard {...account} />
          </Reveal>
        ))}
      </div>

      {gift.address.detail && (
        <Reveal delay={0.15} className="mt-4">
          <div className="flex items-start gap-4 border border-ink/20 bg-cream p-5">
            <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-gold" />
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-gold">{gift.address.label}</p>
              <p className="mt-2 font-serif text-xl">{gift.address.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/90">{gift.address.detail}</p>
              {gift.address.mapsUrl && (
                <a
                  href={gift.address.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-moss px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.18em] text-cream transition-colors hover:bg-moss-dark"
                >
                  <MapPinIcon className="h-3.5 w-3.5" />
                  Lihat Lokasi
                </a>
              )}
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  )
}
