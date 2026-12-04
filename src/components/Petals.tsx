import { useEffect, useRef } from 'react'

const PETALS = ['#9fb1d3', '#8196bf', '#b4c3df', '#7088b6', '#c6d2e8']
const HEARTS = ['#d8b36a']

interface P {
  x: number; y: number; s: number; vy: number; vx: number
  rot: number; vr: number; ph: number; sw: number
  flip: number; vf: number; heart: boolean; c: string; a: number
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a)

// Rose petals and hearts drifting down the whole page. Skipped for people who prefer reduced motion.
export default function Petals() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0
    let last = performance.now()
    let parts: P[] = []

    const make = (initial: boolean): P => {
      const heart = Math.random() < 0.04
      const pal = heart ? HEARTS : PETALS
      return {
        x: rnd(0, w),
        y: initial ? rnd(-h * 0.2, h) : rnd(-80, -10),
        s: heart ? rnd(6, 11) : rnd(7, 14),
        vy: rnd(28, 68) * (heart ? 0.8 : 1),
        vx: rnd(-8, 14),
        rot: rnd(0, 6.28), vr: rnd(-1.4, 1.4),
        ph: rnd(0, 6.28), sw: rnd(14, 36),
        flip: rnd(0, 6.28), vf: rnd(1.2, 3),
        heart, c: pal[Math.floor(Math.random() * pal.length)], a: rnd(0.55, 0.85),
      }
    }

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      cv.width = w * dpr
      cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(46, Math.max(18, w / 30)))
      while (parts.length < count) parts.push(make(true))
      parts.length = count
    }

    const drawPetal = (s: number) => {
      ctx.beginPath()
      ctx.moveTo(0, -s)
      ctx.bezierCurveTo(s * 0.85, -s * 0.7, s * 0.75, s * 0.55, 0, s)
      ctx.bezierCurveTo(-s * 0.75, s * 0.55, -s * 0.85, -s * 0.7, 0, -s)
      ctx.fill()
    }
    const drawHeart = (s: number) => {
      ctx.beginPath()
      ctx.moveTo(0, s * 0.4)
      ctx.bezierCurveTo(-s, -s * 0.3, -s * 0.5, -s * 1.1, 0, -s * 0.45)
      ctx.bezierCurveTo(s * 0.5, -s * 1.1, s, -s * 0.3, 0, s * 0.4)
      ctx.fill()
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        p.ph += dt * 1.2
        p.y += p.vy * dt
        p.x += (p.vx + Math.sin(p.ph) * p.sw) * dt
        p.rot += p.vr * dt
        p.flip += p.vf * dt
        if (p.y > h + 24) { parts[i] = make(false); continue }
        if (p.x > w + 24) p.x = -24
        if (p.x < -24) p.x = w + 24
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.globalAlpha = p.a
        ctx.fillStyle = p.c
        if (p.heart) drawHeart(p.s)
        else { ctx.scale(Math.cos(p.flip), 1); drawPetal(p.s) }
        ctx.restore()
      }
      raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="petals" aria-hidden="true" />
}
