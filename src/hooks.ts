import { useEffect, useRef, useState } from 'react'

export function useCountdown(iso: string) {
  const target = new Date(iso).getTime()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = Math.max(0, target - now)
  return {
    d: Math.floor(diff / 864e5),
    h: Math.floor((diff % 864e5) / 36e5),
    m: Math.floor((diff % 36e5) / 6e4),
    s: Math.floor((diff % 6e4) / 1e3),
  }
}

// Background music: public/audio/music.mp3 (loops). Button is hidden only if the file fails to load.
export function useMusic() {
  const ref = useRef<HTMLAudioElement | null>(null)
  const fade = useRef<number>()
  const [available, setAvailable] = useState(true)
  const [playing, setPlaying] = useState(false)
  const wanted = useRef(false) // user intent, so we can resume after the tab returns

  useEffect(() => {
    const a = new Audio(`${import.meta.env.BASE_URL}audio/music.mp3`)
    a.loop = true
    a.preload = 'auto'
    a.volume = 0
    const bad = () => setAvailable(false)
    a.addEventListener('error', bad)
    ref.current = a

    const vis = () => {
      if (document.hidden) a.pause()
      else if (wanted.current) a.play().catch(() => undefined)
    }
    document.addEventListener('visibilitychange', vis)
    return () => {
      document.removeEventListener('visibilitychange', vis)
      a.removeEventListener('error', bad)
      a.pause()
    }
  }, [])

  const ramp = (to: number, done?: () => void) => {
    const a = ref.current
    if (!a) return
    window.clearInterval(fade.current)
    fade.current = window.setInterval(() => {
      const step = to > a.volume ? 0.02 : -0.04
      const v = Math.min(1, Math.max(0, a.volume + step))
      a.volume = v
      if ((step > 0 && v >= to) || (step < 0 && v <= to)) {
        window.clearInterval(fade.current)
        done?.()
      }
    }, 60)
  }

  const play = () => {
    const a = ref.current
    if (!a) return
    a.play()
      .then(() => {
        wanted.current = true
        setPlaying(true)
        ramp(0.7)
      })
      .catch(() => undefined)
  }
  const pause = () => {
    wanted.current = false
    setPlaying(false)
    ramp(0, () => ref.current?.pause())
  }
  const toggle = () => (playing ? pause() : play())
  return { available, playing, play, toggle }
}

export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal], [data-img]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
}
