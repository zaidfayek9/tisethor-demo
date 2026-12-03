export default function Arch({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden="true" focusable="false" fill="none" stroke="#C9C9D2" strokeWidth="1">
      {[0, 10, 20].map((i) => (
        <path key={i} d={`M${40 + i} 220 V${110} A${60 - i} ${60 - i} 0 0 1 ${160 - i} 110 V220`} opacity={1 - i * 0.015} />
      ))}
      <line x1="20" y1="220" x2="180" y2="220" />
    </svg>
  )
}
