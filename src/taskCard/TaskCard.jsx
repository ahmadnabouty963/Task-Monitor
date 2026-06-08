import React from "react";
import styles from "./TaskCard.module.css";

function TaskCard({ title, status, priority, onToggleStatus }) {
  let statusClass = styles.statusOffen;
  if (status === "in Bearbeitung") {
    statusClass = styles.statusProgress;
  } else if (status === "erledigt") {
    statusClass = styles.statusDone;
  }

  const priorityClass =
    priority === "hoch" ? styles.priorityHigh : styles.priorityNormal;

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.info}>
        <p>
          Status:{" "}
          <span className={`${styles.statusBadge} ${statusClass}`}>
            {status}
          </span>
        </p>
        <p>
          Priorität:{" "}
          <span className={`${styles.priorityBadge} ${priorityClass}`}>
            {priority}
          </span>
        </p>
      </div>
      {/* Button, um den Status zu wechseln */}
      <button className={styles.toggleBtn} onClick={onToggleStatus}>
        Status ändern
      </button>
    </div>
  );
}

export default TaskCard;
