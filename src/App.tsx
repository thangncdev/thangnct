import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Monitor,
  BookOpen,
  Phone,
  Volume2,
  VolumeX,
  LampDesk,
  CloudSun,
  Coffee,
  Compass,
  Trophy,
  Sun,
  Sunset,
  CloudRain,
  Moon,
  Sparkles,
  X,
} from 'lucide-react'
import { BaoCapStage, SCENE_ITEMS } from './scene/BaoCapStage'
import { QUEST_ITEMS, type ModalType, type SceneHotspotId } from './scene/sceneUtils'
import { BaoCapCloseups } from './components/BaoCapCloseups'
import { SocialIcon } from './components/SocialIcons'
import { PROFILE, RADIO_CHANNELS, SOCIAL_LINKS, CAT_LINES, type RadioChannel } from './data/content'
import { getVietnameseDateInfo } from './lib/lunarCalendar'
import { useNow, useStableCallback } from './lib/hooks'
import {
  VIETNAM_CITIES,
  fetchCityWeather,
  getFallbackWeather,
  type CityConfig,
  type SceneMood,
  type WeatherData,
} from './lib/weather'
import { soundEngine } from './lib/soundEngine'
import {
  subscribeDeskStats,
  incrementProductLike,
  incrementCoffeeCheers,
  addGuestbookEntry,
  isFirebaseConnected,
  type GuestbookEntry,
} from './lib/firebase'

export default function App() {
  const [gameToast, setGameToast] = useState<string | null>(null)
  const [activeModal, setActiveModal] = useState<ModalType | null>(null)
  const [hoveredId, setHoveredId] = useState<SceneHotspotId | null>(null)
  const [discovered, setDiscovered] = useState<Set<string>>(() => new Set())
  const [showHints, setShowHints] = useState(false)
  const achievementShownRef = useRef(false)

  const [lampOn, setLampOn] = useState(true)
  const [ceilingLightOn, setCeilingLightOn] = useState(false)
  const [fanSpeed, setFanSpeed] = useState<0 | 1 | 2 | 3>(0)
  const [catPetKey, setCatPetKey] = useState(0)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  // Real-time clock & Vietnamese lunar calendar (15s cadence avoids re-rendering full SVG DeskLayer every 1s)
  const now = useNow(15000)
  const dateInfo = useMemo(() => getVietnameseDateInfo(now), [now])
  const [quoteIndex, setQuoteIndex] = useState(() => new Date().getDate() % 8)

  // Live weather & scene mood (defaults to 'auto' so window matches real time of day)
  const [selectedCity, setSelectedCity] = useState<CityConfig>(VIETNAM_CITIES[0])
  const [weather, setWeather] = useState<WeatherData>(() => getFallbackWeather(VIETNAM_CITIES[0]))
  const [moodOverride, setMoodOverride] = useState<SceneMood | 'auto'>('auto')

  // Tube Radio & Sound (auto-starts on entry; resumes seamlessly on first gesture if browser pauses autoplay)
  const [radioPlaying, setRadioPlaying] = useState(true)
  const [audioUnlocked, setAudioUnlocked] = useState(false)
  const [showGuideTip, setShowGuideTip] = useState(true)
  const [activeChannel, setActiveChannel] = useState<RadioChannel>(RADIO_CHANNELS[0])
  const [rainAudio, setRainAudio] = useState(true)
  const radioPlayingRef = useRef(true)
  radioPlayingRef.current = radioPlaying

  // Firebase / localStorage synced stats
  const [likes, setLikes] = useState<Record<string, number>>({})
  const [coffeeCount, setCoffeeCount] = useState(128)
  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>([])

  const toastTimerRef = useRef<number | null>(null)
  const showToast = (msg: string, duration = 3200) => {
    setGameToast(msg)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setGameToast(null), duration)
  }

  const activeMood: SceneMood = moodOverride === 'auto' ? weather.suggestedMood : moodOverride
  const hoveredMeta = hoveredId ? SCENE_ITEMS[hoveredId] : null

  // Auto-start radio immediately on room entry & unlock AudioContext on first gesture if browser suspends it
  useEffect(() => {
    soundEngine.startRadio(RADIO_CHANNELS[0].chordProfile, true)
    if (soundEngine.isRunning()) {
      setAudioUnlocked(true)
    }

    const unlockOnce = () => {
      soundEngine.unlock()
      if (radioPlayingRef.current) {
        soundEngine.startRadio(activeChannel.chordProfile, rainAudio)
      }
      setAudioUnlocked(true)
      window.removeEventListener('pointerdown', unlockOnce)
      window.removeEventListener('keydown', unlockOnce)
    }
    window.addEventListener('pointerdown', unlockOnce)
    window.addEventListener('keydown', unlockOnce)
    return () => {
      window.removeEventListener('pointerdown', unlockOnce)
      window.removeEventListener('keydown', unlockOnce)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Fetch live weather when city changes
  useEffect(() => {
    let cancelled = false
    void fetchCityWeather(selectedCity).then((data) => {
      if (!cancelled) setWeather(data)
    })
    return () => {
      cancelled = true
    }
  }, [selectedCity])

  // Subscribe to Firebase (or local fallback)
  useEffect(() => {
    return subscribeDeskStats({
      onLikes: setLikes,
      onCoffees: setCoffeeCount,
      onGuestbook: setGuestbook,
    })
  }, [])

  // Keyboard Escape steps back to the room
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        soundEngine.playCameraZoom('out')
        setActiveModal(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeModal])

  // Stop audio on unmount
  useEffect(() => {
    return () => soundEngine.stopAll()
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeModal) return
    const nx = (e.clientX / window.innerWidth - 0.5) * 2
    const ny = (e.clientY / window.innerHeight - 0.5) * 2
    setParallax({ x: nx, y: ny })
  }

  const handleHover = useStableCallback((id: SceneHotspotId | null) => {
    if (id && id !== hoveredId) soundEngine.playHoverTick()
    setHoveredId(id)
  })

  const handleSelectHotspot = useStableCallback((id: SceneHotspotId) => {
    soundEngine.unlock()

    if (id === 'lamp') {
      soundEngine.playLampSwitch()
      setLampOn((v) => {
        const next = !v
        showToast(next ? '💡 Đã bật đèn bàn chụp tráng men' : '🌙 Đã tắt đèn bàn', 1800)
        return next
      })
      return
    }

    if (id === 'wallSwitch') {
      setCeilingLightOn((v) => {
        const next = !v
        soundEngine.playFluorescentSwitch(next)
        showToast(next ? '⚡ Đã bật đèn tuýp trần' : '🌑 Đã tắt đèn tuýp trần', 1800)
        return next
      })
      return
    }

    if (id === 'fan') {
      setFanSpeed((prev) => {
        const next = ((prev + 1) % 4) as 0 | 1 | 2 | 3
        soundEngine.setFanSpeed(next)
        const labels = ['Đã tắt quạt con cóc', 'Quạt Điện Cơ · Số 1 (Gió nhẹ)', 'Quạt Điện Cơ · Số 2 (Gió mát)', 'Quạt Điện Cơ · Số 3 (Gió mạnh)']
        showToast(`🌀 ${labels[next]}`, 2000)
        return next
      })
      return
    }

    if (id === 'cat') {
      soundEngine.playCatMeow()
      setCatPetKey((k) => {
        const next = k + 1
        showToast(CAT_LINES[next % CAT_LINES.length], 2800)
        return next
      })
      return
    }

    if (id === 'clock') {
      soundEngine.playClockChime()
      showToast(`🕰️ Đồng hồ quả lắc điểm ${dateInfo.timeString} · ${dateInfo.weekday}`, 2600)
      return
    }

    setHoveredId(null)
    soundEngine.playCameraZoom('in')

    if (id === 'products') {
      soundEngine.playKnob()
      soundEngine.playStatic(0.35)
    } else if (id === 'about' || id === 'bookshelf' || id === 'newspaper') {
      soundEngine.playPageFlip()
    } else if (id === 'camera') {
      soundEngine.playShutter()
    } else if (id === 'football') {
      soundEngine.playWhistle()
    } else if (id === 'radio') {
      soundEngine.playTapeClunk()
    } else if (id === 'coffee') {
      soundEngine.playPour()
    } else if (id === 'contact') {
      soundEngine.playDial(3)
    } else {
      soundEngine.playClick()
    }

    setActiveModal(id)

    setDiscovered((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      const count = QUEST_ITEMS.filter((k) => next.has(k)).length
      if (count === QUEST_ITEMS.length && !achievementShownRef.current) {
        achievementShownRef.current = true
        window.setTimeout(() => {
          soundEngine.playAchievement()
          showToast(`🏆 Hoàn thành: Bạn đã khám phá trọn vẹn ${QUEST_ITEMS.length}/${QUEST_ITEMS.length} món đồ trong góc làm việc!`, 4800)
        }, 650)
      }
      return next
    })
  })

  const handleCloseModal = () => {
    soundEngine.playCameraZoom('out')
    setActiveModal(null)
  }

  const handleToggleRadio = () => {
    soundEngine.unlock()
    if (radioPlaying) {
      soundEngine.stopRadio()
      setRadioPlaying(false)
    } else {
      soundEngine.startRadio(activeChannel.chordProfile, rainAudio)
      setRadioPlaying(true)
    }
  }

  const handleSelectChannel = (channel: RadioChannel) => {
    soundEngine.unlock()
    setActiveChannel(channel)
    if (radioPlaying) soundEngine.setProfile(channel.chordProfile)
    else {
      soundEngine.startRadio(channel.chordProfile, rainAudio)
      setRadioPlaying(true)
    }
  }

  const handleToggleRainAudio = () => {
    const next = !rainAudio
    setRainAudio(next)
    soundEngine.setRainEnabled(next)
  }

  const handleLikeProduct = async (productId: string) => {
    soundEngine.playClick()
    const next = await incrementProductLike(productId, likes)
    setLikes(next)
  }

  const handleCheersCoffee = async () => {
    const next = await incrementCoffeeCheers(coffeeCount)
    setCoffeeCount(next)
  }

  const handleSubmitGuestbook = async (name: string, message: string) => {
    soundEngine.playTypewriter(7)
    const next = await addGuestbookEntry(name, message, guestbook)
    setGuestbook(next)
  }

  const handleTearCalendar = () => {
    soundEngine.playPaperTear()
    setQuoteIndex((i) => i + 1)
  }

  const discoveredCount = QUEST_ITEMS.filter((k) => discovered.has(k)).length

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0b0705]" onMouseMove={handleMouseMove}>
      {/* 1. PURE-CODE 2.5D HANOI BAO CẤP INTERACTIVE ROOM (DIRECT ENTRY) */}
      <BaoCapStage
        mood={activeMood}
        lampOn={lampOn}
        ceilingLightOn={ceilingLightOn}
        radioPlaying={radioPlaying}
        fanSpeed={fanSpeed}
        catPetKey={catPetKey}
        showHints={showHints}
        activeModal={activeModal}
        discovered={discovered}
        timeString={dateInfo.timeString}
        parallax={parallax}
        onHover={handleHover}
        onSelect={handleSelectHotspot}
      />

      {/* 2. COMPACT DIEGETIC CORNER HUD (Leaves center wall clock/calendar/poster unobstructed) */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-2 p-2.5 sm:px-4 sm:py-3"
      >
        {/* Top-Left Compact Enamel Plate & Vintage Stamps */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleSelectHotspot('about')}
            className="enamel-plate rounded-md px-2.5 py-1 font-poster text-[11px] font-bold tracking-[0.18em] text-white uppercase transition hover:brightness-110"
          >
            {PROFILE.displayName} · HÀ NỘI
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick()
              setShowHints((v) => {
                const next = !v
                showToast(
                  next
                    ? '✨ Đã bật ánh sáng gợi ý các món đồ chưa khám phá'
                    : 'Đã tắt gợi ý — tự do khám phá căn phòng',
                  2200,
                )
                return next
              })
            }}
            title="Bật / tắt gợi ý vị trí món đồ"
            className={`hud-chip flex items-center gap-1 rounded-md px-2 py-1 font-mono-vn text-[11px] font-bold transition ${
              showHints ? 'ring-2 ring-amber-400/80' : 'hover:brightness-105'
            }`}
          >
            {discoveredCount >= QUEST_ITEMS.length ? (
              <Trophy className="h-3 w-3 text-[#b8231c]" />
            ) : (
              <Compass className="h-3 w-3 text-[#8c4b1e]" />
            )}
            <span>
              {discoveredCount}/{QUEST_ITEMS.length}
            </span>
            <Sparkles className={`h-3 w-3 ${showHints ? 'text-[#c4221c]' : 'text-[#8c6b47]'}`} />
          </button>

          <button
            type="button"
            onClick={() => handleSelectHotspot('weather')}
            className="hud-chip hidden items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition hover:brightness-105 md:flex"
            title="Xem bảng khí tượng & đổi cảnh trời"
          >
            <CloudSun className="h-3 w-3 text-[#a84e1b]" />
            <span>
              {weather.city} {weather.temperature}°C
            </span>
          </button>
        </div>

        {/* Top-Right Compact Retro Mood & Quick Prop Strip */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          {/* Mood Switcher */}
          <div className="flex items-center gap-0.5 rounded-lg border border-amber-200/20 bg-[#160f0a]/82 p-0.5 shadow-lg backdrop-blur-md">
            {[
              { id: 'day' as const, label: 'Ban ngày', icon: Sun },
              { id: 'sunset' as const, label: 'Hoàng hôn', icon: Sunset },
              { id: 'rain' as const, label: 'Mưa phùn', icon: CloudRain },
              { id: 'night' as const, label: 'Đêm', icon: Moon },
            ].map((m) => {
              const Icon = m.icon
              const active = activeMood === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  title={m.label}
                  onClick={() => {
                    soundEngine.playClick()
                    setMoodOverride(m.id)
                    showToast(`🪟 Chuyển khung cảnh ngoài cửa sổ: ${m.label}`, 2000)
                  }}
                  className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold transition ${
                    active ? 'bg-[#e6b34d] text-[#1c1008] shadow-xs' : 'text-amber-100/75 hover:text-amber-100'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span className="hidden xl:inline">{m.label}</span>
                </button>
              )
            })}
          </div>

          {/* Quick Prop Buttons */}
          <nav className="flex items-center gap-0.5 rounded-lg border border-amber-200/20 bg-[#160f0a]/82 p-0.5 shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={() => handleSelectHotspot('products')}
              className="rounded-md p-1.5 text-amber-100/90 transition hover:bg-amber-400/20 hover:text-amber-200"
              title="Máy tính CRT · Sản phẩm"
            >
              <Monitor className="h-3.5 w-3.5 text-amber-300" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectHotspot('about')}
              className="rounded-md p-1.5 text-amber-100/90 transition hover:bg-amber-400/20 hover:text-amber-200"
              title="Sổ tay · Giới thiệu"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-200" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectHotspot('coffee')}
              className="rounded-md p-1.5 text-amber-100/90 transition hover:bg-amber-400/20"
              title="Phích Rạng Đông & Lưu bút"
            >
              <Coffee className="h-3.5 w-3.5 text-rose-300" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectHotspot('contact')}
              className="rounded-md p-1.5 text-amber-100/90 transition hover:bg-amber-400/20"
              title="Điện thoại quay số · Liên hệ & MXH"
            >
              <Phone className="h-3.5 w-3.5 text-sky-300" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectHotspot('lamp')}
              className={`rounded-md p-1.5 transition ${
                lampOn ? 'bg-amber-400/20 text-amber-300' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title={lampOn ? 'Tắt đèn bàn' : 'Bật đèn bàn'}
            >
              <LampDesk className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTapeClunk()
                handleToggleRadio()
              }}
              className={`rounded-md p-1.5 transition ${
                radioPlaying ? 'bg-emerald-400/20 text-emerald-300' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title={radioPlaying ? 'Tắt đài gỗ' : 'Bật đài gỗ & tiếng mưa'}
            >
              {radioPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* 3. TOP GUIDE NOTICE (Music toggle & room interaction tip) */}
      <AnimatePresence>
        {showGuideTip && !activeModal && !gameToast && (
          <motion.div
            key="top-guide-tip"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="pointer-events-auto fixed top-14 left-1/2 z-30 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full border border-amber-200/25 bg-[#160f0a]/85 px-3.5 py-1.5 text-[11px] text-amber-100/90 shadow-lg backdrop-blur-md sm:top-3.5"
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playTapeClunk()
                handleToggleRadio()
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 font-mono-vn text-[10px] font-bold text-amber-300 transition hover:bg-amber-400/30"
              title="Bật / tắt nhạc đài"
            >
              {radioPlaying ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
              <span>{radioPlaying ? (audioUnlocked ? 'Tắt nhạc' : 'Chạm bật nhạc') : 'Bật nhạc'}</span>
            </button>
            <span className="truncate">
              Bấm vào từng món đồ trong phòng để tương tác
            </span>
            <button
              type="button"
              onClick={() => setShowGuideTip(false)}
              aria-label="Ẩn chú thích"
              className="shrink-0 rounded-full p-0.5 text-amber-200/60 transition hover:bg-white/10 hover:text-amber-100"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. FLOATING GAME TOAST BANNER */}
      <AnimatePresence>
        {gameToast && (
          <motion.div
            key={gameToast}
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.24 }}
            className="hud-chip pointer-events-none fixed top-14 left-1/2 z-40 -translate-x-1/2 rounded-full px-4 py-1.5 text-center font-mono-vn text-xs font-bold sm:top-16"
          >
            {gameToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. RPG NARRATIVE DIALOGUE BOX (WITH MINI PORTRAIT STAMP) & SOCIAL QUICK DOCK */}
      {!activeModal && (
        <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 p-3 sm:px-5 sm:py-4">
          <div className="mx-auto w-full max-w-2xl">
            <AnimatePresence mode="wait">
              {hoveredMeta && (
                <motion.div
                  key={hoveredMeta.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="paper-tex pointer-events-auto flex items-center gap-3.5 rounded-xl border-2 border-[#784c27] px-4 py-3 text-[#291a10] shadow-[0_18px_48px_rgba(0,0,0,0.85)]"
                >
                  {/* Mini Vintage Portrait Postage Stamp of Room Owner */}
                  <div className="tem hidden shrink-0 shadow-xs sm:block">
                    <div className="relative h-14 w-12 overflow-hidden bg-[#c4a678]">
                      <svg viewBox="0 0 48 56" className="h-full w-full" aria-hidden="true">
                        <rect width="48" height="56" fill="#bfa174" />
                        <circle cx="24" cy="21" r="9.5" fill="#4b3520" />
                        <path d="M8,52 C10,36 16,32 24,32 C32,32 38,36 40,52 Z" fill="#362313" />
                        <rect x="16.5" y="19" width="6" height="4" rx="1" fill="none" stroke="#f7e9ca" strokeWidth="1.1" />
                        <rect x="25.5" y="19" width="6" height="4" rx="1" fill="none" stroke="#f7e9ca" strokeWidth="1.1" />
                        <line x1="22.5" y1="21" x2="25.5" y2="21" stroke="#f7e9ca" strokeWidth="1" />
                        <rect x="0" y="45" width="48" height="11" fill="#a8241b" opacity="0.92" />
                        <text x="24" y="53" textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="6.5" fill="#fff4d8" letterSpacing="0.8">
                          THANGNCT
                        </text>
                      </svg>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded bg-[#a8241b] px-2.5 py-0.5 font-poster text-[11px] font-semibold tracking-wider text-[#fff4d8] uppercase">
                        <span>{PROFILE.displayName}</span>
                        <span>·</span>
                        <span>{hoveredMeta.title}</span>
                      </span>
                      <span className="font-mono-vn text-[11px] font-bold text-[#9c241c]">
                        [ {hoveredMeta.actionLabel} ▶ ]
                      </span>
                    </div>
                    <p className="font-serif-vn text-sm italic leading-relaxed text-[#342116]">
                      “{hoveredMeta.monologue}”
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom-Right Social Dock (Facebook, Instagram, TikTok, GitHub, X) */}
          <div className="pointer-events-auto hidden shrink-0 items-center gap-1 rounded-full border border-amber-200/25 bg-[#160f0a]/85 p-1 shadow-xl backdrop-blur-md sm:flex">
            {SOCIAL_LINKS.filter((s) => s.id !== 'email').map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                title={`${s.label} (${s.handle})`}
                className="flex h-7 w-7 items-center justify-center rounded-full text-amber-100/80 transition hover:bg-amber-400/20 hover:text-amber-300"
              >
                <SocialIcon id={s.id} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </footer>
      )}

      {/* 5. PHYSICAL BAO CẤP OBJECT CLOSE-UPS */}
      <BaoCapCloseups
        activeModal={activeModal}
        onClose={handleCloseModal}
        discoveredCount={discoveredCount}
        totalQuestCount={QUEST_ITEMS.length}
        likes={likes}
        onLikeProduct={handleLikeProduct}
        radioPlaying={radioPlaying}
        activeChannel={activeChannel}
        rainAudio={rainAudio}
        onToggleRadio={handleToggleRadio}
        onSelectChannel={handleSelectChannel}
        onToggleRainAudio={handleToggleRainAudio}
        dateInfo={dateInfo}
        quoteIndex={quoteIndex}
        onTearCalendar={handleTearCalendar}
        weather={weather}
        selectedCity={selectedCity}
        moodOverride={moodOverride}
        onSelectCity={setSelectedCity}
        onSelectMoodOverride={setMoodOverride}
        coffeeCount={coffeeCount}
        guestbook={guestbook}
        isFirebaseLive={isFirebaseConnected}
        onCheersCoffee={handleCheersCoffee}
        onSubmitGuestbook={handleSubmitGuestbook}
      />
    </div>
  )
}
