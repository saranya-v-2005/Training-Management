import { useContext } from "react";
import { DataContext } from "../context/DataContext";

export default function Dashboard() {
  const { subjects, courses, batches, students } = useContext(DataContext);

  return (
    <div className="dashboard">
      <div className="box">Subjects: {subjects.length}</div>
      <div className="box">Courses: {courses.length}</div>
      <div className="box">Batches: {batches.length}</div>
      <div className="box">Students: {students.length}</div>
    </div>
  );
}