export type SceneMood = 'sunset' | 'rain' | 'night'

export interface CityConfig {
  id: string
  name: string
  lat: number
  lon: number
}

export const VIETNAM_CITIES: CityConfig[] = [
  { id: 'hanoi', name: 'Hà Nội', lat: 21.0285, lon: 105.8542 },
  { id: 'hcm', name: 'TP. Hồ Chí Minh', lat: 10.8231, lon: 106.6297 },
  { id: 'danang', name: 'Đà Nẵng', lat: 16.0544, lon: 108.2022 },
  { id: 'hue', name: 'Huế', lat: 16.4637, lon: 107.5909 },
]

export interface WeatherData {
  city: string
  temperature: number
  humidity: number
  windSpeed: number
  weatherCode: number
  description: string
  isDay: boolean
  suggestedMood: SceneMood
  isLive: boolean
  hourly: { time: string; temp: number; code: number }[]
}

export function describeWeatherCode(code: number): { label: string; isRainy: boolean } {
  if (code === 0) return { label: 'Trời quang đãng', isRainy: false }
  if (code <= 3) return { label: 'Có mây nhẹ', isRainy: false }
  if (code <= 48) return { label: 'Sương mù nhẹ', isRainy: false }
  if (code <= 57) return { label: 'Mưa phùn lất phất', isRainy: true }
  if (code <= 67) return { label: 'Mưa rào nhẹ', isRainy: true }
  if (code <= 82) return { label: 'Mưa rào rả rích', isRainy: true }
  return { label: 'Mưa dông', isRainy: true }
}

function getFallbackWeather(city: CityConfig): WeatherData {
  const hour = new Date().getHours()
  const isNight = hour >= 19 || hour < 6
  return {
    city: city.name,
    temperature: city.id === 'hcm' ? 29 : 23,
    humidity: 78,
    windSpeed: 11,
    weatherCode: 61,
    description: isNight ? 'Đêm dịu mát' : 'Mưa phùn nhẹ chiều thu',
    isDay: !isNight,
    suggestedMood: isNight ? 'night' : 'rain',
    isLive: false,
    hourly: [
      { time: '+1h', temp: city.id === 'hcm' ? 28 : 22, code: 61 },
      { time: '+2h', temp: city.id === 'hcm' ? 27 : 22, code: 3 },
      { time: '+3h', temp: city.id === 'hcm' ? 27 : 21, code: 2 },
      { time: '+4h', temp: city.id === 'hcm' ? 26 : 21, code: 0 },
    ],
  }
}

export async function fetchCityWeather(city: CityConfig): Promise<WeatherData> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code&forecast_days=1&timezone=Asia%2FBangkok`
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) })
    if (!res.ok) throw new Error('Weather API unavailable')
    const data = await res.json()

    const current = data.current
    const code = Number(current?.weather_code ?? 2)
    const isDay = Boolean(current?.is_day ?? 1)
    const { label, isRainy } = describeWeatherCode(code)

    let suggestedMood: SceneMood = 'sunset'
    if (isRainy) suggestedMood = 'rain'
    else if (!isDay) suggestedMood = 'night'

    const nowHour = new Date().getHours()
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

    return {
      city: city.name,
      temperature: Math.round(Number(current.temperature_2m)),
      humidity: Math.round(Number(current.relative_humidity_2m)),
      windSpeed: Math.round(Number(current.wind_speed_10m)),
      weatherCode: code,
      description: label,
      isDay,
      suggestedMood,
      isLive: true,
      hourly,
    }
  } catch {
    return getFallbackWeather(city)
  }
}
