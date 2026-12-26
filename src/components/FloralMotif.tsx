export function FloralMotif({ className = '' }: { className?: string }) {
  const imgClass = 'pointer-events-none absolute h-32 w-auto select-none sm:h-48'
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <img src="/images/flower.png" alt="" className={imgClass} style={{ left: 0, top: 0 }} />
      <img src="/images/flower.png" alt="" className={imgClass} style={{ right: 0, top: 0, transform: 'scaleX(-1)' }} />
      <img src="/images/flower.png" alt="" className={imgClass} style={{ left: 0, bottom: 0, transform: 'scaleY(-1)' }} />
      <img src="/images/flower.png" alt="" className={imgClass} style={{ right: 0, bottom: 0, transform: 'scale(-1, -1)' }} />
    </div>
  )
}
