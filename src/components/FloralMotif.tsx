export function FloralMotif({ className = '' }: { className?: string }) {
  const flower = (x: number, y: number, s = 1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="currentColor" strokeWidth="1.1">
      <circle r="6" fill="currentColor" opacity="0.35" stroke="none" />
      <path d="M0 -6 C8 -18 20 -14 14 0 C22 -2 26 10 16 14 C22 22 14 34 4 28 C6 40 -8 42 -10 28 C-20 34 -28 22 -20 14 C-30 10 -26 -2 -16 -2 C-22 -14 -10 -18 0 -6 Z" />
      <path d="M-12 12 C-22 22 -34 24 -40 16" />
      <path d="M12 12 C22 22 34 24 40 16" />
      <ellipse cx="-26" cy="18" rx="6" ry="3" transform="rotate(-30 -26 18)" fill="currentColor" opacity="0.2" stroke="none" />
      <ellipse cx="26" cy="18" rx="6" ry="3" transform="rotate(30 26 18)" fill="currentColor" opacity="0.2" stroke="none" />
    </g>
  )

  const positions = [40, 100, 160, 220, 280, 340]

  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 400 400"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Atas */}
      {positions.map((x) => flower(x, 26, 0.9))}
      {/* Bawah */}
      {positions.map((x) => flower(x, 374, 0.9))}
      {/* Kiri */}
      {positions.map((y) => flower(26, y, 0.9))}
      {/* Kanan */}
      {positions.map((y) => flower(374, y, 0.9))}

      {/* Garis penghubung tipis */}
      <rect x="12" y="12" width="376" height="376" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.35" rx="8" />
    </svg>
  )
}
