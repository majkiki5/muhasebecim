type P = { size?: number }
const base = (size = 22) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export const IconHome = ({ size }: P) => (
  <svg {...base(size)}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg>
)
export const IconBook = ({ size }: P) => (
  <svg {...base(size)}><path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z" /><path d="M12 6v14" /></svg>
)
export const IconScroll = ({ size }: P) => (
  <svg {...base(size)}><path d="M7 4h11a2 2 0 012 2v1H9" /><path d="M7 4a2 2 0 00-2 2v12a2 2 0 002 2h11a2 2 0 002-2V9H9V6a2 2 0 00-2-2z" /><path d="M12 13h5M12 16h5" /></svg>
)
export const IconPath = ({ size }: P) => (
  <svg {...base(size)}><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h6a3 3 0 000-6h-4a3 3 0 010-6h6" /></svg>
)
export const IconHands = ({ size }: P) => (
  <svg {...base(size)}><path d="M12 21c-3-2-6-4.5-6-9V6l3 1v5" /><path d="M12 21c3-2 6-4.5 6-9V6l-3 1v5" /><path d="M9 12l3 3 3-3" /></svg>
)
export const IconCompass = ({ size }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></svg>
)
export const IconSettings = ({ size }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3h0a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8v0a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" /></svg>
)
export const IconSearch = ({ size }: P) => (
  <svg {...base(size)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
)
export const IconBack = ({ size }: P) => (
  <svg {...base(size)}><path d="M15 18l-6-6 6-6" /></svg>
)
export const IconNext = ({ size }: P) => (
  <svg {...base(size)}><path d="M9 18l6-6-6-6" /></svg>
)
export const IconBookmark = ({ size, filled }: P & { filled?: boolean }) => (
  <svg {...base(size)} fill={filled ? 'currentColor' : 'none'}><path d="M6 4h12v17l-6-4-6 4z" /></svg>
)
export const IconCheck = ({ size }: P) => (
  <svg {...base(size)}><path d="M5 12l5 5 9-10" /></svg>
)
export const IconCopy = ({ size }: P) => (
  <svg {...base(size)}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a2 2 0 012-2h8" /></svg>
)
export const IconPlay = ({ size }: P) => (
  <svg {...base(size)}><path d="M7 5l12 7-12 7z" fill="currentColor" /></svg>
)
export const IconPause = ({ size }: P) => (
  <svg {...base(size)}><path d="M8 5v14M16 5v14" strokeWidth={3} /></svg>
)
export const IconStop = ({ size }: P) => (
  <svg {...base(size)}><rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" /></svg>
)
export const IconPeople = ({ size }: P) => (
  <svg {...base(size)}><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.4" /><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8" /></svg>
)
export const IconPrev = ({ size }: P) => (
  <svg {...base(size)}><path d="M18 6l-8 6 8 6z" fill="currentColor" /><path d="M6 6v12" strokeWidth={2.4} /></svg>
)
export const IconNextTrack = ({ size }: P) => (
  <svg {...base(size)}><path d="M6 6l8 6-8 6z" fill="currentColor" /><path d="M18 6v12" strokeWidth={2.4} /></svg>
)
export const IconClose = ({ size }: P) => (
  <svg {...base(size)}><path d="M6 6l12 12M18 6L6 18" /></svg>
)
