/** A small looping pass between three players. Pure CSS, off under reduced motion. */
export default function FootballAnim() {
  return (
    <div aria-hidden="true" className="football-anim relative h-28 w-full overflow-hidden rounded-xl border border-line bg-[#173a22]/70">
      <svg viewBox="0 0 600 112" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <g stroke="rgba(255,255,255,.35)" strokeWidth="2" fill="none">
          <rect x="8" y="8" width="584" height="96" rx="4" />
          <path d="M300 8 V104" />
          <circle cx="300" cy="56" r="22" />
        </g>
        {[100, 300, 500].map((x, i) => (
          <g key={x} className={`fb-player fb-p${i}`}>
            <circle cx={x} cy="40" r="9" fill="#f2c9a5" />
            <rect x={x - 9} y="49" width="18" height="26" rx="6" fill={["#e0452a", "#2a4fd6", "#f0c53a"][i]} />
            <rect x={x - 8} y="74" width="6" height="18" rx="3" fill="#222" />
            <rect x={x + 2} y="74" width="6" height="18" rx="3" fill="#222" />
          </g>
        ))}
      </svg>
      <span className="fb-ball" />
    </div>
  );
}
