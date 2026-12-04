import { useEffect, useState } from 'react'
import { INVITES, type InviteKey } from './invites'
import { useMusic, useReveal } from './hooks'
import Cover from './components/Cover'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Verse from './components/Verse'
import Countdown from './components/Countdown'
import Invitation from './components/Invitation'
import Venue from './components/Venue'
import Gallery from './components/Gallery'
import Blessings from './components/Blessings'
import Footer from './components/Footer'
import Petals from './components/Petals'

function currentKey(): InviteKey {
  const p = window.location.pathname.replace(/\/+$/, '').toLowerCase()
  return p === '/engagement' ? 'engagement' : 'wedding'
}

export default function App() {
  const invite = INVITES[currentKey()]
  const [opened, setOpened] = useState(false)
  const music = useMusic()
  useReveal()

  useEffect(() => {
    document.title = invite.pageTitle
  }, [invite])

  useEffect(() => {
    document.body.classList.toggle('locked', !opened)
  }, [opened])

  const open = () => {
    setOpened(true)
    music.play()
  }

  return (
    <>
      <Petals />
      <Cover invite={invite} opened={opened} onOpen={open} />
      <Nav invite={invite} />
      <main>
        <Hero invite={invite} opened={opened} />
        {invite.verse && <Verse invite={invite} />}
        <Countdown invite={invite} />
        <Invitation invite={invite} />
        <Venue invite={invite} />
        <Gallery />
        <Blessings />
      </main>
      <Footer invite={invite} />
      {music.available && (
        <button
          className={`music${music.playing ? ' playing' : ''}`}
          onClick={music.toggle}
          aria-label={music.playing ? 'Pause music' : 'Play music'}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
            <path className="wave" d="M15.5 9.5a3.5 3.5 0 0 1 0 5" />
            <path className="wave" d="M18 7a7 7 0 0 1 0 10" />
            {!music.playing && <path d="M16 9.5l5 5M21 9.5l-5 5" />}
          </svg>
        </button>
      )}
    </>
  )
}
