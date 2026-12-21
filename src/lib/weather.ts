export type SceneMood = 'day' | 'sunset' | 'rain' | 'night'

export type WeatherIconKind = 'sun' | 'partly-cloudy' | 'cloud' | 'rain' | 'storm'

export interface CityConfig {
  id: 'hanoi' | 'hcm'
  name: string
  lat: number
  lon: number
}

export const VIETNAM_CITIES: CityConfig[] = [
  { id: 'hanoi', name: 'Hà Nội', lat: 21.0285, lon: 105.8542 },
  { id: 'hcm', name: 'TP. Hồ Chí Minh', lat: 10.8231, lon: 106.6297 },
]

export interface DailyForecastItem {
  date: string
  dayLabel: string
  tempMax: number
  tempMin: number
  code: number
  description: string
  icon: WeatherIconKind
}

export interface WeatherData {
  city: string
  temperature: number
  tempMax: number
  tempMin: number
  humidity: number
  windSpeed: number
  weatherCode: number
  description: string
  isDay: boolean
  suggestedMood: SceneMood
  isLive: boolean
  hourly: { time: string; temp: number; code: number }[]
  daily: DailyForecastItem[]
}

export function describeWeatherCode(code: number): {
  label: string
  isRainy: boolean
  icon: WeatherIconKind
} {
  if (code === 0) return { label: 'Trời quang nắng đẹp', isRainy: false, icon: 'sun' }
  if (code <= 2) return { label: 'Ít mây, nắng nhẹ', isRainy: false, icon: 'partly-cloudy' }
  if (code <= 3) return { label: 'Nhiều mây', isRainy: false, icon: 'cloud' }
  if (code <= 48) return { label: 'Sương mù nhẹ', isRainy: false, icon: 'cloud' }
  if (code <= 57) return { label: 'Mưa phùn lất phất', isRainy: true, icon: 'rain' }
  if (code <= 67) return { label: 'Mưa rào nhẹ', isRainy: true, icon: 'rain' }
  if (code <= 82) return { label: 'Mưa rào rả rích', isRainy: true, icon: 'rain' }
  return { label: 'Mưa dông', isRainy: true, icon: 'storm' }
}

export function getMoodByHour(hour: number, isRainy: boolean): SceneMood {
  if (isRainy) return 'rain'
  if (hour >= 6 && hour < 16) return 'day'
  if (hour >= 16 && hour < 19) return 'sunset'
  return 'night'
}

const WEEKDAY_SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

function formatForecastDayLabel(dateStr: string, index: number): string {
  if (index === 0) return 'Hôm nay'
  if (index === 1) return 'Ngày mai'
  const d = new Date(`${dateStr}T12:00:00`)
  if (Number.isNaN(d.getTime())) return dateStr.slice(5)
  const wd = WEEKDAY_SHORT[d.getDay()]
  return `${wd} · ${d.getDate()}/${d.getMonth() + 1}`
}

export function getFallbackWeather(city: CityConfig): WeatherData {
  const now = new Date()
  const hour = now.getHours()
  const isHcm = city.id === 'hcm'
  const baseTemp = isHcm ? 30 : 22
  const tempMax = isHcm ? 33 : 25
  const tempMin = isHcm ? 25 : 17
  const mood = getMoodByHour(hour, false)

  const fallbackCodes = isHcm ? [1, 2, 61, 1, 0] : [2, 3, 51, 2, 1]
  const daily: DailyForecastItem[] = fallbackCodes.map((code, i) => {
    const d = new Date(now)
    d.setDate(now.getDate() + i)
    const iso = d.toISOString().slice(0, 10)
    const info = describeWeatherCode(code)
    return {
      date: iso,
      dayLabel: formatForecastDayLabel(iso, i),
      tempMax: tempMax + ((i % 3) - 1),
      tempMin: tempMin + (i % 2),
      code,
      description: info.label,
      icon: info.icon,
    }
  })

  return {
    city: city.name,
    temperature: mood === 'night' ? tempMin + 2 : baseTemp,
    tempMax,
    tempMin,
    humidity: isHcm ? 72 : 78,
    windSpeed: isHcm ? 12 : 10,
    weatherCode: mood === 'night' ? 1 : 2,
    description: mood === 'night' ? 'Đêm dịu mát, ít mây' : mood === 'sunset' ? 'Chiều hửng nắng dịu' : 'Trời có mây nhẹ',
    isDay: mood !== 'night',
    suggestedMood: mood,
    isLive: false,
    hourly: [1, 2, 3, 4].map((offset) => {
      const h = (hour + offset) % 24
      return {
        time: `${String(h).padStart(2, '0')}:00`,
        temp: Math.max(tempMin, Math.min(tempMax, baseTemp + (h >= 11 && h <= 15 ? 2 : -2))),
        code: fallbackCodes[0],
      }
    }),
    daily,
  }
}

export async function fetchCityWeather(city: CityConfig): Promise<WeatherData> {
  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}` +
      `&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m` +
      `&hourly=temperature_2m,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
      `&forecast_days=5&timezone=Asia%2FBangkok`
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) throw new Error('Weather API unavailable')
    const data = await res.json()

    const current = data.current
    const code = Number(current?.weather_code ?? 2)
    const isDay = Boolean(current?.is_day ?? 1)
    const { label, isRainy } = describeWeatherCode(code)

    const nowHour = new Date().getHours()
    const suggestedMood: SceneMood = isDay ? getMoodByHour(nowHour, isRainy) : isRainy ? 'rain' : 'night'

    const hourlyTimes: string[] = data.hourly?.time ?? []
    const hourlyTemps: number[] = data.hourly?.temperature_2m ?? []
    const hourlyCodes: number[] = data.hourly?.weather_code ?? []

    const hourly: { time: string; temp: number; code: number }[] = []
    for (let offset = 1; offset <= 4; offset++) {
      const idx = Math.min(nowHour + offset, hourlyTimes.length - 1)
      if (idx >= 0 && hourlyTimes[idx]) {
        hourly.push({
          time: hourlyTimes[idx].slice(11, 16),
          temp: Math.round(hourlyTemps[idx] ?? current.temperature_2m),
          code: Number(hourlyCodes[idx] ?? code),
        })
      }
    }

    const dailyTimes: string[] = data.daily?.time ?? []
    const dailyMax: number[] = data.daily?.temperature_2m_max ?? []
    const dailyMin: number[] = data.daily?.temperature_2m_min ?? []
    const dailyCodes: number[] = data.daily?.weather_code ?? []

    const daily: DailyForecastItem[] = dailyTimes.slice(0, 5).map((dateStr, idx) => {
      const dCode = Number(dailyCodes[idx] ?? code)
      const info = describeWeatherCode(dCode)
      return {
        date: dateStr,
        dayLabel: formatForecastDayLabel(dateStr, idx),
        tempMax: Math.round(dailyMax[idx] ?? Number(current.temperature_2m) + 3),
        tempMin: Math.round(dailyMin[idx] ?? Number(current.temperature_2m) - 3),
        code: dCode,
        description: info.label,
        icon: info.icon,
      }
    })

    const todayMax = daily[0]?.tempMax ?? Math.round(Number(current.temperature_2m) + 3)
    const todayMin = daily[0]?.tempMin ?? Math.round(Number(current.temperature_2m) - 3)

    return {
      city: city.name,
      temperature: Math.round(Number(current.temperature_2m)),
      tempMax: todayMax,
      tempMin: todayMin,
      humidity: Math.round(Number(current.relative_humidity_2m)),
      windSpeed: Math.round(Number(current.wind_speed_10m)),
      weatherCode: code,
      description: label,
      isDay,
      suggestedMood,
      isLive: true,
      hourly,
      daily,
    }
  } catch {
    return getFallbackWeather(city)
  }
}
