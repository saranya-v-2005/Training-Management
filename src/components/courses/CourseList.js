import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

export default function CourseList() {
  const { courses, setCourses, batches, subjects } = useContext(DataContext);

  const handleDelete = (id) => {
    const used = batches.some((b) => b.courseId === id);
    if (used) return alert("Course has batches!");

    setCourses(courses.filter((c) => c.id !== id));
  };

  return (
    <div className="card">
      <h2>Courses</h2>

      {courses.map((c) => (
        <div key={c.id} className="item-row">
          <b>{c.name}</b>
          <div>
            Subjects:{" "}
            {c.subjects.map((sid) => subjects.find((s) => s.id === sid)?.name).join(", ")}
          </div>
          <button className="danger" onClick={() => handleDelete(c.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}