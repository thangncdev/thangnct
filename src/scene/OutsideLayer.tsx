import { memo } from 'react'
import type { SceneMood } from '../lib/weather'

const lit = (r: number, c: number, salt: number) => (r * 7 + c * 3 + salt) % 5 === 0 || (r + c * 2 + salt) % 7 === 0

/* Pre-computed rain streaks: two identical bands 520px apart for a seamless loop. */
const RAIN = Array.from({ length: 64 }, (_, i) => ({
  x: 205 + ((i * 97) % 560),
  y: (i * 53) % 520,
  len: 16 + ((i * 13) % 16),
}))

function Laundry({ x, y, delay }: { x: number; y: number; delay?: boolean }) {
  const cls = `sway${delay ? ' sway-d' : ''}`
  return (
    <g>
      <line x1={x} y1={y} x2={x + 56} y2={y + 2} stroke="#2b2b2b" strokeWidth="1" />
      <path className={cls} d={`M${x + 6},${y + 1} h14 l3,6 -4,2 v14 h-12 v-14 l-4,-2 Z`} fill="#c94a3f" opacity="0.9" />
      <path className={cls} d={`M${x + 26},${y + 1} h10 v20 h-10 Z`} fill="#e9e3d3" opacity="0.9" />
      <path className={`${cls} sway-d`} d={`M${x + 40},${y + 2} h12 l2,5 -3,1 v12 h-10 v-12 l-3,-1 Z`} fill="#4f74a8" opacity="0.9" />
    </g>
  )
}

function Cage({ x, y }: { x: number; y: number }) {
  return (
    <g opacity="0.85">
      <rect x={x} y={y} width="58" height="58" fill="none" stroke="#2f2c29" strokeWidth="2" />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1={x + 6 + i * 6} y1={y} x2={x + 6 + i * 6} y2={y + 58} stroke="#2f2c29" strokeWidth="1" />
      ))}
      <line x1={x} y1={y + 20} x2={x + 58} y2={y + 20} stroke="#2f2c29" strokeWidth="1.2" />
      {/* potted plant on the cage ledge */}
      <rect x={x + 6} y={y + 50} width="12" height="8" fill="#9c4a2a" />
      <circle cx={x + 12} cy={y + 46} r="6" style={{ fill: 'var(--tree2)' }} />
    </g>
  )
}

export const OutsideLayer = memo(function OutsideLayer({ mood }: { mood: SceneMood }) {
  const show = (m: SceneMood) => ({ opacity: mood === m ? 1 : 0 })

  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="scene-svg" aria-hidden="true">
      <g clipPath="url(#cp-window-wide)">
        {/* SKY */}
        <rect x="200" y="40" width="560" height="500" fill="url(#g-sky)" />

        {/* Sunset sun + long clouds */}
        <g className="fade" style={show('sunset')}>
          <circle cx="560" cy="400" r="150" fill="url(#g-sun-halo)" />
          <circle cx="560" cy="400" r="38" fill="#ffe3a2" />
          <g filter="url(#f-blur-4)" opacity="0.75">
            <ellipse cx="330" cy="150" rx="120" ry="9" fill="#e88f74" />
            <ellipse cx="520" cy="200" rx="160" ry="7" fill="#f2a477" />
            <ellipse cx="420" cy="250" rx="110" ry="6" fill="#f6b98a" />
          </g>
          {/* birds */}
          <g stroke="#3b2a33" strokeWidth="1.6" fill="none" strokeLinecap="round">
            <path d="M380,170 q6,-6 12,0 q6,-6 12,0" />
            <path d="M410,190 q4,-4 8,0 q4,-4 8,0" />
            <path d="M440,160 q5,-5 10,0 q5,-5 10,0" />
          </g>
        </g>

        {/* Night moon & stars */}
        <g className="fade" style={show('night')}>
          <circle cx="600" cy="130" r="80" fill="url(#g-moon-halo)" />
          <path d="M612,104 a28,28 0 1,0 6,48 a22,22 0 1,1 -6,-48 Z" fill="#f4ecd0" />
          {[
            [250, 90], [300, 140], [360, 80], [420, 120], [470, 70], [530, 150], [680, 90], [720, 160], [280, 200],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.1} fill="#fff7dc" opacity={0.6 + (i % 3) * 0.15} />
          ))}
        </g>

        {/* Rain clouds */}
        <g className="fade" style={show('rain')} filter="url(#f-blur-16)">
          <ellipse cx="300" cy="110" rx="160" ry="60" fill="#4d5862" opacity="0.8" />
          <ellipse cx="560" cy="90" rx="200" ry="70" fill="#5a656e" opacity="0.8" />
          <ellipse cx="450" cy="170" rx="180" ry="40" fill="#6c777f" opacity="0.6" />
        </g>

        {/* FAR APARTMENT BLOCKS (khu tập thể xa) */}
        <g>
          <rect x="205" y="262" width="170" height="300" style={{ fill: 'var(--far)' }} />
          <rect x="205" y="256" width="170" height="8" style={{ fill: 'var(--near-shade)' }} opacity="0.6" />
          <rect x="372" y="300" width="130" height="262" style={{ fill: 'var(--far)' }} opacity="0.92" />
          <rect x="372" y="294" width="130" height="8" style={{ fill: 'var(--near-shade)' }} opacity="0.6" />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => (
              <g key={`a${r}${c}`}>
                <rect x={218 + c * 40} y={278 + r * 46} width="18" height="22" style={{ fill: 'var(--win)' }} opacity="0.75" />
                {lit(r, c, 1) && (
                  <rect x={218 + c * 40} y={278 + r * 46} width="18" height="22" fill="#ffcf7a" style={{ opacity: 'var(--lit-op)' }} />
                )}
              </g>
            )),
          )}
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 3 }).map((__, c) => (
              <g key={`b${r}${c}`}>
                <rect x={386 + c * 40} y={316 + r * 46} width="18" height="22" style={{ fill: 'var(--win)' }} opacity="0.7" />
                {lit(r, c, 3) && (
                  <rect x={386 + c * 40} y={316 + r * 46} width="18" height="22" fill="#ffd88e" style={{ opacity: 'var(--lit-op)' }} />
                )}
              </g>
            )),
          )}
        </g>

        {/* NEAR APARTMENT BLOCK */}
        <g>
          <rect x="455" y="176" width="330" height="400" style={{ fill: 'var(--near)' }} />
          {/* roof parapet, water tank, fishbone TV antennas */}
          <rect x="452" y="168" width="336" height="10" style={{ fill: 'var(--near-shade)' }} />
          <rect x="560" y="136" width="56" height="32" style={{ fill: 'var(--near-shade)' }} />
          <rect x="556" y="132" width="64" height="6" style={{ fill: 'var(--near-shade)' }} opacity="0.8" />
          <g stroke="#2a2724" strokeWidth="1.5">
            <line x1="712" y1="98" x2="712" y2="168" />
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1={700 + i} y1={104 + i * 9} x2={724 - i} y2={104 + i * 9} />
            ))}
            <line x1="500" y1="120" x2="500" y2="168" />
            {[0, 1, 2].map((i) => (
              <line key={i} x1={490} y1={126 + i * 9} x2={510} y2={126 + i * 9} />
            ))}
          </g>
          {Array.from({ length: 5 }).map((_, r) => (
            <rect key={`slab${r}`} x="455" y={250 + r * 74} width="330" height="6" style={{ fill: 'var(--near-shade)' }} />
          ))}
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 4 }).map((__, c) => {
              const x = 478 + c * 78
              const y = 192 + r * 74
              return (
                <g key={`n${r}${c}`}>
                  <rect x={x - 3} y={y - 3} width="48" height="54" style={{ fill: 'var(--near-shade)' }} />
                  <rect x={x} y={y} width="42" height="48" style={{ fill: 'var(--win)' }} />
                  {lit(r, c, 2) && <rect x={x} y={y} width="42" height="48" fill="#ffcc75" style={{ opacity: 'var(--lit-op)' }} />}
                  <line x1={x + 21} y1={y} x2={x + 21} y2={y + 48} stroke="#000" strokeOpacity="0.35" />
                  <rect x={x + 18} y={y + 50} width="6" height="22" fill="url(#g-stain)" />
                </g>
              )
            }),
          )}
          {/* "chuồng cọp" balcony cages + laundry */}
          <Cage x={548} y={259} />
          <Cage x={704} y={407} />
          <Cage x={470} y={481} />
          <Laundry x={549} y={262} />
          <Laundry x={705} y={410} delay />
        </g>

        {/* BÀNG TREE with flat tiered canopy */}
        <g>
          <path d="M296,580 C298,500 292,450 304,380 L314,380 C312,450 318,500 320,580 Z" fill="#3a2a1f" />
          <path d="M304,450 C280,430 260,420 236,418 M310,410 C335,392 360,388 384,384" stroke="#3a2a1f" strokeWidth="6" fill="none" />
          {[
            { y: 430, rx: 128, ry: 24 },
            { y: 380, rx: 112, ry: 22 },
            { y: 332, rx: 96, ry: 20 },
            { y: 288, rx: 74, ry: 18 },
            { y: 250, rx: 46, ry: 14 },
          ].map((t, i) => (
            <g key={i} className="leaf-sway" style={{ animationDelay: `${-i * 0.7}s` }}>
              <ellipse cx={308} cy={t.y} rx={t.rx} ry={t.ry} style={{ fill: 'var(--tree)' }} />
              {Array.from({ length: 9 }).map((_, k) => {
                const a = (k / 8) * Math.PI
                return (
                  <circle
                    key={k}
                    cx={308 - Math.cos(a) * t.rx * 0.92}
                    cy={t.y - Math.sin(a) * t.ry * 0.7}
                    r={t.ry * 0.62}
                    style={{ fill: k % 2 ? 'var(--tree2)' : 'var(--tree)' }}
                  />
                )
              })}
              <ellipse cx={300} cy={t.y - t.ry * 0.55} rx={t.rx * 0.55} ry={t.ry * 0.35} style={{ fill: 'var(--tree3)' }} opacity="0.55" />
            </g>
          ))}
        </g>

        {/* CONCRETE POLE + LOA PHƯỜNG + tangled wires */}
        <g>
          <rect x="642" y="84" width="12" height="500" fill="url(#g-concrete)" />
          <rect x="606" y="122" width="84" height="6" fill="#3f3f3c" />
          {[612, 628, 668, 684].map((x) => (
            <rect key={x} x={x - 2} y="114" width="4" height="8" rx="1.5" fill="#e9e4d6" />
          ))}
          <g>
            <rect x="644" y="152" width="8" height="26" fill="#3a3f36" />
            <path d="M644,158 L604,144 L604,186 L644,172 Z" fill="#6c7868" />
            <ellipse cx="604" cy="165" rx="5" ry="21" fill="#2c332a" />
            <path d="M652,158 L692,144 L692,186 L652,172 Z" fill="#5f6b5c" />
            <ellipse cx="692" cy="165" rx="5" ry="21" fill="#262c25" />
          </g>
          <g stroke="#1b1816" fill="none">
            <path d="M612,124 Q420,232 200,196" strokeWidth="1.6" />
            <path d="M612,127 Q430,262 200,222" strokeWidth="1.3" />
            <path d="M628,126 Q450,300 200,262" strokeWidth="1.1" />
            <path d="M684,124 Q720,150 770,146" strokeWidth="1.6" />
            <path d="M684,127 Q726,170 770,168" strokeWidth="1.2" />
            <ellipse cx="630" cy="146" rx="10" ry="5" strokeWidth="1" />
            <ellipse cx="626" cy="150" rx="7" ry="4" strokeWidth="1" />
          </g>
        </g>

        {/* Night street-light glow */}
        <g className="fade" style={show('night')}>
          <circle cx="560" cy="540" r="140" fill="url(#g-streetlight)" />
        </g>

        {/* Rain streaks + mist */}
        <g className="fade" style={show('rain')}>
          <g className="rain-fall">
            {[0, -520].map((offset) =>
              RAIN.map((d, i) => (
                <line
                  key={`${offset}-${i}`}
                  x1={d.x}
                  y1={d.y + offset}
                  x2={d.x - 5}
                  y2={d.y + offset + d.len}
                  stroke="#dfeaf2"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              )),
            )}
          </g>
          <rect x="200" y="40" width="560" height="500" fill="#cdd6db" opacity="0.18" />
        </g>
      </g>
    </svg>
  )
})
