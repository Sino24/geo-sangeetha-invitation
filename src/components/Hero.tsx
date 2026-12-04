import type { Invite } from '../invites'
import heroImg from '../assets/hero.jpg'

export default function Hero({ invite, opened }: { invite: Invite; opened: boolean }) {
  return (
    <header className={`hero${opened ? ' go' : ''}`} id="top">
      <img className="hero-bg" src={heroImg} alt="" />
      <div className="hero-in">
        <p className="hero-label">{invite.label}</p>
        <h2 className="hero-names">Geo &amp; Sangeetha</h2>
        <p className="hero-date">{invite.coverDate}</p>
      </div>
      <a className="scroll-cue" href="#invitation" aria-label="Scroll down">
        <span />
      </a>
    </header>
  )
}
