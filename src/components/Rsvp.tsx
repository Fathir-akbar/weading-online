import { useEffect, useState, type FormEvent } from 'react'
import { useGuestName } from '../hooks/useGuestName'
import { CheckIcon, SendIcon, UsersIcon } from './icons'
import { Reveal, Section, SectionTitle } from './Section'

type Attendance = 'hadir' | 'tidak' | 'ragu'

type Wish = {
  id: string
  name: string
  attendance: Attendance
  guests: number
  message: string
  createdAt: string
}

const STORAGE_KEY = 'wedding:wishes:v1'

const ATTENDANCE_LABEL: Record<Attendance, string> = {
  hadir: 'Hadir',
  tidak: 'Tidak Hadir',
  ragu: 'Masih Ragu',
}

const seedWishes: Wish[] = [
  {
    id: 'seed-1',
    name: 'Keluarga Wijaya',
    attendance: 'hadir',
    guests: 4,
    message:
      'Barakallahu lakuma wa baraka alaikuma wa jamaa bainakuma fii khair. Selamat menempuh hidup baru, Farras & April!',
    createdAt: new Date(Date.now() - 86_400_000 * 2).toISOString(),
  },
  {
    id: 'seed-2',
    name: 'Dinda & Bima',
    attendance: 'hadir',
    guests: 2,
    message: 'Akhirnya! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. See you di Bandung!',
    createdAt: new Date(Date.now() - 86_400_000 * 4).toISOString(),
  },
  {
    id: 'seed-3',
    name: 'Rizky Ramadhan',
    attendance: 'ragu',
    guests: 1,
    message: 'Selamat ya kalian berdua. Semoga dilancarkan sampai hari H dan seterusnya.',
    createdAt: new Date(Date.now() - 86_400_000 * 6).toISOString(),
  },
]

function loadWishes(): Wish[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return seedWishes
    const parsed = JSON.parse(raw) as Wish[]
    if (!Array.isArray(parsed)) return seedWishes
    return parsed
  } catch {
    return seedWishes
  }
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return 'baru saja'
  if (minutes < 60) return `${minutes} menit lalu`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} jam lalu`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days} hari lalu`
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function Rsvp() {
  const guestName = useGuestName('')
  const [name, setName] = useState(guestName)
  const [attendance, setAttendance] = useState<Attendance>('hadir')
  const [guests, setGuests] = useState(1)
  const [message, setMessage] = useState('')
  const [wishes, setWishes] = useState<Wish[]>(seedWishes)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    setWishes(loadWishes())
  }, [])

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setError('Mohon isi nama kamu dulu ya.')
      return
    }
    if (!message.trim()) {
      setError('Tulis ucapan atau doa untuk mempelai.')
      return
    }

    const wish: Wish = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: name.trim().slice(0, 60),
      attendance,
      guests: attendance === 'hadir' ? guests : 0,
      message: message.trim().slice(0, 500),
      createdAt: new Date().toISOString(),
    }

    const next = [wish, ...wishes]
    setWishes(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // penyimpanan penuh / mode privat — ucapan tetap tampil di sesi ini
    }
    setMessage('')
    setError('')
    setSent(true)
    window.setTimeout(() => setSent(false), 4000)
  }

  return (
    <Section id="rsvp" tone="cream">
      <SectionTitle
        eyebrow="RSVP"
        title="Konfirmasi & Ucapan"
        subtitle="Beri tahu kami apakah kamu bisa hadir, dan tinggalkan doa untuk kedua mempelai."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <form onSubmit={submit} className="border border-ink/20 bg-sand p-6 sm:p-7">
            <label className="block">
              <span className="eyebrow text-gold">Nama</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama kamu"
                maxLength={60}
                className="mt-2 w-full border-b border-ink/50 bg-transparent py-2 text-sm outline-none transition-colors placeholder:text-ink/75 focus:border-moss"
              />
            </label>

            <fieldset className="mt-6">
              <legend className="eyebrow text-gold">Kehadiran</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {(Object.keys(ATTENDANCE_LABEL) as Attendance[]).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setAttendance(value)}
                    className={`rounded-full border px-4 py-2 text-[0.62rem] uppercase tracking-[0.16em] transition-colors ${
                      attendance === value
                        ? 'border-moss bg-moss text-cream'
                        : 'border-ink/40 text-ink/90 hover:border-moss/50'
                    }`}
                  >
                    {ATTENDANCE_LABEL[value]}
                  </button>
                ))}
              </div>
            </fieldset>

            {attendance === 'hadir' ? (
              <label className="mt-6 block">
                <span className="eyebrow text-gold">Jumlah Tamu</span>
                <div className="relative mt-2">
                  <UsersIcon className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/80" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full appearance-none border-b border-ink/50 bg-transparent py-2 pl-6 text-sm outline-none focus:border-moss"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} orang
                      </option>
                    ))}
                  </select>
                </div>
              </label>
            ) : null}

            <label className="mt-6 block">
              <span className="eyebrow text-gold">Ucapan & Doa</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                maxLength={500}
                placeholder="Tulis doa dan ucapan terbaikmu…"
                className="mt-2 w-full resize-none border border-ink/40 bg-cream p-3 text-sm leading-relaxed outline-none transition-colors placeholder:text-ink/75 focus:border-moss"
              />
              <span className="mt-1 block text-right text-[0.6rem] text-ink/85">{message.length}/500</span>
            </label>

            {error ? <p className="mt-2 text-xs text-red-800">{error}</p> : null}

            <button
              type="submit"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-moss py-3 text-[0.65rem] uppercase tracking-[0.22em] text-cream transition-colors hover:bg-moss-dark"
            >
              {sent ? <CheckIcon className="h-4 w-4" /> : <SendIcon className="h-4 w-4" />}
              {sent ? 'Ucapan Terkirim' : 'Kirim Ucapan'}
            </button>
            <p className="mt-3 text-center text-[0.62rem] text-ink/85">
              Ucapan akan tampil di dinding ucapan di samping.
            </p>
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col border border-ink/20 bg-sand/70 p-6 sm:p-7">
            <div className="flex items-baseline justify-between">
              <p className="eyebrow text-gold">Ucapan & Doa</p>
              <span className="text-xs text-ink/85">{wishes.length} ucapan</span>
            </div>

            <ul className="no-scrollbar mt-4 max-h-[26rem] space-y-3 overflow-y-auto pr-1">
              {wishes.map((wish) => (
                <li key={wish.id} className="border border-ink/20 bg-cream p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-serif text-lg leading-tight">{wish.name}</p>
                    <span className="shrink-0 text-[0.58rem] uppercase tracking-[0.14em] text-ink/85">
                      {timeAgo(wish.createdAt)}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.12em] ${
                        wish.attendance === 'hadir'
                          ? 'bg-moss/10 text-moss'
                          : wish.attendance === 'tidak'
                            ? 'bg-ink/10 text-ink/90'
                            : 'bg-gold/20 text-gold'
                      }`}
                    >
                      {ATTENDANCE_LABEL[wish.attendance]}
                      {wish.guests > 0 ? ` · ${wish.guests} org` : ''}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink/90">{wish.message}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
