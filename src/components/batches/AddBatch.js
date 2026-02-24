import { useContext, useState } from "react";
import { DataContext } from "../../context/DataContext";
import { v4 as uuid } from "uuid";

export default function AddBatch() {
  const { courses, batches, setBatches } = useContext(DataContext);

  const [name, setName] = useState("");
  const [courseId, setCourseId] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !courseId || !start || !end)
      return alert("All fields required");

    if (start >= end) return alert("Start must be before end");

    const duplicate = batches.some(
      (b) =>
        b.courseId === courseId &&
        b.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicate) return alert("Batch already exists");

    setBatches([
      ...batches,
      { id: uuid(), name, courseId, start, end }
    ]);
  };

  return (
    <div className="card">
      <h2>Add Batch</h2>

      <input placeholder="Batch Name" onChange={(e) => setName(e.target.value)} />

      <select onChange={(e) => setCourseId(e.target.value)}>
        <option value="">Select Course</option>
        {courses.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <input type="time" onChange={(e) => setStart(e.target.value)} />
      <input type="time" onChange={(e) => setEnd(e.target.value)} />

      <button onClick={handleAdd}>Create Batch</button>
    </div>
  );
}