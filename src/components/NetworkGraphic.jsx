const outerNodes = [
  [30, 40],
  [100, 20],
  [170, 36],
  [176, 150],
  [40, 164],
];

export default function NetworkGraphic() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <g
        fill="none"
        stroke="rgba(168, 220, 217, 0.22)"
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {outerNodes.map(([x, y], i) => (
          <line key={i} x1="100" y1="100" x2={x} y2={y} />
        ))}
        <polygon points="30,40 100,20 170,36 176,150 40,164" />
      </g>

      {outerNodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="rgba(168, 220, 217, 0.18)" />
      ))}

      <circle cx="100" cy="100" r="10" fill="#EFE8DC" />
    </svg>
  );
}