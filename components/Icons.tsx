import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </Svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 12H5" />
      <path d="M11 18l-6-6 6-6" />
    </Svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </Svg>
  );
}

export function Close(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

export function Grip(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </Svg>
  );
}

export function Check(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12.5l5 5L20 6.5" />
    </Svg>
  );
}

export function PuzzleGlyph(props: IconProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 12h24a14 14 0 1 1 28 0h24v24a14 14 0 1 0 0 28v24H64a14 14 0 1 1-28 0H12V64a14 14 0 1 0 0-28V12Z" />
    </svg>
  );
}

const industryPaths: Record<string, React.ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  heart: <path d="M12 20s-8-4.6-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.4-8 10-8 10Z" />,
  users: (
    <>
      <circle cx="9" cy="9" r="3.2" />
      <path d="M3 20c0-3.3 2.7-5.4 6-5.4S15 16.7 15 20" />
      <path d="M16 5.4A3.2 3.2 0 0 1 16 12" />
      <path d="M17.5 14.9c2.1.6 3.5 2.3 3.5 5.1" />
    </>
  ),
  device: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 5.5h3" />
      <path d="M11 18.5h2" />
    </>
  ),
  signal: (
    <>
      <path d="M4 20V13" />
      <path d="M10 20V9" />
      <path d="M16 20V5" />
      <path d="M22 20V2" />
    </>
  ),
  bag: (
    <>
      <path d="M4 8h16l-1.2 12H5.2L4 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
};

export function IndustryIcon({ name, ...props }: IconProps & { name: string }) {
  return (
    <Svg width={40} height={40} strokeWidth={1.2} {...props}>
      {industryPaths[name] ?? industryPaths.grid}
    </Svg>
  );
}

export function IconX(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 4l16 16M20 4L4 20" strokeWidth={1.4} />
    </Svg>
  );
}

export function IconInstagram(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function IconLinkedIn(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M7.5 10.5V17" />
      <path d="M7.5 7.6v.1" />
      <path d="M11.5 17v-3.6a2.1 2.1 0 0 1 4.2 0V17" />
    </Svg>
  );
}

export function IconDribbble(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M4 9.5c5 1.3 10.5.2 14.4-2.6" />
      <path d="M8 20c1.8-5.2 5.5-8.8 11.6-9.2" />
      <path d="M9.5 3.8C13 7 15.3 11.4 16.4 19" />
    </Svg>
  );
}
