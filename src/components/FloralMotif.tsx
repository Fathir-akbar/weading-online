export function FloralMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="floral-motif" width="200" height="200" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.85">
            <circle cx="100" cy="100" r="7" />
            <path d="M100 93 C112 80 126 86 120 98 C132 94 138 106 126 112 C134 120 126 132 114 128 C116 140 102 142 100 130 C98 142 84 140 86 128 C74 132 66 120 74 112 C62 106 68 94 80 98 C74 86 88 80 100 93Z" />
          </g>
          <circle cx="40" cy="40" r="2.2" fill="currentColor" opacity="0.45" />
          <circle cx="160" cy="160" r="2.2" fill="currentColor" opacity="0.45" />
          <circle cx="40" cy="160" r="1.6" fill="currentColor" opacity="0.35" />
          <circle cx="160" cy="40" r="1.6" fill="currentColor" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#floral-motif)" />
    </svg>
  )
}
