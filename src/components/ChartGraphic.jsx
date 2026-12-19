export default function ChartGraphic() {
  return (
    <svg
      viewBox="0 0 200 200"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      style={{ display: "block", overflow: "visible" }}
    >
      {/* Axis */}
      <path
        d="M10 10V190H198"
        stroke="rgba(243, 238, 229, 0.25)"
        strokeWidth="0.38"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Grid lines */}
      <path
        d="M10 150H198M10 110H198M10 70H198M10 30H198"
        stroke="rgba(243, 238, 229, 0.18)"
        strokeWidth="0.38"
        fill="none"
        strokeLinecap="round"
      />

      {/* Trend line */}
      <path
        d="M10 168C50 162 62 130 92 122C120 114 126 86 150 62C168 44 184 28 198 20"
        stroke="#EFE8DC"
        strokeWidth="0.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* End dot in accent color */}
      <circle cx="198" cy="20" r="5" fill="#D8531E" />
    </svg>
  );
}
