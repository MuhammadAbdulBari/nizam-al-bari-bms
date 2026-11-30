import { CONTACT } from '../data.js'

/** Stylised map illustration. Real Google Maps is linked from the buttons beside it. */
export default function MapArt() {
  return (
    <svg viewBox="0 0 400 260" role="img" aria-label={`Map of ${CONTACT.city}`}>
      <defs>
        <pattern id="gm" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(43,70,255,.13)" />
        </pattern>
      </defs>
      <rect width="400" height="260" fill="#e8e3d5" />
      <rect width="400" height="260" fill="url(#gm)" />
      <path d="M0 215c60-18 90 18 160 0s110-26 240-6V260H0z" fill="rgba(43,70,255,.14)" />
      <g stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round">
        <path d="M-10 100L410 130M190 -10V230M60 -10L130 230M300 -10l50 240" />
      </g>
      <path d="M-10 170H410" stroke="#fff" strokeWidth="14" />
      <circle cx="190" cy="112" r="16" fill="rgba(43,70,255,.2)" />
      <path d="M190 70a22 22 0 00-22 22c0 20 22 38 22 38s22-18 22-38a22 22 0 00-22-22z" fill="#2b46ff" />
      <circle cx="190" cy="92" r="8" fill="#fff" />
      <text x="218" y="96" fontFamily="Hanken Grotesk, sans-serif" fontSize="13" fontWeight="700" fill="#12161f">Nizam Al Bari</text>
      <text x="218" y="112" fontFamily="Hanken Grotesk, sans-serif" fontSize="11" fill="#5b6170">{CONTACT.city}</text>
    </svg>
  )
}
