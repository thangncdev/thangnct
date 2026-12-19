import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, VolumeX, Sun, CloudRain, Moon } from 'lucide-react'
import { PROFILE } from '../data/content'
import type { SceneMood } from '../lib/weather'

interface GameIntroScreenProps {
  visible: boolean
  mood: SceneMood
  onSelectMood: (mood: SceneMood) => void
  onStartGame: (withAudio: boolean) => void
}

export function GameIntroScreen({
  visible,
  mood,
  onSelectMood,
  onStartGame,
}: GameIntroScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="baocap-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-black/48 backdrop-blur-[2px]"
        >
          {/* Top Cinema Letterbox Bar */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-14 items-center justify-between border-b border-amber-200/15 bg-[#0b0705] px-6 sm:h-16 sm:px-10"
          >
            <div className="font-poster text-xs tracking-[0.26em] text-amber-200/80 uppercase">
              KHU TẬP THỂ HÀ NỘI · GÓC LÀM VIỆC 2.5D
            </div>
            <div className="font-mono-vn text-xs text-amber-100/50">100% VẼ BẰNG CODE SVG</div>
          </motion.div>

          {/* Center Enamel Room Plate & Title Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(6px)' }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex max-w-xl flex-col items-center px-6 text-center"
          >
            {/* Classic Blue-and-White Vietnamese Enamel House Plate */}
            <div className="enamel-plate mb-4 rounded-lg px-5 py-1.5 font-poster text-xs font-semibold tracking-[0.26em] text-white uppercase">
              KHU TẬP THỂ · PHÒNG 204 · {PROFILE.displayName}
            </div>

            <h1 className="font-poster text-4xl font-bold tracking-wide text-[#fbf0d4] drop-shadow-[0_6px_26px_rgba(0,0,0,0.9)] sm:text-6xl">
              GÓC NHỎ THỜI BAO CẤP
            </h1>

            <p className="mt-3 max-w-md font-serif-vn text-sm italic leading-relaxed text-amber-100/90 drop-shadow sm:text-base">
              “Tivi đen trắng, đài đèn gỗ, phích Rạng Đông, điện thoại quay số và khung cửa chớp xanh nhìn ra phố cũ — bấm vào từng món đồ để khám phá sản phẩm & câu chuyện của {PROFILE.displayName}.”
            </p>

            {/* Preview Mood Switcher Right on Title Screen */}
            <div className="mt-5 flex items-center gap-1.5 rounded-full border border-amber-200/25 bg-[#160e09]/85 p-1 shadow-xl">
              {[
                { id: 'sunset' as const, label: 'Chiều nắng', icon: Sun },
                { id: 'rain' as const, label: 'Mưa phùn', icon: CloudRain },
                { id: 'night' as const, label: 'Đêm khuya', icon: Moon },
              ].map((m) => {
                const Icon = m.icon
                const active = mood === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onSelectMood(m.id)}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active ? 'bg-[#e6b34d] text-[#1c1008] shadow' : 'text-amber-100/75 hover:text-amber-100'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{m.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Admission Buttons */}
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onStartGame(true)}
                className="ticket inline-flex items-center gap-2.5 bg-gradient-to-b from-[#d9392e] to-[#a81f18] px-8 py-3.5 font-poster text-sm font-bold tracking-[0.16em] text-[#fff4d8] shadow-[0_12px_36px_rgba(180,35,25,0.55)] transition hover:scale-105 hover:brightness-110 active:scale-95"
              >
                <Volume2 className="h-4 w-4" />
                <span>MỞ CỬA VÀO PHÒNG</span>
              </button>

              <button
                type="button"
                onClick={() => onStartGame(false)}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-200/30 bg-[#17100b]/90 px-5 py-3.5 text-xs font-semibold text-amber-100/90 transition hover:border-amber-200/60 hover:bg-[#241911] active:scale-95"
              >
                <VolumeX className="h-4 w-4 text-amber-300/75" />
                <span>Vào chế độ yên tĩnh</span>
              </button>
            </div>
          </motion.div>

          {/* Bottom Cinema Letterbox Bar */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-14 items-center justify-center border-t border-amber-200/15 bg-[#0b0705] px-6 font-mono-vn text-[11px] text-amber-200/60 sm:h-16"
          >
            <span>RÊ CHUỘT ĐỂ NGẮM CĂN PHÒNG 2.5D · BẤM VÀO ĐỒ VẬT ĐỂ PHÓNG CẬN CẢNH · NHẤN ESC ĐỂ LÙI LẠI</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
