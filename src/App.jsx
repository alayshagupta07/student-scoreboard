import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Alaysha Gupta", score: 99 },
  { id: 2, name: "Ridhi Goyal", score: 74 },
  { id: 3, name: "Suhani Verma", score: 86 },
  { id: 4, name: "Gargi Singh", score: 92 },
  { id: 5, name: "Karan Kapoor", score: 78 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const updateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: Number(newScore) } : s))
    );
  };

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const passCount = students.filter((s) => s.score >= 40).length;
  const failCount = students.length - passCount;
  const avgScore =
    students.length > 0
      ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / students.length)
      : 0;

  return (
    <div className="app">
      <div className="grid-bg" />
      <div className="scanline" />
      <Header
        total={students.length}
        passCount={passCount}
        failCount={failCount}
        avgScore={avgScore}
      />
      <main className="main-content">
        <StudentTable
          students={students}
          onUpdateScore={updateScore}
          onRemove={removeStudent}
        />
        <AddStudentForm onAdd={addStudent} />
      </main>
    </div>
  );
}

export default App;