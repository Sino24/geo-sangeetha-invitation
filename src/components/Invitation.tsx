import type { Invite } from '../invites'

export default function Invitation({ invite }: { invite: Invite }) {
  return (
    <section className="section dark invitation" id="invitation">
      <div className="wrap" data-reveal>
        <svg className="leaf" width="54" height="30" viewBox="0 0 54 30" fill="none" aria-hidden="true">
          <path d="M27 28C27 14 20 6 6 3c1 12 9 20 21 25Zm0 0c0-14 7-22 21-25-1 12-9 20-21 25Z" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        {invite.blocks.map((b, i) => (
          <p key={i} className={`blk blk-${b.t}`}>{b.text}</p>
        ))}
      </div>
    </section>
  )
}
