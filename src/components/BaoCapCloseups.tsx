import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  X,
  ExternalLink,
  Heart,
  CloudRain,
  CloudSun,
  Cloud,
  CloudLightning,
  Sun,
  Sunset,
  Moon,
  Sparkles,
  Copy,
  Check,
  Send,
  Wind,
  Droplets,
  ChevronLeft,
  ChevronRight,
  Scissors,
  PhoneCall,
  Camera,
  Award,
  BookMarked,
  Newspaper,
} from 'lucide-react'
import {
  PROFILE,
  PRODUCTS,
  SOCIAL_LINKS,
  RADIO_CHANNELS,
  CALENDAR_QUOTES,
  SHELF_BOOKS,
  FILM_PHOTOS,
  NEWSPAPER_NOTES,
  type RadioChannel,
  type SocialLink,
} from '../data/content'
import type { ModalType } from '../scene/sceneUtils'
import type { VietnameseDateInfo } from '../lib/lunarCalendar'
import {
  VIETNAM_CITIES,
  type CityConfig,
  type SceneMood,
  type WeatherData,
  type WeatherIconKind,
} from '../lib/weather'
import type { GuestbookEntry } from '../lib/firebase'
import { soundEngine } from '../lib/soundEngine'
import { SocialIcon } from './SocialIcons'
import { ProductCrtPreview } from './ProductCrtPreview'
import {
  fetchChelseaSchedule,
  getFallbackChelseaSchedule,
  TORRES_MOMENTS,
  type ChelseaScheduleData,
} from '../lib/football'

interface BaoCapCloseupsProps {
  activeModal: ModalType | null
  onClose: () => void
  discoveredCount: number
  totalQuestCount: number
  likes: Record<string, number>
  onLikeProduct: (productId: string) => void
  radioPlaying: boolean
  activeChannel: RadioChannel
  rainAudio: boolean
  onToggleRadio: () => void
  onSelectChannel: (channel: RadioChannel) => void
  onToggleRainAudio: () => void
  dateInfo: VietnameseDateInfo
  quoteIndex: number
  onTearCalendar: () => void
  weather: WeatherData
  selectedCity: CityConfig
  moodOverride: SceneMood | 'auto'
  onSelectCity: (city: CityConfig) => void
  onSelectMoodOverride: (mood: SceneMood | 'auto') => void
  coffeeCount: number
  guestbook: GuestbookEntry[]
  isFirebaseLive: boolean
  onCheersCoffee: () => void
  onSubmitGuestbook: (name: string, message: string) => Promise<void>
}

export function BaoCapCloseups({
  activeModal,
  onClose,
  discoveredCount,
  totalQuestCount,
  likes,
  onLikeProduct,
  radioPlaying,
  activeChannel,
  rainAudio,
  onToggleRadio,
  onSelectChannel,
  onToggleRainAudio,
  dateInfo,
  quoteIndex,
  onTearCalendar,
  weather,
  selectedCity,
  moodOverride,
  onSelectCity,
  onSelectMoodOverride,
  coffeeCount,
  guestbook,
  isFirebaseLive,
  onCheersCoffee,
  onSubmitGuestbook,
}: BaoCapCloseupsProps) {
  // TV state
  const [channelIdx, setChannelIdx] = useState(0)
  const [staticBurstKey, setStaticBurstKey] = useState(0)

  // Notebook state
  const [bookSpread, setBookSpread] = useState<0 | 1>(0)
  const [pageFlipDir, setPageFlipDir] = useState<1 | -1>(1)

  // Calendar tear state
  const [tornSheets, setTornSheets] = useState<{ id: number; quote: string }[]>([])

  // Rotary phone state
  const [dialAngle, setDialAngle] = useState(0)
  const [dialingSocial, setDialingSocial] = useState<SocialLink | null>(null)
  const [dialNote, setDialNote] = useState<string | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  // Radio dual-knob rotation visuals
  const [volumeKnobDeg, setVolumeKnobDeg] = useState(35)
  const [tunerKnobDeg, setTunerKnobDeg] = useState(-20)

  // Tea / Guestbook state
  const [guestName, setGuestName] = useState('')
  const [guestMsg, setGuestMsg] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [pourBursts, setPourBursts] = useState<number[]>([])

  // 35mm Film Camera state
  const [filmIdx, setFilmIdx] = useState(0)
  const [shutterFlash, setShutterFlash] = useState(false)
  const [shotCount, setShotCount] = useState(24)

  // Chelsea FC & Fernando Torres #9 state
  const [footballTab, setFootballTab] = useState<'schedule' | 'torres'>('schedule')
  const [chelseaData, setChelseaData] = useState<ChelseaScheduleData>(() => getFallbackChelseaSchedule())
  const [goalCelebration, setGoalCelebration] = useState(false)

  useEffect(() => {
    if (activeModal !== 'football') return
    let cancelled = false
    void fetchChelseaSchedule().then((data) => {
      if (!cancelled) setChelseaData(data)
    })
    return () => {
      cancelled = true
    }
  }, [activeModal])

  const handleCelebrateCampNou = () => {
    soundEngine.playWhistle()
    window.setTimeout(() => soundEngine.playAchievement(), 220)
    setGoalCelebration(true)
    window.setTimeout(() => setGoalCelebration(false), 3200)
  }

  const handleCameraSnap = () => {
    soundEngine.playShutter()
    setShutterFlash(true)
    setShotCount((c) => c + 1)
    setFilmIdx((i) => (i + 1) % FILM_PHOTOS.length)
    window.setTimeout(() => setShutterFlash(false), 260)
  }

  const selectedProduct = PRODUCTS[channelIdx % PRODUCTS.length]

  const switchTvChannel = (nextIdx: number) => {
    const normalized = (nextIdx + PRODUCTS.length) % PRODUCTS.length
    soundEngine.playKnob()
    soundEngine.playStatic(0.45)
    setChannelIdx(normalized)
    setStaticBurstKey((k) => k + 1)
  }

  const handleTurnBookPage = (nextSpread: 0 | 1) => {
    if (nextSpread === bookSpread) return
    soundEngine.playPageFlip()
    setPageFlipDir(nextSpread > bookSpread ? 1 : -1)
    setBookSpread(nextSpread)
  }

  const handleTear = () => {
    const currentQuote = CALENDAR_QUOTES[quoteIndex % CALENDAR_QUOTES.length]
    const sheetId = Date.now()
    setTornSheets((prev) => [...prev.slice(-2), { id: sheetId, quote: currentQuote }])
    onTearCalendar()
    window.setTimeout(() => {
      setTornSheets((prev) => prev.filter((s) => s.id !== sheetId))
    }, 850)
  }

  const handleCopyEmail = () => {
    soundEngine.playClick()
    void navigator.clipboard.writeText(PROFILE.email)
    setCopiedEmail(true)
    window.setTimeout(() => setCopiedEmail(false), 1800)
  }

  const handleDialSocial = (social: SocialLink, digit: number) => {
    soundEngine.playDial(digit)
    setDialingSocial(social)
    setDialNote(null)
    setDialAngle(46 + digit * 24)
    window.setTimeout(() => setDialAngle(0), 360)
    if (social.id === 'email') {
      void navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    }
  }

  const handleDialExtraDigit = (digit: number, label: string) => {
    const pulses = digit === 0 ? 10 : digit
    soundEngine.playDial(pulses)
    setDialingSocial(null)
    setDialNote(label)
    setDialAngle(46 + pulses * 22)
    window.setTimeout(() => setDialAngle(0), 380)
  }

  const handlePourTea = () => {
    const id = Date.now()
    setPourBursts((p) => [...p, id])
    soundEngine.playPour()
    onCheersCoffee()
    window.setTimeout(() => setPourBursts((p) => p.filter((x) => x !== id)), 1000)
  }

  const handleGuestSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!guestMsg.trim() || submitting) return
    setSubmitting(true)
    await onSubmitGuestbook(guestName, guestMsg)
    setGuestMsg('')
    setSubmitting(false)
  }

  const needlePos =
    activeChannel.id === 'hanoi-rain' ? '34%' : activeChannel.id === 'saigon-night' ? '61%' : '84%'

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          key="baocap-closeup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ perspective: '1400px' }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/62 px-3 pt-16 pb-4 backdrop-blur-[3px] sm:p-6 sm:pt-16"
          onClick={onClose}
        >
          {/* Pinned Top Close Bar (Always visible & tappable on every phone screen) */}
          <div className="pointer-events-none fixed inset-x-3 top-3 z-50 flex items-center justify-between sm:inset-x-6 sm:top-4">
            <motion.button
              type="button"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ delay: 0.08 }}
              onClick={(e) => {
                e.stopPropagation()
                onClose()
              }}
              className="hud-chip pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition hover:brightness-105 active:scale-95"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">[ESC] Lùi lại góc phòng</span>
              <span className="sm:hidden">Lùi lại phòng</span>
            </motion.button>

            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ delay: 0.08 }}
              onClick={(e) => {
                e.stopPropagation()
                onClose()
              }}
              aria-label="Đóng cửa sổ"
              className="hud-chip pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full transition hover:brightness-105 active:scale-95"
            >
              <X className="h-4 w-4" />
            </motion.button>
          </div>

          {/* ================================================================= */}
          {/* 1. MÁY TÍNH CRT ĐỜI CŨ (BEIGE MONITOR + DOS CRT + FLOPPY LIST)    */}
          {/* ================================================================= */}
          {activeModal === 'products' && (
            <motion.div
              key="closeup-tv"
              initial={{ opacity: 0, scale: 0.76, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.82, y: 20 }}
              transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="pc-beige relative flex max-h-[80dvh] w-full max-w-4xl flex-col rounded-[24px] border-2 border-[#7a6d56] p-4 sm:p-6"
            >
              <div className="grid max-h-[70dvh] flex-1 gap-4 md:grid-cols-12">
                {/* Monochrome Curved CRT Monitor Screen */}
                <div className="crt-screen relative flex flex-col overflow-hidden rounded-[24px] border-[7px] border-[#8c7f67] shadow-[inset_0_0_24px_rgba(0,0,0,0.9)] md:col-span-9">
                  <div className="crt-scan pointer-events-none absolute inset-0 z-20 opacity-45" />
                  <div className="crt-vignette pointer-events-none absolute inset-0 z-20" />
                  <div className="crt-glare pointer-events-none absolute inset-0 z-20" />

                  {/* Static Sync Burst on Floppy/Project Switch */}
                  {staticBurstKey > 0 && (
                    <div
                      key={staticBurstKey}
                      className="tv-noise tv-static-burst pointer-events-none absolute inset-0 z-30"
                    />
                  )}

                  {/* DOS Terminal Header Strip */}
                  <div className="relative z-10 flex items-center justify-between border-b border-white/15 bg-black/35 px-4 py-2 font-mono-vn text-[11px] text-[#dce8e1]">
                    <span className="font-mono-vn tracking-wider uppercase">
                      C:\THANGNCT\SAN-PHAM\0{channelIdx + 1}
                    </span>
                    <span>
                      {selectedProduct.year} · {selectedProduct.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Monochrome Product Broadcast Body */}
                  <div
                    key={selectedProduct.id}
                    className="retro-scroll tv-content-in crt-text relative z-10 flex flex-1 flex-col justify-between overflow-y-auto p-5 sm:p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 text-2xl">
                            {selectedProduct.icon}
                          </div>
                          <div>
                            <div className="font-mono-vn text-[11px] tracking-widest text-[#b8ccc0] uppercase">
                              CHƯƠNG TRÌNH {selectedProduct.category}
                            </div>
                            <h3 className="font-poster text-2xl font-bold tracking-wide text-white sm:text-3xl">
                              {selectedProduct.name}
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onLikeProduct(selectedProduct.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-3.5 py-1.5 font-mono-vn text-xs font-bold text-white transition hover:bg-white/20 active:scale-95"
                        >
                          <Heart className="h-3.5 w-3.5 fill-white text-white" />
                          <span>{likes[selectedProduct.id] ?? selectedProduct.initialLikes}</span>
                        </button>
                      </div>

                      {/* Procedural Monochrome CRT Broadcast Preview */}
                      <div className="mt-3">
                        <ProductCrtPreview product={selectedProduct} />
                      </div>

                      <p className="mt-3 font-serif-vn text-sm italic text-[#cfe0d6]">“{selectedProduct.tagline}”</p>
                      <p className="mt-2 text-sm leading-relaxed text-[#e6f0ea]">{selectedProduct.description}</p>

                      <div className="mt-4 rounded-lg border border-white/15 bg-black/25 p-3.5">
                        <div className="font-mono-vn text-[10px] tracking-widest text-[#b4c7bc] uppercase">
                          Điểm kỹ thuật nổi bật
                        </div>
                        <ul className="mt-2 space-y-1.5 text-xs text-[#e2ede6]">
                          {selectedProduct.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-white/80" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {selectedProduct.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-white/25 bg-white/10 px-2 py-0.5 font-mono-vn text-[11px] text-[#e8f2ec]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-4">
                      <a
                        href={selectedProduct.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#e8f1eb] px-4 py-2 text-xs font-extrabold text-[#151e19] shadow transition hover:bg-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Mở sản phẩm</span>
                      </a>
                      {selectedProduct.repoUrl && (
                        <a
                          href={selectedProduct.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-black/30 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
                        >
                          <SocialIcon id="github" className="h-3.5 w-3.5" />
                          <span>Mã nguồn</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right-Side Beige PC Floppy Drive & Directory Control Panel */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#8f826a] bg-[#c7baa0] p-3.5 text-[#2b2419] shadow-inner md:col-span-3">
                  <div>
                    {/* 3.5" Floppy Disk Drive Slot */}
                    <div className="rounded-lg border border-[#857860] bg-[#b5a78c] p-2.5 shadow-inner">
                      <div className="h-2.5 w-full rounded-xs bg-[#26221c]" />
                      <div className="mt-2 flex items-center justify-between">
                        <span className="h-2 w-2 rounded-full bg-[#e89a2c]" />
                        <span className="font-mono-vn text-[9px] font-bold tracking-wider text-[#4d4334]">
                          Ổ ĐĨA A:\ 3.5&quot;
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 text-center font-poster text-[11px] tracking-[0.2em] text-[#4d3f2d]">
                      CHỌN THƯ MỤC
                    </div>

                    {/* Tactile Prev / Next + Disk Switch */}
                    <div className="mt-2 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => switchTvChannel(channelIdx - 1)}
                        className="rounded border border-[#7d7058] bg-[#e6dbc2] p-1.5 text-[#2b2216] shadow-xs hover:bg-[#f5ecd7]"
                        title="Dự án trước"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => switchTvChannel(channelIdx + 1)}
                        title="Chuyển sang sản phẩm tiếp theo"
                        className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#7d7058] bg-gradient-to-br from-[#f2e8d0] to-[#b5a78c] shadow transition hover:brightness-105 active:scale-95"
                      >
                        <motion.div
                          animate={{ rotate: channelIdx * 72 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                          className="h-8 w-1.5 rounded-full bg-[#3a3022]"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => switchTvChannel(channelIdx + 1)}
                        className="rounded border border-[#7d7058] bg-[#e6dbc2] p-1.5 text-[#2b2216] shadow-xs hover:bg-[#f5ecd7]"
                        title="Dự án sau"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Direct Project Files */}
                    <div className="mt-3.5 space-y-1.5">
                      {PRODUCTS.map((p, idx) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => switchTvChannel(idx)}
                          className={`flex w-full items-center justify-between rounded border px-2.5 py-1.5 text-left font-mono-vn text-[11px] transition ${
                            idx === channelIdx
                              ? 'border-[#2b4d3b] bg-[#21332a] font-bold text-[#e6f5ec] shadow-xs'
                              : 'border-[#9c8e73] bg-[#e6dbc2] text-[#3a2f22] hover:bg-[#f5ecd7]'
                          }`}
                        >
                          <span className="truncate">0{idx + 1}. {p.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#9c8e73] pt-2.5 font-poster text-[11px] tracking-[0.22em] text-[#4a3e2e]">
                    <span>PC-95 CRT</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#39d360] shadow-[0_0_8px_#39d360]" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 2. SỔ TAY GIẤY Ô LY & LỌ MỰC CỬU LONG (ABOUT ME · 3D PAGE FLIP)   */}
          {/* ================================================================= */}
          {activeModal === 'about' && (
            <motion.div
              key="closeup-book"
              initial={{ opacity: 0, rotateX: 24, scale: 0.84, y: 32 }}
              animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
              exit={{ opacity: 0, rotateX: 16, scale: 0.88, y: 20 }}
              transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[82vh] w-full max-w-4xl flex-col rounded-2xl border-4 border-[#36160e] bg-[#522217] p-3 shadow-[0_32px_90px_rgba(0,0,0,0.9)] sm:p-4"
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[#f7ebd4]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleTurnBookPage(0)}
                    className={`rounded-lg px-3.5 py-1.5 font-serif-vn text-xs font-bold transition sm:text-sm ${
                      bookSpread === 0 ? 'bg-[#f4e8ca] text-[#2e180f] shadow' : 'bg-black/25 text-amber-100/75 hover:bg-black/40'
                    }`}
                  >
                    Trang 01–02 · Lý lịch & Triết lý
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTurnBookPage(1)}
                    className={`rounded-lg px-3.5 py-1.5 font-serif-vn text-xs font-bold transition sm:text-sm ${
                      bookSpread === 1 ? 'bg-[#f4e8ca] text-[#2e180f] shadow' : 'bg-black/25 text-amber-100/75 hover:bg-black/40'
                    }`}
                  >
                    Trang 03–04 · Tay nghề & Hành trình
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={bookSpread === 0}
                    onClick={() => handleTurnBookPage(0)}
                    className="rounded-lg bg-black/25 p-1.5 text-amber-100 hover:bg-black/45 disabled:opacity-30"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={bookSpread === 1}
                    onClick={() => handleTurnBookPage(1)}
                    className="rounded-lg bg-black/25 p-1.5 text-amber-100 hover:bg-black/45 disabled:opacity-30"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div style={{ perspective: '1400px' }} className="relative flex-1 overflow-hidden rounded-xl bg-[#dfd0ad] px-2.5 py-1.5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={bookSpread}
                    initial={{ opacity: 0, rotateY: pageFlipDir > 0 ? -38 : 38 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    exit={{ opacity: 0, rotateY: pageFlipDir > 0 ? 38 : -38 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="retro-scroll relative grid max-h-[68vh] min-h-[420px] divide-y divide-[#ccb891] overflow-y-auto rounded-lg text-[#261a11] md:grid-cols-2 md:divide-x md:divide-y-0"
                  >
                    {/* Sewn Spine Shadow */}
                    <div
                      className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-10 -translate-x-1/2 md:block"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent 0%, rgba(56,32,16,0.16) 48%, rgba(30,15,8,0.3) 50%, rgba(56,32,16,0.14) 52%, transparent 100%)',
                      }}
                    />

                    {bookSpread === 0 ? (
                      <>
                        <div className="notebook-grid book-stack-left relative space-y-4 p-6 pl-10 sm:p-8 sm:pl-12">
                          <div className="flex items-center justify-between border-b border-dashed border-[#bfa882] pb-2">
                            <span className="font-poster text-xs tracking-widest text-[#9c281e] uppercase">
                              SỔ TAY Ô LY · {PROFILE.location}
                            </span>
                            <span className="font-hand text-sm text-[#7a5b3e]">Trang 01</span>
                          </div>

                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h2 className="ink font-serif-vn text-3xl font-bold text-[#23150d] sm:text-4xl">
                                {PROFILE.displayName}
                              </h2>
                              <p className="mt-1 font-hand text-lg text-[#7d3e20]">{PROFILE.role}</p>
                            </div>

                            {/* Vintage Taped Sepia Portrait Frame */}
                            <div className="relative shrink-0 rotate-2 rounded-xs border-2 border-[#f8f1dc] bg-[#e9d7b3] p-1 shadow-md">
                              <span className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-10 -translate-x-1/2 -rotate-3 bg-[#e8d5a8]/85 shadow-xs" />
                              <svg viewBox="0 0 64 76" className="h-18 w-15 rounded-[1px] bg-[#c9ae82]" aria-hidden="true">
                                <rect width="64" height="76" fill="#bda073" />
                                <circle cx="32" cy="27" r="12" fill="#4f3923" />
                                <path d="M12,68 C14,48 22,42 32,42 C42,42 50,48 52,68 Z" fill="#3b2817" />
                                {/* Glasses & warm retro highlight */}
                                <rect x="22" y="24" width="8" height="5" rx="1.5" fill="none" stroke="#f5e6c4" strokeWidth="1.2" />
                                <rect x="34" y="24" width="8" height="5" rx="1.5" fill="none" stroke="#f5e6c4" strokeWidth="1.2" />
                                <line x1="30" y1="26.5" x2="34" y2="26.5" stroke="#f5e6c4" strokeWidth="1.2" />
                                <text x="32" y="73" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="6.5" fill="#f7e9cb" letterSpacing="1">
                                  HÀ NỘI
                                </text>
                              </svg>
                            </div>
                          </div>

                          <div className="space-y-3 text-sm leading-7 text-[#342318]">
                            {PROFILE.bio.map((p, i) => (
                              <p key={i}>{p}</p>
                            ))}
                          </div>
                        </div>

                        <div className="notebook-grid book-stack-right flex flex-col justify-between p-6 pl-10 sm:p-8 sm:pl-12">
                          <div className="space-y-5">
                            <div className="flex items-center justify-between border-b border-dashed border-[#bfa882] pb-2">
                              <span className="font-poster text-xs tracking-widest text-[#7a4224] uppercase">
                                GHI CHÉP & TRIẾT LÝ
                              </span>
                              <span className="font-hand text-sm text-[#7a5b3e]">Trang 02</span>
                            </div>

                            <blockquote className="rounded-r-lg border-l-4 border-[#b52a22] bg-[#e9dac0]/80 p-4 font-serif-vn text-base italic leading-relaxed text-[#3d2115]">
                              “{PROFILE.philosophy}”
                            </blockquote>

                            <div className="relative rounded-lg border border-[#c7b089] bg-[#f8efd9]/85 p-4">
                              <div className="font-poster text-xs tracking-wider text-[#8c4324] uppercase">
                                Nhật ký hiện tại ({PROFILE.now.updatedAt})
                              </div>
                              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#38261a]">
                                <li><strong>Trạng thái:</strong> {PROFILE.now.status}</li>
                                <li><strong>Đang xây:</strong> {PROFILE.now.building}</li>
                                <li><strong>Đang đọc:</strong> {PROFILE.now.reading}</li>
                              </ul>

                              {/* Official Red Circular Stamp + Blue Ink Handwritten Signature */}
                              <div className="mt-4 flex items-end justify-between border-t border-dashed border-[#cbb58d] pt-3">
                                <div className="flex h-16 w-16 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#b8231c]/80 text-center font-poster text-[7px] leading-tight font-bold tracking-wider text-[#b8231c]/85 shadow-inner">
                                  <span>GÓC NHÀ</span>
                                  <span className="my-0.5 border-y border-[#b8231c]/60 px-1 text-[8px]">THANGNCT</span>
                                  <span>HÀ NỘI</span>
                                </div>

                                <div className="text-right">
                                  <svg viewBox="0 0 130 40" className="ml-auto h-10 w-32" aria-hidden="true">
                                    <path
                                      d="M10,28 C18,10 28,8 26,24 C25,30 34,16 40,14 C38,24 46,26 52,18 C56,12 58,28 66,22 C74,16 80,26 90,20 C98,15 108,24 120,18 M20,12 C34,10 52,9 68,10"
                                      fill="none"
                                      stroke="#1a3d8f"
                                      strokeWidth="2.1"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                  <div className="font-hand text-xs text-[#1a3d8f]/85">Ký tên: {PROFILE.fullName}</div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleTurnBookPage(1)}
                            className="mt-6 inline-flex items-center gap-1.5 self-end rounded-lg border border-[#b5976d] bg-[#fbf3df] px-3.5 py-2 font-serif-vn text-xs font-bold text-[#4f2616] shadow-xs transition hover:bg-white"
                          >
                            <span>Lật sang Trang 03–04</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="notebook-grid book-stack-left space-y-4 p-6 pl-10 sm:p-8 sm:pl-12">
                          <div className="flex items-center justify-between border-b border-dashed border-[#bfa882] pb-2">
                            <h3 className="font-poster text-base tracking-wider text-[#26170f] uppercase">
                              Tay nghề & Công cụ
                            </h3>
                            <span className="font-hand text-sm text-[#7a5b3e]">Trang 03</span>
                          </div>

                          <div className="space-y-4">
                            {PROFILE.skills.map((grp) => (
                              <div key={grp.group}>
                                <div className="font-poster text-xs tracking-wider text-[#8c4829] uppercase">
                                  {grp.group}
                                </div>
                                <div className="mt-1.5 flex flex-wrap gap-1.5">
                                  {grp.items.map((item) => (
                                    <span
                                      key={item}
                                      className="rounded border border-[#c4ab82] bg-[#fcf6e6] px-2.5 py-1 font-mono-vn text-xs font-semibold text-[#332116]"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="notebook-grid book-stack-right flex flex-col justify-between p-6 pl-10 sm:p-8 sm:pl-12">
                          <div>
                            <div className="flex items-center justify-between border-b border-dashed border-[#bfa882] pb-2">
                              <h3 className="font-poster text-base tracking-wider text-[#26170f] uppercase">
                                Quá trình công tác
                              </h3>
                              <span className="font-hand text-sm text-[#7a5b3e]">Trang 04</span>
                            </div>

                            <div className="mt-4 space-y-4 border-l-2 border-[#bfa377] pl-4">
                              {PROFILE.timeline.map((item) => (
                                <div key={item.period} className="relative">
                                  <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#f2e6c8] bg-[#b52a22]" />
                                  <div className="font-mono-vn text-[11px] font-bold text-[#8c4829]">{item.period}</div>
                                  <div className="text-sm font-bold text-[#24160e]">{item.role}</div>
                                  <div className="text-xs font-semibold text-[#6e4a33]">{item.place}</div>
                                  <p className="mt-1 text-xs leading-relaxed text-[#423023]">{item.note}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-dashed border-[#bfa882] pt-3.5">
                            {SOCIAL_LINKS.map((s) => (
                              <a
                                key={s.id}
                                href={s.url}
                                target={s.id === 'email' ? undefined : '_blank'}
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded border border-[#c4ab82] bg-[#fcf6e6] px-2.5 py-1 text-xs font-bold text-[#2b1a12] transition hover:border-[#8c4829] hover:bg-white"
                              >
                                <SocialIcon id={s.id} className="h-3.5 w-3.5" />
                                <span>{s.label}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 3. ĐÀI ĐÈN GỖ RIGONDA (WOOD-HONEY + CLOTH GRILLE + IVORY KEYS)    */}
          {/* ================================================================= */}
          {activeModal === 'radio' && (
            <motion.div
              key="closeup-radio"
              initial={{ opacity: 0, scale: 0.8, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="wood-honey retro-scroll max-h-[80dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#593314] p-4 text-[#f7ebd4] sm:p-5"
            >
              {/* Woven Cloth Speaker Grille */}
              <div
                className={`cloth-grille relative flex h-20 items-center justify-center rounded-xl border-2 border-[#5a3b1f] sm:h-28 ${
                  radioPlaying ? 'speaker-pulse' : ''
                }`}
              >
                <div className="rounded border border-[#d6b267] bg-[#2a170c]/90 px-4 py-1 font-poster text-sm tracking-[0.28em] text-[#f5d580] shadow">
                  RIGONDA · ĐÀI ĐÈN GỖ
                </div>
              </div>

              {/* Backlit Amber Glass Tuning Scale + Green Magic Eye Audio Wave */}
              <div className="mt-4 rounded-xl border-2 border-[#2a180b] bg-[#16100a] p-3.5 shadow-inner">
                <div className="flex items-center justify-between font-mono-vn text-[11px] text-amber-300/85">
                  <span>{activeChannel.name.toUpperCase()}</span>
                  <div className="flex items-center gap-2.5">
                    {/* Audio Wave / Level Meter beside Magic Eye */}
                    <div className="flex h-4 items-end gap-0.5 rounded bg-black/50 px-1.5 py-0.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4, 5].map((bar) => (
                        <span
                          key={bar}
                          style={{ animationDelay: `${-bar * 0.14}s` }}
                          className={`w-1 rounded-t-xs transition-all ${
                            radioPlaying
                              ? 'eq-bar h-3 bg-emerald-400 shadow-[0_0_6px_#4ade80]'
                              : 'h-0.5 bg-emerald-950'
                          }`}
                        />
                      ))}
                    </div>
                    <span>MẮT THẦN</span>
                    <span
                      className={`h-3.5 w-3.5 rounded-full border border-emerald-200/40 ${
                        radioPlaying
                          ? 'magic-eye bg-emerald-400 shadow-[0_0_12px_#4ade80]'
                          : 'bg-emerald-950'
                      }`}
                    />
                  </div>
                </div>

                <div
                  className={`relative mt-2 h-12 overflow-hidden rounded-lg border border-amber-500/35 px-4 transition-colors duration-500 ${
                    radioPlaying
                      ? 'bg-gradient-to-r from-[#f7b955]/35 via-[#f59f00]/45 to-[#f7b955]/35 shadow-[inset_0_0_24px_rgba(251,191,36,0.4)]'
                      : 'bg-[#211a12]'
                  }`}
                >
                  <div className="flex h-full items-center justify-between font-mono-vn text-xs font-bold text-amber-100/85">
                    <span>88</span>
                    <span>94</span>
                    <span>98.5</span>
                    <span>101.2</span>
                    <span>104.8</span>
                    <span>108 MHz</span>
                  </div>
                  <motion.div
                    animate={{ left: needlePos }}
                    transition={{ type: 'spring', stiffness: 210, damping: 22 }}
                    className="absolute inset-y-0 w-1 bg-[#d9261c] shadow-[0_0_12px_#ef4444]"
                  />
                </div>
              </div>

              {/* Dual Tactile Rotary Knobs + 5 Ivory Piano Push Keys */}
              <div className="mt-3.5 flex flex-col gap-3 rounded-xl bg-[#24140a] p-3 sm:flex-row sm:items-center">
                {/* Knobs row on mobile, split left/right on desktop via contents */}
                <div className="flex items-center justify-around sm:contents">
                  {/* Left Knob: Volume / Power */}
                  <button
                    type="button"
                    title="Núm âm lượng · Bấm bật/tắt đài"
                    onClick={() => {
                      soundEngine.playKnob()
                      setVolumeKnobDeg((d) => d + 48)
                      onToggleRadio()
                    }}
                    className="flex shrink-0 flex-col items-center gap-1 sm:order-1"
                  >
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#c8a567] bg-gradient-to-br from-[#fff5dc] via-[#d9c79e] to-[#8c7853] shadow-lg sm:h-12 sm:w-12">
                      <motion.div
                        animate={{ rotate: volumeKnobDeg }}
                        transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                        className="flex h-8 w-8 items-start justify-center rounded-full border border-[#6e5838] bg-gradient-to-br from-[#d9a841] to-[#7a5216] pt-1 sm:h-9 sm:w-9"
                      >
                        <span className="h-2.5 w-1 rounded-full bg-[#24140a]" />
                      </motion.div>
                    </div>
                    <span className="font-mono-vn text-[9px] tracking-wider text-amber-200/75 uppercase">Âm lượng</span>
                  </button>

                  {/* Right Knob: Frequency Tuning */}
                  <button
                    type="button"
                    title="Núm dò sóng · Bấm chuyển băng tần"
                    onClick={() => {
                      soundEngine.playKnob()
                      setTunerKnobDeg((d) => d + 60)
                      const currIdx = RADIO_CHANNELS.findIndex((c) => c.id === activeChannel.id)
                      onSelectChannel(RADIO_CHANNELS[(currIdx + 1) % RADIO_CHANNELS.length])
                    }}
                    className="flex shrink-0 flex-col items-center gap-1 sm:order-3"
                  >
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#c8a567] bg-gradient-to-br from-[#fff5dc] via-[#d9c79e] to-[#8c7853] shadow-lg sm:h-12 sm:w-12">
                      <motion.div
                        animate={{ rotate: tunerKnobDeg }}
                        transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                        className="flex h-8 w-8 items-start justify-center rounded-full border border-[#6e5838] bg-gradient-to-br from-[#d9a841] to-[#7a5216] pt-1 sm:h-9 sm:w-9"
                      >
                        <span className="h-2.5 w-1 rounded-full bg-[#24140a]" />
                      </motion.div>
                    </div>
                    <span className="font-mono-vn text-[9px] tracking-wider text-amber-200/75 uppercase">Dò sóng</span>
                  </button>
                </div>

                <div className="grid flex-1 grid-cols-2 gap-2 sm:order-2 sm:grid-cols-5">
                  <button
                    type="button"
                    data-pressed={radioPlaying}
                    onClick={() => {
                      soundEngine.playTapeClunk()
                      onToggleRadio()
                    }}
                    className="ivory-key rounded-lg py-2.5 font-poster text-xs font-bold tracking-wider uppercase sm:py-3"
                  >
                    {radioPlaying ? '■ TẮT' : '▶ BẬT'}
                  </button>

                  {RADIO_CHANNELS.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      data-pressed={activeChannel.id === ch.id && radioPlaying}
                      onClick={() => {
                        soundEngine.playTapeClunk()
                        setTunerKnobDeg((d) => d + 55)
                        onSelectChannel(ch)
                      }}
                      className="ivory-key rounded-lg px-1.5 py-2.5 font-mono-vn text-[10px] font-bold sm:py-3"
                    >
                      BĂNG {idx + 1} · {ch.freq.replace(' MHz', '')}
                    </button>
                  ))}

                  <button
                    type="button"
                    data-pressed={rainAudio}
                    onClick={() => {
                      soundEngine.playTapeClunk()
                      onToggleRainAudio()
                    }}
                    className="ivory-key col-span-2 flex items-center justify-center gap-1 rounded-lg py-2.5 font-poster text-xs font-bold tracking-wider sm:col-span-1 sm:py-3"
                  >
                    <CloudRain className="h-3.5 w-3.5" />
                    <span>{rainAudio ? 'MƯA' : 'TẮT'}</span>
                  </button>
                </div>
              </div>

              {/* Vintage Paper Broadcast Card (NOW) */}
              <div className="paper-tex mt-4 rounded-xl border border-[#78512b] p-3.5 text-xs text-[#2b1b10]">
                <div className="flex items-center justify-between font-poster text-xs tracking-wider text-[#a8241b] uppercase">
                  <span>● PHIẾU PHÁT THANH · HIỆN TẠI ĐANG LÀM GÌ</span>
                  <span className="font-mono-vn text-[10px] text-[#6e5136]">{PROFILE.now.updatedAt}</span>
                </div>
                <p className="mt-1.5 leading-relaxed">
                  <strong>Đang dựng:</strong> {PROFILE.now.building} · <strong>Trạng thái:</strong> {PROFILE.now.status}
                </p>
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 4. LỊCH BLOC ĐỎ TRUYỀN THỐNG (3D DIAGONAL PAPER TEAR)             */}
          {/* ================================================================= */}
          {activeModal === 'calendar' && (
            <motion.div
              key="closeup-calendar"
              initial={{ opacity: 0, scale: 0.8, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 18 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border-4 border-[#d9a841] bg-gradient-to-b from-[#b0221c] via-[#8f1814] to-[#6e100d] p-5 shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
            >
              <div className="mb-4 rounded-xl border border-[#f5cc66]/65 bg-[#7a1212] px-4 py-2.5 text-center">
                <div className="font-poster text-sm font-bold tracking-[0.26em] text-[#fae094] uppercase">
                  LỊCH BLOC VIỆT NAM · {dateInfo.canChiYear}
                </div>
                <div className="mt-0.5 font-mono-vn text-[11px] text-amber-200/85">
                  Đồng hồ thực tế {dateInfo.timeString}:{String(dateInfo.seconds).padStart(2, '0')}
                </div>
              </div>

              <div className="relative mx-auto w-full">
                <div className="relative z-20 flex h-8 items-center justify-around rounded-t-md border-b-2 border-[#4a0c0c] bg-[#c9261f]">
                  <span className="h-3 w-3 rounded-full border border-[#5e3f10] bg-gradient-to-br from-[#ffe699] to-[#b88628]" />
                  <span className="font-poster text-xs tracking-widest text-amber-100">
                    THÁNG {dateInfo.solarMonth} · NĂM {dateInfo.solarYear}
                  </span>
                  <span className="h-3 w-3 rounded-full border border-[#5e3f10] bg-gradient-to-br from-[#ffe699] to-[#b88628]" />
                </div>

                <div className="paper-tex relative overflow-hidden rounded-b-lg border-x-2 border-b-[8px] border-[#d1be9a] p-6 text-center text-[#2b1812] shadow-2xl">
                  <div className="font-poster text-xs font-bold tracking-[0.22em] text-[#8c2d23] uppercase">
                    {dateInfo.weekday}
                  </div>
                  <div className="my-1 font-poster text-7xl font-bold text-[#c4221c]">{dateInfo.solarDay}</div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#cfb892] bg-[#f4e7cb] px-3.5 py-1 text-xs font-bold text-[#4a2b1d]">
                    <span>
                      Âm lịch: {dateInfo.lunarDay}/{dateInfo.lunarMonth}
                      {dateInfo.isLeapMonth ? ' (Nhuận)' : ''}
                    </span>
                    <span>·</span>
                    <span>Ngày {dateInfo.canChiDay}</span>
                  </div>
                  <div className="mt-5 border-t border-dashed border-[#c7b08a] pt-4">
                    <p className="min-h-[44px] font-serif-vn text-sm italic leading-relaxed text-[#3d261a]">
                      “{CALENDAR_QUOTES[quoteIndex % CALENDAR_QUOTES.length]}”
                    </p>
                  </div>
                </div>

                <AnimatePresence>
                  {tornSheets.map((sheet) => (
                    <motion.div
                      key={sheet.id}
                      initial={{ rotate: 0, x: 0, y: 0, opacity: 1 }}
                      animate={{ rotate: 22, rotateX: -34, x: 90, y: 290, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.72, ease: [0.32, 0, 0.67, 0] }}
                      style={{ transformOrigin: 'top right' }}
                      className="paper-tex pointer-events-none absolute inset-x-0 top-8 z-30 rounded-b-lg border border-[#d1be9a] p-6 text-center shadow-2xl"
                    >
                      <div className="font-poster text-xs font-bold tracking-[0.22em] text-[#8c2d23] uppercase">
                        {dateInfo.weekday}
                      </div>
                      <div className="my-1 font-poster text-7xl font-bold text-[#c4221c]">{dateInfo.solarDay}</div>
                      <p className="mt-6 font-serif-vn text-sm italic text-[#3d261a]">“{sheet.quote}”</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={handleTear}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200/60 bg-gradient-to-b from-[#ffe596] to-[#e0aa3c] py-3 font-poster text-sm font-bold tracking-wider text-[#4a120e] shadow-lg transition hover:brightness-105 active:translate-y-0.5"
              >
                <Scissors className="h-4 w-4" />
                <span>XÉ TỜ LỊCH HÔM NAY</span>
              </button>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 5. BẢNG PHẤN XANH KHÍ TƯỢNG TẬP THỂ (WEATHER & MOOD)              */}
          {/* ================================================================= */}
          {activeModal === 'weather' && (
            <motion.div
              key="closeup-weather"
              initial={{ opacity: 0, scale: 0.84, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="wood-walnut flex max-h-[84vh] w-full max-w-xl flex-col rounded-2xl p-3.5"
            >
              <div className="chalkboard retro-scroll overflow-y-auto rounded-xl border-2 border-[#1e2d25] p-5">
                <div className="flex items-center justify-between border-b border-white/20 pb-3">
                  <div>
                    <div className="enamel-plate inline-block rounded px-2.5 py-0.5 font-poster text-[11px] tracking-widest text-white">
                      BẢNG TIN KHÍ TƯỢNG KHU TẬP THỂ
                    </div>
                  </div>
                  <span className="font-hand text-sm text-[#e6e1d0]/80">
                    {weather.isLive ? 'Trực tiếp · Open-Meteo' : 'Mô phỏng'}
                  </span>
                </div>

                {/* Only Hà Nội & TP. Hồ Chí Minh */}
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {VIETNAM_CITIES.map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick()
                        onSelectCity(city)
                      }}
                      className={`rounded-full border px-4 py-1 font-hand text-base transition ${
                        selectedCity.id === city.id
                          ? 'border-[#ffe396] bg-[#ffe396]/20 text-[#fff4cf]'
                          : 'border-white/25 text-white/75 hover:border-white/55 hover:text-white'
                      }`}
                    >
                      {city.name}
                    </button>
                  ))}
                </div>

                {/* Current Temp + Today's High / Low */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-white/25 bg-black/15 p-4">
                  <div>
                    <div className="chalk font-hand text-lg">{weather.city} hôm nay</div>
                    <div className="mt-1 flex items-baseline gap-3">
                      <span className="chalk font-poster text-5xl font-bold">{weather.temperature}°C</span>
                      <span className="font-hand text-xl text-[#ffe396]">{weather.description}</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-3 font-mono-vn text-xs text-[#e6e1d0]/90">
                      <span className="text-amber-300">↑ Cao nhất: {weather.tempMax}°C</span>
                      <span>·</span>
                      <span className="text-sky-300">↓ Thấp nhất: {weather.tempMin}°C</span>
                    </div>
                  </div>
                  <div className="space-y-1 text-right font-hand text-base text-[#e6e1d0]">
                    <div className="flex items-center justify-end gap-1.5">
                      <Droplets className="h-4 w-4 text-sky-300" />
                      <span>Độ ẩm {weather.humidity}%</span>
                    </div>
                    <div className="flex items-center justify-end gap-1.5">
                      <Wind className="h-4 w-4 text-emerald-300" />
                      <span>Gió {weather.windSpeed} km/h</span>
                    </div>
                  </div>
                </div>

                {/* Hourly Forecast */}
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {weather.hourly.map((h) => (
                    <div key={h.time} className="rounded-lg border border-white/15 bg-black/15 p-2 text-center">
                      <div className="font-mono-vn text-[11px] text-white/70">{h.time}</div>
                      <div className="chalk mt-0.5 font-poster text-lg font-bold">{h.temp}°C</div>
                    </div>
                  ))}
                </div>

                {/* 5-Day Multi-Day Forecast */}
                {weather.daily.length > 0 && (
                  <div className="mt-3.5 rounded-xl border border-white/15 bg-black/15 p-3">
                    <div className="mb-2 font-hand text-sm text-[#ffe396]">Dự báo vài ngày tới:</div>
                    <div className="divide-y divide-white/10">
                      {weather.daily.map((day) => {
                        const renderIcon = (kind: WeatherIconKind) => {
                          if (kind === 'sun') return <Sun className="h-4 w-4 text-amber-300" />
                          if (kind === 'partly-cloudy') return <CloudSun className="h-4 w-4 text-amber-200" />
                          if (kind === 'rain') return <CloudRain className="h-4 w-4 text-sky-300" />
                          if (kind === 'storm') return <CloudLightning className="h-4 w-4 text-purple-300" />
                          return <Cloud className="h-4 w-4 text-slate-300" />
                        }
                        return (
                          <div key={day.date} className="flex items-center justify-between gap-2 py-1.5 text-xs">
                            <span className="w-22 shrink-0 font-mono-vn font-bold text-[#f4efe0]">
                              {day.dayLabel}
                            </span>
                            <div className="flex min-w-0 flex-1 items-center gap-1.5 text-[#e6e1d0]/85">
                              {renderIcon(day.icon)}
                              <span className="truncate font-hand text-sm">{day.description}</span>
                            </div>
                            <div className="flex shrink-0 items-center gap-2 font-mono-vn text-xs">
                              <span className="text-sky-300">{day.tempMin}°</span>
                              <span className="text-white/35">/</span>
                              <span className="font-bold text-amber-300">{day.tempMax}°</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Time of Day / Weather Scene Switcher */}
                <div className="mt-3.5 border-t border-white/20 pt-3">
                  <div className="mb-2 font-hand text-base text-[#ffe396]">
                    Đổi buổi & thời tiết ngoài khung cửa chớp:
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {[
                      { id: 'auto' as const, label: 'Giờ thật', icon: Sparkles },
                      { id: 'day' as const, label: 'Ban ngày', icon: Sun },
                      { id: 'sunset' as const, label: 'Hoàng hôn', icon: Sunset },
                      { id: 'rain' as const, label: 'Mưa phùn', icon: CloudRain },
                      { id: 'night' as const, label: 'Đêm khuya', icon: Moon },
                    ].map((m) => {
                      const Icon = m.icon
                      const active = moodOverride === m.id
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick()
                            onSelectMoodOverride(m.id)
                          }}
                          className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-2 text-xs font-bold transition ${
                            active
                              ? 'border-[#ffe396] bg-[#ffe396]/25 text-[#fff4cf]'
                              : 'border-white/20 bg-black/15 text-white/80 hover:bg-white/10'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{m.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 6. ĐIỆN THOẠI QUAY SỐ BAKELITE & DANH BẠ BƯU ĐIỆN (CONTACT)       */}
          {/* ================================================================= */}
          {activeModal === 'contact' && (
            <motion.div
              key="closeup-phone"
              initial={{ opacity: 0, scale: 0.82, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.86, y: 20 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[82vh] w-full max-w-3xl gap-4 overflow-y-auto rounded-2xl border-2 border-[#3c2d1f] bg-[#181412] p-5 shadow-[0_32px_90px_rgba(0,0,0,0.92)] md:grid-cols-12"
            >
              {/* Left: Interactive Bakelite Rotary Dial */}
              <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-[#262321] to-[#110f0e] p-5 text-center md:col-span-5">
                <div className="enamel-plate mb-3 rounded px-3 py-0.5 font-poster text-xs tracking-widest text-white">
                  TỔNG ĐÀI BƯU ĐIỆN · THANGNCT
                </div>

                <div className="relative h-52 w-52">
                  <svg viewBox="0 0 220 220" className="h-full w-full">
                    <circle cx="110" cy="110" r="102" fill="#e6ddc7" stroke="#6b6152" strokeWidth="4" />
                    <circle cx="110" cy="110" r="95" fill="none" stroke="#1e1b18" strokeWidth="1.5" opacity="0.45" />
                    {/* Static Center Number Label */}
                    <circle cx="110" cy="110" r="36" fill="#f7eed8" stroke="#968466" strokeWidth="2" />
                    <text x="110" y="104" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="11" fontWeight="700" fill="#a8241b">
                      QUAY SỐ
                    </text>
                    <text x="110" y="121" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700" fill="#241910">
                      NỐI MÁY
                    </text>

                    {/* Rotating 10-Hole Post-Office Finger Wheel (1–9, 0) */}
                    <motion.g
                      animate={{ rotate: dialAngle }}
                      transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                      style={{ transformOrigin: '110px 110px' }}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((digit, idx) => {
                        const deg = -55 - idx * 27.5
                        const rad = (deg * Math.PI) / 180
                        const hx = 110 + Math.cos(rad) * 70
                        const hy = 110 + Math.sin(rad) * 70
                        const social = idx < SOCIAL_LINKS.length ? SOCIAL_LINKS[idx] : null
                        const extraNotes: Record<number, string> = {
                          5: 'Sân bóng · Đội đang thiếu một người. Bạn mang giày chưa?',
                          6: 'Bãi camp · Thuê bao đang đi tìm chỗ có sóng.',
                          7: '117 · Báo giờ chuẩn Bưu điện Hà Nội',
                          8: 'Bưu điện Bờ Hồ · Góc nhà thangnct đang trực máy',
                          9: 'Khí tượng Thủy văn · Chúc một ngày nắng ấm',
                          0: '1080 · Tổng đài giải đáp — chọn số 1–4 để nối máy!',
                        }
                        return (
                          <g
                            key={digit}
                            className="cursor-pointer"
                            onClick={() =>
                              social
                                ? handleDialSocial(social, digit)
                                : handleDialExtraDigit(digit, extraNotes[digit])
                            }
                          >
                            <circle
                              cx={hx}
                              cy={hy}
                              r="13.5"
                              fill={social ? '#181614' : '#2a2521'}
                              stroke={social ? '#faf3e3' : '#c9beaa'}
                              strokeWidth="2"
                            />
                            <text
                              x={hx}
                              y={hy + 4.5}
                              textAnchor="middle"
                              fontFamily="Oswald, sans-serif"
                              fontSize="13.5"
                              fontWeight="700"
                              fill={social ? '#f7e6bf' : '#d2c7b2'}
                            >
                              {digit}
                            </text>
                          </g>
                        )
                      })}
                    </motion.g>

                    {/* Chrome Finger Stop */}
                    <path d="M168,154 L196,174" stroke="#d9dde0" strokeWidth="8" strokeLinecap="round" />
                  </svg>
                </div>

                <div className="mt-3 min-h-[42px] text-xs text-amber-200/85">
                  {dialingSocial ? (
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 font-mono-vn text-emerald-300">
                        <PhoneCall className="h-3.5 w-3.5" /> Đã nối máy: {dialingSocial.label}
                      </span>
                      {dialingSocial.id === 'email' ? (
                        <span className="text-[11px] text-amber-100">Đã chép {PROFILE.email} vào khay nhớ tạm!</span>
                      ) : (
                        <a
                          href={dialingSocial.url}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded bg-amber-400 px-3 py-1 font-bold text-[#1f1209] hover:bg-amber-300"
                        >
                          Mở {dialingSocial.label} ngay →
                        </a>
                      )}
                    </div>
                  ) : dialNote ? (
                    <span className="font-mono-vn text-[11px] text-amber-200">{dialNote}</span>
                  ) : (
                    <span>Quay đĩa 10 số chuẩn bưu điện (1–4 nối máy MXH & Email)!</span>
                  )}
                </div>
              </div>

              {/* Right: Danh Bạ Bưu Điện & Tem Thư */}
              <div className="paper-tex flex flex-col justify-between rounded-xl border border-[#8c704c] p-5 text-[#261a11] md:col-span-7">
                <div>
                  <div className="flex items-center justify-between border-b border-dashed border-[#b59d78] pb-2.5">
                    <div>
                      <div className="font-poster text-xs tracking-widest text-[#a8241b] uppercase">
                        DANH BẠ LIÊN LẠC · BƯU ĐIỆN HÀ NỘI
                      </div>
                      <h3 className="font-serif-vn text-xl font-bold">{PROFILE.displayName}</h3>
                    </div>
                    <div className="tem">
                      <div className="bg-[#c9362c] px-2 py-1 text-center font-poster text-[9px] text-[#fff3d6]">
                        VIỆT NAM
                        <div className="text-xs font-bold">500đ</div>
                      </div>
                    </div>
                  </div>

                  {/* Direct Email Copy */}
                  <div className="mt-3.5 flex items-center justify-between rounded-lg border border-[#c7b089] bg-[#fcf6e6] p-3">
                    <div>
                      <div className="font-mono-vn text-[10px] font-bold text-[#8c5a37] uppercase">Số 4 · Thư điện tử</div>
                      <div className="font-mono-vn text-xs font-bold sm:text-sm">{PROFILE.email}</div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded bg-[#1d3f7f] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#2953a3]"
                    >
                      {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedEmail ? 'Đã chép' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* All Social Channels (FB, IG, TikTok, GitHub, X) */}
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {SOCIAL_LINKS.filter((s) => s.id !== 'email').map((s, idx) => (
                      <a
                        key={s.id}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => soundEngine.playDial(idx + 1)}
                        className="group flex items-center justify-between rounded-lg border border-[#c7b089] bg-[#fcf6e6] px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-[#1d3f7f] hover:bg-white hover:shadow"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded bg-[#261a11] text-[#fbf3df] transition group-hover:bg-[#1d3f7f]">
                            <SocialIcon id={s.id} className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="text-xs font-bold">
                              {idx + 1}. {s.label}
                            </div>
                            <div className="font-mono-vn text-[10px] text-[#7a5a40]">{s.handle}</div>
                          </div>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 text-[#9c7d64] group-hover:text-[#1d3f7f]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 7. PHÍCH RẠNG ĐÔNG, BÀN TRÀ & PHIẾU LƯU BÚT (COFFEE / TEA)        */}
          {/* ================================================================= */}
          {activeModal === 'coffee' && (
            <motion.div
              key="closeup-tea"
              initial={{ opacity: 0, scale: 0.82, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.86, y: 18 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border-2 border-[#a8322b] bg-[#21130e] text-[#f5ead4] shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
            >
              <div className="flex items-center justify-between border-b border-amber-200/15 bg-gradient-to-r from-[#8f1d18] to-[#5e120f] px-5 py-3.5">
                <span className="font-poster text-sm tracking-[0.18em] text-[#fae09c] uppercase">
                  PHÍCH RẠNG ĐÔNG · BÀN TRÀ & PHIẾU LƯU BÚT
                </span>
              </div>

              <div className="retro-scroll space-y-4 overflow-y-auto p-5">
                {/* Pour Tea Box with Steaming Bát Tràng Teacup Illustration */}
                <div className="relative flex items-center justify-between gap-3 rounded-xl border border-amber-400/30 bg-[#140b08] p-4">
                  <div className="flex items-center gap-3.5">
                    <svg viewBox="0 0 74 74" className="h-16 w-16 shrink-0" aria-hidden="true">
                      {/* Animated Steam Wisps */}
                      <path d="M28,28 Q24,18 30,10" fill="none" stroke="#ffefc4" strokeWidth="2" strokeLinecap="round" className="steam" />
                      <path d="M38,26 Q43,16 37,7" fill="none" stroke="#ffefc4" strokeWidth="2.2" strokeLinecap="round" className="steam steam-d" />
                      <path d="M48,29 Q52,20 46,12" fill="none" stroke="#ffefc4" strokeWidth="1.8" strokeLinecap="round" className="steam steam-dd" />
                      {/* Saucer */}
                      <ellipse cx="37" cy="60" rx="28" ry="6" fill="#d9d3c5" stroke="#8f8674" strokeWidth="1.2" />
                      {/* Porcelain Bát Tràng Cup */}
                      <path d="M17,36 Q18,58 37,58 Q56,58 57,36 Z" fill="#f7f3ea" stroke="#9e9584" strokeWidth="1.4" />
                      {/* Cobalt Blue Floral Motif */}
                      <path d="M21,45 Q37,51 53,45" fill="none" stroke="#2c599d" strokeWidth="1.8" opacity="0.8" />
                      <circle cx="37" cy="44" r="3.2" fill="#2c599d" opacity="0.7" />
                      {/* Rim & Golden Green Tea */}
                      <ellipse cx="37" cy="36" rx="20" ry="5.5" fill="#fffdf7" stroke="#2c599d" strokeWidth="1" />
                      <ellipse cx="37" cy="36.5" rx="16" ry="3.8" fill="#a87c2a" opacity="0.88" />
                    </svg>
                    <div>
                      <div className="font-mono-vn text-[10px] text-amber-300/80 uppercase">
                        {isFirebaseLive ? '● Đồng bộ realtime Firebase' : '● Lưu cục bộ (sẵn sàng gắn Firebase)'}
                      </div>
                      <div className="mt-1 font-poster text-2xl font-bold text-amber-100">
                        {coffeeCount} CHÉN TRÀ NÓNG
                      </div>
                      <div className="text-xs text-amber-200/70">Mời bạn chén trà mạn rồi ghi vài dòng lưu bút!</div>
                    </div>
                  </div>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={handlePourTea}
                      className="rounded-xl bg-gradient-to-b from-[#f8dc84] to-[#d99d34] px-4 py-3 font-poster text-xs font-bold tracking-wider text-[#261108] shadow-lg transition hover:scale-105 active:scale-95"
                    >
                      🍵 RÓT TRÀ +1
                    </button>
                    <AnimatePresence>
                      {pourBursts.map((id) => (
                        <motion.span
                          key={id}
                          initial={{ opacity: 1, y: 0, scale: 0.9 }}
                          animate={{ opacity: 0, y: -52, scale: 1.25 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                          className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-hand text-base font-bold text-amber-300"
                        >
                          +1 🍵 Ấm bụng!
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Guestbook Form */}
                <form
                  onSubmit={handleGuestSubmit}
                  className="space-y-2.5 rounded-xl border border-amber-200/15 bg-white/5 p-3.5"
                >
                  <div className="text-xs font-bold text-amber-200">
                    Ghi phiếu lưu bút để lại trên bàn cho {PROFILE.displayName}:
                  </div>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Tên hoặc biệt danh của bạn..."
                    maxLength={40}
                    className="w-full rounded-lg border border-amber-200/20 bg-black/40 px-3 py-2 text-xs text-amber-50 placeholder:text-amber-200/40 focus:border-amber-400 focus:outline-none"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={guestMsg}
                      onChange={(e) => setGuestMsg(e.target.value)}
                      placeholder="Nhắn vài lời chào thân thương..."
                      maxLength={240}
                      className="flex-1 rounded-lg border border-amber-200/20 bg-black/40 px-3 py-2 text-xs text-amber-50 placeholder:text-amber-200/40 focus:border-amber-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!guestMsg.trim() || submitting}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#e8b84b] px-4 py-2 text-xs font-extrabold text-[#1f1008] transition hover:bg-[#f6cc68] disabled:opacity-40"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Gửi phiếu</span>
                    </button>
                  </div>
                </form>

                {/* Vintage Ration-Ticket Styled Guestbook Notes */}
                <div className="grid gap-3 sm:grid-cols-2">
                  {guestbook.map((entry) => (
                    <div key={entry.id} className="ticket paper-tex border border-[#c7b08a] px-4 py-3 text-[#2b1a10] shadow">
                      <div className="flex items-center justify-between border-b border-dashed border-[#bfa47a] pb-1 text-xs">
                        <span className="font-poster font-bold tracking-wide text-[#9c241c] uppercase">
                          {entry.name}
                        </span>
                        <span className="font-mono-vn text-[10px] text-[#7a5c40]">
                          {new Date(entry.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <p className="mt-1.5 font-hand text-sm leading-relaxed text-[#332217]">“{entry.message}”</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 8. KỆ SÁCH GỖ — TỦ SÁCH & GHI CHÉP TẠI NHÀ                        */}
          {/* ================================================================= */}
          {activeModal === 'bookshelf' && (
            <motion.div
              key="closeup-bookshelf"
              initial={{ opacity: 0, scale: 0.84, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="wood-walnut flex max-h-[82vh] w-full max-w-2xl flex-col rounded-2xl border-2 border-[#2a1508] p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between border-b border-amber-200/20 pb-2.5 text-[#f7ebd4]">
                <div className="flex items-center gap-2">
                  <BookMarked className="h-4 w-4 text-amber-300" />
                  <span className="font-poster text-sm tracking-[0.2em] uppercase">
                    TỦ SÁCH GỖ & GHI CHÉP · {PROFILE.displayName}
                  </span>
                </div>
                <span className="font-mono-vn text-[11px] text-amber-200/75">{SHELF_BOOKS.length} cuốn tiêu biểu</span>
              </div>

              <div className="retro-scroll grid gap-3 overflow-y-auto sm:grid-cols-2">
                {SHELF_BOOKS.map((book) => (
                  <div
                    key={book.id}
                    className="paper-tex relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#b89f78] p-4 pl-5 text-[#2b1a10] shadow"
                  >
                    <span
                      style={{ backgroundColor: book.spineColor }}
                      className="absolute inset-y-0 left-0 w-2"
                    />
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif-vn text-base font-bold leading-snug text-[#23140b]">
                          {book.title}
                        </h3>
                        <span className="shrink-0 rounded bg-[#2b1a10]/10 px-1.5 py-0.5 font-mono-vn text-[9px] font-bold text-[#7a3f1d]">
                          {book.status}
                        </span>
                      </div>
                      <div className="mt-0.5 font-hand text-sm text-[#7d5131]">— {book.author}</div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#3d281a]">“{book.note}”</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 9. GIẤY KHEN THI ĐUA TREO TƯỜNG (CERTIFICATE)                     */}
          {/* ================================================================= */}
          {activeModal === 'certificate' && (
            <motion.div
              key="closeup-certificate"
              initial={{ opacity: 0, scale: 0.84, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="wood-walnut w-full max-w-xl rounded-2xl border-2 border-[#2a1508] p-3.5 sm:p-4"
            >
              <div className="paper-tex relative rounded-lg border-4 border-double border-[#c7932d] p-5 text-center text-[#2b1a10] sm:p-7">
                <div className="font-poster text-[11px] tracking-[0.26em] text-[#7a4b1f] uppercase">
                  GÓC LÀM VIỆC TẠI NHÀ · HÀ NỘI
                </div>
                <div className="mt-1 flex items-center justify-center gap-2 text-[#b8231c]">
                  <Award className="h-6 w-6" />
                  <h2 className="font-poster text-3xl font-bold tracking-[0.22em] uppercase sm:text-4xl">
                    GIẤY KHEN
                  </h2>
                  <Award className="h-6 w-6" />
                </div>
                <div className="mt-1 font-serif-vn text-sm italic text-[#5e3d24]">
                  Tặng danh hiệu & Ghi nhận thành tích sáng tạo cho đồng chí
                </div>
                <div className="mt-2 font-serif-vn text-2xl font-bold text-[#1e120a]">
                  {PROFILE.fullName} ({PROFILE.displayName})
                </div>

                <div className="mt-4 space-y-2 rounded-lg border border-[#cfb890] bg-[#faf2dc]/80 p-3.5 text-left text-xs text-[#382416]">
                  <div className="flex items-center gap-2">
                    <span className="text-[#b8231c]">★</span>
                    <span><strong>Chiến sĩ thi đua 1000 ngày giữ sản phẩm mượt 60fps</strong> trên cả máy tính lẫn điện thoại.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#b8231c]">★</span>
                    <span><strong>Bàn tay vàng sáng tạo</strong> — tự tay vẽ toàn bộ căn phòng bao cấp 2.5D bằng code thuần.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#b8231c]">★</span>
                    <span>
                      <strong>Tiến độ tham quan hiện tại:</strong> Khách đã khám phá{' '}
                      <span className="font-mono-vn font-bold text-[#b8231c]">
                        {discoveredCount}/{totalQuestCount}
                      </span>{' '}
                      món đồ trong phòng!
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between px-2">
                  <div className="text-left font-mono-vn text-[10px] text-[#7a5b3e]">
                    Số hiệu: 01/GK-HN
                    <br />
                    Năm {dateInfo.solarYear}
                  </div>
                  <div className="flex h-16 w-16 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#b8231c]/80 font-poster text-[7px] font-bold tracking-wider text-[#b8231c]/85">
                    <span>BAN THI ĐUA</span>
                    <span className="my-0.5 border-y border-[#b8231c]/60 px-1 text-[8px]">HÀ NỘI</span>
                    <span>ĐÃ CHỨNG NHẬN</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 10. MÁY ẢNH PHIM CƠ ZENIT 35MM (FILM ROLL ALBUM + SHUTTER)        */}
          {/* ================================================================= */}
          {activeModal === 'camera' && (
            <motion.div
              key="closeup-camera"
              initial={{ opacity: 0, scale: 0.84, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-[#4f4a43] bg-[#161412] p-4 text-[#f5ead4] shadow-[0_32px_90px_rgba(0,0,0,0.92)] sm:p-5"
            >
              {/* Camera Shutter Flash */}
              <AnimatePresence>
                {shutterFlash && (
                  <motion.div
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="pointer-events-none absolute inset-0 z-30 bg-white"
                  />
                )}
              </AnimatePresence>

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
                <div className="flex items-center gap-2">
                  <Camera className="h-4 w-4 text-amber-300" />
                  <span className="font-poster text-sm tracking-[0.2em] text-amber-100 uppercase">
                    ZENIT-E · CUỘN PHIM 35MM HÀ NỘI
                  </span>
                </div>
                <span className="font-mono-vn text-xs text-amber-300/85">
                  KIỂU SỐ {shotCount} · {FILM_PHOTOS[filmIdx].filmStock}
                </span>
              </div>

              {/* 35mm Sprocket Film Strip Frame */}
              {(() => {
                const photo = FILM_PHOTOS[filmIdx]
                return (
                  <div className="rounded-xl border border-white/15 bg-[#0c0b0a] p-3">
                    {/* Top sprocket holes */}
                    <div className="mb-2 flex justify-between px-1">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <span key={i} className="h-2.5 w-4 rounded-[2px] bg-[#2a2724]" />
                      ))}
                    </div>

                    {/* Real user photo (when imageUrl is provided) OR procedural 35mm film frame */}
                    <div className="relative overflow-hidden rounded-md border border-amber-200/20 bg-[#12100e]">
                      {photo.imageUrl ? (
                        <div className="relative h-52 w-full sm:h-64">
                          <img
                            src={photo.imageUrl}
                            alt={photo.title}
                            className="h-full w-full object-cover"
                            style={{ filter: 'contrast(1.04) saturate(0.92) sepia(0.08)' }}
                          />
                          {photo.dateStamp && (
                            <span className="pointer-events-none absolute right-3 bottom-2 font-mono-vn text-xs font-bold tracking-wider text-[#ff9838] drop-shadow">
                              {photo.dateStamp}
                            </span>
                          )}
                        </div>
                      ) : (
                        <svg viewBox="0 0 420 210" className="h-48 w-full sm:h-56" aria-hidden="true">
                        <defs>
                          <linearGradient id="g-film-bg" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor={photo.palette[0]} />
                            <stop offset="0.58" stopColor={photo.palette[1]} />
                            <stop offset="1" stopColor={photo.palette[2]} />
                          </linearGradient>
                        </defs>
                        <rect width="420" height="210" fill="url(#g-film-bg)" />

                        {photo.scene === 'ho-guom' && (
                          <g>
                            <circle cx="320" cy="64" r="24" fill="#fff3cf" opacity="0.8" />
                            <rect x="0" y="135" width="420" height="75" fill="#2f423d" opacity="0.72" />
                            {/* Tháp Rùa silhouette */}
                            <path d="M175,138 H245 V128 H234 V108 H224 V92 H196 V108 H186 V128 H175 Z" fill="#2a3833" />
                            <ellipse cx="210" cy="144" rx="52" ry="6" fill="#25332e" />
                            {/* Reflection ripples */}
                            <line x1="165" y1="158" x2="255" y2="158" stroke="#e8dec4" strokeOpacity="0.35" strokeWidth="2" />
                            <line x1="180" y1="170" x2="240" y2="170" stroke="#e8dec4" strokeOpacity="0.25" strokeWidth="1.5" />
                          </g>
                        )}
                        {photo.scene === 'tap-the' && (
                          <g>
                            <rect x="42" y="34" width="160" height="176" fill="#3a454a" />
                            <rect x="220" y="54" width="155" height="156" fill="#2d363b" />
                            {[0, 1, 2, 3].map((r) =>
                              [0, 1, 2].map((c) => (
                                <rect
                                  key={`${r}${c}`}
                                  x={62 + c * 46}
                                  y={52 + r * 36}
                                  width="24"
                                  height="22"
                                  fill={(r + c) % 3 === 0 ? '#ffd584' : '#1f262a'}
                                  opacity="0.9"
                                />
                              )),
                            )}
                            <path d="M202,90 Q212,115 220,96" stroke="#181c1f" strokeWidth="1.6" fill="none" />
                          </g>
                        )}
                        {photo.scene === 'pho-co' && (
                          <g>
                            <circle cx="96" cy="68" r="34" fill="#ffe7ad" opacity="0.82" />
                            <polygon points="0,155 85,105 165,155" fill="#5e322b" />
                            <polygon points="120,165 225,92 330,165" fill="#4d2823" />
                            <polygon points="275,160 360,110 420,150 420,210 0,210 0,155" fill="#3b1f1c" />
                            <rect x="196" y="138" width="26" height="36" fill="#f7c979" opacity="0.85" />
                          </g>
                        )}
                        {photo.scene === 'ban-den' && (
                          <g>
                            <polygon points="255,44 330,44 395,210 155,210" fill="#fff0c4" opacity="0.22" />
                            <path d="M250,48 C264,22 315,22 332,48 Z" fill="#2b5941" />
                            <rect x="0" y="156" width="420" height="54" fill="#171512" />
                            <rect x="76" y="116" width="96" height="44" rx="4" fill="#2d2924" stroke="#857f73" />
                            <ellipse cx="268" cy="166" rx="34" ry="8" fill="#e6dcc6" opacity="0.7" />
                          </g>
                        )}

                        {/* Classic orange film date stamp in bottom right */}
                        <text x="398" y="196" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700" fill="#ff9838" opacity="0.9">
                          {photo.dateStamp ?? '’86 12 21'}
                        </text>
                      </svg>
                      )}
                    </div>

                    {/* Bottom sprocket holes */}
                    <div className="mt-2 flex justify-between px-1">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <span key={i} className="h-2.5 w-4 rounded-[2px] bg-[#2a2724]" />
                      ))}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                      <div>
                        <div className="font-poster text-sm tracking-wider text-amber-200 uppercase">
                          {photo.frameNo} · {photo.title}
                        </div>
                        <p className="mt-0.5 font-serif-vn text-xs italic text-amber-100/75">“{photo.caption}”</p>
                      </div>
                      <button
                        type="button"
                        onClick={handleCameraSnap}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#d94538] px-3.5 py-2 font-poster text-xs font-bold tracking-wider text-white shadow transition hover:bg-[#eb5345] active:scale-95"
                      >
                        <Camera className="h-3.5 w-3.5" />
                        <span>BẤM CHỤP (TÁCH!)</span>
                      </button>
                    </div>
                  </div>
                )
              })()}

              {/* Film Frame Selector Dots */}
              <div className="mt-3 flex items-center justify-center gap-2">
                {FILM_PHOTOS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playKnob()
                      setFilmIdx(idx)
                    }}
                    className={`rounded px-2.5 py-1 font-mono-vn text-[11px] font-bold transition ${
                      idx === filmIdx
                        ? 'bg-amber-400 text-[#1a110a]'
                        : 'bg-white/10 text-amber-100/75 hover:bg-white/20'
                    }`}
                  >
                    {p.frameNo}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 11. TỜ BÁO GIẤY GẤP — TIN VẮN & NHẬT KÝ GÓC NHÀ                   */}
          {/* ================================================================= */}
          {activeModal === 'newspaper' && (
            <motion.div
              key="closeup-newspaper"
              initial={{ opacity: 0, scale: 0.84, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="paper-tex flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border-2 border-[#7a6242] p-5 text-[#24180f] shadow-[0_32px_90px_rgba(0,0,0,0.92)] sm:p-6"
            >
              {/* Classic Vietnamese Broadsheet Masthead */}
              <div className="border-b-4 border-double border-[#2b1d12] pb-3 text-center">
                <div className="flex items-center justify-between font-mono-vn text-[10px] text-[#6e5339]">
                  <span>BẢN TIN GÓC NHÀ · {PROFILE.displayName.toUpperCase()}</span>
                  <span>HÀ NỘI, {dateInfo.solarDay}/{dateInfo.solarMonth}/{dateInfo.solarYear}</span>
                </div>
                <div className="mt-1 flex items-center justify-center gap-2 text-[#b3261e]">
                  <Newspaper className="h-5 w-5" />
                  <h2 className="font-poster text-3xl font-bold tracking-[0.18em] uppercase sm:text-4xl">
                    TIN VẮN HÔM NAY
                  </h2>
                </div>
                <div className="mt-0.5 font-serif-vn text-xs italic text-[#5c4028]">
                  “Nhật ký cập nhật & chuyện bên bàn trà”
                </div>
              </div>

              {/* 2-Column Editorial Newsprint */}
              <div className="retro-scroll mt-4 grid gap-4 overflow-y-auto md:grid-cols-2">
                {NEWSPAPER_NOTES.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`rounded-lg border border-[#cbb48c] bg-[#faf2dc]/75 p-4 ${
                      idx === 0 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[#b3261e] px-2 py-0.5 font-poster text-[10px] font-bold tracking-wider text-[#fff4d8]">
                        {item.tag}
                      </span>
                      <span className="font-mono-vn text-[10px] text-[#7a5b3e]">{item.date}</span>
                    </div>
                    <h3 className="mt-2 font-serif-vn text-lg font-bold leading-snug text-[#1f130a]">
                      {item.headline}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3a2618]">{item.body}</p>
                  </article>
                ))}
              </div>
            </motion.div>
          )}

          {/* ================================================================= */}
          {/* 12. GÓC BÓNG ĐÁ — CHELSEA FC & FERNANDO TORRES #9 (EL NIÑO)       */}
          {/* ================================================================= */}
          {activeModal === 'football' && (
            <motion.div
              key="closeup-football"
              initial={{ opacity: 0, scale: 0.84, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[80dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border-2 border-[#dba111] bg-gradient-to-b from-[#043b7d] via-[#032c5e] to-[#021b3a] text-[#f2f6fc] shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
            >
              {/* Chelsea Royal Blue & Gold Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dba111]/40 bg-[#022652] px-4 py-3 sm:px-5">
                <div>
                  <div className="font-poster text-base font-bold tracking-[0.2em] text-[#f7da84] uppercase sm:text-lg">
                    ⚽ CHELSEA FC · FERNANDO TORRES #9
                  </div>
                  <div className="font-mono-vn text-[10px] text-sky-200/80">
                    KEEP THE BLUE FLAG FLYING HIGH · {chelseaData.isLive ? 'Trực tiếp · Ngoại hạng Anh' : 'Lịch tiêu biểu'}
                  </div>
                </div>

                {/* Tab Switcher */}
                <div className="flex items-center gap-1 rounded-lg bg-black/30 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick()
                      setFootballTab('schedule')
                    }}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                      footballTab === 'schedule'
                        ? 'bg-[#dba111] text-[#051a36] shadow'
                        : 'text-sky-100/80 hover:text-white'
                    }`}
                  >
                    Lịch thi đấu
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick()
                      setFootballTab('torres')
                    }}
                    className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                      footballTab === 'torres'
                        ? 'bg-[#dba111] text-[#051a36] shadow'
                        : 'text-sky-100/80 hover:text-white'
                    }`}
                  >
                    El Niño #9
                  </button>
                </div>
              </div>

              <div className="retro-scroll flex-1 overflow-y-auto p-4 sm:p-5">
                {footballTab === 'schedule' ? (
                  <div className="space-y-4">
                    {/* Upcoming Fixtures */}
                    <div>
                      <div className="mb-2 flex items-center justify-between font-poster text-xs tracking-widest text-[#f7da84] uppercase">
                        <span>TRẬN SẮP ĐÁ (GIỜ VIỆT NAM)</span>
                        <span className="font-mono-vn text-[10px] text-sky-200/75">PREMIER LEAGUE</span>
                      </div>
                      <div className="space-y-2">
                        {chelseaData.upcoming.map((m) => (
                          <div
                            key={m.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-300/20 bg-white/8 px-3.5 py-2.5"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-white">
                                <span className={m.isChelseaHome ? 'text-[#f7da84]' : ''}>{m.homeTeam}</span>
                                <span className="mx-2 text-xs text-sky-300/70">vs</span>
                                <span className={!m.isChelseaHome ? 'text-[#f7da84]' : ''}>{m.awayTeam}</span>
                              </div>
                              <div className="mt-0.5 text-[11px] text-sky-200/75">
                                {m.isChelseaHome ? '🏟️ Sân nhà Stamford Bridge' : `✈️ ${m.venue}`}
                              </div>
                            </div>
                            <div className="text-right font-mono-vn">
                              <div className="text-xs font-bold text-[#f7da84]">{m.timeLabel}</div>
                              <div className="text-[10px] text-sky-200/80">{m.dateLabel}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent Results */}
                    <div>
                      <div className="mb-2 font-poster text-xs tracking-widest text-sky-200/90 uppercase">
                        KẾT QUẢ GẦN ĐÂY
                      </div>
                      <div className="space-y-2">
                        {chelseaData.recent.map((m) => (
                          <div
                            key={m.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-black/25 px-3.5 py-2.5 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="font-semibold text-white">
                                <span className={m.isChelseaHome ? 'text-[#f7da84]' : ''}>{m.homeTeam}</span>
                                <span className="mx-2 rounded bg-white/12 px-2 py-0.5 font-mono-vn font-bold text-white">
                                  {m.homeScore} – {m.awayScore}
                                </span>
                                <span className={!m.isChelseaHome ? 'text-[#f7da84]' : ''}>{m.awayTeam}</span>
                              </div>
                              <div className="mt-0.5 font-mono-vn text-[10px] text-sky-200/70">{m.dateLabel}</div>
                            </div>
                            {m.outcome && (
                              <span
                                className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono-vn text-[10px] font-bold ${
                                  m.outcome === 'W'
                                    ? 'bg-emerald-400/20 text-emerald-300'
                                    : m.outcome === 'D'
                                      ? 'bg-amber-400/20 text-amber-200'
                                      : 'bg-rose-400/20 text-rose-300'
                                }`}
                              >
                                {m.outcome === 'W' ? 'THẮNG' : m.outcome === 'D' ? 'HÒA' : 'THUA'}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Fernando Torres #9 Tribute Banner */}
                    <div className="flex flex-col items-center gap-4 rounded-xl border border-[#dba111]/45 bg-[#022047] p-4 sm:flex-row">
                      {/* Stylized Chelsea #9 Jersey SVG */}
                      <svg viewBox="0 0 110 124" className="h-28 w-24 shrink-0" aria-hidden="true">
                        <path
                          d="M28,16 L41,10 Q55,20 69,10 L82,16 L104,36 L90,54 L82,46 V114 H28 V46 L20,54 L6,36 Z"
                          fill="#0a58b8"
                          stroke="#ffffff"
                          strokeWidth="2.2"
                        />
                        <path d="M41,10 Q55,22 69,10" fill="none" stroke="#ffffff" strokeWidth="3.5" />
                        <line x1="29" y1="16" x2="10" y2="35" stroke="#dba111" strokeWidth="2.2" />
                        <line x1="81" y1="16" x2="100" y2="35" stroke="#dba111" strokeWidth="2.2" />
                        <text x="55" y="42" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="13" fontWeight="700" fill="#ffffff" letterSpacing="2">
                          TORRES
                        </text>
                        <text x="55" y="96" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="54" fontWeight="700" fill="#ffffff">
                          9
                        </text>
                      </svg>

                      <div className="text-center sm:text-left">
                        <div className="font-mono-vn text-[11px] font-bold tracking-widest text-[#f7da84] uppercase">
                          EL NIÑO · CHELSEA FC (2011–2015)
                        </div>
                        <h3 className="mt-0.5 font-poster text-2xl font-bold tracking-wide text-white">
                          FERNANDO TORRES #9
                        </h3>
                        <p className="mt-1 font-serif-vn text-xs italic leading-relaxed text-sky-100/85">
                          “Bàn thắng phút 90+2 tại Camp Nou đã khắc tên El Niño mãi mãi trong trái tim người hâm mộ The Blues.”
                        </p>
                        <div className="mt-2.5 flex flex-wrap justify-center gap-1.5 sm:justify-start">
                          {['🏆 Champions League 2012', '🏆 Europa League 2013', '🏆 FA Cup 2012'].map((cup) => (
                            <span
                              key={cup}
                              className="rounded-full border border-[#dba111]/45 bg-[#dba111]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#fae196]"
                            >
                              {cup}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Iconic Moments */}
                    <div className="space-y-2.5">
                      {TORRES_MOMENTS.map((item) => (
                        <div key={item.year} className="rounded-xl border border-white/15 bg-white/6 p-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-poster text-sm font-bold tracking-wide text-[#f7da84]">
                              {item.title}
                            </span>
                            <span className="font-mono-vn text-[10px] text-sky-200/80">{item.year}</span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{item.detail}</p>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Camp Nou 90+2' Celebration Button */}
                    <div className="flex flex-col items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleCelebrateCampNou}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#f7da84] to-[#dba111] px-5 py-2.5 font-poster text-xs font-bold tracking-wider text-[#051a36] shadow-lg transition hover:brightness-105 active:scale-95"
                      >
                        <span>⚽ TÁI HIỆN KHOẢNH KHẮC CAMP NOU 90+2’</span>
                      </button>
                      <AnimatePresence>
                        {goalCelebration && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="rounded-lg border border-[#f7da84]/50 bg-[#dba111]/20 px-4 py-2 text-center font-serif-vn text-xs italic text-[#fff3cc]"
                          >
                            “OHHHHHH! UNBELIEVABLE!! Fernando Torres đưa Chelsea vào Chung kết Munich 2012!! 💙”
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
