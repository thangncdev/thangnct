import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

/** Ticking clock that re-renders only the component using it. */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}

/** Stable function identity that always calls the latest implementation. */
export function useStableCallback<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  const ref = useRef(fn)
  useLayoutEffect(() => {
    ref.current = fn
  })
  return useCallback((...args: A) => ref.current(...args), [])
}

/** Detects mobile / touch viewports where heavy SVG filters & 3x DPR layers hurt iOS/Android FPS. */
export function useLiteMode() {
  const [lite, setLite] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 900px), (pointer: coarse)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px), (pointer: coarse)')
    const onChange = (e: MediaQueryListEvent) => setLite(e.matches)
    setLite(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return lite
}
