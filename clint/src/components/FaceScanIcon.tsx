export default function FaceScanIcon() {
  return (
    <div className="relative w-[220px] h-[220px] flex items-center justify-center">
      {/* Outer rotating ring */}
      <div className="absolute inset-0 rounded-full border-2 border-accent-cyan/20 animate-[spin_12s_linear_infinite]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_12px_var(--color-accent-cyan)]" />
      </div>

      {/* Middle pulsing ring */}
      <div className="absolute inset-4 rounded-full border border-accent-cyan/30 animate-[pulse_3s_ease-in-out_infinite]" />

      {/* Inner ring */}
      <div className="absolute inset-10 rounded-full border-2 border-primary/50 shadow-[0_0_30px_rgba(59,130,246,0.2)_inset]" />

      {/* Glow background */}
      <div className="absolute inset-12 rounded-full bg-gradient-to-br from-primary/20 to-accent-cyan/10 blur-sm" />

      {/* Face icon */}
      <svg
        viewBox="0 0 64 64"
        className="relative w-16 h-16 text-accent-cyan drop-shadow-[0_0_16px_var(--color-accent-cyan)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Face outline */}
        <rect x="16" y="12" width="32" height="40" rx="16" />

        {/* Eyes */}
        <circle cx="24" cy="28" r="2.5" fill="currentColor" />
        <circle cx="40" cy="28" r="2.5" fill="currentColor" />

        {/* Mouth */}
        <path d="M26 38 c2 3 10 3 12 0" />

        {/* Scan corners */}
        <path d="M12 20 L12 12 L20 12" strokeWidth="3" />
        <path d="M44 12 L52 12 L52 20" strokeWidth="3" />
        <path d="M52 44 L52 52 L44 52" strokeWidth="3" />
        <path d="M20 52 L12 52 L12 44" strokeWidth="3" />

        {/* Scan line */}
        <line x1="14" y1="32" x2="50" y2="32" strokeDasharray="4 3" className="animate-[pulse_2s_ease-in-out_infinite]" />
      </svg>

      {/* Decorative particles */}
      <div className="absolute top-2 right-8 w-1.5 h-1.5 rounded-full bg-accent-cyan/60 animate-[ping_4s_ease-in-out_infinite]" />
      <div className="absolute bottom-6 left-6 w-1 h-1 rounded-full bg-primary/60 animate-[ping_3s_ease-in-out_infinite_1s]" />
      <div className="absolute top-12 left-2 w-1 h-1 rounded-full bg-accent-cyan/40 animate-[ping_5s_ease-in-out_infinite_2s]" />
    </div>
  )
}
