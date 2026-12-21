import { memo } from 'react'
import { Hotspot, type HotspotHandlers } from './Hotspot'

interface DeskLayerProps extends HotspotHandlers {
  lampOn: boolean
  radioPlaying: boolean
  fanSpeed: 0 | 1 | 2 | 3
  timeString: string
  lite?: boolean
}

/* ------------------------------------------------------------------ */
/* Wooden Tube Radio (Đài bán dẫn / Đài đèn gỗ cổ)                     */
/* ------------------------------------------------------------------ */
function TubeRadio({ playing, lite }: { playing: boolean; lite: boolean }) {
  return (
    <g>
      {/* Contact shadow on desk */}
      <ellipse cx="195" cy="696" rx="158" ry="18" fill="#0d0602" opacity="0.5" filter={lite ? undefined : 'url(#f-blur-4)'} />
      {/* Feet */}
      <rect x="70" y="684" width="26" height="10" rx="2" fill="#2a1609" />
      <rect x="294" y="684" width="26" height="10" rx="2" fill="#2a1609" />

      {/* Main Honey-Wood Cabinet */}
      <g filter={lite ? undefined : 'url(#f-shadow)'}>
        <rect x="52" y="504" width="286" height="184" rx="14" fill="url(#g-honey)" stroke="#3e210e" strokeWidth="2.5" />
        {!lite && <rect x="52" y="504" width="286" height="184" rx="14" fill="#000" filter="url(#f-wood)" opacity="0.45" />}
      </g>
      {/* Top specular wood bevel */}
      <path d="M66,506 H324" stroke="#f2c98c" strokeWidth="2" opacity="0.45" />
      {/* Recessed Inner Faceplate */}
      <rect x="66" y="518" width="258" height="156" rx="8" fill="#2a170c" stroke="#1a0d06" strokeWidth="2" />

      {/* Brass trim around faceplate */}
      <rect x="68" y="520" width="254" height="152" rx="7" fill="none" stroke="url(#g-gold)" strokeWidth="2" opacity="0.85" />

      {/* Upper Woven Cloth Speaker Grille */}
      <rect x="76" y="528" width="238" height="72" rx="4" fill="url(#p-cloth)" stroke="#4d341c" strokeWidth="1.5" />
      {/* Subtle circular speaker cone behind cloth */}
      <circle cx="145" cy="564" r="28" fill="#211409" opacity="0.28" />
      <circle cx="245" cy="564" r="24" fill="#211409" opacity="0.24" />
      {/* Horizontal Brass Trim Bars across cloth */}
      <line x1="76" y1="548" x2="314" y2="548" stroke="url(#g-gold)" strokeWidth="2" opacity="0.75" />
      <line x1="76" y1="580" x2="314" y2="580" stroke="url(#g-gold)" strokeWidth="2" opacity="0.75" />
      {/* Emblem Badge */}
      <rect x="164" y="556" width="62" height="16" rx="2" fill="#2e190b" stroke="url(#g-gold)" strokeWidth="1.2" />
      <text x="195" y="568" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="9.5" fill="#f3d27c" letterSpacing="2">
        RIGONDA
      </text>

      {/* Analog Glass Frequency Dial */}
      <rect x="76" y="608" width="238" height="32" rx="3" fill="#17110b" stroke="#4a3723" strokeWidth="1.5" />
      <rect
        x="80"
        y="611"
        width="230"
        height="26"
        rx="2"
        fill={playing ? 'url(#g-dial-on)' : '#3d2f1e'}
        opacity={playing ? 0.92 : 0.7}
      />
      {/* Scale ticks & station names */}
      {Array.from({ length: 21 }).map((_, i) => (
        <line
          key={i}
          x1={90 + i * 10.5}
          y1={i % 5 === 0 ? 614 : 618}
          x2={90 + i * 10.5}
          y2={624}
          stroke={playing ? '#3a1e08' : '#7a6346'}
          strokeWidth={i % 5 === 0 ? 1.4 : 0.8}
        />
      ))}
      <text x="92" y="633" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700" fill={playing ? '#361a06' : '#856f53'}>
        HÀ NỘI · 98.5 · SÀI GÒN · 104 FM
      </text>
      {/* Red Tuner Pointer */}
      <line x1={playing ? 186 : 148} y1="611" x2={playing ? 186 : 148} y2="637" stroke="#c9221c" strokeWidth="2.4" />
      {/* Green Magic-Eye Tube */}
      <circle cx="298" cy="624" r="6" fill="#0d1f12" stroke="#5c4932" strokeWidth="1" />
      <circle
        cx="298"
        cy="624"
        r="4"
        fill={playing ? '#5cff78' : '#1b3b22'}
        className={playing ? 'magic-eye' : undefined}
      />

      {/* Lower Control Strip: Left Knob, 5 Ivory Piano Keys, Right Knob */}
      <circle cx="96" cy="656" r="12" fill="#170e07" />
      <circle cx="96" cy="656" r="10.5" fill="url(#g-ivory-knob)" stroke="#6e5a3b" strokeWidth="1" />
      <circle cx="96" cy="656" r="4" fill="url(#g-gold)" />

      {[0, 1, 2, 3, 4].map((k) => (
        <g key={k}>
          <rect
            x={124 + k * 28}
            y={playing && k === 1 ? 650 : 647}
            width="23"
            height="17"
            rx="2"
            fill="url(#g-ivory)"
            stroke="#6e593a"
            strokeWidth="1.2"
          />
          <rect x={126 + k * 28} y={playing && k === 1 ? 664 : 661} width="19" height="2.5" fill="#9c8660" />
        </g>
      ))}

      <circle cx="292" cy="656" r="12" fill="#170e07" />
      <circle cx="292" cy="656" r="10.5" fill="url(#g-ivory-knob)" stroke="#6e5a3b" strokeWidth="1" />
      <circle cx="292" cy="656" r="4" fill="url(#g-gold)" />

      {/* Floating musical notes when radio is playing */}
      {playing && (
        <g fill="#ffe29c" fontFamily="Newsreader, serif" fontSize="22" fontWeight="700" pointerEvents="none">
          <text x="148" y="492" className="note-float">♪</text>
          <text x="234" y="484" className="note-float note-float-d">♫</text>
        </g>
      )}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Vintage 90s Beige CRT Desktop Computer (Máy tính đời cũ CRT)        */
/* ------------------------------------------------------------------ */
function VintagePC({ timeString, lite }: { timeString: string; lite: boolean }) {
  return (
    <g>
      {/* Lace Doily underneath the desktop PC */}
      <ellipse cx="554" cy="656" rx="192" ry="26" fill="#ebe3cf" stroke="#c8bda5" strokeWidth="1.5" opacity="0.92" />
      <ellipse cx="554" cy="656" rx="184" ry="22" fill="url(#p-lace)" opacity="0.8" />
      {/* Contact Shadow */}
      <ellipse cx="554" cy="650" rx="168" ry="18" fill="#0d0602" opacity="0.5" filter={lite ? undefined : 'url(#f-blur-4)'} />

      {/* Horizontal Beige Desktop CPU Case (Thùng máy nằm ngang) */}
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        <rect x="404" y="576" width="300" height="66" rx="6" fill="url(#g-pc-beige)" stroke="#6e624c" strokeWidth="2" />
        <rect x="406" y="578" width="296" height="4" fill="#fff9e8" opacity="0.55" />
        {/* Recessed front drive bays */}
        <rect x="420" y="590" width="96" height="36" rx="2" fill="url(#g-pc-beige-dark)" stroke="#7a6d56" strokeWidth="1.2" />
        {/* 5.25" / 3.5" Floppy Disk Drive Slot */}
        <rect x="428" y="598" width="76" height="6" rx="1" fill="#2c2822" />
        <rect x="486" y="608" width="14" height="5" rx="1" fill="#b8aa8f" stroke="#5c5240" strokeWidth="0.9" />
        <circle cx="434" cy="611" r="2.2" fill="#e89a2c" />
        {/* Vent grille */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={532 + i * 7} y1="592" x2={532 + i * 7} y2="626" stroke="#7d7059" strokeWidth="2" />
        ))}
        {/* Power button + Turbo LED */}
        <rect x="652" y="594" width="34" height="28" rx="3" fill="#cfc2a7" stroke="#7a6d56" strokeWidth="1.2" />
        <rect x="660" y="600" width="18" height="10" rx="1.5" fill="#c9362c" stroke="#611813" strokeWidth="1" />
        <circle cx="663" cy="617" r="2.4" fill="#4ce870" />
        <circle cx="673" cy="617" r="2.4" fill="#f0a830" />
      </g>

      {/* Monitor Swivel Pedestal Stand */}
      <path d="M492,576 L508,554 H600 L616,576 Z" fill="url(#g-pc-beige-dark)" stroke="#6e624c" strokeWidth="1.6" />

      {/* Main Chunky Beige CRT Monitor Housing */}
      <g filter={lite ? undefined : 'url(#f-shadow)'}>
        <rect x="412" y="346" width="284" height="218" rx="14" fill="url(#g-pc-beige)" stroke="#6e624c" strokeWidth="2.4" />
        {/* Top housing highlight & cooling louvers */}
        <path d="M428,348 H680" stroke="#fffaf0" strokeWidth="2.2" opacity="0.65" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={460 + i * 16} y1="354" x2={468 + i * 16} y2="354" stroke="#8c7f67" strokeWidth="2" strokeLinecap="round" />
        ))}
      </g>

      {/* Recessed Inner Monitor Bezel */}
      <rect x="428" y="364" width="252" height="170" rx="10" fill="#a89b80" stroke="#6e624c" strokeWidth="1.8" />

      {/* Curved CRT Glass Tube */}
      <path
        d="M442,374 Q554,366 666,374 Q676,448 666,522 Q554,530 442,522 Q432,448 442,374 Z"
        fill="#141a16"
        stroke="#4f493e"
        strokeWidth="2.8"
      />
      <g clipPath="url(#cp-tv)">
        <rect x="428" y="366" width="252" height="166" fill="url(#g-screen)" className="tv-flicker" />
        {/* Vintage DOS / Terminal Screen Preview */}
        <g opacity="0.92">
          <rect x="448" y="382" width="212" height="18" fill="#dcebe2" opacity="0.2" />
          <text x="554" y="395" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700" fill="#ebf5ef" letterSpacing="1">
            THANGNCT-OS v2.0 · {timeString}
          </text>
          <text x="454" y="422" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#d4e8dc">
            C:\THANGNCT&gt; DIR /SAN-PHAM
          </text>
          <rect x="454" y="432" width="200" height="52" rx="2" fill="#141e19" stroke="#cfe3d7" strokeWidth="1.2" opacity="0.86" />
          <text x="554" y="454" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="15" fontWeight="700" fill="#f3faf6" letterSpacing="1.6">
            KHO SẢN PHẨM
          </text>
          <text x="554" y="473" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#b8d0c2">
            5 DỰ ÁN · [ ENTER ĐỂ MỞ ]
          </text>
          <text x="454" y="506" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#e1f0e7" opacity="0.9">
            &gt; READY_
          </text>
        </g>

        {/* Rolling CRT refresh bar + scanlines + vignette + curved glare */}
        <rect x="428" y="366" width="252" height="24" fill="#ffffff" opacity="0.06" className="tv-roll" />
        <rect x="428" y="366" width="252" height="166" fill="url(#p-scan)" />
        <rect x="428" y="366" width="252" height="166" fill="url(#g-crt-vignette)" />
        <path d="M442,374 Q500,370 538,376 L456,460 Q438,422 442,374 Z" fill="url(#g-glare)" />
      </g>

      {/* Monitor Bottom Chin Controls & Brand Badge */}
      <rect x="444" y="542" width="64" height="13" rx="2" fill="#2c2720" />
      <text x="476" y="551.5" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="8" fill="#f0dfb8" letterSpacing="1.5">
        PC-95 CRT
      </text>
      {/* Contrast / Brightness dials + Power LED */}
      <circle cx="604" cy="548" r="5" fill="#b0a287" stroke="#5e5442" strokeWidth="1" />
      <circle cx="622" cy="548" r="5" fill="#b0a287" stroke="#5e5442" strokeWidth="1" />
      <rect x="640" y="544" width="16" height="9" rx="1.5" fill="#9c8f75" stroke="#594f3e" strokeWidth="1" />
      <circle cx="668" cy="548.5" r="3" fill="#4ce870" />

      {/* Compact Vintage Beige Mechanical Keyboard in front of PC */}
      <g>
        <polygon points="434,644 674,644 686,676 422,676" fill="url(#g-pc-beige)" stroke="#6e624c" strokeWidth="1.6" />
        <polygon points="422,676 686,676 686,681 422,681" fill="#9c8e73" />
        {/* Key rows */}
        {[0, 1, 2].map((row) => (
          <rect
            key={row}
            x={438 - row * 3}
            y={649 + row * 8}
            width={232 + row * 6}
            height="5.5"
            rx="1"
            fill="#f5eedc"
            stroke="#9c8e73"
            strokeWidth="0.7"
          />
        ))}
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Phích Rạng Đông & Bộ Ấm Chén Trà (Coffee / Tea & Guestbook)         */
/* ------------------------------------------------------------------ */
function PhichAndTea({ lite }: { lite: boolean }) {
  return (
    <g>
      {/* Phích Rạng Đông Shadow */}
      <ellipse cx="818" cy="706" rx="34" ry="9" fill="#0d0602" opacity="0.45" filter={lite ? undefined : 'url(#f-blur-2)'} />

      {/* Phích Nước Rạng Đông */}
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        {/* Handle */}
        <path
          d="M844,532 C868,536 868,618 844,628"
          fill="none"
          stroke="#d7dcdf"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M844,532 C868,536 868,618 844,628"
          fill="none"
          stroke="#6a7178"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Body Cylinder */}
        <rect x="790" y="514" width="56" height="186" rx="4" fill="url(#g-phich)" stroke="#42090b" strokeWidth="1.5" />
        {/* Floral Gold-and-Cream Peony Medallion clipped to body */}
        <g clipPath="url(#cp-phich)">
          <line x1="790" y1="530" x2="846" y2="530" stroke="url(#g-gold)" strokeWidth="2.5" />
          <line x1="790" y1="535" x2="846" y2="535" stroke="url(#g-gold)" strokeWidth="0.9" opacity="0.7" />
          <line x1="790" y1="684" x2="846" y2="684" stroke="url(#g-gold)" strokeWidth="2.5" />
          <line x1="790" y1="679" x2="846" y2="679" stroke="url(#g-gold)" strokeWidth="0.9" opacity="0.7" />
          <ellipse cx="818" cy="604" rx="20" ry="30" fill="#6e1215" opacity="0.35" />
          <ellipse cx="818" cy="604" rx="20" ry="30" fill="none" stroke="url(#g-gold)" strokeWidth="1.2" opacity="0.88" />
          {/* Detailed Peony Leaves & Stems */}
          <path d="M818,608 Q808,622 800,628 M818,608 Q828,620 835,626 M818,608 L818,630" stroke="#45824c" strokeWidth="1.8" fill="none" />
          <ellipse cx="805" cy="620" rx="7" ry="3.2" fill="#3a7542" transform="rotate(-34 805 620)" />
          <ellipse cx="831" cy="619" rx="7" ry="3.2" fill="#4b8a52" transform="rotate(30 831 619)" />
          <ellipse cx="818" cy="626" rx="5.5" ry="2.6" fill="#33663a" />
          {/* Layered Hoa Mẫu Đơn (Peony) Petals */}
          <g transform="translate(818 594)">
            {/* Outer warm rose/cream petals */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-9"
                rx="5.5"
                ry="7.5"
                fill={deg % 90 === 0 ? '#f6be78' : '#e87f64'}
                opacity="0.92"
                transform={`rotate(${deg})`}
              />
            ))}
            {/* Middle ruffled cream-gold petals */}
            {[20, 80, 140, 200, 260, 320].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-5.5"
                rx="4.2"
                ry="5.5"
                fill="#fce6a8"
                opacity="0.9"
                transform={`rotate(${deg})`}
              />
            ))}
            {/* Golden peony center stamen */}
            <circle r="4.2" fill="#e09026" />
            <circle cx="-1.2" cy="-1.2" r="1.4" fill="#fff5cc" />
            <circle cx="1.6" cy="0.8" r="1.1" fill="#fff5cc" />
          </g>
          {/* Small peony bud above right */}
          <circle cx="831" cy="582" r="4.2" fill="#f3a678" />
          <circle cx="830" cy="581" r="2.2" fill="#fce4a6" />
          <text x="818" y="672" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="7.5" fill="#fae29c" letterSpacing="1">
            RẠNG ĐÔNG
          </text>
        </g>
        {/* Chrome Shoulder, Collar & Red Plastic Cup Lid */}
        <path d="M790,516 L798,494 H838 L846,516 Z" fill="url(#g-cyl-chrome)" stroke="#4c5258" strokeWidth="1.2" />
        <rect x="800" y="476" width="36" height="19" rx="3" fill="url(#g-phich)" stroke="#4d0d0f" strokeWidth="1.2" />
        <rect x="798" y="492" width="40" height="4" rx="1.5" fill="url(#g-cyl-chrome)" />
        {/* Bottom Chrome Rim */}
        <rect x="789" y="694" width="58" height="8" rx="2" fill="url(#g-cyl-chrome)" />
      </g>

      {/* Brushed Aluminum Tea Tray (Khay nhôm) */}
      <ellipse cx="944" cy="708" rx="88" ry="22" fill="#0d0602" opacity="0.42" filter={lite ? undefined : 'url(#f-blur-4)'} />
      <ellipse cx="944" cy="702" rx="86" ry="20" fill="url(#g-tray)" stroke="#6c7278" strokeWidth="2" />
      <ellipse cx="944" cy="702" rx="76" ry="15" fill="none" stroke="#f5f7f8" strokeWidth="1" opacity="0.7" />

      {/* Porcelain Teapot (Ấm trà Bát Tràng men trắng vẽ xanh) */}
      <g>
        <ellipse cx="916" cy="698" rx="26" ry="7" fill="#4b4f52" opacity="0.45" />
        {/* Spout */}
        <path d="M894,678 C878,672 874,656 878,648 C884,652 886,662 898,666 Z" fill="url(#g-porcelain)" stroke="#9e9687" strokeWidth="1.2" />
        {/* Handle */}
        <path d="M936,662 C954,660 956,686 936,690" fill="none" stroke="#e4dfd4" strokeWidth="5.5" strokeLinecap="round" />
        {/* Body */}
        <ellipse cx="916" cy="676" rx="26" ry="22" fill="url(#g-porcelain)" stroke="#a8a090" strokeWidth="1.4" />
        {/* Blue cobalt floral stripe */}
        <path d="M893,676 Q916,684 939,676" fill="none" stroke="#2c599d" strokeWidth="1.8" opacity="0.78" />
        <circle cx="916" cy="673" r="4" fill="#2c599d" opacity="0.65" />
        {/* Lid & Knob */}
        <ellipse cx="916" cy="656" rx="15" ry="4.5" fill="#f7f4ec" stroke="#aba393" strokeWidth="1.2" />
        <circle cx="916" cy="650" r="4.5" fill="url(#g-porcelain)" stroke="#9e9687" strokeWidth="1" />
      </g>

      {/* Two Small Porcelain Tea Cups (Chén hạt mít) */}
      {[
        { cx: 974, cy: 694 },
        { cx: 1002, cy: 702 },
      ].map((c, idx) => (
        <g key={idx}>
          <ellipse cx={c.cx} cy={c.cy + 8} rx="12" ry="3.5" fill="#4b4f52" opacity="0.4" />
          <path
            d={`M${c.cx - 11},${c.cy - 6} Q${c.cx - 10},${c.cy + 8} ${c.cx},${c.cy + 8} Q${c.cx + 10},${c.cy + 8} ${c.cx + 11},${c.cy - 6} Z`}
            fill="url(#g-porcelain)"
            stroke="#a8a090"
            strokeWidth="1.1"
          />
          <ellipse cx={c.cx} cy={c.cy - 6} rx="11" ry="3.2" fill="#f8f5ee" stroke="#2c599d" strokeWidth="0.9" />
          {/* Golden green tea inside */}
          <ellipse cx={c.cx} cy={c.cy - 5.5} rx="8.5" ry="2.2" fill="#9a7228" opacity="0.85" />
        </g>
      ))}

      {/* Rising Steam Wisps */}
      <g fill="none" stroke="#fff6e2" strokeWidth="2.2" strokeLinecap="round" pointerEvents="none">
        <path d="M972,684 Q966,668 975,654 Q982,642 973,628" className="steam" />
        <path d="M916,646 Q908,628 918,612 Q926,598 916,584" className="steam steam-d" />
        <path d="M1002,690 Q1009,676 1000,662" className="steam steam-dd" />
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Open Notebook, Cửu Long Inkwell & Kim Tinh Fountain Pen (About Me)  */
/* ------------------------------------------------------------------ */
function NotebookAndInk({ lite }: { lite: boolean }) {
  return (
    <g>
      {/* Notebook Contact Shadow */}
      <path d="M748,744 L1068,732 L1096,866 L724,880 Z" fill="#0d0602" opacity="0.42" filter={lite ? undefined : 'url(#f-blur-4)'} />

      {/* Open Hardcover Notebook in 2.5D Perspective */}
      <g transform="rotate(-3 905 805)">
        {/* Dark Cloth Cover */}
        <path d="M744,736 L1062,732 L1082,860 L728,866 Z" fill="#4f2219" stroke="#260e0a" strokeWidth="2.5" />
        {/* Left Cream Paper Page */}
        <path d="M754,742 L904,744 L904,852 L738,856 Z" fill="url(#g-paper)" stroke="#8e7652" strokeWidth="1.2" />
        {/* Right Cream Paper Page */}
        <path d="M904,744 L1054,738 L1070,848 L904,852 Z" fill="#f3e7c9" stroke="#8e7652" strokeWidth="1.2" />
        {/* Spine Crease Shadow */}
        <path d="M894,744 L914,744 L914,852 L894,852 Z" fill="#3a210f" opacity="0.22" />
        <line x1="904" y1="742" x2="904" y2="854" stroke="#6c5134" strokeWidth="2" />

        {/* Blue Ruled Lines & Red Margin */}
        <line x1="774" y1="744" x2="762" y2="854" stroke="#c85a53" strokeWidth="1" opacity="0.65" />
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} stroke="#7e9bb0" strokeWidth="0.9" opacity="0.55">
            <line x1={760 - i * 1.8} y1={768 + i * 14} x2="894" y2={768 + i * 14} />
            <line x1="914" y1={768 + i * 14} x2={1048 + i * 2} y2={766 + i * 14} />
          </g>
        ))}

        {/* Handwritten Ink Titles */}
        <text x="782" y="762" fontFamily="Patrick Hand, cursive" fontSize="14.5" fill="#2b2119" fontWeight="700">
          Lý lịch & Sổ tay
        </text>
        <text x="782" y="782" fontFamily="Patrick Hand, cursive" fontSize="12" fill="#463526">
          thangnct · Hà Nội
        </text>
        <text x="922" y="762" fontFamily="Patrick Hand, cursive" fontSize="14.5" fill="#2b2119" fontWeight="700">
          Quá trình công tác
        </text>
        {/* Small red approval stamp on right page */}
        <circle cx="1018" cy="822" r="15" fill="none" stroke="#c4221c" strokeWidth="1.5" opacity="0.72" />
        <circle cx="1018" cy="822" r="10" fill="none" stroke="#c4221c" strokeWidth="0.8" opacity="0.6" />

        {/* Red Silk Ribbon Bookmark */}
        <path d="M901,852 L909,852 L914,884 L905,876 L897,884 Z" fill="#b8221c" stroke="#5e100d" strokeWidth="1" />
      </g>

      {/* Lọ Mực Cửu Long (Blue Glass Inkwell) */}
      <g>
        <ellipse cx="1102" cy="786" rx="22" ry="7" fill="#0d0602" opacity="0.5" />
        <rect x="1084" y="746" width="36" height="38" rx="6" fill="url(#g-inkglass)" stroke="#080d24" strokeWidth="1.6" />
        {/* Vintage paper label */}
        <rect x="1088" y="756" width="28" height="18" rx="1.5" fill="#f3e8cc" />
        <text x="1102" y="768" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="7" fontWeight="700" fill="#182b6e">
          CỬU LONG
        </text>
        {/* Bakelite Cap */}
        <rect x="1091" y="734" width="22" height="13" rx="3" fill="url(#g-bakelite)" />
        {/* Glass glint */}
        <line x1="1089" y1="750" x2="1089" y2="778" stroke="#85a2ff" strokeWidth="2" opacity="0.45" />
      </g>

      {/* Bút Máy Kim Tinh (Classic Green/Gold Fountain Pen) */}
      <g transform="rotate(-14 1054 832)">
        <rect x="974" y="828" width="128" height="10" rx="5" fill="#1a5c3d" stroke="#0c2b1d" strokeWidth="1.5" />
        <rect x="1058" y="827" width="8" height="12" fill="url(#g-gold)" />
        <polygon points="1102,829 1122,833 1102,837" fill="url(#g-gold)" stroke="#6b4a10" strokeWidth="0.8" />
        <line x1="984" y1="831" x2="1052" y2="831" stroke="#6cc997" strokeWidth="1.5" opacity="0.5" />
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Black Bakelite Rotary Telephone (Điện thoại quay số — Contact)      */
/* ------------------------------------------------------------------ */
function RotaryPhone({ lite }: { lite: boolean }) {
  const cx = 1236
  const cy = 746
  return (
    <g>
      {/* Contact Shadow */}
      <ellipse cx="1238" cy="816" rx="116" ry="22" fill="#0b0502" opacity="0.52" filter={lite ? undefined : 'url(#f-blur-4)'} />

      {/* Coiled Phone Cord */}
      <path
        d="M1134,768 Q1112,786 1128,798 Q1144,810 1122,824 Q1100,836 1118,850"
        fill="none"
        stroke="#181818"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M1134,768 Q1112,786 1128,798 Q1144,810 1122,824 Q1100,836 1118,850"
        fill="none"
        stroke="#4a4a4a"
        strokeWidth="1.4"
        strokeDasharray="4 8"
      />

      {/* Sculpted Bakelite Base */}
      <g filter={lite ? undefined : 'url(#f-shadow)'}>
        <path
          d="M1160,688 L1312,688 L1344,798 Q1346,812 1330,814 L1142,814 Q1126,812 1128,798 Z"
          fill="url(#g-bakelite)"
          stroke="#050505"
          strokeWidth="2"
        />
      </g>
      {/* Glossy Bakelite Lacquer Reflections */}
      <path d="M1164,696 L1308,696 L1328,754 L1144,754 Z" fill="#ffffff" opacity="0.06" />
      <path d="M1156,704 L1178,704 L1158,798 L1138,798 Z" fill="#ffffff" opacity="0.09" />
      <path d="M1302,704 L1314,704 L1338,792 L1328,794 Z" fill="#ffffff" opacity="0.07" />
      <line x1="1146" y1="808" x2="1326" y2="808" stroke="#ffffff" strokeWidth="1.2" opacity="0.16" />

      {/* Brass Cradle Forks */}
      <rect x="1182" y="668" width="12" height="24" rx="3" fill="url(#g-gold)" />
      <rect x="1278" y="668" width="12" height="24" rx="3" fill="url(#g-gold)" />

      {/* Iconic Curved Bakelite Handset resting on top */}
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        <path
          d="M1120,664 C1120,628 1352,628 1352,664 L1352,676 C1352,692 1304,694 1296,676 C1288,660 1184,660 1176,676 C1168,694 1120,692 1120,676 Z"
          fill="url(#g-bakelite)"
          stroke="#050505"
          strokeWidth="2"
        />
        {/* Specular highlight curve on handset bridge + ear/mouth cups */}
        <path
          d="M1146,648 C1190,636 1282,636 1326,648"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.28"
        />
        <ellipse cx="1142" cy="662" rx="14" ry="5" fill="#ffffff" opacity="0.14" transform="rotate(-14 1142 662)" />
        <ellipse cx="1330" cy="662" rx="14" ry="5" fill="#ffffff" opacity="0.14" transform="rotate(14 1330 662)" />
      </g>

      {/* Rotary Dial Assembly */}
      <circle cx={cx} cy={cy} r="44" fill="#d9d1bf" stroke="#5c5346" strokeWidth="2.5" />
      <circle cx={cx} cy={cy} r="41" fill="none" stroke="#1f1b18" strokeWidth="1.2" opacity="0.5" />
      {/* Center Paper Number Card */}
      <circle cx={cx} cy={cy} r="17" fill="#f7eed8" stroke="#8c7a5c" strokeWidth="1.2" />
      <text x={cx} y={cy - 2} textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="6.5" fill="#8c251c" fontWeight="700">
        BƯU ĐIỆN
      </text>
      <text x={cx} y={cy + 7} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fill="#2b1e14" fontWeight="700">
        THANGNCT
      </text>

      {/* 10 Finger Holes around dial */}
      {Array.from({ length: 10 }).map((_, i) => {
        const deg = -55 + i * 26.5
        const rad = (deg * Math.PI) / 180
        const hx = cx + Math.cos(rad) * 30
        const hy = cy + Math.sin(rad) * 30
        return (
          <g key={i}>
            <circle cx={hx} cy={hy} r="5.2" fill="#171412" stroke="#f5efe2" strokeWidth="1.1" />
            <text
              x={hx}
              y={hy + 2.3}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="6"
              fill="#f3e7c9"
            >
              {(i + 1) % 10}
            </text>
          </g>
        )
      })}
      {/* Chrome Finger Stop */}
      <path d={`M${cx + 26},${cy + 26} L${cx + 42},${cy + 36}`} stroke="url(#g-chrome)" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Green Enamel Gooseneck Desk Lamp (Đèn bàn chụp sắt tráng men xanh)  */
/* ------------------------------------------------------------------ */
function EnamelLamp({ lampOn, lite }: { lampOn: boolean; lite: boolean }) {
  return (
    <g>
      {/* Base Shadow */}
      <ellipse cx="1474" cy="756" rx="68" ry="18" fill="#0d0602" opacity="0.48" filter={lite ? undefined : 'url(#f-blur-4)'} />

      {/* Heavy Enamel Base */}
      <ellipse cx="1474" cy="748" rx="60" ry="16" fill="#143825" stroke="#0b2015" strokeWidth="2" />
      <path d="M1422,746 Q1474,710 1526,746 Z" fill="url(#g-enamel)" stroke="#0e291b" strokeWidth="2" />
      {/* Push Switch Button on Base */}
      <rect x="1450" y="736" width="12" height="7" rx="2" fill={lampOn ? '#e8593c' : '#262626'} stroke="#111" strokeWidth="1" />

      {/* Flexible Chrome Gooseneck Arm */}
      <path
        d="M1474,724 C1508,636 1524,522 1468,454 C1448,430 1424,428 1408,448"
        fill="none"
        stroke="#2a2d30"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M1474,724 C1508,636 1524,522 1468,454 C1448,430 1424,428 1408,448"
        fill="none"
        stroke="url(#g-cyl-chrome)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeDasharray="3 2"
      />

      {/* Iconic Green Enamel Shade (Chụp sắt tráng men) */}
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        <path
          d="M1324,504 C1338,440 1390,420 1438,446 L1472,512 C1430,524 1362,520 1324,504 Z"
          fill="url(#g-enamel)"
          stroke="#0f2b1c"
          strokeWidth="2.5"
        />
        {/* Specular enamel gloss */}
        <path
          d="M1348,480 C1364,452 1394,442 1422,452"
          fill="none"
          stroke="#a8e8c0"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.4"
        />
      </g>

      {/* White Enamel Underside Rim + Bulb */}
      <ellipse cx="1398" cy="510" rx="72" ry="15" fill={lampOn ? '#fff8df' : '#7a8078'} stroke="#183d29" strokeWidth="2" />
      <ellipse cx="1398" cy="512" rx="22" ry="13" fill={lampOn ? '#fff7d1' : '#585c55'} />
      {lampOn && <circle cx="1398" cy="516" r="46" fill="url(#g-bulb-glow)" className="bulb-glow" pointerEvents="none" />}
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Quạt Con Cóc Điện Cơ (Classic Vietnamese Vintage Desk Fan)          */
/* ------------------------------------------------------------------ */
function ToadFan({ speed, lite }: { speed: 0 | 1 | 2 | 3; lite: boolean }) {
  const cx = 166
  const cy = 780
  const spinClass = speed === 1 ? 'fan-spin-1' : speed === 2 ? 'fan-spin-2' : speed === 3 ? 'fan-spin-3' : undefined

  return (
    <g>
      {/* Contact shadow */}
      <ellipse cx={cx} cy="856" rx="54" ry="13" fill="#0d0602" opacity="0.5" filter={lite ? undefined : 'url(#f-blur-4)'} />

      {/* Heavy Teal-Green Cast Metal Base */}
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        <ellipse cx={cx} cy="850" rx="46" ry="12" fill="#1b4d44" stroke="#0d2924" strokeWidth="1.8" />
        <path d="M126,848 Q166,824 206,848 Z" fill="#2c7366" stroke="#0f332d" strokeWidth="1.6" />
        {/* Neck */}
        <rect x="159" y="814" width="14" height="24" rx="4" fill="#1e544b" stroke="#0d2924" strokeWidth="1.2" />
        {/* 3 Speed Push-Buttons on Base */}
        {[1, 2, 3].map((s) => (
          <rect
            key={s}
            x={145 + (s - 1) * 16}
            y={speed === s ? 842 : 840}
            width="10"
            height="6"
            rx="1.5"
            fill={speed === s ? '#f0b840' : '#ece4cf'}
            stroke="#2a241b"
            strokeWidth="0.9"
          />
        ))}
      </g>

      {/* Rear Guard Ring */}
      <circle cx={cx} cy={cy} r="54" fill="#142925" opacity="0.22" />

      {/* Spinning 3-Blade Cream-Yellow Propeller (centered at local 0,0 so spin pivot never drifts) */}
      <g transform={`translate(${cx} ${cy})`}>
        <g className={spinClass}>
          {[0, 120, 240].map((deg) => (
            <path
              key={deg}
              d="M0,0 C-14,-18 -18,-44 2,-46 C20,-48 16,-18 0,0 Z"
              fill="#e6cfa0"
              stroke="#947b4e"
              strokeWidth="1.2"
              opacity={speed >= 2 ? 0.72 : 0.94}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="10" fill="#2b6e62" stroke="#102e28" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="4.5" fill="#e6c46a" />
        </g>
      </g>

      {/* Front Metal Wire Cage */}
      <g fill="none" stroke="#85aba3" strokeWidth="1.35" opacity="0.88">
        <circle cx={cx} cy={cy} r="54" stroke="#3c7368" strokeWidth="2.6" />
        <circle cx={cx} cy={cy} r="36" />
        <circle cx={cx} cy={cy} r="18" />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1={cx - 54}
            y1={cy}
            x2={cx + 54}
            y2={cy}
            transform={`rotate(${deg} ${cx} ${cy})`}
            strokeWidth="1"
            opacity="0.72"
          />
        ))}
      </g>
      {/* Center Emblem */}
      <circle cx={cx} cy={cy} r="8" fill="#1f4d45" stroke="#d9b45a" strokeWidth="1.2" />
      <text x={cx} y={cy + 2.5} textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="5.5" fill="#fae29c">
        ĐC
      </text>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Vintage 35mm Film SLR Camera (Máy ảnh phim cơ Zenit-E · Center Desk)*/
/* ------------------------------------------------------------------ */
function FilmCamera({ lite }: { lite: boolean }) {
  return (
    <g transform="translate(556 728) scale(1.12) rotate(-4)">
      {/* Generous invisible tap target for effortless mobile clicking */}
      <rect x="-8" y="-8" width="110" height="74" fill="transparent" />
      <ellipse cx="46" cy="56" rx="48" ry="11" fill="#0d0602" opacity="0.48" filter={lite ? undefined : 'url(#f-blur-2)'} />
      <g filter={lite ? undefined : 'url(#f-shadow-sm)'}>
        {/* Pentaprism Viewfinder Hump */}
        <path d="M26,12 L34,0 H58 L66,12 Z" fill="url(#g-chrome)" stroke="#3d4042" strokeWidth="1.2" />
        {/* Rewind Crank & Shutter Button */}
        <rect x="8" y="6" width="12" height="6" rx="1.5" fill="url(#g-chrome)" stroke="#3d4042" strokeWidth="1" />
        <rect x="72" y="7" width="8" height="5" rx="1.5" fill="#d94538" stroke="#4a1612" strokeWidth="0.9" />
        {/* Top Silver Chrome Plate */}
        <rect x="2" y="11" width="88" height="14" rx="3" fill="url(#g-chrome)" stroke="#3d4042" strokeWidth="1.3" />
        {/* Black Leatherette Body */}
        <rect x="2" y="23" width="88" height="33" rx="3" fill="#1c1b1a" stroke="#080808" strokeWidth="1.4" />
        {/* Bottom Chrome Trim */}
        <rect x="2" y="52" width="88" height="4" rx="1.5" fill="url(#g-chrome)" />
        {/* Viewfinder & Brand */}
        <rect x="12" y="14" width="11" height="7" rx="1" fill="#1a242b" stroke="#52585e" strokeWidth="0.8" />
        <text x="46" y="10" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="6" fontWeight="700" fill="#1d1f21">
          ZENIT
        </text>
        {/* Multi-Ringed 50mm Glass Lens */}
        <circle cx="48" cy="39" r="19" fill="#2c2e30" stroke="url(#g-chrome)" strokeWidth="2.4" />
        <circle cx="48" cy="39" r="14" fill="#121417" stroke="#5e646b" strokeWidth="1.2" />
        <circle cx="48" cy="39" r="9.5" fill="#182b3a" stroke="#2d4c63" strokeWidth="1" />
        {/* Lens Glass Coating Reflections */}
        <ellipse cx="44" cy="35" rx="4" ry="2.2" fill="#89d6ff" opacity="0.5" transform="rotate(-25 44 35)" />
        <circle cx="52" cy="43" r="1.8" fill="#ffd98a" opacity="0.55" />
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/* Folded Vintage Vietnamese Newspaper (Báo giấy gấp · Tin vắn ở nhà)  */
/* ------------------------------------------------------------------ */
function FoldedNewspaper({ lite }: { lite: boolean }) {
  return (
    <g transform="translate(396 766) rotate(-7)">
      <path d="M6,10 L106,6 L116,90 L2,94 Z" fill="#0d0602" opacity="0.4" filter={lite ? undefined : 'url(#f-blur-2)'} />
      {/* Back folded sheet */}
      <path d="M4,6 L102,2 L112,86 L0,90 Z" fill="#dfd0ad" stroke="#8a7757" strokeWidth="1.1" />
      {/* Top front newsprint sheet */}
      <path d="M8,10 L104,7 L110,82 L4,85 Z" fill="#f3e6c8" stroke="#96815e" strokeWidth="1.2" />
      {/* Red Newspaper Masthead */}
      <rect x="14" y="15" width="84" height="11" fill="#b3261e" />
      <text x="56" y="23" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="7.5" fontWeight="700" fill="#fff3d6" letterSpacing="1.4">
        TIN VẮN HÔM NAY
      </text>
      {/* Headline & columns */}
      <line x1="14" y1="32" x2="96" y2="31" stroke="#2b1e15" strokeWidth="2.2" />
      <rect x="14" y="38" width="38" height="24" fill="#b8a27a" stroke="#7d6949" strokeWidth="0.8" />
      <path d="M18,58 L28,46 L36,54 L42,48 L49,58 Z" fill="#5e4a30" opacity="0.65" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1="58" y1={40 + i * 5.5} x2={96 - (i % 2) * 8} y2={39.5 + i * 5.5} stroke="#4f3e2e" strokeWidth="1.2" opacity="0.7" />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={`b${i}`} x1="14" y1={68 + i * 5} x2={92 - i * 10} y2={67.5 + i * 5} stroke="#4f3e2e" strokeWidth="1.1" opacity="0.65" />
      ))}
    </g>
  )
}

/* ------------------------------------------------------------------ */

export const DeskLayer = memo(function DeskLayer({ lampOn, radioPlaying, fanSpeed, timeString, lite = false, ...hs }: DeskLayerProps) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="scene-svg">
      {/* WOODEN STUDY DESK SURFACE */}
      <g>
        {/* Top plane in subtle perspective */}
        <polygon points="-240,626 1840,626 1920,910 -320,910" fill="url(#g-desk)" />
        {!lite && <polygon points="-240,626 1840,626 1920,910 -320,910" fill="#000" filter="url(#f-wood)" opacity="0.52" />}
        {/* Plank seams */}
        <line x1="-240" y1="692" x2="1840" y2="692" stroke="#1f1006" strokeWidth="1.5" opacity="0.4" />
        <line x1="-240" y1="772" x2="1840" y2="772" stroke="#1f1006" strokeWidth="1.5" opacity="0.38" />
        <line x1="-240" y1="858" x2="1840" y2="858" stroke="#1f1006" strokeWidth="1.8" opacity="0.35" />
        {/* Back wall contact shadow on desk */}
        <rect x="-240" y="626" width="2080" height="42" fill="url(#g-desk-back)" />
        {/* Desk Front Apron Edge */}
        <rect x="-240" y="886" width="2080" height="28" fill="#321b0d" />
        <line x1="-240" y1="886" x2="1840" y2="886" stroke="#b37b4b" strokeWidth="2" opacity="0.35" />

        {/* GREEN-TINTED DESK GLASS MAT (Tấm kính xanh lót mặt bàn + ảnh cũ, tem bưu chính, ghi chú dưới kính) */}
        <g pointerEvents="none">
          {/* Items tucked underneath the desk glass */}
          {/* 1. Sepia vintage Hanoi street / portrait photo */}
          <g transform="translate(565 734) rotate(-8)">
            <rect x="0" y="0" width="82" height="62" rx="1.5" fill="#f3ebd3" stroke="#9e8a67" strokeWidth="1" />
            <rect x="5" y="5" width="72" height="47" fill="url(#g-sepia)" />
            {/* Silhouette of Turtle Tower / Old Hanoi rooftop */}
            <path d="M16,46 H66 V40 H54 V32 H46 V24 H36 V32 H28 V40 H16 Z" fill="#5e4628" opacity="0.65" />
            <circle cx="56" cy="18" r="6" fill="#f6e3ba" opacity="0.6" />
          </g>

          {/* 2. Two Vietnamese vintage postage stamps */}
          <g transform="translate(668 794) rotate(7)">
            <rect x="0" y="0" width="30" height="36" fill="#efe2bf" stroke="#a6906b" strokeWidth="0.9" strokeDasharray="2 1.5" />
            <rect x="3" y="3" width="24" height="30" fill="#b8342a" />
            <circle cx="15" cy="15" r="5" fill="#f6cf70" opacity="0.9" />
            <text x="15" y="29" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="6" fill="#fff2d2">500đ</text>
          </g>
          <g transform="translate(694 812) rotate(-11)">
            <rect x="0" y="0" width="28" height="34" fill="#efe2bf" stroke="#a6906b" strokeWidth="0.9" strokeDasharray="2 1.5" />
            <rect x="3" y="3" width="22" height="28" fill="#2c6352" />
            <path d="M9,22 L14,11 L19,22 Z" fill="#f3d88c" opacity="0.85" />
          </g>

          {/* 3. Small handwritten paper note tucked near the right side */}
          <g transform="translate(1078 688) rotate(5)">
            <rect x="0" y="0" width="72" height="44" rx="1" fill="#f7eed2" stroke="#b39c74" strokeWidth="0.9" />
            <line x1="8" y1="14" x2="62" y2="14" stroke="#6f8799" strokeWidth="0.8" opacity="0.65" />
            <line x1="8" y1="24" x2="56" y2="24" stroke="#6f8799" strokeWidth="0.8" opacity="0.65" />
            <line x1="8" y1="34" x2="48" y2="34" stroke="#6f8799" strokeWidth="0.8" opacity="0.65" />
            <text x="10" y="12" fontFamily="Patrick Hand, cursive" fontSize="8.5" fill="#3a281c">Nhớ gọi Hà Nội</text>
            <text x="10" y="22" fontFamily="Patrick Hand, cursive" fontSize="7.5" fill="#5e4331">trước 8h tối...</text>
          </g>

          {/* Translucent Green-Tinted Beveled Glass Plate */}
          <polygon
            points="490,654 1378,654 1424,874 446,874"
            fill="url(#g-desk-glass)"
            stroke="#8ed4be"
            strokeWidth="2.2"
            strokeOpacity="0.48"
          />
          {/* Beveled thickness on front glass edge */}
          <polygon
            points="446,874 1424,874 1424,879 446,879"
            fill="#5ca892"
            opacity="0.52"
          />
          {/* Diagonal glass reflection sheen */}
          <polygon
            points="490,654 1378,654 1424,874 446,874"
            fill="url(#g-glass-sheen)"
          />
        </g>
      </g>

      {/* 1. WOODEN TUBE RADIO (shifted slightly right for 16:10 safe-zone) */}
      <Hotspot {...hs} id="radio" label="Đài bán dẫn gỗ — Nhạc Lofi & mục Now" beacon={[228, 514]}>
        <g transform="translate(32 0)">
          <TubeRadio playing={radioPlaying} lite={lite} />
        </g>
      </Hotspot>

      {/* 2. VINTAGE BEIGE CRT DESKTOP COMPUTER (PRODUCTS) */}
      <Hotspot {...hs} id="products" label="Máy tính CRT đời cũ — Kho sản phẩm" beacon={[554, 386]}>
        <VintagePC timeString={timeString} lite={lite} />
      </Hotspot>

      {/* 3. PHÍCH RẠNG ĐÔNG & BỘ ẤM CHÉN TRÀ */}
      <Hotspot {...hs} id="coffee" label="Phích Rạng Đông & bộ trà — Chạm chén & Lưu bút" beacon={[818, 492]}>
        <PhichAndTea lite={lite} />
      </Hotspot>

      {/* 4. OPEN NOTEBOOK & INKWELL (ABOUT ME) */}
      <Hotspot {...hs} id="about" label="Sổ tay & lọ mực Cửu Long — Giới thiệu bản thân" beacon={[904, 756]}>
        <NotebookAndInk lite={lite} />
      </Hotspot>

      {/* 5. BLACK BAKELITE ROTARY PHONE (CONTACT & SOCIALS) */}
      <Hotspot {...hs} id="contact" label="Điện thoại quay số — Liên hệ & Mạng xã hội" beacon={[1236, 650]}>
        <RotaryPhone lite={lite} />
      </Hotspot>

      {/* 6. GREEN ENAMEL DESK LAMP (shifted slightly left for 16:10 safe-zone) */}
      <Hotspot {...hs} id="lamp" label={lampOn ? 'Đèn bàn tráng men — Bấm để tắt' : 'Đèn bàn tráng men — Bấm để bật'}>
        <g transform="translate(-14 0)">
          <EnamelLamp lampOn={lampOn} lite={lite} />
        </g>
      </Hotspot>

      {/* 7. QUẠT CON CÓC ĐIỆN CƠ (3-SPEED VINTAGE DESK FAN) */}
      <Hotspot {...hs} id="fan" label={`Quạt con cóc Điện Cơ — Tốc độ ${fanSpeed}/3`}>
        <ToadFan speed={fanSpeed} lite={lite} />
      </Hotspot>

      {/* 8. MÁY ẢNH PHIM CƠ ZENIT 35MM (Center desk, super easy to tap) */}
      <Hotspot {...hs} id="camera" label="Máy ảnh phim cơ Zenit — Album ảnh kỷ niệm" beacon={[608, 720]}>
        <FilmCamera lite={lite} />
      </Hotspot>

      {/* 9. TỜ BÁO GIẤY GẤP (TIN VẮN Ở NHÀ) */}
      <Hotspot {...hs} id="newspaper" label="Báo giấy gấp — Tin vắn & Cập nhật mới" beacon={[450, 762]}>
        <FoldedNewspaper lite={lite} />
      </Hotspot>
    </svg>
  )
})
