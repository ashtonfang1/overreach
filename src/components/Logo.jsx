export default function Logo({ size = 38 }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label="Overreach mark: a low teal bar, a tall coral bar, and a dashed line pointing up"
    >
      <rect width="40" height="40" rx="10" fill="#1f1c16" />
      <rect x="8" y="24" width="11" height="7" rx="2" fill="#2b8a7e" />
      <rect x="21" y="16" width="11" height="15" rx="2" fill="#e4573a" />
      <path d="M10 18 L29 9" stroke="#f5efe2" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="2.5 4" />
      <circle cx="29" cy="9" r="2.4" fill="#f1c453" />
    </svg>
  );
}
