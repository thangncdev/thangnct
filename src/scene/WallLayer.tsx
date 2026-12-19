import { memo } from 'react'
import { useNow } from '../lib/hooks'
import { getVietnameseDateInfo } from '../lib/lunarCalendar'
import { Hotspot, type HotspotHandlers } from './Hotspot'
import { gearPath } from './sceneUtils'

const BARS = Array.from({ length: 9 }, (_, i) => 314 + i * 46)

/* ------------------------------------------------------------------ */
/* Louvered shutter (cửa chớp)                                         */
/* ------------------------------------------------------------------ */
function Shutter({ x, hingeRight }: { x: number; hingeRight: boolean }) {
  const w = 104
  const panels = [
    { y: 76, h: 204 },
    { y: 296, h: 208 },
  ]
  return (
    <g filter="url(#f-shadow-sm)">
      <rect x={x} y="62" width={w} height="456" rx="3" fill="url(#g-mint)" stroke="#2c4a40" strokeWidth="2" />
      {panels.map((p) => (
        <g key={p.y}>
          <rect x={x + 10} y={p.y} width={w - 20} height={p.h} fill="url(#g-mint-dark)" stroke="#2c4a40" strokeOpacity="0.6" />
          {Array.from({ length: Math.floor(p.h / 14) }).map((_, k) => (
            <g key={k}>
              <rect x={x + 12} y={p.y + 3 + k * 14} width={w - 24} height="10" fill="url(#g-slat)" />
              <rect x={x + 12} y={p.y + 13 + k * 14} width={w - 24} height="2" fill="#1f3a31" opacity="0.6" />
            </g>
          ))}
        </g>
      ))}
      {/* worn paint showing old wood */}
      <path d={`M${x + 6},${120} q6,-4 9,3 q-2,8 -8,6 Z`} fill="#c9b48c" opacity="0.6" />
      <path d={`M${x + w - 14},${430} q7,-2 8,6 q-4,6 -9,2 Z`} fill="#c9b48c" opacity="0.55" />
      <path d={`M${x + 30},${510} q10,-3 16,1 q-6,5 -16,-1 Z`} fill="#c9b48c" opacity="0.5" />
      {/* hinges */}
      {[100, 300, 480].map((y) => (
        <rect key={y} x={hingeRight ? x + w - 5 : x - 1} y={y} width="6" height="22" rx="1.5" fill="#2a2a26" />
      ))}
      {/* hook */}
      <circle cx={hingeRight ? x + 10 : x + w - 10} cy="292" r="3" fill="#2a2a26" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Pendulum wall clock — real time                                    */
/* ------------------------------------------------------------------ */
function WallClock() {
  const now = useNow(1000)
  const s = now.getSeconds()
  const m = now.getMinutes()
  const h = now.getHours()
  const hDeg = ((h % 12) + m / 60) * 30
  const mDeg = (m + s / 60) * 6
  const sDeg = s * 6
  const cx = 900
  const cy = 112

  return (
    <g>
      <g filter="url(#f-shadow)">
        <path d="M893,46 Q900,26 907,46 Z" fill="url(#g-gold)" />
        <path
          d="M852,112 Q852,52 900,46 Q948,52 948,112 L948,334 Q948,344 938,344 L862,344 Q852,344 852,334 Z"
          fill="url(#g-walnut)"
          stroke="#2a160a"
          strokeWidth="2"
        />
        <path d="M852,112 Q852,52 900,46 Q948,52 948,112 L948,334 Q948,344 938,344 L862,344 Q852,344 852,334 Z" fill="#000" filter="url(#f-wood)" opacity="0.6" />
        <rect x="846" y="340" width="108" height="10" rx="3" fill="#3e2210" />
        <path d="M884,350 L916,350 L900,366 Z" fill="#3e2210" />
      </g>
      {/* face */}
      <circle cx={cx} cy={cy} r="38" fill="url(#g-gold)" />
      <circle cx={cx} cy={cy} r="34" fill="#f4ebd3" />
      <circle cx={cx} cy={cy} r="34" fill="url(#g-paper-age)" />
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i * 6 * Math.PI) / 180
        const r1 = i % 5 === 0 ? 27 : 30
        return (
          <line
            key={i}
            x1={cx + Math.sin(a) * r1}
            y1={cy - Math.cos(a) * r1}
            x2={cx + Math.sin(a) * 32}
            y2={cy - Math.cos(a) * 32}
            stroke="#2a1d12"
            strokeWidth={i % 5 === 0 ? 1.6 : 0.6}
          />
        )
      })}
      {[
        ['XII', 0, -19],
        ['III', 19, 3.5],
        ['VI', 0, 25],
        ['IX', -19, 3.5],
      ].map(([t, dx, dy]) => (
        <text key={t as string} x={cx + (dx as number)} y={cy + (dy as number)} fontSize="8" textAnchor="middle" fill="#2a1d12" fontFamily="Newsreader, serif" fontWeight="600">
          {t}
        </text>
      ))}
      <line x1={cx} y1={cy} x2={cx} y2={cy - 17} stroke="#1b120a" strokeWidth="3" strokeLinecap="round" transform={`rotate(${hDeg} ${cx} ${cy})`} />
      <line x1={cx} y1={cy + 4} x2={cx} y2={cy - 26} stroke="#1b120a" strokeWidth="2" strokeLinecap="round" transform={`rotate(${mDeg} ${cx} ${cy})`} />
      <line x1={cx} y1={cy + 6} x2={cx} y2={cy - 28} stroke="#b3261e" strokeWidth="0.9" transform={`rotate(${sDeg} ${cx} ${cy})`} />
      <circle cx={cx} cy={cy} r="2.6" fill="url(#g-gold)" />
      {/* glass door with swinging pendulum */}
      <rect x="866" y="168" width="68" height="158" rx="6" fill="#140b05" opacity="0.75" />
      <g clipPath="url(#cp-clockdoor)">
        <g className="pendulum" style={{ transformOrigin: '900px 168px' }}>
          <line x1="900" y1="168" x2="900" y2="290" stroke="url(#g-gold)" strokeWidth="3" />
          <circle cx="900" cy="296" r="14" fill="url(#g-gold)" />
          <circle cx="896" cy="292" r="4" fill="#fff6d0" opacity="0.6" />
        </g>
        <path d="M866,176 L900,168 L874,326 L866,326 Z" fill="#fff" opacity="0.08" />
      </g>
      <rect x="866" y="168" width="68" height="158" rx="6" fill="none" stroke="url(#g-gold)" strokeWidth="2" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Red lacquer "lịch bloc" — real date & lunar date                   */
/* ------------------------------------------------------------------ */
function WallCalendar() {
  const d = getVietnameseDateInfo(useNow(30000))
  const isSunday = d.weekday === 'Chủ Nhật'
  return (
    <g>
      <circle cx="1055" cy="84" r="3.5" fill="#3a2a1a" />
      <path d="M1055,84 L1002,128 M1055,84 L1108,128" stroke="#5a3a1f" strokeWidth="1.2" />
      <g filter="url(#f-shadow)">
        <path d="M985,138 Q1055,92 1125,138 V352 Q1125,358 1119,358 H991 Q985,358 985,352 Z" fill="url(#g-lacquer)" stroke="#5c0f0c" strokeWidth="2" />
      </g>
      <path d="M992,141 Q1055,101 1118,141 V350 H992 Z" fill="none" stroke="url(#g-gold)" strokeWidth="2" />
      <text x="1055" y="134" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="15" fontWeight="600" fill="url(#g-gold)" letterSpacing="2">
        {d.solarYear}
      </text>
      <path d="M1018,140 q8,-6 16,0 M1076,140 q8,-6 16,0" stroke="url(#g-gold)" strokeWidth="1.2" fill="none" />
      {/* tear-off pad */}
      <rect x="997" y="150" width="116" height="196" fill="#f7efdc" />
      <rect x="999" y="346" width="112" height="3" fill="#e2d6bb" />
      <rect x="1001" y="349" width="108" height="3" fill="#d1c3a3" />
      <rect x="997" y="150" width="116" height="22" fill="#c4221c" />
      <text x="1055" y="166" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="12" fill="#fff3dc" letterSpacing="2">
        THÁNG {d.solarMonth}
      </text>
      <text x="1055" y="190" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="11" fill="#7a2a1e" letterSpacing="1.5">
        {d.weekday.toUpperCase()}
      </text>
      <text x="1055" y="262" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="76" fontWeight="700" fill={isSunday ? '#c4221c' : '#1f2a44'}>
        {d.solarDay}
      </text>
      <line x1="1010" y1="278" x2="1100" y2="278" stroke="#d6c7a6" />
      <text x="1055" y="296" textAnchor="middle" fontFamily="Be Vietnam Pro, sans-serif" fontSize="11" fontWeight="600" fill="#3a2a1f">
        Âm lịch {d.lunarDay}/{d.lunarMonth}
      </text>
      <text x="1055" y="312" textAnchor="middle" fontFamily="Be Vietnam Pro, sans-serif" fontSize="9.5" fill="#7d5b40">
        Ngày {d.canChiDay}
      </text>
      <rect x="1018" y="322" width="74" height="2" fill="#bba98a" />
      <rect x="1026" y="328" width="58" height="2" fill="#bba98a" />
      <path d="M1113,346 L1113,324 Q1104,340 1091,346 Z" fill="#e6d9bc" />
      <path d="M1113,324 Q1104,340 1091,346" stroke="#b8a582" fill="none" />
      <rect x="997" y="150" width="116" height="196" fill="url(#g-paper-age)" opacity="0.6" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Propaganda-style poster, personalised                              */
/* ------------------------------------------------------------------ */
function Poster() {
  const cx = 1290
  const cy = 330
  return (
    <g>
      <g filter="url(#f-shadow)">
        <path d="M1165,62 H1415 V432 H1188 L1165,410 Z" fill="url(#g-poster)" />
      </g>
      <g clipPath="url(#cp-poster)">
        {Array.from({ length: 18 }).map((_, i) => {
          const a1 = (i / 18) * Math.PI * 2
          const a2 = ((i + 0.5) / 18) * Math.PI * 2
          return (
            <path
              key={i}
              d={`M${cx},${cy} L${cx + Math.cos(a1) * 420},${cy + Math.sin(a1) * 420} L${cx + Math.cos(a2) * 420},${cy + Math.sin(a2) * 420} Z`}
              fill="#e45a40"
              opacity="0.5"
            />
          )
        })}
        <circle cx={cx} cy={cy} r="84" fill="#f6d585" opacity="0.95" />
        <path d={gearPath(cx, cy, 70, 56, 14)} fill="#a8251c" />
        <circle cx={cx} cy={cy} r="40" fill="#f6d585" />
        {/* light bulb = sáng tạo */}
        <path d={`M${cx - 15},${cy - 4} a15,15 0 1,1 30,0 c0,8 -6,11 -7,18 h-16 c-1,-7 -7,-10 -7,-18 Z`} fill="#fff6dc" stroke="#a8251c" strokeWidth="2.5" />
        <rect x={cx - 8} y={cy + 15} width="16" height="9" rx="2" fill="#a8251c" />
        <path d={`M${cx - 5},${cy + 2} l5,-7 l5,7`} stroke="#d9481f" strokeWidth="2" fill="none" />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = Math.PI + (i / 4) * Math.PI
          return (
            <line key={i} x1={cx + Math.cos(a) * 24} y1={cy - 6 + Math.sin(a) * 24} x2={cx + Math.cos(a) * 32} y2={cy - 6 + Math.sin(a) * 32} stroke="#a8251c" strokeWidth="3" strokeLinecap="round" />
          )
        })}

        <text x={cx} y="92" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="10" fill="#f7dcb0" letterSpacing="3">
          XƯỞNG CODE THANGNCT
        </text>
        <text x={cx + 3} y="156" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="58" fill="#5e0f0a">
          SÁNG TẠO
        </text>
        <text x={cx} y="153" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="58" fill="#fbeacb">
          SÁNG TẠO
        </text>
        <text x={cx} y="190" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="600" fontSize="24" fill="#f6c94f" letterSpacing="4">
          LÀ VINH QUANG
        </text>
        <rect x="1165" y="392" width="250" height="40" fill="#f1e0bb" />
        <text x={cx} y="417" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="13" fontWeight="600" fill="#a8251c" letterSpacing="1.5">
          MỖI DÒNG CODE · MỘT VIÊN GẠCH
        </text>
        <line x1="1165" y1="247" x2="1415" y2="247" stroke="#fff" strokeOpacity="0.12" />
        <line x1={cx} y1="62" x2={cx} y2="432" stroke="#000" strokeOpacity="0.08" />
        <rect x="1165" y="62" width="250" height="370" fill="url(#g-paper-age)" />
        <rect x="1165" y="62" width="250" height="370" fill="#000" filter="url(#f-grain)" opacity="0.8" />
      </g>
      {/* folded torn corner */}
      <path d="M1165,410 L1188,432 L1186,412 Z" fill="#e8d3a8" />
      {[
        [1172, 70, '#d63b2f'],
        [1408, 70, '#2f6fd6'],
        [1408, 424, '#e0b52f'],
      ].map(([x, y, c]) => (
        <g key={`${x}${y}`}>
          <circle cx={x as number} cy={(y as number) + 2} r="5" fill="#000" opacity="0.3" />
          <circle cx={x as number} cy={y as number} r="5" fill={c as string} />
          <circle cx={(x as number) - 1.5} cy={(y as number) - 1.5} r="1.6" fill="#fff" opacity="0.7" />
        </g>
      ))}
    </g>
  )
}

function Certificate() {
  return (
    <g>
      <g filter="url(#f-shadow-sm)">
        <rect x="1440" y="112" width="96" height="132" rx="3" fill="#3b2414" />
      </g>
      <rect x="1446" y="118" width="84" height="120" fill="#f3e8cc" />
      <rect x="1450" y="122" width="76" height="112" fill="none" stroke="url(#g-gold)" strokeWidth="1.5" />
      <text x="1488" y="146" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="12" fontWeight="700" fill="#c4221c" letterSpacing="1">
        GIẤY KHEN
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={1458} y={158 + i * 10} width={60 - (i % 2) * 14} height="2" fill="#6a5a45" opacity="0.6" />
      ))}
      <circle cx="1508" cy="216" r="10" fill="none" stroke="#c4221c" strokeWidth="1.6" opacity="0.8" />
      <rect x="1446" y="118" width="84" height="120" fill="url(#g-paper-age)" />
    </g>
  )
}

function Wiring() {
  return (
    <g>
      <path d="M760,30 H1640 M836,30 V404 M836,438 V560" stroke="#2b2520" strokeWidth="2.4" fill="none" />
      {[790, 980, 1160, 1340, 1520].map((x) => (
        <circle key={x} cx={x} cy="30" r="5" fill="#efe9dc" stroke="#9b9283" />
      ))}
      {[130, 280, 500].map((y) => (
        <circle key={y} cx="836" cy={y} r="5" fill="#efe9dc" stroke="#9b9283" />
      ))}
      <g filter="url(#f-shadow-sm)">
        <rect x="824" y="402" width="24" height="38" rx="3" fill="#efe7d4" stroke="#9c9080" />
      </g>
      <rect x="832" y="412" width="8" height="12" rx="2" fill="#3a332a" />
    </g>
  )
}

/* ------------------------------------------------------------------ */

export const WallLayer = memo(function WallLayer(props: HotspotHandlers) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Lime-washed wall with aged blotches and green dado */}
      <g clipPath="url(#cp-wall)">
        <rect x="-200" y="-120" width="2000" height="1160" fill="url(#g-wall)" />
        <rect x="-200" y="-120" width="2000" height="1160" fill="#000" filter="url(#f-plaster)" opacity="0.55" />
        <rect x="-200" y="-120" width="2000" height="1160" fill="#000" filter="url(#f-grain)" opacity="0.7" />
        <ellipse cx="1500" cy="0" rx="240" ry="70" fill="#6b4a22" opacity="0.18" filter="url(#f-blur-16)" />
        <rect x="-200" y="-120" width="2000" height="300" fill="url(#g-ceiling)" />
        <rect x="-200" y="548" width="2000" height="500" style={{ fill: 'var(--dado)' }} />
        <rect x="-200" y="548" width="2000" height="500" fill="#000" filter="url(#f-plaster)" opacity="0.45" />
        <rect x="-200" y="548" width="2000" height="80" fill="url(#g-dado-shade)" />
        <rect x="-200" y="544" width="2000" height="5" fill="#3d5f52" opacity="0.8" />
        <rect x="-200" y="520" width="2000" height="16" fill="url(#g-under-sill)" opacity="0" />
        <rect x="228" y="522" width="500" height="18" fill="url(#g-under-sill)" />
      </g>

      {/* Window reveal (wall thickness) */}
      <path d="M250,80 L283,101 L283,496 L250,500 Z" fill="url(#g-wall)" />
      <path d="M250,80 L283,101 L283,496 L250,500 Z" fill="#000" opacity="0.32" />
      <path d="M250,80 L700,80 L700,101 L283,101 Z" fill="url(#g-wall)" />
      <path d="M250,80 L700,80 L700,101 L283,101 Z" fill="#000" opacity="0.42" />

      <Hotspot {...props} id="weather" label="Cửa sổ song sắt — Thời tiết" beacon={[475, 118]}>
        <rect x="250" y="80" width="450" height="420" fill="transparent" />
        {/* iron bars */}
        {BARS.map((x) => (
          <g key={x}>
            <rect x={x - 3.5} y="101" width="7" height="395" fill="url(#g-iron)" />
            <rect x={x - 1} y="101" width="1.5" height="395" fill="#8a8f8c" opacity="0.5" />
          </g>
        ))}
        {[190, 410].map((y) => (
          <g key={y}>
            <rect x="283" y={y} width="417" height="7" fill="#1e2120" />
            <rect x="283" y={y} width="417" height="1.5" fill="#7d8380" opacity="0.6" />
          </g>
        ))}
        <rect x="358" y="300" width="3" height="40" fill="#7a3f1d" opacity="0.4" />
        {/* painted frame */}
        <path d="M232,62 H718 V518 H232 Z M250,80 V500 H700 V80 Z" fillRule="evenodd" fill="url(#g-mint)" stroke="#2c4a40" strokeWidth="1.5" />
        <path d="M232,62 H718 V518 H232 Z M250,80 V500 H700 V80 Z" fillRule="evenodd" fill="#000" filter="url(#f-grain)" opacity="0.5" />
        <rect x="232" y="62" width="486" height="3" fill="#a5cdbd" opacity="0.6" />
      </Hotspot>

      <Shutter x={128} hingeRight />
      <Shutter x={718} hingeRight={false} />

      {/* Window sill + little things on it */}
      <path d="M230,494 H720 L734,506 H216 Z" fill="#8fb5a6" />
      <rect x="216" y="506" width="518" height="15" fill="#5c8777" />
      <rect x="216" y="506" width="518" height="2" fill="#2c4a40" opacity="0.6" />
      <g>
        <path d="M300,454 q-4,10 -4,22 v14 q0,6 8,6 h12 q8,0 8,-6 v-14 q0,-12 -4,-22 Z" fill="#c9e6dc" opacity="0.4" stroke="#fff" strokeOpacity="0.5" />
        <rect x="304" y="446" width="12" height="9" rx="2" fill="#c9e6dc" opacity="0.5" />
        <path d="M310,446 C308,420 316,404 312,386" stroke="#3d6b3a" strokeWidth="2" fill="none" />
        <circle cx="312" cy="384" r="7" fill="#d8453b" />
        <circle cx="312" cy="384" r="2.5" fill="#f7d36b" />
        <ellipse cx="320" cy="414" rx="7" ry="3" fill="#4f8048" transform="rotate(-30 320 414)" />
      </g>
      <g>
        <path d="M634,470 h40 l-5,26 h-30 Z" fill="url(#g-terracotta)" />
        <rect x="631" y="466" width="46" height="7" rx="2" fill="#b65a34" />
        {[-30, -12, 6, 22, 38].map((a, i) => (
          <ellipse key={i} cx={654 + Math.sin((a * Math.PI) / 180) * 18} cy={452 - Math.cos((a * Math.PI) / 180) * 10} rx="5" ry="16" fill={i % 2 ? '#4f8a4a' : '#3b6f39'} transform={`rotate(${a} ${654 + Math.sin((a * Math.PI) / 180) * 18} ${452 - Math.cos((a * Math.PI) / 180) * 10})`} />
        ))}
      </g>

      <Wiring />

      <Hotspot {...props} id="clock" label="Đồng hồ quả lắc">
        <WallClock />
      </Hotspot>

      <Hotspot {...props} id="calendar" label="Lịch bloc treo tường" beacon={[1125, 150]}>
        <WallCalendar />
      </Hotspot>

      <Poster />
      <Certificate />
    </svg>
  )
})
