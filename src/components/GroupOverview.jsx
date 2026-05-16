import { useState } from "react";
import { STEPS, TERMS } from "../data/initialData";

function termAvg(sessions, stepIdx) {
  if (!sessions.length) return null;
  const vals = sessions.map(s => s.scores[stepIdx]).filter(v => v > 0);
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
}

const AVATAR_COLORS = ["#38B6D8","#E05FA0","#3BAA8C","#F5C842","#2E4BAD","#38B6D8","#E05FA0","#3BAA8C","#F5C842","#2E4BAD"];

export default function GroupOverview({ data, onSelectPupil }) {
  const [selectedTerm, setSelectedTerm] = useState("All terms");
  const { pupils, sessions, baselines } = data;

  const filterSessions = (pupil) => {
    const s = sessions.filter(s => s.pupil === pupil && s.attended);
    return selectedTerm === "All terms" ? s : s.filter(s => s.term === selectedTerm);
  };

  const usedTerms = [...new Set(sessions.map(s => s.term))];

  return (
    <div className="view-container">
      <div className="view-header">
        <div>
          <h1 className="view-title">Group overview</h1>
          <p className="view-sub">All pupils · average score per step</p>
        </div>
        <select className="form-input" style={{ width: "auto" }} value={selectedTerm} onChange={e => setSelectedTerm(e.target.value)}>
          <option value="All terms">All terms</option>
          {usedTerms.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div className="group-table-wrap">
        <table className="group-table">
          <thead>
            <tr>
              <th className="gt-pupil">Pupil</th>
              {STEPS.map(s => (
                <th key={s.name} style={{ color: s.color }}>{s.short}</th>
              ))}
              <th>Avg</th>
              <th>Base</th>
              <th>Δ</th>
            </tr>
          </thead>
          <tbody>
            {pupils.map((pupil, idx) => {
              const ps = filterSessions(pupil);
              const baseline = baselines[pupil] || [2,2,2,2,2,2,2,2];
              const stepAvgs = STEPS.map((_, i) => termAvg(ps, i));
              const overallAvg = stepAvgs.every(v => v !== null)
                ? (stepAvgs.reduce((a, b) => a + b, 0) / 8).toFixed(1)
                : "—";
              const baseAvg = (baseline.reduce((a,b)=>a+b,0)/8).toFixed(1);
              const delta = overallAvg !== "—" ? (parseFloat(overallAvg) - parseFloat(baseAvg)).toFixed(1) : null;

              return (
                <tr key={pupil} className="gt-row" onClick={() => onSelectPupil(pupil)}>
                  <td className="gt-pupil-cell">
                    <div className="mini-avatar" style={{ background: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}>
                      {pupil.slice(0,2).toUpperCase()}
                    </div>
                    <span className="gt-name">{pupil}</span>
                  </td>
                  {STEPS.map((s, i) => {
                    const val = stepAvgs[i];
                    const bv = baseline[i];
                    const diff = val !== null ? Math.round(val) - bv : null;
                    const bg = val === null ? "transparent"
                      : Math.round(val) === 3 ? s.color + "22"
                      : Math.round(val) === 1 ? "#FFF3CD"
                      : "transparent";
                    return (
                      <td key={s.name} style={{ background: bg }}>
                        {val !== null ? (
                          <span style={{ fontWeight: 700, color: s.color }}>{Math.round(val)}</span>
                        ) : (
                          <span style={{ color: "#ccc" }}>—</span>
                        )}
                      </td>
                    );
                  })}
                  <td><strong style={{ color: "#38B6D8" }}>{overallAvg}</strong></td>
                  <td style={{ color: "#999" }}>{baseAvg}</td>
                  <td>
                    {delta !== null ? (
                      <span style={{ fontWeight: 700, color: parseFloat(delta) >= 0 ? "#3BAA8C" : "#E05FA0" }}>
                        {parseFloat(delta) >= 0 ? "+" : ""}{delta}
                      </span>
                    ) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="score-key" style={{ marginTop: 12 }}>
        <span className="key-item">🌱 1 Emerging</span>
        <span className="key-item">🌿 2 Developing</span>
        <span className="key-item">🌸 3 Thriving · highlighted green</span>
        <span className="key-item" style={{ color: "#B08020" }}>⚑ 1 needs attention · highlighted amber</span>
      </div>
    </div>
  );
}
