import type { Product } from '../data/content'

/**
 * Procedural monochrome CRT broadcast preview graphic tailored to each product.
 * Rendered directly inside the Neptun 429 black-and-white CRT screen.
 */
export function ProductCrtPreview({ product }: { product: Product }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/25 bg-[#121a16]/90 p-2.5 shadow-inner">
      <div className="mb-1.5 flex items-center justify-between font-mono-vn text-[9px] tracking-widest text-[#b6c9be] uppercase">
        <span>HÌNH PHÁT SÓNG · {product.category}</span>
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#dcebe2] animate-pulse" />
          TRỰC TIẾP
        </span>
      </div>

      <svg
        viewBox="0 0 360 116"
        className="h-24 w-full rounded border border-white/15 bg-[#19231f] sm:h-28"
        aria-hidden="true"
      >
        {/* Subtle CRT test-grid background */}
        <g stroke="#d2e6dc" strokeOpacity="0.1" strokeWidth="0.7">
          {[30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="116" />
          ))}
          {[29, 58, 87].map((y) => (
            <line key={y} x1="0" y1={y} x2="360" y2={y} />
          ))}
        </g>

        {product.id === 'phin-focus' && (
          <g stroke="#e4f1ea" fill="none">
            {/* Pomodoro timer circle */}
            <circle cx="72" cy="58" r="34" strokeOpacity="0.28" strokeWidth="3" />
            <path d="M72,24 A34,34 0 1,1 42,74" strokeWidth="3.5" strokeLinecap="round" />
            <text x="72" y="63" textAnchor="middle" fill="#eff7f2" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="700">
              25:00
            </text>
            {/* Coffee phin drip wireframe */}
            <rect x="148" y="34" width="38" height="24" rx="2" strokeWidth="1.4" />
            <line x1="142" y1="58" x2="192" y2="58" strokeWidth="1.6" />
            <path d="M152,60 L156,88 H178 L182,60" strokeWidth="1.4" />
            <circle cx="167" cy="68" r="2" fill="#e4f1ea" className="animate-pulse" />
            {/* Ambient audio mixer sliders */}
            {[224, 256, 288, 320].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="26" x2={x} y2="90" strokeOpacity="0.35" strokeWidth="2" />
                <rect
                  x={x - 7}
                  y={36 + ((idx * 17) % 34)}
                  width="14"
                  height="9"
                  rx="1.5"
                  fill="#dceae2"
                  stroke="none"
                />
              </g>
            ))}
          </g>
        )}

        {product.id === 'lich-viet-mini' && (
          <g stroke="#e4f1ea" fill="none">
            {/* Bloc calendar wireframe */}
            <rect x="44" y="16" width="94" height="84" rx="4" strokeWidth="1.6" />
            <rect x="44" y="16" width="94" height="18" fill="#dceae2" fillOpacity="0.2" stroke="none" />
            <text x="91" y="29" textAnchor="middle" fill="#eff7f2" stroke="none" fontFamily="Oswald, sans-serif" fontSize="9.5" letterSpacing="1.5">
              THÁNG 12
            </text>
            <text x="91" y="68" textAnchor="middle" fill="#ffffff" stroke="none" fontFamily="Oswald, sans-serif" fontSize="32" fontWeight="700">
              21
            </text>
            <text x="91" y="88" textAnchor="middle" fill="#c7dbd0" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="8">
              ÂM LỊCH · CAN CHI
            </text>
            {/* Lunar phase icons & mini calendar grid */}
            <g transform="translate(168 20)">
              <circle cx="22" cy="18" r="11" strokeWidth="1.4" />
              <path d="M22,7 A11,11 0 0,0 22,29 A7,11 0 0,1 22,7 Z" fill="#e4f1ea" stroke="none" />
              <text x="44" y="22" fill="#dceae2" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="9">
                LỊCH ÂM DƯƠNG VN
              </text>
              {Array.from({ length: 14 }).map((_, i) => (
                <rect
                  key={i}
                  x={(i % 7) * 21}
                  y={42 + Math.floor(i / 7) * 18}
                  width="15"
                  height="12"
                  rx="1.5"
                  fill={i === 9 ? '#e4f1ea' : 'none'}
                  strokeOpacity="0.55"
                />
              ))}
            </g>
          </g>
        )}

        {product.id === 'pixel-shader-lab' && (
          <g stroke="#e4f1ea" fill="none">
            {/* Wireframe 3D kaleidoscope / GLSL viewport */}
            <rect x="26" y="16" width="150" height="84" rx="3" strokeWidth="1.5" />
            <polygon points="101,26 144,58 101,90 58,58" strokeWidth="1.3" />
            <polygon points="101,36 130,58 101,80 72,58" strokeOpacity="0.65" strokeWidth="1.1" />
            <circle cx="101" cy="58" r="14" strokeDasharray="3 2" />
            {/* GLSL Code lines */}
            <g transform="translate(196 24)" fill="#d6e7dd" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              <text x="0" y="10" opacity="0.9">void mainImage(out vec4 c)</text>
              <text x="0" y="26" opacity="0.72">  vec2 uv = fragCoord/res;</text>
              <text x="0" y="42" opacity="0.72">  float g = crtScan(uv);</text>
              <text x="0" y="58" opacity="0.9">  c = vec4(film35(g), 1.0);</text>
              <rect x="0" y="68" width="124" height="5" fill="#d6e7dd" fillOpacity="0.22" />
              <rect x="0" y="68" width="82" height="5" fill="#eff7f2" />
            </g>
          </g>
        )}

        {product.id === 'ghi-chu-ban-giay' && (
          <g stroke="#e4f1ea" fill="none">
            {/* Infinite canvas nodes & connectors */}
            <rect x="34" y="22" width="76" height="44" rx="3" strokeWidth="1.4" fill="#e4f1ea" fillOpacity="0.08" />
            <line x1="44" y1="36" x2="96" y2="36" strokeOpacity="0.6" />
            <line x1="44" y1="48" x2="84" y2="48" strokeOpacity="0.4" />
            <path d="M110,44 C132,44 132,70 154,70" strokeWidth="1.3" strokeDasharray="3 2" />
            <rect x="154" y="48" width="84" height="46" rx="3" strokeWidth="1.4" fill="#e4f1ea" fillOpacity="0.12" />
            <line x1="166" y1="64" x2="226" y2="64" strokeOpacity="0.7" />
            <line x1="166" y1="76" x2="212" y2="76" strokeOpacity="0.45" />
            <path d="M238,68 C258,68 258,36 276,36" strokeWidth="1.3" />
            <rect x="276" y="18" width="58" height="38" rx="3" strokeWidth="1.4" />
            {/* Multiplayer cursors */}
            <polygon points="134,30 144,36 138,38 136,44" fill="#ffffff" stroke="none" />
            <polygon points="256,82 266,88 260,90 258,96" fill="#c7dbd0" stroke="none" />
          </g>
        )}

        {product.id === 'tram-radio-dem' && (
          <g stroke="#e4f1ea" fill="none">
            {/* Generative radio sine waves + frequency scale */}
            <path
              d="M22,58 Q44,24 66,58 T110,58 T154,58 T198,58 T242,58 T286,58 T338,58"
              strokeWidth="2"
            />
            <path
              d="M22,58 Q44,38 66,58 T110,58 T154,58 T198,58 T242,58 T286,58 T338,58"
              strokeWidth="1.1"
              strokeOpacity="0.45"
            />
            <line x1="24" y1="92" x2="336" y2="92" strokeOpacity="0.4" />
            {[40, 80, 120, 160, 200, 240, 280, 320].map((x) => (
              <line key={x} x1={x} y1="86" x2={x} y2="98" strokeOpacity="0.55" />
            ))}
            <line x1="184" y1="78" x2="184" y2="104" stroke="#ffffff" strokeWidth="2.5" />
            <text x="184" y="24" textAnchor="middle" fill="#eff7f2" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              FM 98.5 MHz · GENERATIVE SYNTH
            </text>
          </g>
        )}
      </svg>
    </div>
  )
}
