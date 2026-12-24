import { useId, useState } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { WHATSAPP_LINK } from '../links'

/* [left %, font size px, duration s, delay s] */
const FLAKES = [
  [4, 13, 3.2, 0], [16, 8, 4.1, 1.4], [28, 15, 2.9, 0.7], [40, 9, 3.8, 2.3],
  [52, 12, 3.1, 1.1], [63, 7, 4.4, 0.2], [74, 14, 3.4, 1.9], [85, 9, 3.9, 2.8],
  [95, 11, 3, 0.9], [34, 7, 4.6, 3.3],
]

const css = `
@keyframes wa-snow {
  0%   { transform: translate(0,0) rotate(0); opacity: 0 }
  15%  { opacity: 1 }
  50%  { transform: translate(9px,60px) rotate(180deg) }
  100% { transform: translate(-7px,125px) rotate(360deg); opacity: 0 }
}
@keyframes wa-float  { 0%,100% { translate: 0 0 } 50% { translate: 0 -6px } }
@keyframes wa-glow   { from { transform: scale(1); opacity: .55 } to { transform: scale(1.75); opacity: 0 } }
@keyframes wa-cap    { from { transform: rotate(10deg) } to { transform: rotate(16deg) } }
@keyframes wa-ring   { 0%,75%,100% { transform: rotate(0) } 80%,90% { transform: rotate(-14deg) } 85%,95% { transform: rotate(14deg) } }
@keyframes wa-bubble { from { opacity: 0; transform: translateX(12px) scale(.9) } to { opacity: 1; transform: none } }
@keyframes wa-star   { 0%,100% { opacity: .2; transform: scale(.6) } 50% { opacity: 1; transform: scale(1.2) } }

.wa-btn    { animation: wa-float 3s ease-in-out infinite }
.wa-glow   { animation: wa-glow 2.2s ease-out infinite both }
.wa-cap    { animation: wa-cap 1.5s cubic-bezier(.45,0,.55,1) infinite alternate; transform-origin: 45% 78%; will-change: transform }
.wa-ring   { animation: wa-ring 4s ease-in-out infinite }
.wa-bubble { animation: wa-bubble .6s 1.5s ease-out both }
.wa-star   { animation: wa-star 1.6s ease-in-out infinite; transform-origin: 40px 28px }
.wa-flake  { position: absolute; top: 0; opacity: 0; line-height: 1; color: #fff;
  text-shadow: 0 0 3px #38bdf8, 0 1px 2px #0284c7; animation: wa-snow linear infinite }

@media (prefers-reduced-motion: reduce) {
  .wa-btn, .wa-glow, .wa-cap, .wa-ring, .wa-bubble, .wa-star, .wa-flake { animation: none }
  .wa-glow { display: none }
}
`

/* Christmas decorations show from 1 December to 6 January */
function isFestive(date = new Date()) {
  return date.getMonth() === 11 || (date.getMonth() === 0 && date.getDate() <= 6)
}

function Snow() {
  return (
    <div className="pointer-events-none absolute -left-6 -right-2 -top-20 h-36" aria-hidden="true">
      {FLAKES.map(([left, size, duration, delay]) => (
        <span
          key={left}
          className="wa-flake"
          style={{ left: `${left}%`, fontSize: size, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
        >
          ❄
        </span>
      ))}
    </div>
  )
}

function SantaCap() {
  const id = useId()
  const red = `${id}-red`
  const fur = `${id}-fur`

  return (
    <svg
      viewBox="0 0 80 64"
      className="wa-cap pointer-events-none absolute -right-2.5 -top-6 h-12 w-14 sm:-right-3 sm:-top-7 sm:h-14 sm:w-16"
      style={{ filter: 'drop-shadow(0 4px 3px rgb(0 0 0 / .35))' }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={red} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ff7b7b" />
          <stop offset=".5" stopColor="#dc2626" />
          <stop offset="1" stopColor="#7f1d1d" />
        </radialGradient>
        <radialGradient id={fur} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cbd5e1" />
        </radialGradient>
      </defs>

      <path d="M14 48 C17 22, 34 6, 50 9 C64 12, 72 24, 72 40 C66 30, 60 28, 54 31 L62 48 Z" fill={`url(#${red})`} />
      <path d="M54 31 C58 22, 66 24, 72 40 C66 30, 60 28, 54 31 Z" fill="#7f1d1d" />
      <path d="M23 40 C26 25, 36 15, 48 14" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 42 C34 30, 42 22, 54 20" fill="none" stroke="#fecaca" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M14 50 Q38 45 61 50" fill="none" stroke="#cbd5e1" strokeWidth="15" strokeLinecap="round" />
      <path d="M14 48.5 Q38 43.5 61 48.5" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
      <circle cx="71" cy="43" r="8" fill={`url(#${fur})`} />
      <path className="wa-star" d="M40 21 L42 26 L47 28 L42 30 L40 35 L38 30 L33 28 L38 26 Z" fill="#fde047" />
    </svg>
  )
}

export default function StickyWhatsApp() {
  const [showBubble, setShowBubble] = useState(true)
  const festive = isFestive()

  return (
    <div
      className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <style>{css}</style>

      {festive && <Snow />}

      {/* message bubble: tap the text to chat, or × to close */}
      {showBubble && (
        <div className="wa-bubble absolute right-0 bottom-full mb-8 flex items-center sm:right-full sm:bottom-auto sm:top-1/2 sm:mb-0 sm:mr-4 sm:-mt-[17px] whitespace-nowrap rounded-full border border-red-200 bg-white py-1 pl-3 pr-1 text-xs font-bold text-red-700 shadow-lg">
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            {festive ? 'Merry Christmas! Chat with us 🎄' : 'Need help? Chat with us'}
          </a>
          <button
            type="button"
            onClick={() => setShowBubble(false)}
            aria-label="Close message"
            className="ml-1 grid h-6 w-6 place-items-center rounded-full text-base text-slate-500 hover:bg-red-50"
          >
            ×
          </button>
        </div>
      )}

      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="wa-btn relative grid h-14 w-14 place-items-center rounded-full text-white transition-transform hover:scale-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E] sm:h-16 sm:w-16"
      >
        {[0, 1.1].map((delay) => (
          <span
            key={delay}
            className="wa-glow absolute inset-0 rounded-full bg-[#25D366]"
            style={{ animationDelay: `${delay}s` }}
            aria-hidden="true"
          />
        ))}
        <span
          className="absolute inset-0 rounded-full ring-2 ring-white"
          style={{
            background: 'radial-gradient(circle at 30% 25%, #6ee7a0, #25D366 45%, #128C7E)',
            boxShadow: '0 8px 18px rgb(18 140 126 / .5), inset 0 -4px 8px rgb(0 0 0 / .2)',
          }}
        />
        <span className="wa-ring relative">
          <WhatsAppIcon size={32} className="sm:h-9 sm:w-9" />
        </span>
        {festive && <SantaCap />}
      </a>
    </div>
  )
}