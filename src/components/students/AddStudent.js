import { useContext, useState } from "react";
import { DataContext } from "../../context/DataContext";
import { v4 as uuid } from "uuid";

export default function AddStudent() {
  const { students, setStudents, courses, batches } = useContext(DataContext);

  const [name, setName] = useState("");
  const [courseId, setCourseId] = useState("");
  const [batchId, setBatchId] = useState("");

  const filteredBatches = batches.filter((b) => b.courseId === courseId);

  const hasConflict = () => {
    const newBatch = batches.find((b) => b.id === batchId);
    const user = students.filter((s) => s.name === name);

    for (const s of user) {
      const oldBatch = batches.find((b) => b.id === s.batchId);

      const overlap = !(
        newBatch.end <= oldBatch.start || newBatch.start >= oldBatch.end
      );
      if (overlap) return true;
    }
    return false;
  };

  const handleAdd = () => {
    if (!name.trim() || !courseId || !batchId)
      return alert("All fields required");

    const duplicate = students.some(
      (s) => s.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicate) return alert("Duplicate student");

    if (hasConflict()) return alert("Time conflict with existing batch");

    setStudents([
      ...students,
      { id: uuid(), name, courseId, batchId }
    ]);
  };

  return (
    <div className="card">
      <h2>Create Student</h2>

      <input placeholder="Student Name" onChange={(e) => setName(e.target.value)} />

      <select onChange={(e) => setCourseId(e.target.value)}>
        <option value="">Select Course</option>
        {courses.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <select onChange={(e) => setBatchId(e.target.value)}>
        <option value="">Select Batch</option>
        {filteredBatches.map((b) => (
          <option key={b.id} value={b.id}>
            {b.name}
          </option>
        ))}
      </select>

      <button onClick={handleAdd}>Add Student</button>
    </div>
  );
}