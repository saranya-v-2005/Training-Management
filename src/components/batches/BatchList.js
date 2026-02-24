import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

export default function BatchList() {
  const { batches, setBatches, students, courses } = useContext(DataContext);

  const handleDelete = (id) => {
    const used = students.some((s) => s.batchId === id);
    if (used) return alert("Students assigned to batch!");

    setBatches(batches.filter((b) => b.id !== id));
  };

  return (
    <div className="card">
      <h2>Batches</h2>

      {batches.map((b) => (
        <div key={b.id} className="item-row">
          <b>{b.name}</b>
          <div>Course: {courses.find((c) => c.id === b.courseId)?.name}</div>
          <div>
            {b.start} - {b.end}
          </div>
          <button className="danger" onClick={() => handleDelete(b.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}