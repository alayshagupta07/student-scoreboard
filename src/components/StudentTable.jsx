import StudentRow from "./StudentRow";
import "./StudentTable.css";

function StudentTable({ students, onUpdateScore, onRemove }) {
  return (
    <section className="table-section">
      <div className="table-header-bar">
        <span className="table-title">◈ STUDENT REGISTRY</span>
        <span className="table-count">{students.length} RECORDS</span>
      </div>
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>STUDENT ID</th>
              <th>NAME</th>
              <th>SCORE</th>
              <th>UPDATE</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty-row">
                  ⚠ NO RECORDS FOUND — ADD A STUDENT BELOW
                </td>
              </tr>
            ) : (
              students.map((student, index) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  index={index + 1}
                  onUpdateScore={onUpdateScore}
                  onRemove={onRemove}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentTable;