function baseProps(size) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false
  };
}

export function ArrowRight({ size = 18 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check({ size = 18 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

export function Copy({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <rect x="9" y="9" width="10" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 012-2h8" />
    </svg>
  );
}

export function Download({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 4v11" />
      <path d="M7.5 10.5L12 15l4.5-4.5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function Clock({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function Lock({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8 10.5V8a4 4 0 018 0v2.5" />
    </svg>
  );
}

export function Info({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5" />
      <path d="M12 7.6v.2" />
    </svg>
  );
}

export function AlertTriangle({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 4l9 16H3L12 4z" />
      <path d="M12 10v4.5" />
      <path d="M12 17.2v.2" />
    </svg>
  );
}

export function Spark({ size = 16 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z" />
    </svg>
  );
}

export function Trash({ size = 15 }) {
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

export function Reset({ size = 15 }) {
  return (
    <svg {...baseProps(size)}>
      <path d="M4.5 12a7.5 7.5 0 101.9-5" />
      <path d="M4 4.5V9h4.5" />
    </svg>
  );
}
