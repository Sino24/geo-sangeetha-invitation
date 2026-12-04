import type { Invite } from '../invites'
import { useCountdown } from '../hooks'

const pad = (n: number) => String(n).padStart(2, '0')

export default function Countdown({ invite }: { invite: Invite }) {
  const c = useCountdown(invite.target)
  const ticker = `Geo ✦ Sangeetha ✦ ${invite.label} · ${invite.longDate} ✦ ${invite.place} ✦ `
  return (
    <>
      <div className="ticker" aria-hidden="true">
        <div>{ticker.repeat(4)}</div>
      </div>
      <section className="section paper">
        <div className="wrap" data-reveal>
          <p className="lead-in">Counting down to the day</p>
          <div className="count">
            <div><b>{pad(c.d)}</b><small>days</small></div>
            <div><b>{pad(c.h)}</b><small>hours</small></div>
            <div><b>{pad(c.m)}</b><small>mins</small></div>
            <div><b>{pad(c.s)}</b><small>secs</small></div>
          </div>
        </div>
      </section>
    </>
  )
}
