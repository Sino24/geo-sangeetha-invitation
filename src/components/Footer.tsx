import type { Invite } from '../invites'

const WA = 'https://wa.me/919895482769?text=' + encodeURIComponent('Hi, I saw the Geo & Sangeetha wedding invitation and would like a digital invitation like this.')

export default function Footer({ invite }: { invite: Invite }) {
  return (
    <footer className="footer dark deep">
      <p className="footer-names">Geo &amp; Sangeetha</p>
      <p>With love and gratitude</p>
      <p>{invite.longDate}</p>
      <a href={invite.otherPath}>{invite.otherLabel}</a>

      <div className="credit">
        <p className="credit-lead">Want an invitation like this?</p>
        <p className="credit-sub">Contact us to create yours.</p>
        <div className="credit-links">
          <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8 19.3l-4.5 1.2z" />
              <path d="M9 8.5c.2 3.2 2.8 5.8 6 6l1.2-1.3-2-1-.9.8c-.9-.4-1.7-1.2-2.1-2.1l.8-.9-1-2L9 8.5z" />
            </svg>
          </a>
          <a href="https://instagram.com/npsino" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
            </svg>
          </a>
          <a href="mailto:sinojohnp@gmail.com" aria-label="Email" title="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5.5" width="18" height="13" rx="2" />
              <path d="M3.5 7l8.5 6.500L20.5 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
