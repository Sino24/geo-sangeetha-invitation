export type InviteKey = 'wedding' | 'engagement'

export type Block =
  | { t: 'small' | 'host' | 'addr' | 'p' | 'name' | 'with'; text: string }

export interface EventInfo {
  title: string
  weekdayDate: string
  rows: { label: string; value: string }[]
  mapQuery: string
  calendar: { start: string; end: string; title: string; location: string; details: string }
  qr?: string
  note?: string
}

export interface Invite {
  key: InviteKey
  path: string
  label: string
  pageTitle: string
  otherLabel: string
  otherPath: string
  coverDate: string
  target: string
  date: { day: string; month: string; year: string; time: string }
  longDate: string
  place: string
  verse?: { text: string; ref: string }
  blocks: Block[]
  event: EventInfo
}

const HOST = 'Mr. Tijo P. Abraham & Mrs. Jessy Tijo'

export const INVITES: Record<InviteKey, Invite> = {
  wedding: {
    key: 'wedding',
    path: '/',
    label: 'Holy Matrimony',
    pageTitle: 'Geo & Sangeetha | Wedding Invitation',
    otherLabel: 'View the engagement invitation',
    otherPath: '/engagement',
    coverDate: 'Saturday · 2 January 2027',
    target: '2027-01-02T11:00:00+05:30',
    date: { day: '02', month: 'JAN', year: '2027', time: '11 AM' },
    longDate: '2 January 2027',
    place: 'St. Thomas Forane Church, Velichiyani',
    verse: {
      text: '“And now these three remain: faith, hope and love. But the greatest of these is love.”',
      ref: '1 Corinthians 13:13',
    },
    blocks: [
      { t: 'small', text: 'With the blessings of Almighty God and our beloved family' },
      { t: 'host', text: HOST },
      { t: 'addr', text: 'Palathinal (H)\nVengathanam P.O, Pulimoodu, Parathodu' },
      { t: 'p', text: 'cordially invite you to grace the joyous occasion of the wedding of their beloved son' },
      { t: 'name', text: 'Geo Tijo' },
      { t: 'with', text: 'with' },
      { t: 'name', text: 'Sangeetha Tony' },
      {
        t: 'addr',
        text: 'D/o. Mr Tony M. Keeranchira & Mrs. Sonia Sebastian\nKeeranchira (H), Parathodu, Kanjirappally',
      },
    ],
    event: {
      title: 'Wedding Ceremony',
      weekdayDate: 'Saturday, 2 January 2027',
      rows: [
        { label: 'Time', value: '11:00 a.m.' },
        { label: 'Venue', value: 'St. Thomas Forane Church, Velichiyani' },
      ],
      mapQuery: 'St. Thomas Forane Church Velichiyani',
      calendar: {
        start: '20270102T053000Z',
        end: '20270102T080000Z',
        title: 'Wedding of Geo & Sangeetha',
        location: 'St. Thomas Forane Church, Velichiyani',
        details: 'Wedding Ceremony of Geo Tijo and Sangeetha Tony, followed by a reception at the Parish Hall.',
      },
      qr: '/images/qr.png',
      note: 'Following the wedding ceremony, a reception will be held at the Parish Hall.',
    },
  },
  engagement: {
    key: 'engagement',
    path: '/engagement',
    label: 'Engagement',
    pageTitle: 'Geo & Sangeetha | Engagement Invitation',
    otherLabel: 'View the wedding invitation',
    otherPath: '/',
    coverDate: 'Saturday · 26 December 2026',
    target: '2026-12-26T12:00:00+05:30',
    date: { day: '26', month: 'DEC', year: '2026', time: '12 PM' },
    longDate: '26 December 2026',
    place: 'St. Mary’s Syro Malabar Church, Podimattom',
    blocks: [
      { t: 'host', text: HOST },
      { t: 'p', text: 'cordially invite you to grace the joyous occasion of the' },
      { t: 'host', text: 'Engagement of our son' },
      { t: 'name', text: 'Geo Tijo' },
      { t: 'with', text: 'with' },
      { t: 'name', text: 'Sangeetha Tony' },
      { t: 'p', text: 'on 26th December 2026 at 12.00 pm' },
      { t: 'p', text: 'at St. Mary’s Syro Malabar Church, Podimattom' },
      { t: 'p', text: 'and for the reception at St. Mary’s Parish Hall.' },
    ],
    event: {
      title: 'Engagement',
      weekdayDate: 'Saturday, 26 December 2026',
      rows: [
        { label: 'Time', value: '12:00 p.m.' },
        { label: 'Church', value: 'St. Mary’s Syro Malabar Church, Podimattom' },
        { label: 'Reception', value: 'St. Mary’s Parish Hall' },
      ],
      mapQuery: 'St. Marys Syro Malabar Church Podimattom',
      calendar: {
        start: '20261226T063000Z',
        end: '20261226T083000Z',
        title: 'Engagement of Geo & Sangeetha',
        location: 'St. Mary’s Syro Malabar Church, Podimattom',
        details: 'Engagement of Geo Tijo and Sangeetha Tony. Reception at St. Mary’s Parish Hall.',
      },
    },
  },
}

export const mapUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const calendarUrl = (c: EventInfo['calendar']) =>
  `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(c.title)}` +
  `&dates=${c.start}/${c.end}&location=${encodeURIComponent(c.location)}&details=${encodeURIComponent(c.details)}`
