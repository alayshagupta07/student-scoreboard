import { useState } from "react";
import "./StudentRow.css";

function StudentRow({ student, index, onUpdateScore, onRemove }) {
  const [inputScore, setInputScore] = useState(student.score);
  const [flash, setFlash] = useState(false);

  const isPassing = student.score >= 40;

  const handleUpdate = () => {
    if (inputScore === "" || isNaN(inputScore)) return;
    const clamped = Math.min(100, Math.max(0, Number(inputScore)));
    onUpdateScore(student.id, clamped);
    setInputScore(clamped);
    setFlash(true);
    setTimeout(() => setFlash(false), 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleUpdate();
  };

  const scorePercent = Math.min(100, Math.max(0, student.score));

  return (
    <tr className={`student-row ${flash ? "flash" : ""}`}>
      <td className="col-index">{String(index).padStart(2, "0")}</td>
      <td className="col-id">
        <span className="id-badge">STU-{String(student.id).slice(-4).padStart(4, "0")}</span>
      </td>
      <td className="col-name">{student.name}</td>
      <td className="col-score">
        <div className="score-display">
          <span className={`score-num ${isPassing ? "pass-color" : "fail-color"}`}>
            {student.score}
          </span>
          <div className="score-bar-bg">
            <div
              className={`score-bar-fill ${isPassing ? "bar-pass" : "bar-fail"}`}
              style={{ width: `${scorePercent}%` }}
            />
          </div>
        </div>
      </td>
      <td className="col-update">
        <div className="update-group">
          <input
            type="number"
            min="0"
            max="100"
            value={inputScore}
            onChange={(e) => setInputScore(e.target.value)}
            onKeyDown={handleKeyDown}
            className="score-input"
          />
          <button onClick={handleUpdate} className="btn-update">
            SET
          </button>
        </div>
      </td>
      <td className="col-status">
        <span className={`status-badge ${isPassing ? "badge-pass" : "badge-fail"}`}>
          {isPassing ? "✓ PASS" : "✗ FAIL"}
        </span>
      </td>
      <td className="col-action">
        <button onClick={() => onRemove(student.id)} className="btn-remove">
          DEL
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;