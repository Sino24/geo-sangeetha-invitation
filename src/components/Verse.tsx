import type { Invite } from '../invites'

export default function Verse({ invite }: { invite: Invite }) {
  if (!invite.verse) return null
  const { date } = invite
  return (
    <section className="section verse dark">
      <div className="wrap" data-reveal>
        <blockquote>{invite.verse.text}</blockquote>
        <cite>{invite.verse.ref}</cite>
        <div className="dateband" role="group" aria-label="Wedding date">
          <div><b>{date.day}</b><small>day</small></div>
          <div><b>{date.month}</b><small>month</small></div>
          <div><b>{date.year}</b><small>year</small></div>
          <div><b>{date.time}</b><small>time</small></div>
        </div>
      </div>
    </section>
  )
}
