import { useEffect, useState } from 'react'
import type { Invite } from '../invites'

export default function Nav({ invite }: { invite: Invite }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 60)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <nav className={`nav${solid ? ' solid' : ''}`}>
      <a className="nav-logo" href="#top">G &amp; S</a>
      <ul>
        <li><a href="#invitation">{invite.key === 'wedding' ? 'Wedding' : 'Engagement'}</a></li>
        <li><a href="#venue">Venue</a></li>
        <li><a href="#photos">Photos</a></li>
      </ul>
    </nav>
  )
}
