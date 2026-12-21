import { memo } from 'react'
import { useNow } from '../lib/hooks'
import { getVietnameseDateInfo } from '../lib/lunarCalendar'
import { Hotspot, type HotspotHandlers } from './Hotspot'
import { gearPath } from './sceneUtils'

const BARS = Array.from({ length: 9 }, (_, i) => 314 + i * 46)

/* ------------------------------------------------------------------ */
/* Louvered shutter (cửa chớp)                                         */
/* ------------------------------------------------------------------ */
function Shutter({ x, hingeRight, lite }: { x: number; hingeRight: boolean; lite: boolean }) {
  const w = 104
  const panels = [
    { y: 76, h: 204 },
    { y: 296, h: 208 },
  ]
  return (
    <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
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
/* Small Wooden Wall Bookshelf (Kệ sách gỗ nhỏ góc trái)              */
/* ------------------------------------------------------------------ */
function WallBookshelf({ lite }: { lite: boolean }) {
  return (
    <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
      {/* Side brackets */}
      <rect x="34" y="274" width="6" height="174" rx="1.5" fill="#4f2a14" stroke="#261207" strokeWidth="1" />
      <rect x="112" y="274" width="6" height="174" rx="1.5" fill="#4f2a14" stroke="#261207" strokeWidth="1" />
      {/* Upper shelf plank */}
      <rect x="30" y="346" width="92" height="9" rx="1.5" fill="url(#g-walnut)" stroke="#261207" strokeWidth="1.2" />
      {/* Lower shelf plank */}
      <rect x="30" y="438" width="92" height="10" rx="1.5" fill="url(#g-walnut)" stroke="#261207" strokeWidth="1.2" />

      {/* Top row: upright vintage Vietnamese paperbacks */}
      <rect x="42" y="290" width="11" height="56" rx="1" fill="#8f2920" stroke="#42110c" strokeWidth="0.9" />
      <line x1="47.5" y1="296" x2="47.5" y2="338" stroke="#f0cf84" strokeWidth="1" opacity="0.7" />
      <rect x="54" y="298" width="10" height="48" rx="1" fill="#2c5947" stroke="#142e24" strokeWidth="0.9" />
      <rect x="65" y="286" width="12" height="60" rx="1" fill="#d9c69a" stroke="#7d6946" strokeWidth="0.9" />
      <rect x="67" y="294" width="8" height="4" fill="#a8241b" />
      <rect x="78" y="302" width="10" height="44" rx="1" fill="#284673" stroke="#13233d" strokeWidth="0.9" />
      {/* Leaning book */}
      <g transform="rotate(-14 96 322)">
        <rect x="92" y="296" width="10" height="50" rx="1" fill="#b86b2b" stroke="#522c0d" strokeWidth="0.9" />
      </g>

      {/* Bottom row: horizontal stack of old notebooks + tiny brass tin */}
      <rect x="42" y="424" width="44" height="14" rx="1.5" fill="#5e341c" stroke="#29150a" strokeWidth="0.9" />
      <rect x="45" y="411" width="40" height="13" rx="1.5" fill="#dfd0a8" stroke="#806b48" strokeWidth="0.9" />
      <rect x="48" y="400" width="35" height="11" rx="1.5" fill="#9e2a22" stroke="#4f120e" strokeWidth="0.9" />
      {/* Small vintage tea tin / pen holder */}
      <rect x="92" y="410" width="18" height="28" rx="2" fill="#2d6e4c" stroke="#143624" strokeWidth="1" />
      <rect x="92" y="416" width="18" height="5" fill="#e6be5c" opacity="0.85" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Pendulum wall clock — real time                                    */
/* ------------------------------------------------------------------ */
function WallClock({ lite }: { lite: boolean }) {
  const now = useNow(lite ? 15000 : 1000)
  const s = now.getSeconds()
  const m = now.getMinutes()
  const h = now.getHours()
  const hDeg = ((h % 12) + m / 60) * 30
  const mDeg = (m + s / 60) * 6
  const sDeg = s * 6
  const cx = 900
  const cy = 128

  return (
    <g transform="translate(0 16)">
      <g filter={lite ? undefined : 'url(#f-shadow)'}>
        <path d="M893,46 Q900,26 907,46 Z" fill="url(#g-gold)" />
        <path
          d="M852,112 Q852,52 900,46 Q948,52 948,112 L948,334 Q948,344 938,344 L862,344 Q852,344 852,334 Z"
          fill="url(#g-walnut)"
          stroke="#2a160a"
          strokeWidth="2"
        />
        {!lite && (
          <path d="M852,112 Q852,52 900,46 Q948,52 948,112 L948,334 Q948,344 938,344 L862,344 Q852,344 852,334 Z" fill="#000" filter="url(#f-wood)" opacity="0.6" />
        )}
        <rect x="846" y="340" width="108" height="10" rx="3" fill="#3e2210" />
        <path d="M884,350 L916,350 L900,366 Z" fill="#3e2210" />
      </g>
      {/* face */}
      <circle cx={cx} cy={cy - 16} r="38" fill="url(#g-gold)" />
      <circle cx={cx} cy={cy - 16} r="34" fill="#f4ebd3" />
      <circle cx={cx} cy={cy - 16} r="34" fill="url(#g-paper-age)" />
      {Array.from({ length: 60 }).map((_, i) => {
        const a = (i * 6 * Math.PI) / 180
        const r1 = i % 5 === 0 ? 27 : 30
        return (
          <line
            key={i}
            x1={cx + Math.sin(a) * r1}
            y1={cy - 16 - Math.cos(a) * r1}
            x2={cx + Math.sin(a) * 32}
            y2={cy - 16 - Math.cos(a) * 32}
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
        <text key={t as string} x={cx + (dx as number)} y={cy - 16 + (dy as number)} fontSize="8" textAnchor="middle" fill="#2a1d12" fontFamily="Newsreader, serif" fontWeight="600">
          {t}
        </text>
      ))}
      <line x1={cx} y1={cy - 16} x2={cx} y2={cy - 33} stroke="#1b120a" strokeWidth="3" strokeLinecap="round" transform={`rotate(${hDeg} ${cx} ${cy - 16})`} />
      <line x1={cx} y1={cy - 12} x2={cx} y2={cy - 42} stroke="#1b120a" strokeWidth="2" strokeLinecap="round" transform={`rotate(${mDeg} ${cx} ${cy - 16})`} />
      {!lite && <line x1={cx} y1={cy - 10} x2={cx} y2={cy - 44} stroke="#b3261e" strokeWidth="0.9" transform={`rotate(${sDeg} ${cx} ${cy - 16})`} />}
      <circle cx={cx} cy={cy - 16} r="2.6" fill="url(#g-gold)" />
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
function WallCalendar({ lite }: { lite: boolean }) {
  const d = getVietnameseDateInfo(useNow(30000))
  const isSunday = d.weekday === 'Chủ Nhật'
  return (
    <g>
      <circle cx="1055" cy="84" r="3.5" fill="#3a2a1a" />
      <path d="M1055,84 L1002,128 M1055,84 L1108,128" stroke="#5a3a1f" strokeWidth="1.2" />
      <g filter={lite ? undefined : 'url(#f-shadow)'}>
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
function Poster({ lite }: { lite: boolean }) {
  const cx = 1290
  const cy = 330
  return (
    <g>
      <g filter={lite ? undefined : 'url(#f-shadow)'}>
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
          GÓC NHÀ · THANGNCT
        </text>
        <text x={cx + 3} y="156" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="56" fill="#5e0f0a">
          LAO ĐỘNG
        </text>
        <text x={cx} y="153" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="56" fill="#fbeacb">
          LAO ĐỘNG
        </text>
        <text x={cx} y="190" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="600" fontSize="24" fill="#f6c94f" letterSpacing="4">
          LÀ VINH QUANG
        </text>
        <rect x="1165" y="392" width="250" height="40" fill="#f1e0bb" />
        <text x={cx} y="417" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="13" fontWeight="600" fill="#a8251c" letterSpacing="1.5">
          GÓC NHỎ HÀ NỘI · LÀM ĐIỀU TỬ TẾ
        </text>
        <line x1="1165" y1="247" x2="1415" y2="247" stroke="#fff" strokeOpacity="0.12" />
        <line x1={cx} y1="62" x2={cx} y2="432" stroke="#000" strokeOpacity="0.08" />
        <rect x="1165" y="62" width="250" height="370" fill="url(#g-paper-age)" />
        {!lite && <rect x="1165" y="62" width="250" height="370" fill="#000" filter="url(#f-grain)" opacity="0.8" />}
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

function Certificate({ lite }: { lite: boolean }) {
  return (
    <g transform="translate(-26 14)">
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        <rect x="1440" y="112" width="94" height="130" rx="3" fill="#3b2414" />
      </g>
      <rect x="1446" y="118" width="82" height="118" fill="#f3e8cc" />
      <rect x="1450" y="122" width="74" height="110" fill="none" stroke="url(#g-gold)" strokeWidth="1.5" />
      <text x="1487" y="146" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="12" fontWeight="700" fill="#c4221c" letterSpacing="1">
        GIẤY KHEN
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={1458} y={158 + i * 10} width={58 - (i % 2) * 14} height="2" fill="#6a5a45" opacity="0.6" />
      ))}
      <circle cx="1506" cy="214" r="10" fill="none" stroke="#c4221c" strokeWidth="1.6" opacity="0.8" />
      <rect x="1446" y="118" width="82" height="118" fill="url(#g-paper-age)" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Framed Chelsea FC & Fernando Torres #9 Tribute Poster on Right Wall */
/* ------------------------------------------------------------------ */
function ChelseaTorresFrame({ lite }: { lite: boolean }) {
  return (
    <g transform="translate(1414 274)">
      {/* Dark wooden frame */}
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        <rect x="0" y="0" width="96" height="138" rx="3" fill="#1e2a3d" stroke="#0c1524" strokeWidth="1.6" />
      </g>
      {/* Royal Blue Chelsea Poster Canvas */}
      <rect x="5" y="5" width="86" height="128" fill="#034694" />
      <rect x="8" y="8" width="80" height="122" fill="none" stroke="#dba111" strokeWidth="1.2" opacity="0.85" />
      {/* Subtle diagonal stadium floodlight rays */}
      <polygon points="5,5 46,5 88,92 5,45" fill="#1e6bd6" opacity="0.28" />
      {/* Top Club Header */}
      <text x="48" y="21" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="8.5" fontWeight="700" fill="#f5d478" letterSpacing="1.8">
        CHELSEA FC
      </text>
      {/* Stylized Royal Blue Matchday Jersey (#9 TORRES) */}
      <path
        d="M32,30 L40,27 Q48,32 56,27 L64,30 L76,42 L68,52 L63,47 V86 H33 V47 L28,52 L20,42 Z"
        fill="#0a58b8"
        stroke="#e8eff7"
        strokeWidth="1.3"
      />
      {/* White Collar & Gold Shoulder Trim */}
      <path d="M40,27 Q48,34 56,27" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      <line x1="33" y1="30" x2="22" y2="41" stroke="#dba111" strokeWidth="1.3" />
      <line x1="63" y1="30" x2="74" y2="41" stroke="#dba111" strokeWidth="1.3" />
      {/* TORRES name & iconic #9 */}
      <text x="48" y="45" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="7.5" fontWeight="700" fill="#ffffff" letterSpacing="1.2">
        TORRES
      </text>
      <text x="48" y="77" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="32" fontWeight="700" fill="#ffffff">
        9
      </text>
      {/* Vintage 32-panel ball icon & motto */}
      <circle cx="48" cy="102" r="7" fill="#f7f4eb" stroke="#182230" strokeWidth="1" />
      <polygon points="48,98 51.5,100.5 50,104.5 46,104.5 44.5,100.5" fill="#182230" />
      <text x="48" y="122" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="7" fontWeight="600" fill="#f7e3a1" letterSpacing="1.2">
        EL NIÑO · KTBFFH
      </text>
      {/* Brass tack at top */}
      <circle cx="48" cy="2" r="2.6" fill="url(#g-gold)" />
    </g>
  )
}

function Wiring() {
  return (
    <g pointerEvents="none">
      <path d="M760,30 H1640 M836,30 V404 M836,438 V560" stroke="#2b2520" strokeWidth="2.4" fill="none" />
      {[790, 980, 1160, 1340, 1520].map((x) => (
        <circle key={x} cx={x} cy="30" r="5" fill="#efe9dc" stroke="#9b9283" />
      ))}
      {[130, 280, 500].map((y) => (
        <circle key={y} cx="836" cy={y} r="5" fill="#efe9dc" stroke="#9b9283" />
      ))}
    </g>
  )
}

function WallSwitch({ on, lite }: { on: boolean; lite: boolean }) {
  return (
    <g>
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        <rect x="822" y="400" width="28" height="42" rx="4" fill="#efe7d4" stroke="#9c9080" strokeWidth="1.4" />
      </g>
      <rect x="829" y="409" width="14" height="22" rx="2.5" fill="#d9ceb6" stroke="#8c7f6c" strokeWidth="1" />
      {/* Tactile toggle rocker */}
      <rect
        x="831"
        y={on ? 411 : 419}
        width="10"
        height="10"
        rx="1.8"
        fill={on ? '#c4221c' : '#3a332a'}
      />
      <circle cx="836" cy="436" r="1.8" fill={on ? '#f0a830' : '#857865'} />
    </g>
  )
}

function SleepingCat({ petKey }: { petKey: number }) {
  const happy = petKey > 0
  return (
    <g>
      {/* Soft shadow on window sill */}
      <ellipse cx="484" cy="498" rx="46" ry="7" fill="#1e362d" opacity="0.42" />
      {/* Curled tail */}
      <path
        d="M520,492 C542,494 548,476 534,470 C524,466 518,474 524,480"
        fill="none"
        stroke="#b5763a"
        strokeWidth="8"
        strokeLinecap="round"
        className="cat-tail"
      />
      <path
        d="M520,492 C542,494 548,476 534,470"
        fill="none"
        stroke="#633c1b"
        strokeWidth="2.5"
        strokeDasharray="4 6"
        strokeLinecap="round"
        className="cat-tail"
      />
      {/* Breathing body */}
      <g className="cat-breathe">
        <path
          d="M442,494 C440,464 466,454 494,458 C518,461 528,478 524,494 Z"
          fill="#d69452"
          stroke="#6b421f"
          strokeWidth="1.5"
        />
        {/* Tabby stripes on back */}
        <path d="M472,460 Q478,472 474,484 M488,459 Q494,472 490,486 M504,464 Q508,475 504,487" stroke="#75451d" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.72" />
        {/* Tucked cream belly/paws */}
        <ellipse cx="458" cy="493" rx="14" ry="5" fill="#f3dfc0" />
        {/* Head */}
        <g transform="translate(454 474)">
          {/* Pointy ears */}
          <polygon points="-14,-8 -18,-23 -4,-14" fill="#c98442" stroke="#6b421f" strokeWidth="1.3" />
          <polygon points="-13,-10 -15,-19 -7,-13" fill="#ebbaa0" />
          <polygon points="8,-12 18,-24 16,-8" fill="#c98442" stroke="#6b421f" strokeWidth="1.3" />
          <polygon points="10,-12 15,-20 14,-10" fill="#ebbaa0" />
          {/* Round head */}
          <ellipse cx="0" cy="0" rx="18" ry="15" fill="#df9f5d" stroke="#6b421f" strokeWidth="1.4" />
          {/* Forehead M tabby mark */}
          <path d="M-6,-10 L-3,-5 L0,-9 L3,-5 L6,-10" fill="none" stroke="#6e411b" strokeWidth="1.4" strokeLinecap="round" />
          {/* Eyes: peaceful sleeping or happy squinting */}
          {happy ? (
            <g stroke="#3d2310" strokeWidth="1.6" fill="none" strokeLinecap="round">
              <path d="M-9,0 Q-6,-4 -3,0" />
              <path d="M3,0 Q6,-4 9,0" />
            </g>
          ) : (
            <g stroke="#3d2310" strokeWidth="1.5" fill="none" strokeLinecap="round">
              <path d="M-9,-1 Q-6,3 -3,-1" />
              <path d="M3,-1 Q6,3 9,-1" />
            </g>
          )}
          {/* Pink nose & tiny smile */}
          <polygon points="-2,3 2,3 0,6" fill="#d97b73" />
          <path d="M-4,8 Q0,10 4,8" fill="none" stroke="#5c3618" strokeWidth="1.1" strokeLinecap="round" />
          {/* Whiskers */}
          <g stroke="#5c3618" strokeWidth="0.9" opacity="0.7">
            <line x1="-14" y1="3" x2="-24" y2="1" />
            <line x1="-14" y1="6" x2="-23" y2="7" />
            <line x1="14" y1="3" x2="24" y2="1" />
            <line x1="14" y1="6" x2="23" y2="7" />
          </g>
        </g>
      </g>
      {/* Floating hearts when petted */}
      {petKey > 0 && (
        <g key={petKey} pointerEvents="none">
          <text x="448" y="446" fontSize="14" fill="#e85252" className="heart-float">♥</text>
          <text x="468" y="438" fontSize="11" fill="#ff8f8f" className="heart-float" style={{ animationDelay: '0.18s' }}>♥</text>
        </g>
      )}
    </g>
  )
}

/* ------------------------------------------------------------------ */

export const WallLayer = memo(function WallLayer({
  lite = false,
  ceilingLightOn = false,
  catPetKey = 0,
  ...props
}: HotspotHandlers & { lite?: boolean; ceilingLightOn?: boolean; catPetKey?: number }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* Lime-washed wall with aged blotches and green dado */}
      <g clipPath="url(#cp-wall)">
        <rect x="-200" y="-120" width="2000" height="1160" fill="url(#g-wall)" />
        {!lite && (
          <>
            <rect x="-200" y="-120" width="2000" height="1160" fill="#000" filter="url(#f-plaster)" opacity="0.55" />
            <rect x="-200" y="-120" width="2000" height="1160" fill="#000" filter="url(#f-grain)" opacity="0.7" />
            <ellipse cx="1500" cy="0" rx="240" ry="70" fill="#6b4a22" opacity="0.18" filter="url(#f-blur-16)" />
          </>
        )}
        <rect x="-200" y="-120" width="2000" height="300" fill="url(#g-ceiling)" />
        <rect x="-200" y="548" width="2000" height="500" style={{ fill: 'var(--dado)' }} />
        {!lite && <rect x="-200" y="548" width="2000" height="500" fill="#000" filter="url(#f-plaster)" opacity="0.45" />}
        <rect x="-200" y="548" width="2000" height="80" fill="url(#g-dado-shade)" />
        <rect x="-200" y="544" width="2000" height="5" fill="#3d5f52" opacity="0.8" />
        <rect x="-200" y="520" width="2000" height="16" fill="url(#g-under-sill)" opacity="0" />
        <rect x="228" y="522" width="500" height="18" fill="url(#g-under-sill)" />
        {/* Architectural room corner shadows & vertical corner seams */}
        <rect x="-120" y="-120" width="210" height="1060" fill="url(#g-corner-left)" />
        <line x1="26" y1="-80" x2="26" y2="660" stroke="#221409" strokeWidth="1.5" opacity="0.28" />
        <rect x="1500" y="-120" width="260" height="1060" fill="url(#g-corner-right)" />
        <line x1="1568" y1="-80" x2="1568" y2="660" stroke="#221409" strokeWidth="1.5" opacity="0.26" />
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
        {!lite && <path d="M232,62 H718 V518 H232 Z M250,80 V500 H700 V80 Z" fillRule="evenodd" fill="#000" filter="url(#f-grain)" opacity="0.5" />}
        <rect x="232" y="62" width="486" height="3" fill="#a5cdbd" opacity="0.6" />
      </Hotspot>

      <Shutter x={128} hingeRight lite={lite} />
      <Shutter x={718} hingeRight={false} lite={lite} />

      {/* Window sill + detailed glass flower vase & terracotta succulent */}
      <path d="M230,494 H720 L734,506 H216 Z" fill="#8fb5a6" />
      <rect x="216" y="506" width="518" height="15" fill="#5c8777" />
      <rect x="216" y="506" width="518" height="2" fill="#2c4a40" opacity="0.6" />
      {/* Detailed translucent glass vase with water line & multi-petal flowers */}
      <g>
        <ellipse cx="310" cy="496" rx="15" ry="3.5" fill="#1b3028" opacity="0.4" />
        {/* Stems inside glass */}
        <path d="M310,490 C309,464 313,446 312,422 C311,408 317,396 313,384" stroke="#356333" strokeWidth="2.2" fill="none" />
        <path d="M308,488 C303,466 304,442 296,408" stroke="#42733e" strokeWidth="1.7" fill="none" />
        {/* Glass bottle body */}
        <path d="M300,454 q-5,10 -5,22 v13 q0,7 9,7 h12 q9,0 9,-7 v-13 q0,-12 -5,-22 Z" fill="#c7e8de" opacity="0.42" stroke="#eefbf6" strokeOpacity="0.62" strokeWidth="1.2" />
        {/* Water level inside bottle */}
        <path d="M296,473 h28 v15 q0,6 -8,6 h-12 q-8,0 -8,-6 Z" fill="#8ac4b4" opacity="0.32" />
        <ellipse cx="310" cy="473" rx="13.5" ry="2.2" fill="#e6fbf5" opacity="0.45" />
        {/* Glass bottle neck & specular highlight */}
        <rect x="303" y="445" width="14" height="10" rx="2.5" fill="#d2eee5" opacity="0.52" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.9" />
        <path d="M301,458 q-2,12 -1,28" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.52" fill="none" />
        {/* Multi-petal red flower & bud */}
        <g transform="translate(313 383)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse key={deg} cx="0" cy="-6" rx="4.2" ry="6.2" fill="#d94238" transform={`rotate(${deg})`} />
          ))}
          <circle r="3.4" fill="#f7d56b" />
        </g>
        <g transform="translate(296 406) rotate(-18)">
          <ellipse cx="0" cy="-3" rx="3.2" ry="5" fill="#e87a68" />
          <ellipse cx="-2.5" cy="-1" rx="2.6" ry="4" fill="#d44e42" />
          <ellipse cx="2.5" cy="-1" rx="2.6" ry="4" fill="#d44e42" />
        </g>
        <ellipse cx="321" cy="414" rx="8" ry="3.2" fill="#4f8048" transform="rotate(-28 321 414)" />
        <ellipse cx="301" cy="426" rx="7" ry="2.8" fill="#3f6e3b" transform="rotate(24 301 426)" />
      </g>
      <g>
        <path d="M634,470 h40 l-5,26 h-30 Z" fill="url(#g-terracotta)" />
        <rect x="631" y="466" width="46" height="7" rx="2" fill="#b65a34" />
        {[-30, -12, 6, 22, 38].map((a, i) => (
          <ellipse key={i} cx={654 + Math.sin((a * Math.PI) / 180) * 18} cy={452 - Math.cos((a * Math.PI) / 180) * 10} rx="5" ry="16" fill={i % 2 ? '#4f8a4a' : '#3b6f39'} transform={`rotate(${a} ${654 + Math.sin((a * Math.PI) / 180) * 18} ${452 - Math.cos((a * Math.PI) / 180) * 10})`} />
        ))}
      </g>

      <Hotspot {...props} id="cat" label="Mèo mướp ngủ trên bậu cửa sổ — Bấm để vuốt ve">
        <SleepingCat petKey={catPetKey} />
      </Hotspot>

      <Hotspot {...props} id="bookshelf" label="Kệ sách gỗ — Tủ sách & Ghi chép" beacon={[76, 286]}>
        <WallBookshelf lite={lite} />
      </Hotspot>

      <Wiring />

      <Hotspot {...props} id="wallSwitch" label={ceilingLightOn ? 'Công tắc đèn trần — Bấm để tắt' : 'Công tắc đèn trần — Bấm để bật'}>
        <WallSwitch on={ceilingLightOn} lite={lite} />
      </Hotspot>

      <Hotspot {...props} id="clock" label="Đồng hồ quả lắc">
        <WallClock lite={lite} />
      </Hotspot>

      <Hotspot {...props} id="calendar" label="Lịch bloc treo tường" beacon={[1125, 160]}>
        <g transform="translate(0 12)">
          <WallCalendar lite={lite} />
        </g>
      </Hotspot>

      <g transform="translate(-14 14)">
        <Poster lite={lite} />
      </g>

      <Hotspot {...props} id="certificate" label="Giấy khen treo tường — Thành tựu thi đua" beacon={[1462, 134]}>
        <Certificate lite={lite} />
      </Hotspot>

      <Hotspot {...props} id="football" label="Góc Chelsea FC & Fernando Torres #9 — Lịch thi đấu bóng đá" beacon={[1462, 286]}>
        <ChelseaTorresFrame lite={lite} />
      </Hotspot>
    </svg>
  )
})
