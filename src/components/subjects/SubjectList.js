import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

export default function SubjectList() {
  const { subjects, setSubjects, courses } = useContext(DataContext);

  const handleDelete = (id) => {
    const inCourse = courses.some((c) => c.subjects.includes(id));
    if (inCourse) return alert("Subject used in course!");

    setSubjects(subjects.filter((s) => s.id !== id));
  };

  return (
    <div className="card">
      <h2>Subjects</h2>
      {subjects.map((s) => (
        <div key={s.id} className="item-row">
          {s.name}
          <button className="danger" onClick={() => handleDelete(s.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}