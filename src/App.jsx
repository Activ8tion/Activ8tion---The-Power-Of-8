import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import PupilsView from "./components/PupilsView";
import LogSession from "./components/LogSession";
import Dashboard from "./components/Dashboard";
import GroupOverview from "./components/GroupOverview";
import { loadData, saveData } from "./data/storage";
import { INITIAL_DATA } from "./data/initialData";

export default function App() {
  const [view, setView] = useState("pupils");
  const [data, setData] = useState(null);
  const [selectedPupil, setSelectedPupil] = useState(null);

  useEffect(() => {
    const stored = loadData();
    setData(stored || INITIAL_DATA);
  }, []);

  const updateData = (newData) => {
    setData(newData);
    saveData(newData);
  };

  const addSession = (session) => {
    const updated = {
      ...data,
      sessions: [...data.sessions, { ...session, id: Date.now() }],
    };
    updateData(updated);
    setView("pupils");
  };

  const updateBaseline = (pupilName, scores) => {
    const updated = {
      ...data,
      baselines: { ...data.baselines, [pupilName]: scores },
    };
    updateData(updated);
  };

  const addPupil = (name) => {
    if (!data.pupils.includes(name)) {
      const updated = {
        ...data,
        pupils: [...data.pupils, name],
        baselines: {
          ...data.baselines,
          [name]: [2, 2, 2, 2, 2, 2, 2, 2],
        },
      };
      updateData(updated);
    }
  };

  if (!data) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "#f8f8f8" }}>
      <div style={{ color: "#1A3A6B", fontFamily: "DM Sans, sans-serif", fontSize: 16 }}>Loading...</div>
    </div>
  );

  return (
    <div className="app-shell">
      <Nav view={view} setView={setView} />
      <main className="main-content">
        {view === "pupils" && (
          <PupilsView
            data={data}
            onSelectPupil={(p) => { setSelectedPupil(p); setView("dashboard"); }}
            onLogSession={() => setView("log")}
          />
        )}
        {view === "log" && (
          <LogSession
            data={data}
            onSave={addSession}
            onCancel={() => setView("pupils")}
            onAddPupil={addPupil}
          />
        )}
        {view === "dashboard" && (
          <Dashboard
            data={data}
            pupil={selectedPupil}
            onBack={() => setView("pupils")}
            onUpdateBaseline={updateBaseline}
          />
        )}
        {view === "group" && (
          <GroupOverview data={data} onSelectPupil={(p) => { setSelectedPupil(p); setView("dashboard"); }} />
        )}
      </main>
    </div>
  );
}
