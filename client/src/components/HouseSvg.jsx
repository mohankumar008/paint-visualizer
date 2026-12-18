export default function HouseSvg({ colors }) {
  return (
    <svg
      viewBox="0 0 600 420"
      role="img"
      aria-label="House preview"
      className="house"
    >
      <rect width="600" height="420" fill="#cfe6ee" />
      <rect y="350" width="600" height="70" fill="#8fb36b" />

      <rect x="10" y="318" width="580" height="46" fill={colors.compound} />
      <rect x="120" y="180" width="360" height="150" fill={colors.walls} />
      <rect x="110" y="322" width="380" height="14" fill={colors.trim} />
      <polygon points="95,185 300,80 505,185" fill={colors.roof} />
      <rect x="272" y="235" width="56" height="95" rx="3" fill={colors.door} />
      <circle cx="318" cy="285" r="3" fill="#e8c76a" />

      <g fill="#9fcbe0" stroke="#fff" strokeWidth="6">
        <rect x="160" y="225" width="70" height="60" />
        <rect x="370" y="225" width="70" height="60" />
      </g>
    </svg>
  );
}
