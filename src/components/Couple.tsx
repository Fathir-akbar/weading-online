import { wedding } from '../data/wedding'
import { InstagramIcon } from './icons'
import { Ornament, Reveal, Section, SectionTitle } from './Section'

function Person({
  order,
  fullName,
  father,
  mother,
  instagram,
  photo,
  photoPosition = '50% 50%',
  photoScale = 1.3,
  delay,
}: {
  order: string
  fullName: string
  father: string
  mother: string
  instagram: string
  photo: string
  photoPosition?: string
  photoScale?: number
  delay: number
}) {
  return (
    <Reveal delay={delay} className="flex flex-col items-center text-center">
      <div className="relative w-44 sm:w-52">
        <div className="arch absolute -inset-2 border border-gold/40" />
        <div className="arch relative aspect-[3/4] overflow-hidden bg-moss/10">
          <img
            src={photo}
            alt={fullName}
            loading="lazy"
            style={{ objectPosition: photoPosition, transform: `scale(${photoScale})` }}
            className="photo-tone h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
      <h3 className="mt-8 font-serif text-3xl font-light">{fullName}</h3>
      <p className="eyebrow mt-3 text-gold">{order}</p>
      <p className="mt-4 text-sm leading-relaxed text-ink/90">
        {father}
        <br />
        {mother}
      </p>
      <a
        href={instagram}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/40 px-4 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-ink/90 transition-colors hover:border-moss hover:text-moss"
      >
        <InstagramIcon className="h-3.5 w-3.5" />
        Instagram
      </a>
    </Reveal>
  )
}

export function Couple() {
  const { groom, bride } = wedding

  return (
    <Section id="couple" tone="sand">
      <SectionTitle
        eyebrow="Bride & Groom"
        title="Mempelai"
        subtitle="Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami."
      />

      <div className="mt-14 grid gap-14 sm:grid-cols-2 sm:gap-10">
        <Person
          order={`${groom.order} dari`}
          fullName={groom.fullName}
          father={groom.father}
          mother={groom.mother}
          instagram={groom.instagram}
          photo={groom.photo}
          photoPosition="60% 50%"
          photoScale={1.7}
          delay={0}
        />
        <Person
          order={`${bride.order} dari`}
          fullName={bride.fullName}
          father={bride.father}
          mother={bride.mother}
          instagram={bride.instagram}
          photo={bride.photo}
          photoScale={1.5}
          delay={0.12}
        />
      </div>

      <div className="mt-16 text-center">
        <Ornament />
        <p className="mt-6 font-serif text-2xl font-light text-moss">{wedding.hashtag}</p>
      </div>
    </Section>
  )
}
