export function FloralMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
    >
      <image
        href="/images/floral-corner.jpg"
        x="210"
        y="-30"
        width="220"
        height="220"
        opacity="0.42"
        preserveAspectRatio="xMidYMid meet"
      />
      <image
        href="/images/floral-corner.jpg"
        x="-30"
        y="210"
        width="220"
        height="220"
        opacity="0.42"
        preserveAspectRatio="xMidYMid meet"
        transform="rotate(180 80 320)"
      />

      {/* Aksen kecil agar motif tetap terasa ringan */}
      <g transform="translate(60 60)" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.35">
        <circle r="4" />
        <path d="M0 -4 C6 -12 14 -10 12 0 C18 -2 22 6 16 10 C20 16 14 24 6 20 C8 30 -4 32 -6 22 C-14 28 -22 20 -16 12 C-26 14 -30 2 -22 -2 C-30 -10 -22 -20 -12 -16 C-16 -28 -4 -30 0 -20 Z" />
      </g>
      <g transform="translate(340 340)" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.35">
        <circle r="4" />
        <path d="M0 -4 C6 -12 14 -10 12 0 C18 -2 22 6 16 10 C20 16 14 24 6 20 C8 30 -4 32 -6 22 C-14 28 -22 20 -16 12 C-26 14 -30 2 -22 -2 C-30 -10 -22 -20 -12 -16 C-16 -28 -4 -30 0 -20 Z" />
      </g>
    </svg>
  )
}
