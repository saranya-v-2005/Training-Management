import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

export default function StudentList() {
  const { students, setStudents, courses, batches } = useContext(DataContext);

  const handleDelete = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="card">
      <h2>Students</h2>

      {students.map((s) => (
        <div key={s.id} className="item-row">
          <b>{s.name}</b>
          <div>Course: {courses.find((c) => c.id === s.courseId)?.name}</div>
          <div>Batch: {batches.find((b) => b.id === s.batchId)?.name}</div>

          <button className="danger" onClick={() => handleDelete(s.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}