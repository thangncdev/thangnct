import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Tv,
  BookOpen,
  Phone,
  Volume2,
  VolumeX,
  LampDesk,
  CloudSun,
  Calendar,
  Coffee,
  Compass,
  Trophy,
  Sun,
  CloudRain,
  Moon,
} from 'lucide-react'
import { BaoCapStage, SCENE_ITEMS } from './scene/BaoCapStage'
import { QUEST_ITEMS, type ModalType, type SceneHotspotId } from './scene/sceneUtils'
import { GameIntroScreen } from './components/GameIntroScreen'
import { BaoCapCloseups } from './components/BaoCapCloseups'
import { SocialIcon } from './components/SocialIcons'
import { PROFILE, RADIO_CHANNELS, SOCIAL_LINKS, type RadioChannel } from './data/content'
import { getVietnameseDateInfo } from './lib/lunarCalendar'
import { useNow, useStableCallback } from './lib/hooks'
import {
  VIETNAM_CITIES,
  fetchCityWeather,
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
  const [introActive, setIntroActive] = useState(true)
  const [gameToast, setGameToast] = useState<string | null>(null)
  const [activeModal, setActiveModal] = useState<ModalType | null>(null)
  const [hoveredId, setHoveredId] = useState<SceneHotspotId | null>(null)
  const [discovered, setDiscovered] = useState<Set<string>>(() => new Set())
  const achievementShownRef = useRef(false)

  const [lampOn, setLampOn] = useState(true)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  // Real-time clock & Vietnamese lunar calendar
  const now = useNow(1000)
  const dateInfo = useMemo(() => getVietnameseDateInfo(now), [now])
  const [quoteIndex, setQuoteIndex] = useState(() => new Date().getDate() % 8)

  // Live weather & scene mood
  const [selectedCity, setSelectedCity] = useState<CityConfig>(VIETNAM_CITIES[0])
  const [weather, setWeather] = useState<WeatherData>({
    city: VIETNAM_CITIES[0].name,
    temperature: 23,
    humidity: 78,
    windSpeed: 10,
    weatherCode: 3,
    description: 'Chiều thu dịu nắng',
    isDay: true,
    suggestedMood: 'sunset',
    isLive: false,
    hourly: [],
  })
  const [moodOverride, setMoodOverride] = useState<SceneMood | 'auto'>('sunset')

  // Tube Radio & Sound
  const [radioPlaying, setRadioPlaying] = useState(false)
  const [activeChannel, setActiveChannel] = useState<RadioChannel>(RADIO_CHANNELS[0])
  const [rainAudio, setRainAudio] = useState(true)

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
    return () => soundEngine.stopRadio()
  }, [])

  const handleStartGame = (withAudio: boolean) => {
    soundEngine.unlock()
    soundEngine.playCameraZoom('in')
    if (withAudio) {
      soundEngine.startRadio(activeChannel.chordProfile, rainAudio)
      setRadioPlaying(true)
    }
    setIntroActive(false)
    showToast('Phòng 204 · Bấm vào Tivi, Đài gỗ, Sổ tay, Phích trà, Điện thoại hoặc Cửa sổ để khám phá')
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeModal || introActive) return
    const nx = (e.clientX / window.innerWidth - 0.5) * 2
    const ny = (e.clientY / window.innerHeight - 0.5) * 2
    setParallax({ x: nx, y: ny })
  }

  const handleHover = useStableCallback((id: SceneHotspotId | null) => {
    if (id && id !== hoveredId) soundEngine.playHoverTick()
    setHoveredId(id)
  })

  const handleSelectHotspot = useStableCallback((id: SceneHotspotId) => {
    if (id === 'lamp') {
      soundEngine.playLampSwitch()
      setLampOn((v) => {
        const next = !v
        showToast(next ? '💡 Đã bật đèn bàn chụp tráng men' : '🌙 Đã tắt đèn bàn', 1800)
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
    } else if (id === 'about') {
      soundEngine.playPageFlip()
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
          showToast('🏆 Hoàn thành: Bạn đã khám phá trọn vẹn 7/7 món đồ trong phòng 204!', 4800)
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
    if (radioPlaying) {
      soundEngine.stopRadio()
      setRadioPlaying(false)
    } else {
      soundEngine.startRadio(activeChannel.chordProfile, rainAudio)
      setRadioPlaying(true)
    }
  }

  const handleSelectChannel = (channel: RadioChannel) => {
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
      {/* 1. PURE-CODE 2.5D HANOI BAO CẤP INTERACTIVE ROOM */}
      <BaoCapStage
        mood={activeMood}
        lampOn={lampOn}
        radioPlaying={radioPlaying}
        introActive={introActive}
        activeModal={activeModal}
        discovered={discovered}
        timeString={dateInfo.timeString}
        parallax={parallax}
        onHover={handleHover}
        onSelect={handleSelectHotspot}
      />

      {/* 2. CINEMATIC GAME OPENING SCREEN */}
      <GameIntroScreen
        visible={introActive}
        mood={activeMood}
        onSelectMood={(m) => {
          soundEngine.playClick()
          setMoodOverride(m)
        }}
        onStartGame={handleStartGame}
      />

      {/* 3. TOP BAO CẤP HUD BAR */}
      {!introActive && (
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-2 p-3 sm:px-5 sm:py-4"
        >
          {/* Left: Enamel House Plate + Discovery Progress + Weather/Lunar */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectHotspot('about')}
              className="enamel-plate rounded-lg px-3.5 py-1.5 font-poster text-xs font-bold tracking-[0.2em] text-white uppercase transition hover:brightness-110"
            >
              P.204 · {PROFILE.displayName}
            </button>

            <div className="hud-chip flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-vn text-xs font-bold">
              {discoveredCount >= QUEST_ITEMS.length ? (
                <Trophy className="h-3.5 w-3.5 text-[#b8231c]" />
              ) : (
                <Compass className="h-3.5 w-3.5 text-[#8c4b1e]" />
              )}
              <span>
                Khám phá: {discoveredCount}/{QUEST_ITEMS.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleSelectHotspot('weather')}
              className="hud-chip hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition hover:brightness-105 md:flex"
            >
              <CloudSun className="h-3.5 w-3.5 text-[#a84e1b]" />
              <span>
                {weather.city} · {weather.temperature}°C
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectHotspot('calendar')}
              className="hud-chip hidden items-center gap-1.5 rounded-full px-3 py-1.5 font-mono-vn text-xs font-semibold transition hover:brightness-105 xl:flex"
            >
              <Calendar className="h-3.5 w-3.5 text-[#b8231c]" />
              <span>
                {dateInfo.timeString} · {dateInfo.lunarDay}/{dateInfo.lunarMonth} ÂL
              </span>
            </button>
          </div>

          {/* Center: Instant Time-of-Day / Lighting Mood Switcher */}
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-amber-200/25 bg-[#160f0a]/85 p-1 shadow-xl backdrop-blur-md">
            {[
              { id: 'sunset' as const, label: 'Hoàng hôn', icon: Sun },
              { id: 'rain' as const, label: 'Mưa phùn', icon: CloudRain },
              { id: 'night' as const, label: 'Đêm', icon: Moon },
            ].map((m) => {
              const Icon = m.icon
              const active = activeMood === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick()
                    setMoodOverride(m.id)
                  }}
                  className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                    active ? 'bg-[#e6b34d] text-[#1c1008] shadow' : 'text-amber-100/75 hover:text-amber-100'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span className="hidden sm:inline">{m.label}</span>
                </button>
              )
            })}
          </div>

          {/* Right: Quick Access Prop Bar */}
          <nav className="pointer-events-auto flex items-center gap-1 rounded-full border border-amber-200/20 bg-[#160f0a]/85 p-1 shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={() => handleSelectHotspot('products')}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-amber-100/90 transition hover:bg-amber-400/20 hover:text-amber-200"
              title="Tivi đen trắng · Sản phẩm"
            >
              <Tv className="h-3.5 w-3.5 text-amber-300" />
              <span className="hidden lg:inline">Sản phẩm</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectHotspot('about')}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-amber-100/90 transition hover:bg-amber-400/20 hover:text-amber-200"
              title="Sổ tay · Giới thiệu"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-200" />
              <span className="hidden lg:inline">Giới thiệu</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectHotspot('coffee')}
              className="rounded-full p-1.5 text-amber-100/90 transition hover:bg-amber-400/20"
              title="Phích Rạng Đông & Lưu bút"
            >
              <Coffee className="h-3.5 w-3.5 text-rose-300" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectHotspot('contact')}
              className="rounded-full p-1.5 text-amber-100/90 transition hover:bg-amber-400/20"
              title="Điện thoại quay số · Liên hệ & MXH"
            >
              <Phone className="h-3.5 w-3.5 text-sky-300" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectHotspot('lamp')}
              className={`rounded-full p-1.5 transition ${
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
              className={`rounded-full p-1.5 transition ${
                radioPlaying ? 'bg-emerald-400/20 text-emerald-300' : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title={radioPlaying ? 'Tắt đài gỗ' : 'Bật đài gỗ & tiếng mưa'}
            >
              {radioPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          </nav>
        </motion.header>
      )}

      {/* 4. FLOATING GAME TOAST BANNER */}
      <AnimatePresence>
        {gameToast && !introActive && (
          <motion.div
            key={gameToast}
            initial={{ opacity: 0, y: -18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="hud-chip pointer-events-none fixed top-16 left-1/2 z-40 -translate-x-1/2 rounded-full px-4 py-2 text-center font-mono-vn text-xs font-bold sm:top-20"
          >
            {gameToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. RPG NARRATIVE DIALOGUE BOX & SOCIAL QUICK DOCK */}
      {!introActive && !activeModal && (
        <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 p-3 sm:px-6 sm:py-5">
          <div className="mx-auto w-full max-w-2xl">
            <AnimatePresence mode="wait">
              {hoveredMeta ? (
                <motion.div
                  key={hoveredMeta.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="paper-tex pointer-events-auto rounded-xl border-2 border-[#784c27] px-5 py-3.5 text-[#291a10] shadow-[0_18px_48px_rgba(0,0,0,0.85)]"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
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
                </motion.div>
              ) : (
                <motion.div
                  key="idle-tip"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mx-auto w-fit rounded-full border border-amber-200/20 bg-[#160f0a]/82 px-4 py-1.5 text-center text-xs text-amber-100/80 shadow-lg backdrop-blur-md"
                >
                  Rê chuột qua các dấu <span className="text-amber-300">◆</span> để nghe câu chuyện & bấm vào từng món đồ để tương tác
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom-Right Social Dock (Facebook, Instagram, TikTok, GitHub, X) */}
          <div className="pointer-events-auto hidden shrink-0 items-center gap-1 rounded-full border border-amber-200/25 bg-[#160f0a]/88 p-1 shadow-xl backdrop-blur-md sm:flex">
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

      {/* 6. PHYSICAL BAO CẤP OBJECT CLOSE-UPS */}
      <BaoCapCloseups
        activeModal={activeModal}
        onClose={handleCloseModal}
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
