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

export const OutsideLayer = memo(function OutsideLayer({ mood, lite = false }: { mood: SceneMood; lite?: boolean }) {
  const show = (m: SceneMood) => ({ opacity: mood === m ? 1 : 0 })
  const celestialStyle = (active: boolean, inactiveShiftY: number) => ({
    opacity: active ? 1 : 0,
    transform: active ? 'translateY(0px)' : `translateY(${inactiveShiftY}px)`,
  })
  const rainDrops = lite ? RAIN.filter((_, i) => i % 2 === 0) : RAIN

  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="scene-svg" aria-hidden="true">
      <g clipPath="url(#cp-window-wide)">
        {/* SKY */}
        <rect x="200" y="40" width="560" height="500" fill="url(#g-sky)" />

        {/* DAYTIME: High Sun, Rotating Soft Rays & Fluffy Drifting Clouds */}
        <g className="celestial-shift" style={celestialStyle(mood === 'day', 90)}>
          {/* Sun & Halo */}
          <circle cx="388" cy="138" r="118" fill="url(#g-sun-halo)" opacity="0.82" />
          <g className="sun-rays" opacity="0.34" stroke="#fff7d1" strokeWidth="2.2" strokeLinecap="round">
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2
              return (
                <line
                  key={i}
                  x1={388 + Math.cos(a) * 34}
                  y1={138 + Math.sin(a) * 34}
                  x2={388 + Math.cos(a) * 52}
                  y2={138 + Math.sin(a) * 52}
                />
              )
            })}
          </g>
          <circle cx="388" cy="138" r="26" fill="#fff7d6" />
          <circle cx="388" cy="138" r="21" fill="#ffffff" opacity="0.55" />

          {/* Fluffy Layered Drifting White Clouds */}
          <g className="cloud-drift" opacity="0.9">
            <g fill="#f7fbff">
              <ellipse cx="520" cy="134" rx="54" ry="16" />
              <circle cx="496" cy="126" r="18" />
              <circle cx="524" cy="120" r="22" />
              <circle cx="552" cy="128" r="15" />
            </g>
            <ellipse cx="522" cy="144" rx="50" ry="6" fill="#c7dfef" opacity="0.7" />
          </g>
          <g className="cloud-drift-slow" opacity="0.78">
            <g fill="#ffffff">
              <ellipse cx="290" cy="192" rx="46" ry="13" />
              <circle cx="272" cy="186" r="14" />
              <circle cx="296" cy="182" r="17" />
              <circle cx="318" cy="188" r="12" />
            </g>
            <g fill="#f2f8fd" opacity="0.85">
              <ellipse cx="645" cy="182" rx="42" ry="11" />
              <circle cx="634" cy="176" r="13" />
              <circle cx="656" cy="174" r="14" />
            </g>
          </g>

          {/* Distant soaring birds */}
          <g stroke="#365370" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.75">
            <path d="M468,176 q5,-5 10,0 q5,-5 10,0" />
            <path d="M494,164 q4,-4 8,0 q4,-4 8,0" />
          </g>
        </g>

        {/* SUNSET: Low Golden Sun, Coral Drifting Clouds & Returning Birds */}
        <g className="celestial-shift" style={celestialStyle(mood === 'sunset', 70)}>
          <circle cx="560" cy="392" r="158" fill="url(#g-sun-halo)" />
          <circle cx="560" cy="392" r="38" fill="#ffe3a2" />
          <circle cx="560" cy="392" r="28" fill="#fff3cc" opacity="0.65" />
          <g className="cloud-drift-slow" opacity="0.82">
            <ellipse cx="330" cy="148" rx="115" ry="12" fill="#e88f74" opacity="0.58" />
            <ellipse cx="350" cy="144" rx="70" ry="7" fill="#ffd2a6" opacity="0.65" />
            <ellipse cx="520" cy="198" rx="150" ry="10" fill="#f2a477" opacity="0.55" />
            <ellipse cx="540" cy="194" rx="85" ry="5" fill="#ffe0ad" opacity="0.6" />
          </g>
          <g className="cloud-drift" opacity="0.68">
            <ellipse cx="420" cy="248" rx="108" ry="8" fill="#f6b98a" opacity="0.55" />
          </g>
          {/* birds */}
          <g stroke="#3b2a33" strokeWidth="1.6" fill="none" strokeLinecap="round">
            <path d="M380,170 q6,-6 12,0 q6,-6 12,0" />
            <path d="M410,190 q4,-4 8,0 q4,-4 8,0" />
            <path d="M440,160 q5,-5 10,0 q5,-5 10,0" />
          </g>
        </g>

        {/* NIGHT: Luminous Crescent Moon, Twinkling Stars, Shooting Star & Night Clouds */}
        <g className="celestial-shift" style={celestialStyle(mood === 'night', -70)}>
          <circle cx="596" cy="132" r="96" fill="url(#g-moon-halo)" />
          {/* Subtle dark earthshine disc behind crescent */}
          <circle cx="596" cy="132" r="26" fill="#2c3a66" opacity="0.35" />
          <path d="M610,106 a27,27 0 1,0 6,48 a21,21 0 1,1 -6,-48 Z" fill="#f7efd2" />
          {/* Twinkling Starfield */}
          {[
            [248, 88, 1.9, '0s'],
            [298, 138, 1.3, '-0.8s'],
            [356, 82, 2.0, '-1.5s'],
            [418, 118, 1.2, '-2.2s'],
            [472, 74, 1.8, '-0.4s'],
            [528, 148, 1.4, '-1.9s'],
            [676, 92, 1.7, '-2.6s'],
            [718, 158, 1.2, '-1.1s'],
            [278, 198, 1.5, '-0.6s'],
            [334, 168, 1.1, '-2.4s'],
            [448, 142, 1.4, '-1.3s'],
            [504, 102, 1.7, '-2.9s'],
            [642, 118, 1.2, '-0.3s'],
            [386, 128, 1.6, '-1.7s'],
          ].map(([x, y, r, delay], i) => (
            <circle
              key={i}
              cx={x as number}
              cy={y as number}
              r={r as number}
              fill={i % 4 === 0 ? '#dbeaff' : '#fff8df'}
              className="star-twinkle"
              style={{
                transformOrigin: `${x}px ${y}px`,
                animationDelay: delay as string,
              }}
            />
          ))}
          {/* Occasional delicate shooting star */}
          <g className="shooting-star">
            <line x1="510" y1="88" x2="554" y2="68" stroke="#fff9e2" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
            <circle cx="510" cy="88" r="2.2" fill="#ffffff" />
          </g>
          {/* Wispy moonlit night clouds */}
          <g className="cloud-drift-slow" opacity="0.22">
            <ellipse cx="360" cy="184" rx="95" ry="14" fill="#6d82b8" />
            <ellipse cx="620" cy="166" rx="80" ry="11" fill="#8299cf" />
          </g>
        </g>

        {/* RAIN: Multi-layered Drifting Storm Clouds (no blur filter on animated nodes) */}
        <g className="fade" style={show('rain')}>
          <g className="cloud-drift-slow">
            <ellipse cx="300" cy="112" rx="165" ry="56" fill="#47535e" opacity="0.66" />
            <ellipse cx="565" cy="96" rx="205" ry="64" fill="#54606b" opacity="0.64" />
          </g>
          <g className="cloud-drift">
            <ellipse cx="445" cy="166" rx="185" ry="38" fill="#68747d" opacity="0.48" />
          </g>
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

        {/* BÀNG TREE with natural asymmetric tiered canopy */}
        <g>
          {/* Gnarled trunk & asymmetric branch forks */}
          <path d="M292,580 C296,506 289,454 301,382 C304,352 308,320 304,282 L314,282 C317,322 313,356 314,386 C315,456 322,506 324,580 Z" fill="#36261b" />
          <path d="M300,456 C272,438 248,430 222,426 M312,424 C344,404 374,398 402,390 M302,368 C278,354 256,348 238,342 M310,334 C336,320 358,314 376,306" stroke="#36261b" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          {[
            { cx: 294, y: 432, rx: 136, ry: 23, rot: -2.2, shift: -10 },
            { cx: 326, y: 384, rx: 118, ry: 21, rot: 1.8, shift: 14 },
            { cx: 288, y: 336, rx: 94, ry: 19, rot: -1.5, shift: -12 },
            { cx: 318, y: 290, rx: 76, ry: 16, rot: 2.1, shift: 8 },
            { cx: 298, y: 252, rx: 44, ry: 13, rot: -2.6, shift: -6 },
          ].map((t, i) => (
            <g
              key={i}
              className="leaf-sway"
              style={{ animationDelay: `${-i * 0.85}s` }}
              transform={`rotate(${t.rot} ${t.cx} ${t.y})`}
            >
              <ellipse cx={t.cx} cy={t.y} rx={t.rx} ry={t.ry} style={{ fill: 'var(--tree)' }} />
              {/* Organic irregular foliage clusters */}
              {[
                { dx: -0.82, dy: -0.15, r: 0.68, col: 'var(--tree)' },
                { dx: -0.58, dy: -0.45, r: 0.72, col: 'var(--tree2)' },
                { dx: -0.24, dy: -0.62, r: 0.78, col: 'var(--tree)' },
                { dx: 0.14, dy: -0.56, r: 0.7, col: 'var(--tree2)' },
                { dx: 0.48, dy: -0.42, r: 0.66, col: 'var(--tree)' },
                { dx: 0.78, dy: -0.12, r: 0.58, col: 'var(--tree2)' },
                { dx: 0.34, dy: 0.18, r: 0.52, col: 'var(--tree)' },
              ].map((leaf, k) => (
                <circle
                  key={k}
                  cx={t.cx + leaf.dx * t.rx + ((i + k) % 3 - 1) * 5}
                  cy={t.y + leaf.dy * t.ry}
                  r={t.ry * leaf.r}
                  style={{ fill: leaf.col }}
                />
              ))}
              {/* Sunlit upper-edge leaf highlights */}
              <ellipse
                cx={t.cx + t.shift}
                cy={t.y - t.ry * 0.58}
                rx={t.rx * 0.48}
                ry={t.ry * 0.3}
                style={{ fill: 'var(--tree3)' }}
                opacity="0.58"
              />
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

        {/* Rain streaks + layered mist + sliding window droplets */}
        <g className="fade" style={show('rain')}>
          {/* Far atmospheric mist */}
          <rect x="200" y="40" width="560" height="500" fill="url(#g-rain-mist)" />
          <g className="rain-fall">
            {[0, -520].map((offset) =>
              rainDrops.map((d, i) => (
                <line
                  key={`${offset}-${i}`}
                  x1={d.x}
                  y1={d.y + offset}
                  x2={d.x - 5}
                  y2={d.y + offset + d.len}
                  stroke="#dfeaf2"
                  strokeOpacity={i % 3 === 0 ? '0.58' : '0.36'}
                  strokeWidth={i % 4 === 0 ? '1.5' : '1.05'}
                />
              )),
            )}
          </g>
          {/* Sliding raindrops clinging to the window edge */}
          {[
            { x: 274, y: 120, delay: '0s', r: 2.2 },
            { x: 332, y: 168, delay: '-1.3s', r: 1.9 },
            { x: 416, y: 112, delay: '-2.7s', r: 2.4 },
            { x: 498, y: 184, delay: '-0.8s', r: 1.8 },
            { x: 586, y: 140, delay: '-3.1s', r: 2.3 },
            { x: 652, y: 210, delay: '-1.9s', r: 2.0 },
          ].map((drop, i) => (
            <g key={i} className="droplet-slide" style={{ animationDelay: drop.delay }}>
              <line x1={drop.x} y1={drop.y - 18} x2={drop.x} y2={drop.y} stroke="#e6f2fa" strokeOpacity="0.28" strokeWidth="1" />
              <ellipse cx={drop.x} cy={drop.y} rx={drop.r * 0.78} ry={drop.r * 1.35} fill="#eef7fc" opacity="0.65" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  )
})
