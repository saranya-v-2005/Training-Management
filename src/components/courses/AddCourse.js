import { useContext, useState } from "react";
import { DataContext } from "../../context/DataContext";
import { v4 as uuid } from "uuid";

export default function AddCourse() {
  const { subjects, courses, setCourses } = useContext(DataContext);

  const [name, setName] = useState("");
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    if (!name.trim()) return alert("Course name required");
    if (selected.length < 2) return alert("Minimum 2 subjects needed");

    const exists = courses.some(
      (c) => c.name.toLowerCase() === name.trim().toLowerCase()
    );
    if (exists) return alert("Duplicate course");

    setCourses([
      ...courses,
      { id: uuid(), name: name.trim(), subjects: selected }
    ]);

    setName("");
    setSelected([]);
  };

  return (
    <div className="card">
      <h2>Add Course</h2>

      <input
        value={name}
        placeholder="Course name"
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Select Subjects</h3>
      {subjects.map((s) => (
        <label key={s.id} className="check-row">
          <input
            type="checkbox"
            checked={selected.includes(s.id)}
            onChange={() => toggle(s.id)}
          />
          {s.name}
        </label>
      ))}

      <button onClick={handleAdd}>Add Course</button>
    </div>
  );
}