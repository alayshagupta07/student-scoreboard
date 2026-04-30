import { useState } from "react";
import "./AddStudentForm.css";

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = () => {
    if (!name.trim()) {
      setError("⚠ NAME FIELD CANNOT BE EMPTY");
      return;
    }
    if (score === "" || isNaN(score)) {
      setError("⚠ ENTER A VALID SCORE (0–100)");
      return;
    }
    const s = Number(score);
    if (s < 0 || s > 100) {
      setError("⚠ SCORE MUST BE BETWEEN 0 AND 100");
      return;
    }
    onAdd(name.trim(), s);
    setName("");
    setScore("");
    setError("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <section className="form-section">
      <div className="form-header-bar">
        <span className="form-title">◈ ENROLL NEW STUDENT</span>
        {success && <span className="success-msg">✓ STUDENT ADDED SUCCESSFULLY</span>}
      </div>

      <div className="form-body">
        <div className="form-group">
          <label className="form-label">STUDENT NAME</label>
          <input
            type="text"
            placeholder="Enter full name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">SCORE (0–100)</label>
          <input
            type="number"
            placeholder="0–100"
            min="0"
            max="100"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            onKeyDown={handleKeyDown}
            className="form-input score-field"
          />
        </div>

        <button onClick={handleSubmit} className="btn-enroll">
          <span className="btn-icon">+</span> ENROLL STUDENT
        </button>
      </div>

      {error && (
        <p className="error-msg">{error}</p>
      )}
    </section>
  );
}

export default AddStudentForm;