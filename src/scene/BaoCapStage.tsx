import { motion } from 'framer-motion'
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
    focus: { x: 14.5, y: 66.5, zoom: 2.3 },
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
    focus: { x: 65.9, y: 26, zoom: 2.5 },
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
    focus: { x: 88, y: 64, zoom: 1 },
  },
  clock: {
    id: 'clock',
    title: 'Đồng Hồ Quả Lắc Treo Tường',
    actionLabel: 'Nghe tiếng chuông điểm giờ',
    monologue:
      'Quả lắc đồng nhịp nhàng chạy đúng theo giờ thực tế trên máy bạn. Bấm vào để nghe hai tiếng chuông đồng ngân vang trong phòng.',
    focus: { x: 56.2, y: 21, zoom: 1 },
  },
}

interface BaoCapStageProps {
  mood: SceneMood
  lampOn: boolean
  radioPlaying: boolean
  introActive: boolean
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
  introActive,
  activeModal,
  discovered,
  timeString,
  parallax,
  onHover,
  onSelect,
}: BaoCapStageProps) {
  const activeTarget = activeModal ? SCENE_ITEMS[activeModal] : null

  let camScale = introActive ? 1.12 : 1.045
  let camX = 0
  let camY = 0

  if (activeTarget) {
    const z = activeTarget.focus.zoom
    const maxPan = (z - 1) * 50
    camScale = z
    camX = clamp((50 - activeTarget.focus.x) * z, -maxPan, maxPan)
    camY = clamp((50 - activeTarget.focus.y) * z, -maxPan, maxPan)
  }

  const px = activeModal || introActive ? 0 : parallax.x
  const py = activeModal || introActive ? 0 : parallax.y

  const layerShift = (factor: number) => ({
    transform: `translate3d(${(px * -factor).toFixed(1)}px, ${(py * -factor * 0.55).toFixed(1)}px, 0)`,
    transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
  })

  return (
    <div
      style={moodStyle(mood)}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0705] select-none"
    >
      <SceneDefs />

      {/* Locked 16:9 Cover Camera Rig */}
      <motion.div
        animate={{
          scale: camScale,
          x: `${camX}%`,
          y: `${camY}%`,
          filter: activeModal
            ? 'blur(2.5px) brightness(0.55)'
            : introActive
              ? 'blur(1.8px) brightness(0.76)'
              : 'blur(0px) brightness(1)',
        }}
        transition={
          activeModal
            ? { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
            : { type: 'spring', stiffness: 115, damping: 22, mass: 0.85 }
        }
        style={{
          width: 'max(100vw, calc(100vh * 16 / 9))',
          height: 'max(100vh, calc(100vw * 9 / 16))',
        }}
        className="relative shrink-0 origin-center"
      >
        {/* LAYER 0: FAR OUTSIDE VIEW (Slowest Parallax) */}
        <div className="scene-layer" style={layerShift(8)}>
          <OutsideLayer mood={mood} />
        </div>

        {/* LAYER 1: ROOM WALL, SHUTTERS, CLOCK, CALENDAR, POSTER (Mid Parallax) */}
        <div className="scene-layer" style={layerShift(18)}>
          <WallLayer discovered={discovered} onHover={onHover} onSelect={onSelect} />
        </div>

        {/* LAYER 2: DESK & BAO CẤP PROPS (Foreground Parallax) */}
        <div className="scene-layer" style={layerShift(32)}>
          <DeskLayer
            lampOn={lampOn}
            radioPlaying={radioPlaying}
            timeString={timeString}
            discovered={discovered}
            onHover={onHover}
            onSelect={onSelect}
          />
        </div>

        {/* LAYER 3: 2.5D DYNAMIC LIGHTING, WINDOW SPILL & LAMP CONE */}
        <div className="scene-layer" style={layerShift(28)}>
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="scene-svg" aria-hidden="true">
            {/* Diagonal Window Light Spill onto Desk & Wall */}
            <polygon
              points="250,80 700,80 940,860 110,860"
              style={{ fill: 'var(--spill-col)', opacity: 'calc(var(--spill-op) * 0.14)' }}
              filter="url(#f-blur-16)"
            />

            {/* Room Night / Lamp-Off Dimming Wash */}
            <rect
              x="-240"
              y="-140"
              width="2080"
              height="1180"
              fill="#0b1024"
              className="fade"
              opacity={mood === 'night' ? (lampOn ? 0.34 : 0.62) : lampOn ? 0.04 : 0.24}
            />

            {/* Monochrome CRT Phosphor Spill */}
            <ellipse cx="534" cy="520" rx="220" ry="170" fill="url(#g-tv-glow)" className="tv-flicker" />

            {/* Warm Amber Tube Radio Spill when Playing */}
            {radioPlaying && (
              <ellipse cx="195" cy="632" rx="165" ry="70" fill="#ffb84d" opacity="0.16" filter="url(#f-blur-16)" />
            )}

            {/* Green Enamel Desk Lamp Warm Light Cone & Desk Pool */}
            <g className="fade" opacity={lampOn ? 1 : 0}>
              <polygon points="1332,512 1464,512 1620,900 980,900" fill="url(#g-lampcone)" filter="url(#f-blur-8)" />
              <ellipse cx="1290" cy="790" rx="340" ry="125" fill="url(#g-lamp-pool)" filter="url(#f-blur-16)" />
            </g>
          </svg>
        </div>
      </motion.div>

      {/* Subtle Cinema Vignette & 35mm Analog Film Grain */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 54%, rgba(10, 6, 3, 0.62) 100%)',
        }}
      />
      <div className="film-grain pointer-events-none fixed inset-0 z-10 opacity-45" />
    </div>
  )
}
