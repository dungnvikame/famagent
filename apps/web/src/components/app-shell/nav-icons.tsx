// Material Symbols Rounded-style stroke icons (24px grid, 1.9 stroke) for main navigation.
type IconProps = { size?: number };
const base = (size = 24) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
});

export const IconHome = ({ size }: IconProps) => (
  <svg {...base(size)}>
    <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H14.5v-5.5h-5v5.5H5.5A1.5 1.5 0 0 1 4 19v-8.5Z" />
  </svg>
);

export const IconMoney = ({ size }: IconProps) => (
  <svg {...base(size)}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3 10h18" />
    <path d="M7.5 14.5h3.5" />
  </svg>
);

export const IconFamily = ({ size }: IconProps) => (
  <svg {...base(size)}>
    <circle cx="9" cy="8" r="3.2" />
    <circle cx="16.8" cy="9.5" r="2.3" />
    <path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
    <path d="M15 15c2.2.3 4.5 1.8 5.2 4.5" />
  </svg>
);
