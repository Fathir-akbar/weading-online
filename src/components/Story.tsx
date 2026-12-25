import { wedding } from '../data/wedding'
import { Reveal, Section, SectionTitle } from './Section'

export function Story() {
  return (
    <Section id="story" tone="sand">
      <SectionTitle eyebrow="Our Story" title="Perjalanan Kami" />

      <div className="relative mt-14">
        <span className="absolute left-[7px] top-2 bottom-2 w-px bg-gold/30 sm:left-1/2 sm:-translate-x-1/2" />

        <div className="space-y-10">
          {wedding.story.map((item, index) => {
            const right = index % 2 === 1
            return (
              <Reveal key={item.year} delay={index * 0.05}>
                <div
                  className={`relative pl-8 sm:w-1/2 sm:pl-0 ${
                    right ? 'sm:ml-auto sm:pl-12' : 'sm:pr-12 sm:text-right'
                  }`}
                >
                  <span
                    className={`absolute top-2 left-0 h-3.5 w-3.5 rounded-full border border-gold bg-sand sm:top-2 ${
                      right ? 'sm:-left-[7px]' : 'sm:-right-[7px] sm:left-auto'
                    }`}
                  />
                  <p className="eyebrow text-gold">{item.year}</p>
                  <h3 className="mt-2 font-serif text-2xl font-light">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/90">{item.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
