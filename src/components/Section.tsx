import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

import { FloralMotif } from './FloralMotif'

export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Section({
  id,
  children,
  className = '',
  tone = 'cream',
}: {
  id: string
  children: ReactNode
  className?: string
  tone?: 'cream' | 'sand' | 'moss'
}) {
  const tones = {
    cream: 'bg-cream text-ink',
    sand: 'bg-sand text-ink',
    moss: 'bg-moss text-cream',
  }

  return (
    <section id={id} className={`relative overflow-hidden px-6 py-20 sm:py-28 ${tones[tone]} ${className}`}>
      <FloralMotif className="text-gold opacity-[0.07]" />
      <div className="relative z-10 mx-auto w-full max-w-3xl">{children}</div>
    </section>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  light?: boolean
}) {
  return (
    <Reveal className="text-center">
      <p className={`eyebrow ${light ? 'text-cream' : 'text-gold'}`}>{eyebrow}</p>
      <h2
        className={`mt-3 font-serif text-4xl font-light tracking-tight sm:text-5xl ${
          light ? 'text-cream' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mx-auto mt-4 max-w-xl text-sm leading-relaxed ${
            light ? 'text-cream' : 'text-ink/85'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  )
}

export function Ornament({ light = false }: { light?: boolean }) {
  const color = light ? 'text-cream/70' : 'text-gold/70'
  return (
    <div className={`flex items-center justify-center gap-3 ${color}`} aria-hidden>
      <span className="h-px w-16 bg-current" />
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 2c2.2 3.6 2.2 7.4 0 10-2.2-2.6-2.2-6.4 0-10Z" />
        <path d="M12 22c-2.2-3.6-2.2-7.4 0-10 2.2 2.6 2.2 6.4 0 10Z" />
        <path d="M2 12c3.6-2.2 7.4-2.2 10 0-2.6 2.2-6.4 2.2-10 0Z" />
        <path d="M22 12c-3.6 2.2-7.4 2.2-10 0 2.6-2.2 6.4-2.2 10 0Z" />
      </svg>
      <span className="h-px w-16 bg-current" />
    </div>
  )
}
