import type { KeyboardEvent, ReactNode } from 'react'
import type { SceneHotspotId } from './sceneUtils'

export interface HotspotHandlers {
  discovered: ReadonlySet<string>
  onHover: (id: SceneHotspotId | null) => void
  onSelect: (id: SceneHotspotId) => void
}

interface HotspotProps extends HotspotHandlers {
  id: SceneHotspotId
  label: string
  beacon?: [number, number]
  children: ReactNode
}

/** Interactive SVG group: hover glow, keyboard access and a discovery beacon. */
export function Hotspot({ id, label, beacon, discovered, onHover, onSelect, children }: HotspotProps) {
  const showBeacon = beacon && !discovered.has(id)
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(id)
    }
  }
  return (
    <g
      className="hs"
      role="button"
      tabIndex={0}
      aria-label={label}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(id)}
      onBlur={() => onHover(null)}
      onClick={() => onSelect(id)}
      onKeyDown={onKey}
    >
      {children}
      {showBeacon && <Beacon x={beacon[0]} y={beacon[1]} />}
    </g>
  )
}

function Beacon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <circle r="11" className="beacon-ring" fill="none" stroke="#ffe7a3" strokeWidth="2" />
      <g className="beacon-core">
        <path d="M0,-9 L9,0 L0,9 L-9,0 Z" fill="#ffc94d" stroke="#fff6d8" strokeWidth="1.6" />
        <path d="M0,-4 L4,0 L0,4 L-4,0 Z" fill="#fff4cf" />
      </g>
    </g>
  )
}
