import { useState } from "react";
import { STEPS, TERMS, TIER_EMOJI } from "../data/initialData";
import DotPlot from "./DotPlot";

function getInitials(name) {
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

function avgArr(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function termAvgScores(sessions) {
  if (!sessions.length) return null;
  const avg = STEPS.map((_, i) => {
    const vals = sessions.map(s => s.scores[i]).filter(v => v > 0);
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
  });
  return avg.map(v => Math.round(v));
}

const AVATAR_COLORS = ["#38B6D8", "#E05FA0", "#3BAA8C", "#F5C842", "#2E4BAD", "#38B6D8", "#E05FA0", "#3BAA8C", "#F5C842", "#2E4BAD"];

export default function Dashboard({ data, pupil, onBack, onUpdateBaseline }) {
  const { sessions, baselines, pupils } = data;
  const [selectedTerm, setSelectedTerm] = useState("All terms");
  const [editingBaseline, setEditingBaseline] = useState(false);
  const [draftBaseline, setDraftBaseline] = useState(baselines[pupil] || [2,2,2,2,2,2,2,2]);

  const idx = pupils.indexOf(pupil);
  const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];
  const baseline = baselines[pupil] || [2,2,2,2,2,2,2,2];

  const allPupilSessions = sessions.filter(s => s.pupil === pupil && s.attended);
  const termSessions = selectedTerm === "All terms"
    ? allPupilSessions
    : allPupilSessions.filter(s => s.term === selectedTerm);

  const usedTerms = [...new Set(allPupilSessions.map(s => s.term))];
  const currentScores = termAvgScores(termSessions) || baseline;

  const baselineAvg = avgArr(baseline).toFixed(1);
  const currentAvg = avgArr(currentScores).toFixed(1);
  const delta = (parseFloat(currentAvg) - parseFloat(baselineAvg)).toFixed(1);
  const thrivingCount = currentScores.filter(v => v === 3).length;
  const attendance = allPupilSessions.length;

  const saveBaseline = () => {
    onUpdateBaseline(pupil, draftBaseline);
    setEditingBaseline(false);
  };

  const recentSessions = [...termSessions].reverse().slice(0, 5);

  return (
    <div className="view-container">
      <div className="view-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
          <div className="pupil-avatar lg" style={{ background: avatarColor }}>{getInitials(pupil)}</div>
          <div>
            <h1 className="view-title" style={{ marginBottom: 0 }}>{pupil}</h1>
            <p className="view-sub">Power of 8 progress dashboard</p>
          </div>
        </div>
        <select className="form-input" style={{ width: "auto" }} value={selectedTerm} onChange={e => setSelectedTerm(e.target.value)}>
          <option value="All terms">All terms</option>
          {usedTerms.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      {/* Stat cards */}
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">Sessions</div>
          <div className="stat-value" style={{ color: "#1A3A6B" }}>{attendance}</div>
          <div className="stat-sub">{termSessions.length} this view</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Current avg</div>
          <div className="stat-value" style={{ color: "#38B6D8" }}>{currentAvg}</div>
          <div className="stat-sub" style={{ color: parseFloat(delta) >= 0 ? "#3BAA8C" : "#E05FA0" }}>
            {parseFloat(delta) >= 0 ? "↑" : "↓"} {Math.abs(delta)} from baseline
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Steps thriving</div>
          <div className="stat-value" style={{ color: "#3BAA8C" }}>{thrivingCount}/8</div>
          <div className="stat-sub">🌸 at level 3</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Baseline avg</div>
          <div className="stat-value" style={{ color: "#F5C842" }}>{baselineAvg}</div>
          <div className="stat-sub">
            <button className="inline-btn" onClick={() => setEditingBaseline(true)}>Edit baseline</button>
          </div>
        </div>
      </div>

      {/* Baseline editor */}
      {editingBaseline && (
        <div className="form-card">
          <div className="form-section-label">Edit baseline scores</div>
          <div className="steps-grid">
            {STEPS.map((s, i) => (
              <div key={s.name} className="step-entry" style={{ borderLeft: `3px solid ${s.color}` }}>
                <div className="step-entry-name" style={{ color: s.color }}>{s.name}</div>
                <div className="step-btns">
                  {[1,2,3].map(val => (
                    <button key={val}
                      className={`score-btn ${draftBaseline[i] === val ? "selected" : ""}`}
                      style={draftBaseline[i] === val ? { background: s.color, color: "#fff", borderColor: s.color } : {}}
                      onClick={() => { const d=[...draftBaseline]; d[i]=val; setDraftBaseline(d); }}>
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="form-actions" style={{ marginTop: 12 }}>
            <button className="btn-ghost" onClick={() => setEditingBaseline(false)}>Cancel</button>
            <button className="btn-primary" onClick={saveBaseline}>Save baseline</button>
          </div>
        </div>
      )}

      {/* Dot plot */}
      <div className="dashboard-card">
        <div className="card-header">
          <span className="card-title">Baseline vs current — all 8 steps</span>
          <span className="card-sub">{selectedTerm}</span>
        </div>
        {termSessions.length > 0 ? (
          <DotPlot baseline={baseline} current={currentScores} />
        ) : (
          <div className="empty-state">No sessions recorded for this term yet.</div>
        )}
      </div>

      {/* Recent sessions */}
      {recentSessions.length > 0 && (
        <div className="dashboard-card">
          <div className="card-header">
            <span className="card-title">Recent sessions</span>
          </div>
          <table className="session-table">
            <thead>
              <tr>
                <th>Date</th>
                {STEPS.map(s => <th key={s.name} style={{ color: s.color }}>{s.short}</th>)}
                <th>Avg</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {recentSessions.map(sess => {
                const avg = (sess.scores.reduce((a,b)=>a+b,0)/8).toFixed(1);
                return (
                  <tr key={sess.id}>
                    <td>{new Date(sess.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</td>
                    {sess.scores.map((sc, i) => (
                      <td key={i}>
                        <span className="table-pip" style={{ background: STEPS[i].color + "22", color: STEPS[i].color }}>{sc}</span>
                      </td>
                    ))}
                    <td><strong>{avg}</strong></td>
                    <td className="notes-cell">{sess.staffComment || "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
