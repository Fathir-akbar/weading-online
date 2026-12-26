export function FloralMotif({ className = '' }: { className?: string }) {
  const cluster = (x: number, y: number, rotate = 0) => (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(1.15)`} fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle r="7" fill="currentColor" opacity="0.3" stroke="none" />
      <path d="M0 -7 C10 -20 24 -16 16 0 C26 -2 30 12 18 16 C26 26 16 40 4 32 C8 46 -8 48 -10 32 C-22 40 -32 26 -22 16 C-34 12 -30 -2 -18 -2 C-26 -16 -12 -20 0 -7 Z" />
      <path d="M-14 14 C-26 26 -40 30 -48 20" />
      <path d="M14 14 C26 26 40 30 48 20" />
      <ellipse cx="-30" cy="22" rx="7" ry="3.5" transform="rotate(-30 -30 22)" fill="currentColor" opacity="0.22" stroke="none" />
      <ellipse cx="30" cy="22" rx="7" ry="3.5" transform="rotate(30 30 22)" fill="currentColor" opacity="0.22" stroke="none" />
      <circle cx="-42" cy="18" r="4" fill="currentColor" opacity="0.2" stroke="none" />
      <circle cx="42" cy="18" r="4" fill="currentColor" opacity="0.2" stroke="none" />
    </g>
  )

  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 400 400"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {cluster(52, 52, 0)}
      {cluster(348, 52, 90)}
      {cluster(52, 348, -90)}
      {cluster(348, 348, 180)}
    </svg>
  )
}
