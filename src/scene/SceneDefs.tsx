/**
 * Every gradient, pattern, filter and clip used by the scene layers.
 * Must be rendered inside the element carrying the mood CSS variables.
 */
export function SceneDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {/* ---------- SKY & OUTSIDE ---------- */}
        <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--sky1)' }} />
          <stop offset="0.62" style={{ stopColor: 'var(--sky2)' }} />
          <stop offset="1" style={{ stopColor: 'var(--sky3)' }} />
        </linearGradient>
        <radialGradient id="g-sun-halo">
          <stop offset="0" stopColor="#ffe9ad" stopOpacity="0.95" />
          <stop offset="0.3" stopColor="#ffc06c" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ff9a50" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-moon-halo">
          <stop offset="0" stopColor="#dfe6ff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#dfe6ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-streetlight">
          <stop offset="0" stopColor="#ffb85c" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-concrete" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5f5f5a" />
          <stop offset="0.4" stopColor="#9d9d95" />
          <stop offset="1" stopColor="#4e4e4a" />
        </linearGradient>
        <linearGradient id="g-stain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1d10" stopOpacity="0.4" />
          <stop offset="1" stopColor="#2a1d10" stopOpacity="0" />
        </linearGradient>

        {/* ---------- WALL ---------- */}
        <linearGradient id="g-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--wall2)' }} />
          <stop offset="0.38" style={{ stopColor: 'var(--wall1)' }} />
          <stop offset="1" style={{ stopColor: 'var(--wall2)' }} />
        </linearGradient>
        <linearGradient id="g-ceiling" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1008" stopOpacity="0.6" />
          <stop offset="1" stopColor="#1a1008" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-dado-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.02" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="g-contact" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120a04" stopOpacity="0" />
          <stop offset="1" stopColor="#120a04" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="g-under-sill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a0f06" stopOpacity="0.45" />
          <stop offset="1" stopColor="#1a0f06" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-corner-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#120a04" stopOpacity="0.46" />
          <stop offset="0.45" stopColor="#120a04" stopOpacity="0.16" />
          <stop offset="1" stopColor="#120a04" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-corner-right" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#120a04" stopOpacity="0.44" />
          <stop offset="0.45" stopColor="#120a04" stopOpacity="0.14" />
          <stop offset="1" stopColor="#120a04" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-desk-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#72b5a1" stopOpacity="0.24" />
          <stop offset="0.35" stopColor="#a8dfd0" stopOpacity="0.1" />
          <stop offset="0.65" stopColor="#4f8f7d" stopOpacity="0.18" />
          <stop offset="1" stopColor="#2c5c50" stopOpacity="0.26" />
        </linearGradient>
        <linearGradient id="g-glass-sheen" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.46" stopColor="#dff7ef" stopOpacity="0.18" />
          <stop offset="0.54" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.64" stopColor="#dff7ef" stopOpacity="0.06" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-godray" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#ffdfa0" stopOpacity="0.38" />
          <stop offset="0.55" stopColor="#ffc570" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffb252" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-rain-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9c8d2" stopOpacity="0.06" />
          <stop offset="0.6" stopColor="#c7d5de" stopOpacity="0.24" />
          <stop offset="1" stopColor="#d9e4eb" stopOpacity="0.36" />
        </linearGradient>
        <radialGradient id="g-radio-spill">
          <stop offset="0" stopColor="#ffc15e" stopOpacity="0.52" />
          <stop offset="0.5" stopColor="#ff9f38" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ff9f38" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-tv-lace-glow">
          <stop offset="0" stopColor="#d9f0ff" stopOpacity="0.45" />
          <stop offset="0.55" stopColor="#b5d8f0" stopOpacity="0.18" />
          <stop offset="1" stopColor="#b5d8f0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-spotlight-cut">
          <stop offset="0" stopColor="#000000" stopOpacity="0.96" />
          <stop offset="0.55" stopColor="#000000" stopOpacity="0.68" />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        {/* ---------- WINDOW ---------- */}
        <linearGradient id="g-mint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7eac9a" />
          <stop offset="0.5" stopColor="#5d8a79" />
          <stop offset="1" stopColor="#487261" />
        </linearGradient>
        <linearGradient id="g-mint-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f7d6c" />
          <stop offset="1" stopColor="#3a6253" />
        </linearGradient>
        <linearGradient id="g-slat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#93c0ae" />
          <stop offset="0.45" stopColor="#6b9988" />
          <stop offset="1" stopColor="#3d685a" />
        </linearGradient>
        <linearGradient id="g-iron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#101212" />
          <stop offset="0.42" stopColor="#4f5655" />
          <stop offset="1" stopColor="#1a1d1d" />
        </linearGradient>

        {/* ---------- WOOD & MATERIALS ---------- */}
        <linearGradient id="g-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--wood1)' }} />
          <stop offset="1" style={{ stopColor: 'var(--wood2)' }} />
        </linearGradient>
        <linearGradient id="g-desk-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0703" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0d0703" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-walnut" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a532d" />
          <stop offset="0.45" stopColor="#663b1e" />
          <stop offset="1" stopColor="#40230f" />
        </linearGradient>
        <linearGradient id="g-honey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cc8c4e" />
          <stop offset="0.55" stopColor="#aa6b36" />
          <stop offset="1" stopColor="#7a4821" />
        </linearGradient>
        <linearGradient id="g-lacquer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bd3129" />
          <stop offset="1" stopColor="#861a15" />
        </linearGradient>
        <linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8df8e" />
          <stop offset="0.35" stopColor="#c8942f" />
          <stop offset="0.65" stopColor="#f2d074" />
          <stop offset="1" stopColor="#97681c" />
        </linearGradient>
        <linearGradient id="g-chrome" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f4f5f6" />
          <stop offset="0.35" stopColor="#959ca3" />
          <stop offset="0.55" stopColor="#eceef0" />
          <stop offset="0.8" stopColor="#6f767d" />
          <stop offset="1" stopColor="#cfd3d6" />
        </linearGradient>
        <linearGradient id="g-cyl-chrome" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#636970" />
          <stop offset="0.3" stopColor="#eef1f3" />
          <stop offset="0.55" stopColor="#b7bdc3" />
          <stop offset="1" stopColor="#555b62" />
        </linearGradient>
        <radialGradient id="g-knob" cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#6e5543" />
          <stop offset="0.6" stopColor="#3a2a1e" />
          <stop offset="1" stopColor="#170f0a" />
        </radialGradient>
        <radialGradient id="g-ivory-knob" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.55" stopColor="#e2d4b5" />
          <stop offset="1" stopColor="#a39376" />
        </radialGradient>
        <linearGradient id="g-ivory" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8f1df" />
          <stop offset="1" stopColor="#d4c4a0" />
        </linearGradient>
        <linearGradient id="g-pc-beige" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ece2c8" />
          <stop offset="0.55" stopColor="#d7cab0" />
          <stop offset="1" stopColor="#b5a688" />
        </linearGradient>
        <linearGradient id="g-pc-beige-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c7ba9e" />
          <stop offset="1" stopColor="#9c8e73" />
        </linearGradient>
        <radialGradient id="g-bakelite" cx="0.35" cy="0.25" r="0.95">
          <stop offset="0" stopColor="#4d4d4d" />
          <stop offset="0.5" stopColor="#1b1b1b" />
          <stop offset="1" stopColor="#050505" />
        </radialGradient>
        <radialGradient id="g-porcelain" cx="0.36" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#efebe2" />
          <stop offset="1" stopColor="#c4bdae" />
        </radialGradient>
        <radialGradient id="g-tray" cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#e6e9ec" />
          <stop offset="0.7" stopColor="#b1b6bb" />
          <stop offset="1" stopColor="#868b90" />
        </radialGradient>
        <linearGradient id="g-phich" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#550f12" />
          <stop offset="0.2" stopColor="#a5292b" />
          <stop offset="0.36" stopColor="#e3605a" />
          <stop offset="0.5" stopColor="#c23b38" />
          <stop offset="0.8" stopColor="#8a1f22" />
          <stop offset="1" stopColor="#470b0d" />
        </linearGradient>
        <radialGradient id="g-enamel" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#63b884" />
          <stop offset="0.55" stopColor="#2f7a4c" />
          <stop offset="1" stopColor="#15402a" />
        </radialGradient>
        <linearGradient id="g-inkglass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0d1638" />
          <stop offset="0.38" stopColor="#30448c" />
          <stop offset="1" stopColor="#0f1940" />
        </linearGradient>
        <linearGradient id="g-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8efd8" />
          <stop offset="1" stopColor="#e7d9b8" />
        </linearGradient>
        <radialGradient id="g-paper-age" cx="0.5" cy="0.5" r="0.72">
          <stop offset="0.55" stopColor="#7a4d1f" stopOpacity="0" />
          <stop offset="1" stopColor="#7a4d1f" stopOpacity="0.38" />
        </radialGradient>
        <linearGradient id="g-terracotta" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a44c2c" />
          <stop offset="0.4" stopColor="#cf7046" />
          <stop offset="1" stopColor="#77321a" />
        </linearGradient>
        <linearGradient id="g-poster" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d23d2e" />
          <stop offset="1" stopColor="#a5241b" />
        </linearGradient>
        <linearGradient id="g-sepia" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9bf90" />
          <stop offset="1" stopColor="#8f7347" />
        </linearGradient>

        {/* ---------- TV / LIGHTS ---------- */}
        <radialGradient id="g-screen" cx="0.5" cy="0.45" r="0.65">
          <stop offset="0" stopColor="#a6b5ad" />
          <stop offset="0.45" stopColor="#6b7b74" />
          <stop offset="0.85" stopColor="#28322e" />
          <stop offset="1" stopColor="#121815" />
        </radialGradient>
        <radialGradient id="g-crt-vignette" cx="0.5" cy="0.5" r="0.7">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.75" />
        </radialGradient>
        <linearGradient id="g-glare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="g-tv-glow">
          <stop offset="0" stopColor="#d2e6ff" stopOpacity="0.34" />
          <stop offset="1" stopColor="#d2e6ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-dial-on" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffcf6a" />
          <stop offset="0.5" stopColor="#ffb547" />
          <stop offset="1" stopColor="#ffdb8e" />
        </linearGradient>
        <linearGradient id="g-lampcone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe7a8" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="g-lamp-pool">
          <stop offset="0" stopColor="#ffe4a2" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-bulb-glow">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffcf6a" stopOpacity="0" />
        </radialGradient>

        {/* ---------- PATTERNS ---------- */}
        <pattern id="p-cloth" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#bfa47b" />
          <path d="M0 0 L6 6 M6 0 L0 6" stroke="#836641" strokeWidth="0.8" opacity="0.55" />
          <rect y="2.5" width="6" height="1" fill="#dcc6a0" opacity="0.35" />
        </pattern>
        <pattern id="p-scan" width="4" height="3" patternUnits="userSpaceOnUse">
          <rect width="4" height="1" fill="#000" opacity="0.38" />
        </pattern>
        <pattern id="p-lace" width="18" height="12" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="6" r="4" fill="none" stroke="#cfc6b2" strokeWidth="1" />
          <circle cx="0" cy="0" r="1.6" fill="#cfc6b2" />
          <circle cx="18" cy="12" r="1.6" fill="#cfc6b2" />
        </pattern>

        {/* ---------- FILTERS ---------- */}
        <filter id="f-plaster" x="0" y="0" width="1" height="1">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.01" numOctaves="4" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.32  0 0 0 0 0.22  0 0 0 0 0.1  1.9 0 0 0 -0.84" result="c" />
          <feComposite in="c" in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="f-grain" x="0" y="0" width="1" height="1">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" stitchTiles="stitch" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.13  0 0 0 0 0.06  1.4 0 0 0 -0.62" result="c" />
          <feComposite in="c" in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="f-wood" x="0" y="0" width="1" height="1">
          <feTurbulence type="fractalNoise" baseFrequency="0.003 0.07" numOctaves="3" seed="11" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.06  0 0 0 0 0.02  2.6 0 0 0 -1.05" result="c" />
          <feComposite in="c" in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="f-noise" x="0" y="0" width="1" height="1">
          <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="1" seed="3" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" result="g" />
          <feComposite in="g" in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="f-shadow" x="-30%" y="-30%" width="170%" height="170%">
          <feDropShadow dx="6" dy="12" stdDeviation="9" floodColor="#140a03" floodOpacity="0.45" />
        </filter>
        <filter id="f-shadow-sm" x="-30%" y="-30%" width="170%" height="170%">
          <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#140a03" floodOpacity="0.42" />
        </filter>
        <filter id="f-blur-2" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <filter id="f-blur-4" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="f-blur-8" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="f-blur-16" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>

        {/* ---------- CLIPS ---------- */}
        <clipPath id="cp-wall">
          <path d="M-200,-120 H1800 V1040 H-200 Z M250,80 V500 H700 V80 Z" clipRule="evenodd" />
        </clipPath>
        <clipPath id="cp-window-wide">
          <rect x="205" y="45" width="540" height="490" />
        </clipPath>
        <clipPath id="cp-tv">
          <path d="M442,374 Q554,366 666,374 Q676,448 666,522 Q554,530 442,522 Q432,448 442,374 Z" />
        </clipPath>
        <clipPath id="cp-clockdoor">
          <rect x="866" y="168" width="68" height="158" rx="6" />
        </clipPath>
        <clipPath id="cp-poster">
          <rect x="1165" y="62" width="250" height="370" />
        </clipPath>
        <clipPath id="cp-phich">
          <rect x="790" y="486" width="56" height="214" />
        </clipPath>
      </defs>
    </svg>
  )
}
