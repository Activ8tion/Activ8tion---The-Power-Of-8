import { STEPS, TIER_EMOJI } from "../data/initialData";

function avgScores(sessions) {
  if (!sessions.length) return null;
  return sessions[sessions.length - 1].scores;
}

function getInitials(name) {
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

function getTrend(sessions, baseline) {
  if (!sessions.length) return null;
  const latest = sessions[sessions.length - 1].scores;
  const avg = latest.reduce((a, b) => a + b, 0) / 8;
  const base = baseline.reduce((a, b) => a + b, 0) / 8;
  return (avg - base).toFixed(1);
}

const AVATAR_COLORS = [
  "#38B6D8", "#E05FA0", "#3BAA8C", "#F5C842",
  "#2E4BAD", "#38B6D8", "#E05FA0", "#3BAA8C",
  "#F5C842", "#2E4BAD",
];

export default function PupilsView({ data, onSelectPupil, onLogSession }) {
  const { pupils, sessions, baselines } = data;

  return (
    <div className="view-container">
      <div className="view-header">
        <div>
          <h1 className="view-title">All pupils</h1>
          <p className="view-sub">{pupils.length} pupils · Summer 1</p>
        </div>
        <button className="btn-primary" onClick={onLogSession}>
          + Log session
        </button>
      </div>

      {pupils.length === 0 && (
        <div className="empty-state-card">
          <div className="empty-icon">👥</div>
          <div className="empty-title">No pupils yet</div>
          <div className="empty-sub">Log your first session to get started — you can add a new pupil from the Log Session screen.</div>
          <button className="btn-primary" style={{ marginTop: 16 }} onClick={onLogSession}>+ Log first session</button>
        </div>
      )}

      {pupils.length > 0 && (
      <div className="step-header-row">
        <div className="ph-name" />
        {STEPS.map(s => (
          <div key={s.name} className="ph-step" style={{ color: s.color }} title={s.name}>
            {s.short}
          </div>
        ))}
        <div className="ph-trend">Trend</div>
      </div>
      )}

      <div className="pupils-list">
        {pupils.map((pupil, idx) => {
          const pupilSessions = sessions.filter(s => s.pupil === pupil && s.attended);
          const latest = pupilSessions.length ? pupilSessions[pupilSessions.length - 1].scores : null;
          const baseline = baselines[pupil] || [2,2,2,2,2,2,2,2];
          const trend = getTrend(pupilSessions, baseline);
          const sessionCount = pupilSessions.length;

          return (
            <button key={pupil} className="pupil-row" onClick={() => onSelectPupil(pupil)}>
              <div className="pupil-avatar" style={{ background: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}>
                {getInitials(pupil)}
              </div>
              <div className="pupil-info">
                <div className="pupil-name">{pupil}</div>
                <div className="pupil-meta">{sessionCount} session{sessionCount !== 1 ? "s" : ""}</div>
              </div>
              {STEPS.map((s, i) => {
                const score = latest ? latest[i] : null;
                return (
                  <div key={s.name} className="pupil-score-cell">
                    {score ? (
                      <div className="score-pip" style={{ background: s.color + "22", color: s.color, border: `1.5px solid ${s.color}` }}>
                        {score}
                      </div>
                    ) : (
                      <div className="score-pip empty">—</div>
                    )}
                  </div>
                );
              })}
              <div className="pupil-trend">
                {trend !== null ? (
                  <span className={`trend-badge ${parseFloat(trend) > 0 ? "pos" : parseFloat(trend) < 0 ? "neg" : "neu"}`}>
                    {parseFloat(trend) > 0 ? "↑" : parseFloat(trend) < 0 ? "↓" : "→"} {Math.abs(trend)}
                  </span>
                ) : (
                  <span className="trend-badge neu">No data</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {pupils.length > 0 && (
        <div className="score-key">
          <span className="key-item">🌱 1 Emerging</span>
          <span className="key-item">🌿 2 Developing</span>
          <span className="key-item">🌸 3 Thriving</span>
        </div>
      )}
    </div>
  );
}
