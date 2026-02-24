import { useContext, useState } from "react";
import { DataContext } from "../../context/DataContext";
import { v4 as uuid } from "uuid";

export default function AddSubject() {
  const { subjects, setSubjects } = useContext(DataContext);
  const [name, setName] = useState("");

  const handleAdd = () => {
    const n = name.trim();
    if (!n) return alert("Subject name required");

    const exists = subjects.some(
      (s) => s.name.toLowerCase() === n.toLowerCase()
    );
    if (exists) return alert("Duplicate subject");

    setSubjects([...subjects, { id: uuid(), name: n }]);
    setName("");
  };

  return (
    <div className="card">
      <h2>Add Subject</h2>
      <input
        value={name}
        placeholder="Enter subject name"
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}