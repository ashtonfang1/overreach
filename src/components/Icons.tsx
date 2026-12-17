type IconProps = {
  size?: number;
};

function baseProps(size: number) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false
  };
}

export function ArrowRight({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

export function Copy({ size = 16 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <rect x="9" y="9" width="10" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 012-2h8" />
    </svg>
  );
}

export function Download({ size = 16 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 4v11" />
      <path d="M7.5 10.5L12 15l4.5-4.5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function Clock({ size = 16 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function Lock({ size = 16 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8 10.5V8a4 4 0 018 0v2.5" />
    </svg>
  );
}

export function Info({ size = 16 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5" />
      <path d="M12 7.6v.2" />
    </svg>
  );
}

export function AlertTriangle({ size = 16 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 4l9 16H3L12 4z" />
      <path d="M12 10v4.5" />
      <path d="M12 17.2v.2" />
    </svg>
  );
}

export function Spark({ size = 16 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z" />
    </svg>
  );
}

export function Trash({ size = 15 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M4.5 7h15" />
      <path d="M9.5 7V4.5h5V7" />
      <path d="M6.5 7l.8 12.5h9.4L17.5 7" />
      <path d="M10 11v5" />
      <path d="M14 11v5" />
    </svg>
  );
}

export function SearchCheck({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L20 20" />
      <path d="M7.8 10.6l2 2 3.4-3.8" />
    </svg>
  );
}

export function BookOpen({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 6.5C10.3 5.2 7.9 4.7 4.5 5v12.5c3.4-.3 5.8.2 7.5 1.5 1.7-1.3 4.1-1.8 7.5-1.5V5c-3.4-.3-5.8.2-7.5 1.5z" />
      <path d="M12 6.5V19" />
    </svg>
  );
}

export function Gauge({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M4 17a8 8 0 1116 0" />
      <path d="M12 17l4.2-5" />
      <circle cx="12" cy="17" r="1.4" />
      <path d="M5.5 10.2l1.6 1" />
      <path d="M18.5 10.2l-1.6 1" />
    </svg>
  );
}

export function Palette({ size = 16 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 3.5a8.5 8.5 0 100 17c1.4 0 2.3-.9 2.3-2 0-.8-.4-1.3-.4-1.9 0-.8.7-1.4 1.6-1.4h1.6a3 3 0 003-3c0-4.7-3.7-8.7-8.1-8.7z" />
      <circle cx="8" cy="10" r="1" />
      <circle cx="11.5" cy="7.5" r="1" />
      <circle cx="15.5" cy="9.5" r="1" />
    </svg>
  );
}

export function Quote({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M5 11.5h5v5.5H5z" />
      <path d="M14 11.5h5v5.5h-5z" />
      <path d="M10 11.5V9a3 3 0 00-3-3" />
      <path d="M19 11.5V9a3 3 0 00-3-3" />
    </svg>
  );
}

export function Hash({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M9.5 4l-2 16" />
      <path d="M16.5 4l-2 16" />
      <path d="M4.5 9h16" />
      <path d="M3.5 15h16" />
    </svg>
  );
}

export function Users({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19.5c.4-3.2 2.6-5.2 5.5-5.2s5.1 2 5.5 5.2" />
      <circle cx="17" cy="9.5" r="2.4" />
      <path d="M16 14.5c2.4.2 4 1.9 4.4 4.5" />
    </svg>
  );
}

export function ScaleIcon({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 4v16" />
      <path d="M6 20h12" />
      <path d="M5 7h14" />
      <path d="M5 7l-2.5 6a3 3 0 005 0z" />
      <path d="M19 7l-2.5 6a3 3 0 005 0z" />
    </svg>
  );
}

export function FlaskIcon({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M9 4h6" />
      <path d="M10 4v5l-4.5 8.5A2 2 0 007.3 20.5h9.4a2 2 0 001.8-3L14 9V4" />
      <path d="M7.5 15h9" />
    </svg>
  );
}

export function LayersIcon({ size = 18 }: IconProps) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 4l8 4.5-8 4.5-8-4.5z" />
      <path d="M4 13l8 4.5 8-4.5" />
      <path d="M4 17l8 4 8-4" />
    </svg>
  );
}
