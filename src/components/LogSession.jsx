import { useState } from "react";
import { STEPS, TERMS } from "../data/initialData";

export default function LogSession({ data, onSave, onCancel, onAddPupil }) {
  const [pupil, setPupil] = useState(data.pupils[0] || "");
  const [newPupil, setNewPupil] = useState("");
  const [addingNew, setAddingNew] = useState(data.pupils.length === 0);
  const [term, setTerm] = useState("Summer 1");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [group, setGroup] = useState("");
  const [staff, setStaff] = useState("");
  const [attended, setAttended] = useState(true);
  const [scores, setScores] = useState([2, 2, 2, 2, 2, 2, 2, 2]);
  const [staffComment, setStaffComment] = useState("");
  const [pupilComment, setPupilComment] = useState("");

  const handleAddNewPupil = () => {
    const name = newPupil.trim();
    if (name && !data.pupils.includes(name)) {
      onAddPupil(name);
      setPupil(name);
      setNewPupil("");
      setAddingNew(false);
    }
  };

  const handleSubmit = () => {
    if (!pupil || !date) return;
    onSave({ pupil, term, date, group, staff, attended, scores, staffComment, pupilComment });
  };

  const setScore = (i, val) => {
    const s = [...scores];
    s[i] = val;
    setScores(s);
  };

  return (
    <div className="view-container">
      <div className="view-header">
        <div>
          <h1 className="view-title">Log a session</h1>
          <p className="view-sub">Record scores for one pupil</p>
        </div>
        <button className="btn-ghost" onClick={onCancel}>Cancel</button>
      </div>

      <div className="form-card">
        <div className="form-section-label">Session details</div>
        <div className="form-grid">
          <div className="form-field">
            <label>Pupil</label>
            {addingNew ? (
              <div style={{ display: "flex", gap: 6 }}>
                <input value={newPupil} onChange={e => setNewPupil(e.target.value)} placeholder="Full name" className="form-input" style={{ flex: 1 }} />
                <button className="btn-small" onClick={handleAddNewPupil}>Add</button>
                <button className="btn-small ghost" onClick={() => setAddingNew(false)}>✕</button>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 6 }}>
                <select value={pupil} onChange={e => setPupil(e.target.value)} className="form-input" style={{ flex: 1 }}>
                  {data.pupils.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <button className="btn-small ghost" onClick={() => setAddingNew(true)}>+ New</button>
              </div>
            )}
          </div>

          <div className="form-field">
            <label>Term</label>
            <select value={term} onChange={e => setTerm(e.target.value)} className="form-input">
              {TERMS.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="form-field">
            <label>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="form-input" />
          </div>

          <div className="form-field">
            <label>Group</label>
            <input value={group} onChange={e => setGroup(e.target.value)} placeholder="e.g. Medway A" className="form-input" />
          </div>

          <div className="form-field">
            <label>Staff</label>
            <input value={staff} onChange={e => setStaff(e.target.value)} placeholder="Name" className="form-input" />
          </div>

          <div className="form-field">
            <label>Attended?</label>
            <div className="toggle-row">
              <button className={`toggle-btn ${attended ? "active" : ""}`} onClick={() => setAttended(true)}>Yes</button>
              <button className={`toggle-btn ${!attended ? "active" : ""}`} onClick={() => setAttended(false)}>No</button>
            </div>
          </div>
        </div>
      </div>

      <div className="form-card">
        <div className="form-section-label">Power of 8 — rate each step</div>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <div key={s.name} className="step-entry" style={{ borderLeft: `3px solid ${s.color}` }}>
              <div className="step-entry-name" style={{ color: s.color }}>{s.name}</div>
              <div className="step-btns">
                {[1, 2, 3].map(val => (
                  <button
                    key={val}
                    className={`score-btn ${scores[i] === val ? "selected" : ""}`}
                    style={scores[i] === val ? { background: s.color, color: "#fff", borderColor: s.color } : {}}
                    onClick={() => setScore(i, val)}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <div className="step-tier-label" style={{ color: s.color + "99" }}>
                {["", "🌱 Emerging", "🌿 Developing", "🌸 Thriving"][scores[i]]}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-card">
        <div className="form-section-label">Notes</div>
        <div className="form-grid">
          <div className="form-field" style={{ gridColumn: "1/-1" }}>
            <label>Staff observation</label>
            <textarea value={staffComment} onChange={e => setStaffComment(e.target.value)} placeholder="What did you notice today?" className="form-textarea" rows={3} />
          </div>
          <div className="form-field" style={{ gridColumn: "1/-1" }}>
            <label>Pupil voice</label>
            <textarea value={pupilComment} onChange={e => setPupilComment(e.target.value)} placeholder="How did they describe it?" className="form-textarea" rows={2} />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button className="btn-ghost" onClick={onCancel}>Cancel</button>
        <button className="btn-primary" onClick={handleSubmit}>Save session</button>
      </div>
    </div>
  );
}
