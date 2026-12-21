// Live Chelsea FC Premier League fixtures & recent results (ESPN public endpoint + graceful fallback)

export interface ChelseaMatch {
  id: string
  dateLabel: string
  timeLabel: string
  competition: string
  homeTeam: string
  awayTeam: string
  homeScore?: string
  awayScore?: string
  isCompleted: boolean
  isChelseaHome: boolean
  outcome?: 'W' | 'D' | 'L'
  venue: string
}

export interface ChelseaScheduleData {
  upcoming: ChelseaMatch[]
  recent: ChelseaMatch[]
  isLive: boolean
}

const CHELSEA_TEAM_ID = '363'

function formatVietnamDateTime(iso: string): { dateLabel: string; timeLabel: string } {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return { dateLabel: 'Sắp tới', timeLabel: '--:--' }
  const dateLabel = d.toLocaleDateString('vi-VN', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
  })
  const timeLabel = d.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Ho_Chi_Minh',
  })
  return { dateLabel, timeLabel }
}

export function getFallbackChelseaSchedule(): ChelseaScheduleData {
  return {
    isLive: false,
    upcoming: [
      {
        id: 'fb-u1',
        dateLabel: 'CN, 27/12',
        timeLabel: '22:00',
        competition: 'Ngoại hạng Anh',
        homeTeam: 'Chelsea',
        awayTeam: 'Fulham',
        isCompleted: false,
        isChelseaHome: true,
        venue: 'Stamford Bridge',
      },
      {
        id: 'fb-u2',
        dateLabel: 'T4, 30/12',
        timeLabel: '02:45',
        competition: 'Ngoại hạng Anh',
        homeTeam: 'Ipswich Town',
        awayTeam: 'Chelsea',
        isCompleted: false,
        isChelseaHome: false,
        venue: 'Portman Road',
      },
      {
        id: 'fb-u3',
        dateLabel: 'T7, 03/01',
        timeLabel: '22:00',
        competition: 'Ngoại hạng Anh',
        homeTeam: 'Crystal Palace',
        awayTeam: 'Chelsea',
        isCompleted: false,
        isChelseaHome: false,
        venue: 'Selhurst Park',
      },
    ],
    recent: [
      {
        id: 'fb-r1',
        dateLabel: 'CN, 21/12',
        timeLabel: '21:00',
        competition: 'Ngoại hạng Anh',
        homeTeam: 'Chelsea',
        awayTeam: 'Brentford',
        homeScore: '2',
        awayScore: '1',
        isCompleted: true,
        isChelseaHome: true,
        outcome: 'W',
        venue: 'Stamford Bridge',
      },
      {
        id: 'fb-r2',
        dateLabel: 'CN, 14/12',
        timeLabel: '23:30',
        competition: 'Ngoại hạng Anh',
        homeTeam: 'Tottenham',
        awayTeam: 'Chelsea',
        homeScore: '3',
        awayScore: '4',
        isCompleted: true,
        isChelseaHome: false,
        outcome: 'W',
        venue: 'Tottenham Hotspur Stadium',
      },
      {
        id: 'fb-r3',
        dateLabel: 'T5, 05/12',
        timeLabel: '02:30',
        competition: 'Ngoại hạng Anh',
        homeTeam: 'Southampton',
        awayTeam: 'Chelsea',
        homeScore: '1',
        awayScore: '5',
        isCompleted: true,
        isChelseaHome: false,
        outcome: 'W',
        venue: "St Mary's Stadium",
      },
    ],
  }
}

export async function fetchChelseaSchedule(): Promise<ChelseaScheduleData> {
  try {
    const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/teams/${CHELSEA_TEAM_ID}/schedule`
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) throw new Error('ESPN schedule unavailable')
    const data = await res.json()
    const events: unknown[] = Array.isArray(data?.events) ? data.events : []
    if (events.length === 0) throw new Error('No events')

    const parsed: ChelseaMatch[] = []

    for (const raw of events) {
      const ev = raw as {
        id?: string
        date?: string
        competitions?: Array<{
          venue?: { fullName?: string }
          status?: { type?: { completed?: boolean } }
          competitors?: Array<{
            homeAway?: 'home' | 'away'
            winner?: boolean
            score?: { displayValue?: string }
            team?: { id?: string; shortDisplayName?: string; displayName?: string }
          }>
        }>
      }
      const comp = ev.competitions?.[0]
      const competitors = comp?.competitors ?? []
      const home = competitors.find((c) => c.homeAway === 'home')
      const away = competitors.find((c) => c.homeAway === 'away')
      if (!home || !away || !ev.date) continue

      const isCompleted = Boolean(comp?.status?.type?.completed)
      const isChelseaHome = home.team?.id === CHELSEA_TEAM_ID
      const { dateLabel, timeLabel } = formatVietnamDateTime(ev.date)

      let outcome: 'W' | 'D' | 'L' | undefined
      if (isCompleted) {
        const hs = Number(home.score?.displayValue)
        const as = Number(away.score?.displayValue)
        if (Number.isFinite(hs) && Number.isFinite(as)) {
          if (hs === as) outcome = 'D'
          else if ((isChelseaHome && hs > as) || (!isChelseaHome && as > hs)) outcome = 'W'
          else outcome = 'L'
        }
      }

      parsed.push({
        id: ev.id ?? `${ev.date}-${home.team?.id}`,
        dateLabel,
        timeLabel,
        competition: 'Ngoại hạng Anh',
        homeTeam: home.team?.shortDisplayName || home.team?.displayName || 'Home',
        awayTeam: away.team?.shortDisplayName || away.team?.displayName || 'Away',
        homeScore: home.score?.displayValue,
        awayScore: away.score?.displayValue,
        isCompleted,
        isChelseaHome,
        outcome,
        venue: comp?.venue?.fullName || (isChelseaHome ? 'Stamford Bridge' : 'Sân khách'),
      })
    }

    const recent = parsed.filter((m) => m.isCompleted).slice(-4).reverse()
    const upcoming = parsed.filter((m) => !m.isCompleted).slice(0, 4)

    if (recent.length === 0 && upcoming.length === 0) {
      return getFallbackChelseaSchedule()
    }

    return { upcoming, recent, isLive: true }
  } catch {
    return getFallbackChelseaSchedule()
  }
}

export const TORRES_MOMENTS = [
  {
    year: '24/04/2012',
    title: 'Khoảnh khắc bất tử tại Camp Nou (90+2’)',
    detail: 'Pha bứt tốc từ giữa sân vượt qua Víctor Valdés ấn định tỉ số 2–2, đưa Chelsea tiến thẳng vào Chung kết Champions League!',
  },
  {
    year: '19/05/2012',
    title: 'Nhà vô địch UEFA Champions League',
    detail: 'Góp công lớn mang về quả phạt góc phút 88 cho Didier Drogba gỡ hòa trước Bayern Munich, nâng cao chiếc cúp tai voi đầu tiên của Chelsea.',
  },
  {
    year: '15/05/2013',
    title: 'Bàn mở tỉ số Chung kết Europa League',
    detail: 'Pha đi bóng lắt léo qua thủ môn Benfica tại Amsterdam, ghi bàn mở tỉ số giúp Chelsea vô địch Europa League 2013.',
  },
]
