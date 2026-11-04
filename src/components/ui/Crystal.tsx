// Faceted glass-crystal (isometric hexagonal prism) rendered as inline SVG.

type Props = {
  uid: string;
  size: number;
  rotate?: number;
  className?: string;
  glow?: number;
};

export default function Crystal({ uid, size, rotate = 0, className = '', glow = 0.5 }: Props) {
  const top = `${uid}-top`;
  const left = `${uid}-left`;
  const right = `${uid}-right`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      style={{
        transform: `rotate(${rotate}deg)`,
        filter: `drop-shadow(0 0 ${Math.round(size / 7)}px rgba(10,122,230,${glow}))`,
      }}
      aria-hidden
    >
      <defs>
        <linearGradient id={top} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bfe0ff" stopOpacity=".75" />
          <stop offset="1" stopColor="#0A7AE6" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id={left} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A7AE6" stopOpacity=".5" />
          <stop offset="1" stopColor="#055397" stopOpacity=".18" />
        </linearGradient>
        <linearGradient id={right} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#055397" stopOpacity=".6" />
          <stop offset="1" stopColor="#011530" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" stroke="rgba(150,208,255,.65)" strokeWidth="1.3">
        <polygon points="100,10 180,55 100,100 20,55" fill={`url(#${top})`} />
        <polygon points="20,55 100,100 100,190 20,145" fill={`url(#${left})`} />
        <polygon points="180,55 180,145 100,190 100,100" fill={`url(#${right})`} />
      </g>
      {/* specular highlights */}
      <polygon points="100,10 128,26 100,42 72,26" fill="#fff" opacity=".28" />
      <polygon points="26,60 52,75 52,112 26,97" fill="#fff" opacity=".1" />
      <path d="M100 100 L100 190" stroke="rgba(190,225,255,.45)" strokeWidth="1" />
    </svg>
  );
}
