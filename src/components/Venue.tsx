import type { Invite } from '../invites'
import { calendarUrl, mapUrl } from '../invites'

export default function Venue({ invite }: { invite: Invite }) {
  const e = invite.event
  return (
    <section className="section venue paper" id="venue">
      <div className="wrap" data-reveal>
        <article className="venue-card">
          <h3>{e.title}</h3>
          <p className="venue-date">{e.weekdayDate}</p>
          <dl className="rows">
            {e.rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            <a className="pill" href={mapUrl(e.mapQuery)} target="_blank" rel="noopener noreferrer">Venue location</a>
            <a className="pill ghost" href={calendarUrl(e.calendar)} target="_blank" rel="noopener noreferrer">Add to calendar</a>
          </div>
          {e.qr && (
            <figure className="qr">
              <img src={e.qr} alt="QR code for the venue location" />
              <figcaption>Scan for directions</figcaption>
            </figure>
          )}
        </article>
        {e.note && <p className="venue-note">{e.note}</p>}
      </div>
    </section>
  )
}
