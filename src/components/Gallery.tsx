import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { photos } from '../photos'

const GAP = 22

export default function Gallery() {
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const [index, setIndex] = useState(0)
  const [lb, setLb] = useState<number | null>(null)
  const total = photos.length

  const step = () => {
    const slide = track.current?.querySelector<HTMLElement>('.slide')
    return (slide?.offsetWidth ?? 300) + GAP
  }
  const scrollBy = (dir: number) => track.current?.scrollBy({ left: dir * step(), behavior: 'smooth' })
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
  const openLb = (i: number) => {
    if (!drag.current.moved) setLb(i)
  }

  const lbStep = useCallback((dir: number) => setLb((i) => (i === null ? i : (i + dir + total) % total)), [total])
  useEffect(() => {
    if (lb === null) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLb(null)
      if (e.key === 'ArrowRight') lbStep(1)
      if (e.key === 'ArrowLeft') lbStep(-1)
    }
    window.addEventListener('keydown', key)
    document.body.classList.add('locked')
    return () => {
      window.removeEventListener('keydown', key)
      document.body.classList.remove('locked')
    }
  }, [lb, lbStep])

  return (
    <section className="section dark gallery" id="photos">
      <div className="wrap" data-reveal>
        <p className="eyebrow">A few memories</p>
        <h2 className="sec-title">Our <em>moments</em></h2>
        <div className="sec-rule" />
        <p className="sec-sub">Slide to see more</p>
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
              data-img
              style={{ '--d': `${Math.min(i, 5) * 110}ms` } as CSSProperties}
              onClick={() => openLb(i)}
              aria-label={`Open photo ${i + 1} of ${total}`}
            >
              <span className="mat">
                <img src={src} alt={`Geo and Sangeetha, photo ${i + 1}`} loading="lazy" draggable={false} />
              </span>
            </button>
          ))}
        </div>
        {total > 0 && (
          <div className="slider-ui">
            <button onClick={() => scrollBy(-1)} aria-label="Previous photo">‹</button>
            <span>{index + 1} / {total}</span>
            <button onClick={() => scrollBy(1)} aria-label="Next photo">›</button>
          </div>
        )}
      </div>

      {lb !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLb(null)}>
          <button className="lb-close" onClick={() => setLb(null)} aria-label="Close">×</button>
          {total > 1 && (
            <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); lbStep(-1) }} aria-label="Previous">‹</button>
          )}
          <img key={lb} src={photos[lb]} alt="" onClick={(e) => e.stopPropagation()} />
          {total > 1 && (
            <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); lbStep(1) }} aria-label="Next">›</button>
          )}
        </div>
      )}
    </section>
  )
}
