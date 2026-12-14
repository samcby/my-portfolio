// Concept sketches for projects that do not yet have report images.
export default function ProjectDiagram({ memory }) {
  const nodes = memory ? ["CPU", "PIM", "Memory"] : ["Fetch", "Decode", "Execute", "Memory", "Writeback"];
  const step = memory ? 114 : 73;
  const width = memory ? 88 : 62;
  return (
    <svg viewBox="0 0 400 184" aria-hidden="true" className="accent h-full w-full bg-[var(--surface-bg)]">
      <g transform="translate(200 92)" textAnchor="middle" fontFamily="var(--mono)" fontSize="10.5" fill="currentColor">
        <text y="-50" fontSize="12" letterSpacing="1.8">{memory ? "NEAR-DATA PROCESSING" : "RV32IM PIPELINE"}</text>
        {nodes.map((name, i) => (
          <g key={name} transform={`translate(${step * (i - (nodes.length - 1) / 2)} 0)`}>
            {i > 0 && <path d={`M${-step + width / 2} 0H${-width / 2}`} stroke="currentColor" />}
            <rect x={-width / 2} y="-18" width={width} height="36" rx="4" fillOpacity=".08" stroke="currentColor" />
            <text y="4" fill="var(--text-primary)">{name}</text>
            <path d="M0 18v18" stroke="currentColor" strokeDasharray="3 3" />
          </g>
        ))}
        <path d={memory ? "M-114 36h228" : "M-146 36h292"} stroke="currentColor" />
        <text y="56">{memory ? "Sparse accumulation" : "Pipeline freeze control"}</text>
      </g>
    </svg>
  );
}
