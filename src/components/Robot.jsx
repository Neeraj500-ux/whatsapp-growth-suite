export default function Robot() {
  return (
    <svg viewBox="0 0 200 230" role="img" aria-label="AI assistant robot" className="w-full drop-shadow-xl">
      <defs>
        <linearGradient id="rb" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e4d7fa" /></linearGradient>
        <linearGradient id="rf" x1="0" x2="1"><stop offset="0" stopColor="#3b1a86" /><stop offset="1" stopColor="#5b2fc4" /></linearGradient>
      </defs>
      <ellipse cx="100" cy="220" rx="62" ry="8" fill="rgb(84 37 168 / .2)" />
      <rect x="55" y="110" width="90" height="90" rx="40" fill="url(#rb)" stroke="#d7c5f7" strokeWidth="2" />
      <circle cx="100" cy="155" r="14" fill="#cdb6f5" />
      <rect x="128" y="120" width="24" height="46" rx="12" fill="url(#rb)" stroke="#d7c5f7" strokeWidth="2" transform="rotate(35 140 140)" />
      <rect x="48" y="125" width="24" height="46" rx="12" fill="url(#rb)" stroke="#d7c5f7" strokeWidth="2" transform="rotate(-20 60 148)" />
      <line x1="100" y1="10" x2="100" y2="28" stroke="#5425A8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="9" r="6" fill="#7c3aed" />
      <rect x="35" y="28" width="130" height="98" rx="44" fill="url(#rb)" stroke="#d7c5f7" strokeWidth="2" />
      <rect x="50" y="46" width="100" height="62" rx="30" fill="url(#rf)" />
      <path d="M72 78 q10 -14 20 0" fill="none" stroke="#9bd5ff" strokeWidth="6" strokeLinecap="round" />
      <path d="M108 78 q10 -14 20 0" fill="none" stroke="#9bd5ff" strokeWidth="6" strokeLinecap="round" />
      <rect x="22" y="60" width="14" height="32" rx="7" fill="#cdb6f5" />
      <rect x="164" y="60" width="14" height="32" rx="7" fill="#cdb6f5" />
    </svg>
  )
}
