export default function Brand() {
  return <span className="brand">
    <svg viewBox="0 0 40 40" aria-hidden="true" className="brand-mark" fill="none">
      <path d="M5 10.5 20 3l15 7.5-15 7.7L5 10.5Z" fill="currentColor"/>
      <path d="m5 17.5 15 7.7 15-7.7v6L20 31.2 5 23.5v-6Z" fill="currentColor"/>
      <path d="m5 28 15 7.5L35 28v4.5L20 40 5 32.5V28Z" fill="currentColor" opacity=".7"/>
    </svg>
    <span>Skillora<span className="brand-dot">.</span></span>
  </span>
}
