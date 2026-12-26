export function FloralMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Pojok kanan atas */}
      <g transform="translate(300 100)" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M0 0 C-18 -24 -40 -18 -30 6 C-52 0 -60 24 -40 36 C-56 52 -36 72 -16 60 C-20 84 6 90 14 66 C30 84 54 72 44 50 C66 56 78 32 60 20 C78 6 66 -18 46 -12 C54 -36 30 -44 18 -22 C6 -44 -18 -36 -12 -12 C-36 -18 -46 6 -30 20 C-46 32 -36 56 -16 50 Z" />
        <circle cx="0" cy="0" r="10" fill="currentColor" opacity="0.25" stroke="none" />
        <path d="M-60 60 C-80 40 -90 10 -70 -20" />
        <path d="M-70 -20 C-82 -34 -70 -50 -54 -44" />
        <circle cx="-74" cy="-24" r="5" fill="currentColor" opacity="0.18" stroke="none" />
        <circle cx="-58" cy="-40" r="4" fill="currentColor" opacity="0.18" stroke="none" />
        <path d="M-30 70 C-50 90 -80 95 -100 80" />
        <path d="M-100 80 C-114 72 -112 54 -96 52" />
        <circle cx="-104" cy="76" r="4.5" fill="currentColor" opacity="0.18" stroke="none" />
      </g>

      {/* Pojok kiri bawah */}
      <g transform="translate(100 300) scale(-1 -1)" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M0 0 C-18 -24 -40 -18 -30 6 C-52 0 -60 24 -40 36 C-56 52 -36 72 -16 60 C-20 84 6 90 14 66 C30 84 54 72 44 50 C66 56 78 32 60 20 C78 6 66 -18 46 -12 C54 -36 30 -44 18 -22 C6 -44 -18 -36 -12 -12 C-36 -18 -46 6 -30 20 C-46 32 -36 56 -16 50 Z" />
        <circle cx="0" cy="0" r="10" fill="currentColor" opacity="0.25" stroke="none" />
        <path d="M-60 60 C-80 40 -90 10 -70 -20" />
        <path d="M-70 -20 C-82 -34 -70 -50 -54 -44" />
        <circle cx="-74" cy="-24" r="5" fill="currentColor" opacity="0.18" stroke="none" />
        <circle cx="-58" cy="-40" r="4" fill="currentColor" opacity="0.18" stroke="none" />
        <path d="M-30 70 C-50 90 -80 95 -100 80" />
        <path d="M-100 80 C-114 72 -112 54 -96 52" />
        <circle cx="-104" cy="76" r="4.5" fill="currentColor" opacity="0.18" stroke="none" />
      </g>

      {/* Aksen kecil di pojok lain agar terasa kreatif */}
      <g transform="translate(60 60)" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.5">
        <circle r="4" />
        <path d="M0 -4 C6 -12 14 -10 12 0 C18 -2 22 6 16 10 C20 16 14 24 6 20 C8 30 -4 32 -6 22 C-14 28 -22 20 -16 12 C-26 14 -30 2 -22 -2 C-30 -10 -22 -20 -12 -16 C-16 -28 -4 -30 0 -20 Z" />
      </g>
      <g transform="translate(340 340)" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.5">
        <circle r="4" />
        <path d="M0 -4 C6 -12 14 -10 12 0 C18 -2 22 6 16 10 C20 16 14 24 6 20 C8 30 -4 32 -6 22 C-14 28 -22 20 -16 12 C-26 14 -30 2 -22 -2 C-30 -10 -22 -20 -12 -16 C-16 -28 -4 -30 0 -20 Z" />
      </g>
    </svg>
  )
}
