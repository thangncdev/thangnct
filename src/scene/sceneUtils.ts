import type { CSSProperties } from 'react'
import type { SceneMood } from '../lib/weather'

export type ModalType =
  | 'products'
  | 'about'
  | 'radio'
  | 'calendar'
  | 'weather'
  | 'contact'
  | 'coffee'
  | 'bookshelf'
  | 'certificate'
  | 'camera'
  | 'newspaper'
  | 'football'

export type SceneHotspotId = ModalType | 'lamp' | 'clock' | 'cat' | 'fan' | 'wallSwitch'

export const QUEST_ITEMS: ModalType[] = [
  'products',
  'about',
  'radio',
  'calendar',
  'weather',
  'contact',
  'coffee',
  'bookshelf',
  'certificate',
  'camera',
  'newspaper',
  'football',
]

/** Colour palette per time-of-day, exposed as CSS variables to every SVG layer. */
const PALETTES: Record<SceneMood, Record<string, string>> = {
  day: {
    '--sky1': '#3d82cc',
    '--sky2': '#7cb8e8',
    '--sky3': '#d4ecfa',
    '--far': '#aebec9',
    '--near': '#d7c39a',
    '--near-shade': '#a3916e',
    '--win': '#485059',
    '--lit-op': '0.04',
    '--tree': '#356132',
    '--tree2': '#518744',
    '--tree3': '#7db35d',
    '--wall1': '#f0d291',
    '--wall2': '#d4ac66',
    '--dado': '#73a38f',
    '--wood1': '#613c22',
    '--wood2': '#925e36',
    '--spill-col': '#fff2c9',
    '--spill-op': '0.88',
  },
  sunset: {
    '--sky1': '#3b3b74',
    '--sky2': '#c96b5b',
    '--sky3': '#f6b968',
    '--far': '#b8928a',
    '--near': '#d0a372',
    '--near-shade': '#9b7250',
    '--win': '#3d3034',
    '--lit-op': '0.2',
    '--tree': '#3e5b31',
    '--tree2': '#5b7f3f',
    '--tree3': '#86a352',
    '--wall1': '#e8c278',
    '--wall2': '#c99a55',
    '--dado': '#6f9b88',
    '--wood1': '#5a3820',
    '--wood2': '#8a5831',
    '--spill-col': '#ffd08a',
    '--spill-op': '0.95',
  },
  rain: {
    '--sky1': '#56626e',
    '--sky2': '#87939b',
    '--sky3': '#adb6ba',
    '--far': '#929ca1',
    '--near': '#a99c84',
    '--near-shade': '#7b7260',
    '--win': '#3a3d41',
    '--lit-op': '0.6',
    '--tree': '#3b5240',
    '--tree2': '#4e6b51',
    '--tree3': '#668466',
    '--wall1': '#d4b373',
    '--wall2': '#ad8c52',
    '--dado': '#678f81',
    '--wood1': '#55361f',
    '--wood2': '#7a4e2c',
    '--spill-col': '#d6e4ef',
    '--spill-op': '0.4',
  },
  night: {
    '--sky1': '#070b1f',
    '--sky2': '#121c3d',
    '--sky3': '#25335e',
    '--far': '#1f2742',
    '--near': '#2c3148',
    '--near-shade': '#1d2136',
    '--win': '#151827',
    '--lit-op': '1',
    '--tree': '#132019',
    '--tree2': '#1b2a20',
    '--tree3': '#24362a',
    '--wall1': '#a88a5c',
    '--wall2': '#7e663f',
    '--dado': '#4a6a5f',
    '--wood1': '#3e2817',
    '--wood2': '#5a3a22',
    '--spill-col': '#a8bcff',
    '--spill-op': '0.22',
  },
}

export function moodStyle(mood: SceneMood): CSSProperties {
  return PALETTES[mood] as CSSProperties
}

/** Rectangular-tooth gear outline. */
export function gearPath(cx: number, cy: number, ro: number, ri: number, teeth: number) {
  const step = (Math.PI * 2) / teeth
  const p = (r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  const pts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    pts.push(p(ri, a), p(ro, a + step * 0.16), p(ro, a + step * 0.5), p(ri, a + step * 0.66))
  }
  return `M${pts.join(' L')} Z`
}

export function circlePath(cx: number, cy: number, r: number) {
  return `M${cx - r},${cy} a${r},${r} 0 1,0 ${r * 2},0 a${r},${r} 0 1,0 ${-r * 2},0`
}
