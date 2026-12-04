import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { photos } from '../photos'

const GAP = 22
const SWIPE = 55 // px needed to count as a swipe

interface Origin { left: number; top: number; width: number; height: number }

/* ------------------------------------------------------------------ */
/* Full-screen viewer: swipe / arrows / keys, close button always safe */
/* ------------------------------------------------------------------ */
function Lightbox({
  start,
  origin,
  onClose,
}: {
  start: number
  origin: Origin | null
  onClose: (last: number) => void
}) {
  const total = photos.length
  const [i, setI] = useState(start)
  const [dir, setDir] = useState<0 | 1 | -1>(0)
  const [closing, setClosing] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const played = useRef(false)
  const g = useRef({ on: false, x: 0, y: 0, dx: 0, dy: 0, axis: '' as '' | 'x' | 'y' })
  const cur = useRef(start)
  cur.current = i

  const go = useCallback(
    (d: 1 | -1) => {
      if (total < 2) return
      setDir(d)
      setI((n) => (n + d + total) % total)
    },
    [total],
  )

  const close = useCallback(() => {
    setClosing(true)
    window.setTimeout(() => onClose(cur.current), 260)
  }, [onClose])

  // keyboard + scroll lock + focus
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    document.body.classList.add('locked')
    closeBtn.current?.focus({ preventScroll: true })
    return () => {
      window.removeEventListener('keydown', key)
      document.body.classList.remove('locked')
    }
  }, [close, go])

  // warm the neighbours so swiping feels instant
  useEffect(() => {
    ;[1, -1].forEach((d) => {
      const im = new Image()
      im.src = photos[(i + d + total) % total]
    })
  }, [i, total])

  // "zoom out of the thumbnail" opening animation (first image only)
  const playOpen = () => {
    const el = img.current
    if (!el || played.current || !origin) return
    played.current = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height) return
    const dx = origin.left + origin.width / 2 - (r.left + r.width / 2)
    const dy = origin.top + origin.height / 2 - (r.top + r.height / 2)
    const s = Math.max(origin.width / r.width, origin.height / r.height)
    el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${s})`, opacity: 0.2 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
    )
  }
  useEffect(() => {
    if (img.current?.complete) playOpen()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // swipe left/right = next/prev, swipe down = close, tap outside photo = close
  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    g.current = { on: true, x: e.clientX, y: e.clientY, dx: 0, dy: 0, axis: '' }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: React.PointerEvent) => {
    const s = g.current
    if (!s.on) return
    s.dx = e.clientX - s.x
    s.dy = e.clientY - s.y
    if (!s.axis && Math.max(Math.abs(s.dx), Math.abs(s.dy)) > 8) s.axis = Math.abs(s.dx) > Math.abs(s.dy) ? 'x' : 'y'
    const el = img.current
    if (!el) return
    el.style.transition = 'none'
    if (s.axis === 'x') el.style.transform = `translateX(${s.dx}px) rotate(${s.dx / 60}deg)`
    if (s.axis === 'y' && s.dy > 0) {
      el.style.transform = `translateY(${s.dy}px) scale(${1 - Math.min(s.dy, 300) / 1200})`
      root.current?.style.setProperty('--lb-o', String(1 - Math.min(s.dy, 300) / 420))
    }
  }
  const up = (e: React.PointerEvent) => {
    const s = g.current
    if (!s.on) return
    s.on = false
    const el = img.current
    if (el) {
      el.style.transition = 'transform .35s cubic-bezier(.2,.7,.2,1)'
      el.style.transform = ''
    }
    root.current?.style.removeProperty('--lb-o')
    if (s.axis === 'x' && Math.abs(s.dx) > SWIPE) go(s.dx < 0 ? 1 : -1)
    else if (s.axis === 'y' && s.dy > SWIPE * 1.6) close()
    else if (!s.axis && el) {
      const r = el.getBoundingClientRect()
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
      if (!inside) close()
    }
  }

  const node = (
    <div
      ref={root}
      className={`lb${closing ? ' closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <div className="lb-bar">
        <span className="lb-count">{i + 1} / {total}</span>
        <button ref={closeBtn} className="lb-close" onClick={close} aria-label="Close photo viewer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>

      <div className="lb-stage">
        <img
          key={i}
          ref={img}
          className={`lb-img${dir === 1 ? ' from-next' : dir === -1 ? ' from-prev' : ''}`}
          src={photos[i]}
          alt={`Geo and Sangeetha, photo ${i + 1}`}
          draggable={false}
          onLoad={playOpen}
        />
      </div>

      {total > 1 && (
        <div className="lb-foot">
          <button className="lb-nav" onClick={() => go(-1)} aria-label="Previous photo">‹</button>
          <button className="lb-nav" onClick={() => go(1)} aria-label="Next photo">›</button>
        </div>
      )}
    </div>
  )
  // Portal to <body>: escapes the section's stacking context so nothing (nav, petals, music button) can cover it
  return createPortal(node, document.body)
}

/* ------------------------------------------------------------------ */
/* Slider                                                              */
/* ------------------------------------------------------------------ */
export default function Gallery() {
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const [index, setIndex] = useState(0)
  const [lb, setLb] = useState<{ i: number; origin: Origin | null } | null>(null)
  const total = photos.length

  const step = () => {
    const slide = track.current?.querySelector<HTMLElement>('.slide')
    return (slide?.offsetWidth ?? 300) + GAP
  }
  const goTo = (i: number, smooth = true) => {
    const n = Math.min(total - 1, Math.max(0, i))
    setIndex(n)
    track.current?.scrollTo({ left: n * step(), behavior: smooth ? 'smooth' : 'auto' })
  }
  const onScroll = () => {
    const el = track.current
    if (el) setIndex(Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / step()))))
  }

  // Mouse drag-to-scroll (touch screens use native swipe)
  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !track.current) return
    drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft, moved: false }
    track.current.classList.add('dragging')
  }
  const move = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d.down || !track.current) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 5) d.moved = true
    track.current.scrollLeft = d.left - dx
  }
  const up = () => {
    drag.current.down = false
    track.current?.classList.remove('dragging')
  }

  // tap a side photo -> slide it to the centre; tap the centred photo -> open it full screen
  const onSlide = (i: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (drag.current.moved) {
      drag.current.moved = false
      return
    }
    if (i !== index) return goTo(i)
    const r = e.currentTarget.querySelector('img')?.getBoundingClientRect()
    setLb({ i, origin: r ? { left: r.left, top: r.top, width: r.width, height: r.height } : null })
  }

  const closeLb = useCallback((last: number) => {
    setLb(null)
    window.setTimeout(() => goTo(last, false), 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section className="section paper gallery" id="photos">
      <div className="wrap" data-reveal>
        <p className="eyebrow">A few memories</p>
        <h2 className="sec-title">Our <em>moments</em></h2>
        <div className="sec-rule" />
        <p className="sec-sub">Swipe to see more &middot; tap a photo to open</p>
      </div>

      <div className="slider" data-reveal>
        <div
          className="track"
          ref={track}
          onScroll={onScroll}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={up}
        >
          {photos.map((src, i) => (
            <button
              key={src}
              className={`slide${i === index ? ' active' : ''}`}
              onClick={(e) => onSlide(i, e)}
              aria-label={i === index ? `Open photo ${i + 1} of ${total}` : `Go to photo ${i + 1} of ${total}`}
            >
              <span className="mat">
                <img src={src} alt={`Geo and Sangeetha, photo ${i + 1}`} loading="eager" decoding="async" draggable={false} />
              </span>
              <span className="cap">
                Geo &amp; Sangeetha
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C5 15.5 3 11.8 3 8.9 3 6.5 4.8 4.8 7 4.8c1.9 0 3.3 1.1 5 3.1 1.7-2 3.1-3.1 5-3.1 2.2 0 4 1.7 4 4.1 0 2.9-2 6.6-9 11.6z" />
                </svg>
              </span>
            </button>
          ))}
        </div>
        {total > 0 && (
          <div className="slider-ui">
            <button onClick={() => goTo(index - 1)} aria-label="Previous photo">‹</button>
            <span>{index + 1} / {total}</span>
            <button onClick={() => goTo(index + 1)} aria-label="Next photo">›</button>
          </div>
        )}
        {total > 1 && total <= 24 && (
          <div className="dots" aria-hidden="true">
            {photos.map((_, i) => <i key={i} className={i === index ? 'on' : ''} />)}
          </div>
        )}
      </div>

      {lb && <Lightbox start={lb.i} origin={lb.origin} onClose={closeLb} />}
    </section>
  )
}
