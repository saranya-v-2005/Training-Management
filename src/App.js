import React from "react";
import AddSubject from "./components/subjects/AddSubject";
import SubjectList from "./components/subjects/SubjectList";

import AddCourse from "./components/courses/AddCourse";
import CourseList from "./components/courses/CourseList";

import AddBatch from "./components/batches/AddBatch";
import BatchList from "./components/batches/BatchList";

import AddStudent from "./components/students/AddStudent";
import StudentList from "./components/students/StudentList";

import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div className="container">
      <h1>Training Management App</h1>

      <Dashboard />

      <div className="section">
        <AddSubject />
        <SubjectList />
      </div>

      <div className="section">
        <AddCourse />
        <CourseList />
      </div>

      <div className="section">
        <AddBatch />
        <BatchList />
      </div>

      <div className="section">
        <AddStudent />
        <StudentList />
      </div>
    </div>
  );
}