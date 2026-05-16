import { STEPS } from "../data/initialData";

export default function DotPlot({ baseline, current }) {
  const W = 460, ROW = 38, START_Y = 28, LW = 90, DOT_AREA = W - LW - 60, DOT_X = LW + 10;
  const H = START_Y + STEPS.length * ROW + 28;

  const xPos = (val) => DOT_X + ((val - 1) / 2) * DOT_AREA;

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: "block", overflow: "visible" }}>
      {/* Column header labels */}
      {[1, 2, 3].map(v => {
        const labels = ["1 · Emerging", "2 · Developing", "3 · Thriving"];
        const x = xPos(v);
        return (
          <g key={v}>
            <text x={x} y={14} textAnchor="middle" fontSize={9} fill="#999" fontFamily="DM Sans, sans-serif">{labels[v - 1]}</text>
            <line x1={x} y1={20} x2={x} y2={H - 14} stroke="#e0e0e0" strokeWidth={0.5} strokeDasharray="3 3" />
          </g>
        );
      })}

      {STEPS.map((s, i) => {
        const y = START_Y + i * ROW + ROW / 2;
        const bx = xPos(baseline[i]);
        const cx = xPos(current[i]);
        const delta = current[i] - baseline[i];
        const lineColor = delta > 0 ? "#3BAA8C" : delta < 0 ? "#E05FA0" : "#ccc";
        const deltaStr = delta > 0 ? `+${delta}` : delta < 0 ? `${delta}` : "=";

        return (
          <g key={s.name}>
            {/* Guide line */}
            <line x1={DOT_X} y1={y} x2={DOT_X + DOT_AREA} y2={y} stroke="#f0f0f0" strokeWidth={1} />

            {/* Step name */}
            <text x={LW - 4} y={y + 1} textAnchor="end" dominantBaseline="middle" fontSize={11} fontWeight={700} fill={s.color} fontFamily="DM Sans, sans-serif">
              {s.name}
            </text>

            {/* Connecting line baseline→current */}
            {baseline[i] !== current[i] && (
              <line x1={bx} y1={y} x2={cx} y2={y} stroke={lineColor} strokeWidth={2.5} strokeLinecap="round" />
            )}

            {/* Baseline dot — hollow */}
            <circle cx={bx} cy={y} r={9} fill="white" stroke={s.color} strokeWidth={2} opacity={0.5} />
            <text x={bx} y={y + 1} textAnchor="middle" dominantBaseline="middle" fontSize={9} fontWeight={700} fill={s.color} fontFamily="DM Sans, sans-serif" opacity={0.7}>
              {baseline[i]}
            </text>

            {/* Current dot — filled */}
            <circle cx={cx} cy={y} r={11} fill={s.color} />
            <text x={cx} y={y + 1} textAnchor="middle" dominantBaseline="middle" fontSize={11} fontWeight={700} fill="white" fontFamily="DM Sans, sans-serif">
              {current[i]}
            </text>

            {/* Delta label above connecting line midpoint */}
            {delta !== 0 && (
              <text x={(bx + cx) / 2} y={y - 14} textAnchor="middle" fontSize={9} fontWeight={700} fill={lineColor} fontFamily="DM Sans, sans-serif">
                {deltaStr}
              </text>
            )}
          </g>
        );
      })}

      {/* Legend */}
      <g transform={`translate(${DOT_X}, ${H - 10})`}>
        <circle cx={0} cy={0} r={5} fill="white" stroke="#888" strokeWidth={1.5} opacity={0.6} />
        <text x={8} y={1} dominantBaseline="middle" fontSize={9} fill="#999" fontFamily="DM Sans, sans-serif">Baseline</text>
        <circle cx={68} cy={0} r={6} fill="#38B6D8" />
        <text x={78} y={1} dominantBaseline="middle" fontSize={9} fill="#999" fontFamily="DM Sans, sans-serif">Current</text>
      </g>
    </svg>
  );
}
