type LogoProps = {
  size?: number;
};

export default function Logo({ size = 40 }: LogoProps) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label="Overreach mark: three rising bars with the last bar crossing a dashed line"
    >
      <rect width="40" height="40" rx="12" fill="var(--accent)" />
      <rect x="8" y="25" width="6" height="8" rx="2" fill="var(--accent-ink)" />
      <rect x="17" y="20" width="6" height="13" rx="2" fill="var(--accent-ink)" />
      <rect x="26" y="8" width="6" height="25" rx="2" fill="var(--accent-ink)" />
      <path d="M6 17 H34" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M6 17 H34"
        stroke="var(--accent-ink)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray="2.5 3.5"
      />
    </svg>
  );
}
