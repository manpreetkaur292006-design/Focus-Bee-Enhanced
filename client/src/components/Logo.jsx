// Transparent SVG bee, so it looks right in both light and dark mode.
// Pass flap to make the wings beat (used for the bees in the hero).
export default function Logo({ size = 40, className = "", flap = false }) {
  return (
    <svg
      className={`${className} ${flap ? "bee-flap" : ""}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="FocusBee"
    >
      <defs>
        <clipPath id="bee-body">
          <ellipse cx="30" cy="40" rx="19" ry="13" />
        </clipPath>
      </defs>
      <g className="wing">
        <ellipse cx="25" cy="22" rx="9" ry="14" transform="rotate(-25 25 22)" fill="#cfe8ff" fillOpacity="0.85" stroke="#6b8fb3" strokeWidth="2" />
      </g>
      <g className="wing wing-2">
        <ellipse cx="38" cy="20" rx="9" ry="14" transform="rotate(15 38 20)" fill="#cfe8ff" fillOpacity="0.85" stroke="#6b8fb3" strokeWidth="2" />
      </g>
      <ellipse cx="30" cy="40" rx="19" ry="13" fill="#F5B301" />
      <g clipPath="url(#bee-body)" fill="#2A1D0B">
        <rect x="22" y="25" width="5" height="30" />
        <rect x="32" y="25" width="5" height="30" />
      </g>
      <path d="M11 40 L4 38 L4 42 Z" fill="#2A1D0B" />
      <circle cx="50" cy="38" r="9" fill="#2A1D0B" />
      <circle cx="53" cy="36" r="2.2" fill="#fff" />
      <path d="M52 30 Q55 24 60 24" stroke="#2A1D0B" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M48 30 Q48 24 52 21" stroke="#2A1D0B" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
