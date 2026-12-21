import type { KeyboardEvent, ReactNode } from 'react'
import type { SceneHotspotId } from './sceneUtils'

export interface HotspotHandlers {
  discovered: ReadonlySet<string>
  showHints?: boolean
  onHover: (id: SceneHotspotId | null) => void
  onSelect: (id: SceneHotspotId) => void
}

interface HotspotProps extends HotspotHandlers {
  id: SceneHotspotId
  label: string
  beacon?: [number, number]
  children: ReactNode
}

/** Interactive SVG group: hover glow, keyboard access and a subtle starlight glint. */
export function Hotspot({ id, label, beacon, discovered, showHints = false, onHover, onSelect, children }: HotspotProps) {
  const showBeacon = Boolean(beacon && !discovered.has(id))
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
      {showBeacon && beacon && <Beacon x={beacon[0]} y={beacon[1]} emphasized={showHints} />}
    </g>
  )
}

function Beacon({ x, y, emphasized }: { x: number; y: number; emphasized: boolean }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      pointerEvents="none"
      style={{
        opacity: emphasized ? 1 : 0.62,
        transition: 'opacity 300ms ease',
      }}
    >
      <circle
        r={emphasized ? 13 : 9}
        className="beacon-ring"
        fill="none"
        stroke="#ffe9ad"
        strokeWidth={emphasized ? 1.8 : 1.1}
      />
      <g className="beacon-core">
        {/* Soft 4-point starlight sparkle instead of harsh diamond */}
        <path
          d={
            emphasized
              ? 'M0,-10 Q1.5,-1.5 10,0 Q1.5,1.5 0,10 Q-1.5,1.5 -10,0 Q-1.5,-1.5 0,-10 Z'
              : 'M0,-7 Q1.2,-1.2 7,0 Q1.2,1.2 0,7 Q-1.2,1.2 -7,0 Q-1.2,-1.2 0,-7 Z'
          }
          fill="#ffe49e"
          stroke="#fff8e0"
          strokeWidth="0.7"
        />
        <circle r={emphasized ? 2.6 : 1.7} fill="#fffdf2" />
      </g>
    </g>
  )
}
