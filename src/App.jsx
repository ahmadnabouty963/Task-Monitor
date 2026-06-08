import { useEffect, useState } from "react";
import TaskCard from "./taskCard/TaskCard";
import "./App.css";

function App() {
  const [aufgaben, setAufgaben] = useState([
    { id: 1, title: "React Learning", status: "offen", priority: "hoch" },
    {
      id: 2,
      title: "HTML und CSS Learning",
      status: "in Bearbeitung",
      priority: "hoch",
    },
    {
      id: 3,
      title: "JavaScript Learning",
      status: "erledigt",
      priority: "hoch",
    },
  ]);

  const [sekunden, setSekunden] = useState(0);
  const [zeigeListe, setZeigeListe] = useState(true);

  // State für die Fensterbreite
  const [breite, setBreite] = useState(window.innerWidth);

  // 1. useEffect: Timer
  useEffect(() => {
    const intervalId = setInterval(() => {
      setSekunden((prevSekunden) => prevSekunden + 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  // 2. useEffect: Fensterbreite-Event-Listener
  useEffect(() => {
    const handleResize = () => {
      setBreite(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleStatus = (id) => {
    setAufgaben(
      aufgaben.map((aufgabe) => {
        if (aufgabe.id === id) {
          let nextStatus;
          if (aufgabe.status === "offen") nextStatus = "in Bearbeitung";
          else if (aufgabe.status === "in Bearbeitung") nextStatus = "erledigt";
          else nextStatus = "offen";

          return { ...aufgabe, status: nextStatus };
        }
        return aufgabe;
      }),
    );
  };

  return (
    <>
      <h1>
        {" "}
        MIT DIESER AUFGABE WURDE AI BENUTZT MEINE SCHÄTZUNG : ZUR 30 % WURDE AI
        BENUTZT !
      </h1>
      <div className="app-container">
        <h1>Task Monitor</h1>

        {/* Info-Bereich für Timer und Breite */}
        <div className="session-timer">
          <p>
            ⏱️ Aktive Sitzungszeit: <strong>{sekunden} Sekunden</strong>
          </p>
          <p>
            📐 Fensterbreite: <strong>{breite}px</strong>
          </p>
        </div>

        <button
          className="toggle-list-btn"
          onClick={() => setZeigeListe(!zeigeListe)}
        >
          {zeigeListe ? "Aufgaben ausblenden" : "Aufgaben einblenden"}
        </button>

        {/* Bedingtes Rendern */}
        {zeigeListe && (
          <div className="task-list">
            {aufgaben.map((aufgabe) => (
              <TaskCard
                key={aufgabe.id}
                title={aufgabe.title}
                status={aufgabe.status}
                priority={aufgabe.priority}
                onToggleStatus={() => toggleStatus(aufgabe.id)}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
