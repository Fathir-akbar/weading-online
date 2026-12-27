import { wedding, type WeddingEvent } from '../data/wedding'
import { downloadIcs, googleCalendarUrl } from '../lib/calendar'
import { CalendarIcon, ClockIcon, DownloadIcon, MapPinIcon } from './icons'
import { Reveal, Section, SectionTitle } from './Section'

function MapEmbed({ src }: { src: string }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden border border-ink/20">
      <iframe
        title="Lokasi acara"
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full grayscale-[0.35]"
        style={{ border: 0 }}
      />
    </div>
  )
}

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  const couple = `${wedding.groom.shortName} & ${wedding.bride.shortName}`

  return (
    <Reveal delay={index * 0.1}>
      <article className="flex h-full flex-col border border-ink/20 bg-cream p-7 shadow-[0_18px_45px_-30px_rgba(44,42,38,0.55)]">
        <h3 className="text-center font-serif text-3xl font-light">{event.name}</h3>
        <div className="mx-auto mt-3 h-px w-12 bg-gold/60" />

        <div className="mt-6 space-y-3 text-sm text-ink/90">
          <p className="flex items-start gap-3">
            <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>{wedding.dateLabel}</span>
          </p>
          <p className="flex items-start gap-3">
            <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>{event.timeLabel}</span>
          </p>
          <p className="flex items-start gap-3">
            <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>
              <span className="block font-medium text-ink">{event.venue}</span>
              {event.address}
            </span>
          </p>
        </div>

        {event.id !== 'akad' && (
          <div className="mt-6 flex flex-wrap gap-2">
            {event.mapsUrl && (
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-moss px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.18em] text-cream transition-colors hover:bg-moss-dark"
              >
                <MapPinIcon className="h-3.5 w-3.5" />
                Lihat Lokasi
              </a>
            )}
            <a
              href={googleCalendarUrl(event, couple)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/40 px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.18em] text-ink/90 transition-colors hover:border-moss hover:text-moss"
            >
              <CalendarIcon className="h-3.5 w-3.5" />
              Simpan
            </a>
            <button
              type="button"
              onClick={() => downloadIcs(event, couple)}
              aria-label={`Unduh ${event.name} ke kalender`}
              className="inline-flex items-center justify-center rounded-full border border-ink/40 px-3 py-2.5 text-ink/90 transition-colors hover:border-moss hover:text-moss"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </article>
    </Reveal>
  )
}

export function Events() {
  const lastEvent = wedding.events[wedding.events.length - 1]
  return (
    <Section id="events" tone="cream">
      <SectionTitle
        eyebrow="Rangkaian Acara"
        title="Acara"
        subtitle="Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {wedding.events.map((event, index) => (
          <EventCard key={event.id} event={event} index={index} />
        ))}
      </div>

      {lastEvent.mapsEmbedUrl && (
        <Reveal delay={0.15} className="mt-6">
          <MapEmbed src={lastEvent.mapsEmbedUrl} />
        </Reveal>
      )}
    </Section>
  )
}
