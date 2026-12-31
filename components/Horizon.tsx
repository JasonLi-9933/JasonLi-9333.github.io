/**
 * Sunset-over-water motifs shared across the site:
 * - SectionDivider: peach line, sun, teal water line between sections
 * - SunLines: teal reflection lines (under the hero avatar)
 * - FooterSunset: wide half-sun on the horizon for the page ending
 */

export function SectionDivider() {
  return (
    <div className="divider" aria-hidden="true">
      <span className="divider-line peach" />
      <span className="divider-sun" />
      <span className="divider-line teal" />
    </div>
  );
}

export function SunLines() {
  return (
    <svg
      className="hero-lines"
      width="240"
      height="56"
      viewBox="0 0 240 56"
      aria-hidden="true"
    >
      <g fill="#6FB7B7">
        <rect x="30" y="4" width="180" height="4" rx="2" opacity="0.5" />
        <rect x="60" y="18" width="120" height="4" rx="2" opacity="0.38" />
        <rect x="85" y="32" width="70" height="4" rx="2" opacity="0.26" />
        <rect x="103" y="46" width="34" height="4" rx="2" opacity="0.16" />
      </g>
    </svg>
  );
}

export function FooterSunset() {
  return (
    <svg width="340" height="84" viewBox="0 0 340 84" aria-hidden="true">
      <defs>
        <linearGradient id="footerSun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFC59E" />
          <stop offset="100%" stopColor="#FF7E6B" />
        </linearGradient>
      </defs>
      <path d="M130 44 a40 40 0 0 1 80 0 z" fill="url(#footerSun)" />
      <g fill="#6FB7B7">
        <rect x="20" y="44" width="300" height="4" rx="2" opacity="0.45" />
        <rect x="80" y="58" width="180" height="4" rx="2" opacity="0.3" />
        <rect x="125" y="72" width="90" height="4" rx="2" opacity="0.18" />
      </g>
    </svg>
  );
}
