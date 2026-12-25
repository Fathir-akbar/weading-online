import type { WeddingEvent } from '../data/wedding'

const toIcsDate = (iso: string) =>
  new Date(iso)
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '')

export function googleCalendarUrl(event: WeddingEvent, couple: string) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.name} — ${couple}`,
    dates: `${toIcsDate(event.start)}/${toIcsDate(event.end)}`,
    details: `Undangan pernikahan ${couple}`,
    location: `${event.venue}, ${event.address}`,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function downloadIcs(event: WeddingEvent, couple: string) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//ID',
    'BEGIN:VEVENT',
    `UID:${event.id}-${Date.now()}@wedding`,
    `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
    `DTSTART:${toIcsDate(event.start)}`,
    `DTEND:${toIcsDate(event.end)}`,
    `SUMMARY:${event.name} — ${couple}`,
    `LOCATION:${event.venue}, ${event.address}`,
    `DESCRIPTION:Undangan pernikahan ${couple}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${event.id}.ics`
  link.click()
  URL.revokeObjectURL(url)
}
