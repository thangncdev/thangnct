import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { SceneMood } from '../lib/weather'
import { SceneDefs } from './SceneDefs'
import { OutsideLayer } from './OutsideLayer'
import { WallLayer } from './WallLayer'
import { DeskLayer } from './DeskLayer'
import { moodStyle, type ModalType, type SceneHotspotId } from './sceneUtils'

export interface SceneItemMeta {
  id: SceneHotspotId
  title: string
  actionLabel: string
  monologue: string
  focus: { x: number; y: number; zoom: number }
}

export const SCENE_ITEMS: Record<SceneHotspotId, SceneItemMeta> = {
  products: {
    id: 'products',
    title: 'Tivi Đen Trắng Neptun · Kho Sản Phẩm',
    actionLabel: 'Vặn núm kênh xem sản phẩm',
    monologue:
      'Chiếc tivi đen trắng vỏ gỗ đặt trên khăn ren — xoay núm vặn nghe tiếng rè tĩnh điện là lên sóng từng sản phẩm mình tự tay làm.',
    focus: { x: 34.6, y: 55.5, zoom: 2.35 },
  },
  radio: {
    id: 'radio',
    title: 'Đài Đèn Gỗ Rigonda · Nhạc & Mục Now',
    actionLabel: 'Bấm phím ngà bật đài & xem Now',
    monologue:
      'Chiếc đài gỗ đèn bán dẫn có mắt thần xanh lục. Nhấn phím ngà một cái, tiếng nhạc ấm cùng mưa chiều tràn khắp căn phòng tập thể.',
    focus: { x: 16.5, y: 66.5, zoom: 2.3 },
  },
  about: {
    id: 'about',
    title: 'Sổ Tay Bìa Vải & Lọ Mực Cửu Long',
    actionLabel: 'Lật trang đọc lý lịch & hành trình',
    monologue:
      'Cuốn sổ giấy ô ly hơi ngả vàng bên lọ mực xanh Cửu Long — nơi mình chép lại lý lịch trích ngang, tay nghề và mấy cột mốc đáng nhớ.',
    focus: { x: 57, y: 84, zoom: 2.3 },
  },
  contact: {
    id: 'contact',
    title: 'Điện Thoại Quay Số Bakelite Đen',
    actionLabel: 'Quay số nối máy tới mạng xã hội',
    monologue:
      'Chiếc điện thoại quay số đen bóng thời bưu điện cũ. Quay từng vòng số để nối máy tới Facebook, Instagram, TikTok, GitHub, X hay hòm thư của mình.',
    focus: { x: 77.2, y: 80.5, zoom: 2.4 },
  },
  coffee: {
    id: 'coffee',
    title: 'Phích Rạng Đông & Bộ Trà Bát Tràng',
    actionLabel: 'Rót chén trà nóng & ghi sổ lưu bút',
    monologue:
      'Phích nước Rạng Đông hoa mẫu đơn lúc nào cũng giữ nước sôi già. Ghé phòng rồi thì mời bạn chén trà nóng và để lại tấm phiếu lưu bút nhé!',
    focus: { x: 56.5, y: 69, zoom: 2.45 },
  },
  calendar: {
    id: 'calendar',
    title: 'Lịch Bloc Đỏ Treo Tường',
    actionLabel: 'Xem ngày Âm lịch & xé tờ lịch',
    monologue:
      'Tờ lịch bloc đỏ đóng trên ván ép viền nhũ vàng, xem đủ ngày Dương, ngày Âm và Can Chi. Xé thử một tờ xem hôm nay có câu hay gì nào.',
    focus: { x: 65.9, y: 27, zoom: 2.5 },
  },
  weather: {
    id: 'weather',
    title: 'Cửa Sổ Chớp Xanh & Song Sắt',
    actionLabel: 'Xem bảng khí tượng & đổi cảnh trời',
    monologue:
      'Nhìn qua song sắt là dãy tập thể đối diện, tán cây bàng xanh và chiếc loa phường đầu ngõ. Bấm vào để xem thời tiết thật và đổi buổi trong ngày.',
    focus: { x: 29.7, y: 32, zoom: 2.1 },
  },
  lamp: {
    id: 'lamp',
    title: 'Đèn Bàn Chụp Sắt Tráng Men Xanh',
    actionLabel: 'Bấm công tắc bật / tắt đèn bàn',
    monologue:
      'Chiếc đèn bàn cổ ngỗng chụp sắt tráng men xanh quen thuộc. Tắt bật công tắc nghe tiếng tách giòn tan là cả mặt bàn đổi sắc ánh sáng ngay.',
    focus: { x: 87, y: 64, zoom: 1 },
  },
  clock: {
    id: 'clock',
    title: 'Đồng Hồ Quả Lắc Treo Tường',
    actionLabel: 'Nghe tiếng chuông điểm giờ',
    monologue:
      'Quả lắc đồng nhịp nhàng chạy đúng theo giờ thực tế trên máy bạn. Bấm vào để nghe hai tiếng chuông đồng ngân vang trong phòng.',
    focus: { x: 56.2, y: 22, zoom: 1 },
  },
}

const DUST_MOTES = [
  { x: 430, y: 240, r: 2.1, slow: false, delay: '0s' },
  { x: 510, y: 310, r: 1.7, slow: true, delay: '-2.1s' },
  { x: 605, y: 280, r: 2.4, slow: false, delay: '-4.2s' },
  { x: 670, y: 390, r: 1.5, slow: true, delay: '-1.5s' },
  { x: 560, y: 455, r: 1.9, slow: false, delay: '-3.4s' },
  { x: 745, y: 495, r: 2.2, slow: true, delay: '-5.8s' },
  { x: 635, y: 560, r: 1.6, slow: false, delay: '-2.8s' },
  { x: 820, y: 625, r: 2.0, slow: true, delay: '-0.9s' },
  { x: 485, y: 380, r: 1.4, slow: false, delay: '-6.3s' },
  { x: 715, y: 335, r: 1.8, slow: true, delay: '-4.9s' },
]

interface BaoCapStageProps {
  mood: SceneMood
  lampOn: boolean
  radioPlaying: boolean
  showHints: boolean
  activeModal: ModalType | null
  discovered: ReadonlySet<string>
  timeString: string
  parallax: { x: number; y: number }
  onHover: (id: SceneHotspotId | null) => void
  onSelect: (id: SceneHotspotId) => void
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

export function BaoCapStage({
  mood,
  lampOn,
  radioPlaying,
  showHints,
  activeModal,
  discovered,
  timeString,
  parallax,
  onHover,
  onSelect,
}: BaoCapStageProps) {
  const activeTarget = activeModal ? SCENE_ITEMS[activeModal] : null

  // Track horizontal overflow on narrow / mobile screens for smooth touch panning
  const [maxPanPx, setMaxPanPx] = useState(0)
  const [panPx, setPanPx] = useState(0)
  const dragRef = useRef<{ startX: number; startPan: number; dragging: boolean }>({
    startX: 0,
    startPan: 0,
    dragging: false,
  })

  // Atmospheric transition veil when switching weather / time of day
  const prevMoodRef = useRef<SceneMood>(mood)
  const [moodPulse, setMoodPulse] = useState<{ id: number; mood: SceneMood } | null>(null)

  useEffect(() => {
    if (prevMoodRef.current === mood) return
    prevMoodRef.current = mood
    const id = Date.now()
    setMoodPulse({ id, mood })
    const timer = window.setTimeout(() => {
      setMoodPulse((curr) => (curr?.id === id ? null : curr))
    }, 950)
    return () => window.clearTimeout(timer)
  }, [mood])

  useEffect(() => {
    const updateBounds = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const stageW = Math.max(vw, (vh * 16) / 9)
      const overflow = Math.max(0, (stageW - vw) / 2)
      setMaxPanPx(overflow)
      setPanPx((prev) => clamp(prev, -overflow, overflow))
    }
    updateBounds()
    window.addEventListener('resize', updateBounds)
    return () => window.removeEventListener('resize', updateBounds)
  }, [])

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (activeModal || maxPanPx <= 12 || e.touches.length !== 1) return
    dragRef.current = {
      startX: e.touches[0].clientX,
      startPan: panPx,
      dragging: true,
    }
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging || e.touches.length !== 1) return
    const dx = e.touches[0].clientX - dragRef.current.startX
    setPanPx(clamp(dragRef.current.startPan + dx, -maxPanPx, maxPanPx))
  }

  const handleTouchEnd = () => {
    dragRef.current.dragging = false
  }

  const nudgePan = (direction: -1 | 1) => {
    const step = Math.max(180, maxPanPx * 0.55)
    setPanPx((prev) => clamp(prev + direction * step, -maxPanPx, maxPanPx))
  }

  let camScale = 1.0
  let camX: string | number = activeModal ? 0 : panPx
  let camY: string | number = 0

  if (activeTarget) {
    const z = activeTarget.focus.zoom
    const maxPan = (z - 1) * 50
    camScale = z
    camX = `${clamp((50 - activeTarget.focus.x) * z, -maxPan, maxPan)}%`
    camY = `${clamp((50 - activeTarget.focus.y) * z, -maxPan, maxPan)}%`
  }

  const px = activeModal || maxPanPx > 120 ? 0 : parallax.x
  const py = activeModal || maxPanPx > 120 ? 0 : parallax.y

  const layerShift = (factor: number) => ({
    transform: `translate3d(${(px * -factor).toFixed(1)}px, ${(py * -factor * 0.55).toFixed(1)}px, 0)`,
    transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
  })

  // Room darkness intensity based on mood + lamp state
  const darknessOpacity =
    mood === 'night'
      ? lampOn
        ? 0.58
        : 0.84
      : mood === 'rain'
        ? lampOn
          ? 0.24
          : 0.48
        : mood === 'day'
          ? lampOn
            ? 0.05
            : 0.16
          : lampOn
            ? 0.14
            : 0.38

  return (
    <div
      style={moodStyle(mood)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0705] select-none touch-pan-y"
    >
      <SceneDefs />

      {/* Locked 16:9 Cover Camera Rig with Safe-Zone Framing */}
      <motion.div
        animate={{
          scale: camScale,
          x: camX,
          y: camY,
          filter: activeModal ? 'blur(2.5px) brightness(0.52)' : 'blur(0px) brightness(1)',
        }}
        transition={
          activeModal
            ? { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
            : { type: 'spring', stiffness: 140, damping: 24, mass: 0.78 }
        }
        style={{
          width: 'max(100vw, calc(100vh * 16 / 9))',
          height: 'max(100vh, calc(100vw * 9 / 16))',
        }}
        className="relative shrink-0 origin-center"
      >
        {/* LAYER 0: FAR OUTSIDE VIEW (Slowest Parallax) */}
        <div className="scene-layer" style={layerShift(6)}>
          <OutsideLayer mood={mood} />
        </div>

        {/* LAYER 1: ROOM WALL, SHUTTERS, BOOKSHELF, CLOCK, CALENDAR, POSTER (Mid Parallax) */}
        <div className="scene-layer" style={layerShift(14)}>
          <WallLayer discovered={discovered} showHints={showHints} onHover={onHover} onSelect={onSelect} />
        </div>

        {/* LAYER 2: DESK, GREEN GLASS MAT & BAO CẤP PROPS (Foreground Parallax) */}
        <div className="scene-layer" style={layerShift(24)}>
          <DeskLayer
            lampOn={lampOn}
            radioPlaying={radioPlaying}
            timeString={timeString}
            discovered={discovered}
            showHints={showHints}
            onHover={onHover}
            onSelect={onSelect}
          />
        </div>

        {/* LAYER 3: CINEMATIC 2.5D ZONED LIGHTING, WINDOW GOBO, GOD RAYS & PRACTICAL SPILLS */}
        <div className="scene-layer" style={layerShift(20)}>
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="scene-svg" aria-hidden="true">
            <defs>
              {/* Zoned Darkness Mask: white = shadow, black radial cutouts = illuminated pools */}
              <mask id="m-room-darkness">
                <rect x="-260" y="-160" width="2120" height="1220" fill="#ffffff" />
                {/* Window ambient light cutout */}
                <ellipse
                  cx="475"
                  cy="295"
                  rx="315"
                  ry="265"
                  fill="url(#g-spotlight-cut)"
                  opacity={mood === 'day' ? 0.96 : mood === 'sunset' ? 0.9 : mood === 'rain' ? 0.75 : 0.42}
                />
                {/* Monochrome CRT TV phosphor cutout */}
                <ellipse cx="536" cy="520" rx="235" ry="185" fill="url(#g-spotlight-cut)" opacity="0.72" />
                {/* Rigonda tube radio dial cutout */}
                <ellipse
                  cx="227"
                  cy="624"
                  rx="165"
                  ry="95"
                  fill="url(#g-spotlight-cut)"
                  opacity={radioPlaying ? 0.78 : 0.18}
                />
                {/* Green enamel desk lamp warm spotlight cutout */}
                {lampOn && (
                  <g>
                    <polygon
                      points="1308,508 1456,508 1615,905 940,905"
                      fill="#000000"
                      opacity="0.78"
                      filter="url(#f-blur-16)"
                    />
                    <ellipse cx="1272" cy="780" rx="380" ry="175" fill="url(#g-spotlight-cut)" opacity="0.96" />
                  </g>
                )}
              </mask>
            </defs>

            {/* 1. REAL ZONED DARKNESS LAYER (Multiply blend for deep cinematic shadows) */}
            <rect
              x="-240"
              y="-140"
              width="2080"
              height="1180"
              fill={mood === 'night' ? '#090d22' : '#140c06'}
              mask="url(#m-room-darkness)"
              className="fade"
              opacity={darknessOpacity}
              style={{ mixBlendMode: 'multiply' }}
            />

            {/* 2A. DAYTIME CRISP SUNLIGHT SPILL */}
            <g className="fade" opacity={mood === 'day' ? 1 : 0}>
              <polygon
                points="265,92 695,92 985,885 280,885"
                fill="#fff6dc"
                opacity="0.14"
                filter="url(#f-blur-16)"
                style={{ mixBlendMode: 'screen' }}
              />
              <g style={{ mixBlendMode: 'multiply' }} opacity="0.09" filter="url(#f-blur-4)">
                {[0, 1, 2, 3].map((i) => (
                  <line
                    key={i}
                    x1={712 + i * 50}
                    y1={155 + i * 20}
                    x2={795 + i * 50}
                    y2={500 + i * 18}
                    stroke="#3a2310"
                    strokeWidth="10"
                  />
                ))}
              </g>
            </g>

            {/* 2B. SUNSET GOD RAYS, WINDOW GOBO BAR SHADOWS & FLOATING DUST MOTES */}
            <g className="fade" opacity={mood === 'sunset' ? 1 : 0}>
              {/* Diagonal sunlit god-ray shafts slanting onto wall & desk */}
              <g style={{ mixBlendMode: 'screen' }}>
                <polygon
                  points="265,92 695,92 1065,885 335,885"
                  fill="url(#g-godray)"
                  filter="url(#f-blur-16)"
                  opacity="0.72"
                />
                <polygon
                  points="320,96 470,96 765,880 545,880"
                  fill="url(#g-godray)"
                  filter="url(#f-blur-8)"
                  opacity="0.45"
                />
                <polygon
                  points="520,96 675,96 1015,880 815,880"
                  fill="url(#g-godray)"
                  filter="url(#f-blur-8)"
                  opacity="0.38"
                />
              </g>

              {/* Window Iron Bar Gobo Shadow Stripes cast diagonally on wall & desk */}
              <g style={{ mixBlendMode: 'multiply' }} opacity="0.16" filter="url(#f-blur-4)">
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1={715 + i * 54}
                    y1={140 + i * 24}
                    x2={835 + i * 54}
                    y2={520 + i * 22}
                    stroke="#331807"
                    strokeWidth="12"
                  />
                ))}
                {/* Crossbar gobo shadow */}
                <line x1="705" y1="305" x2="1055" y2="385" stroke="#331807" strokeWidth="10" />
              </g>

              {/* Floating golden dust motes dancing inside the sunbeams */}
              <g>
                {DUST_MOTES.map((m, i) => (
                  <circle
                    key={i}
                    cx={m.x}
                    cy={m.y}
                    r={m.r}
                    fill="#ffeec2"
                    className={m.slow ? 'dust-mote-slow' : 'dust-mote'}
                    style={{ animationDelay: m.delay }}
                  />
                ))}
              </g>
            </g>

            {/* 3. RAIN COOL MIST DEPTH SPILL */}
            <polygon
              points="250,80 700,80 940,860 120,860"
              fill="url(#g-rain-mist)"
              filter="url(#f-blur-16)"
              className="fade"
              opacity={mood === 'rain' ? 0.55 : 0}
              style={{ mixBlendMode: 'screen' }}
            />

            {/* 4. MONOCHROME CRT PHOSPHOR SPILL ONTO LACE DOILY & DESK */}
            <g style={{ mixBlendMode: 'screen' }} className="tv-flicker">
              <ellipse cx="534" cy="516" rx="220" ry="165" fill="url(#g-tv-glow)" opacity="0.92" />
              <ellipse cx="552" cy="650" rx="195" ry="44" fill="url(#g-tv-lace-glow)" filter="url(#f-blur-8)" />
            </g>

            {/* 5. RIGONDA TUBE RADIO AMBER DIAL SPILL */}
            <ellipse
              cx="227"
              cy="632"
              rx="168"
              ry="72"
              fill="url(#g-radio-spill)"
              filter="url(#f-blur-16)"
              className="fade"
              opacity={radioPlaying ? 0.85 : 0.14}
              style={{ mixBlendMode: 'screen' }}
            />

            {/* 6. GREEN ENAMEL DESK LAMP WARM LIGHT CONE & DESK POOL */}
            <g className="fade" opacity={lampOn ? 1 : 0} style={{ mixBlendMode: 'screen' }}>
              <polygon
                points="1318,512 1450,512 1606,900 966,900"
                fill="url(#g-lampcone)"
                filter="url(#f-blur-8)"
                opacity="0.88"
              />
              <ellipse
                cx="1276"
                cy="790"
                rx="355"
                ry="135"
                fill="url(#g-lamp-pool)"
                filter="url(#f-blur-16)"
                opacity="0.95"
              />
            </g>
          </svg>
        </div>
      </motion.div>

      {/* Mobile / Narrow-Screen Horizontal Quick-Pan Controls */}
      {!activeModal && maxPanPx > 40 && (
        <div className="pointer-events-none fixed inset-x-2 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between">
          <button
            type="button"
            onClick={() => nudgePan(1)}
            disabled={panPx >= maxPanPx - 4}
            aria-label="Kéo sang trái"
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/35 bg-[#160f0a]/80 text-amber-100 shadow-lg backdrop-blur-sm transition hover:bg-amber-400/25 disabled:opacity-20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => nudgePan(-1)}
            disabled={panPx <= -maxPanPx + 4}
            aria-label="Kéo sang phải"
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/35 bg-[#160f0a]/80 text-amber-100 shadow-lg backdrop-blur-sm transition hover:bg-amber-400/25 disabled:opacity-20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Cinematic Atmospheric Sweep when Weather / Time-of-Day Changes */}
      <AnimatePresence>
        {moodPulse && (
          <motion.div
            key={moodPulse.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: [0, 0.52, 0], scale: [0.94, 1.04, 1.08] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.92, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-20"
            style={{
              background:
                moodPulse.mood === 'day'
                  ? 'radial-gradient(ellipse at 32% 30%, rgba(255, 248, 214, 0.78) 0%, rgba(164, 214, 255, 0.25) 50%, transparent 80%)'
                  : moodPulse.mood === 'sunset'
                    ? 'radial-gradient(ellipse at 35% 36%, rgba(255, 186, 102, 0.75) 0%, rgba(220, 102, 76, 0.28) 52%, transparent 82%)'
                    : moodPulse.mood === 'rain'
                      ? 'radial-gradient(ellipse at 32% 28%, rgba(195, 216, 232, 0.65) 0%, rgba(92, 112, 128, 0.32) 55%, transparent 84%)'
                      : 'radial-gradient(ellipse at 36% 24%, rgba(146, 174, 255, 0.42) 0%, rgba(14, 22, 54, 0.6) 55%, transparent 88%)',
              mixBlendMode: moodPulse.mood === 'night' ? 'multiply' : 'screen',
            }}
          />
        )}
      </AnimatePresence>

      {/* Subtle Cinema Vignette & 35mm Analog Film Grain */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background:
            mood === 'night' && !lampOn
              ? 'radial-gradient(ellipse at center, transparent 42%, rgba(6, 4, 2, 0.78) 100%)'
              : 'radial-gradient(ellipse at center, transparent 54%, rgba(10, 6, 3, 0.58) 100%)',
        }}
      />
      <div className="film-grain pointer-events-none fixed inset-0 z-10 opacity-40" />
    </div>
  )
}
