import { createContext, useState } from "react";

export const DataContext = createContext();

export function DataProvider({ children }) {
  const [subjects, setSubjects] = useState([]);
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [students, setStudents] = useState([]);

  return (
    <DataContext.Provider
      value={{
        subjects,
        setSubjects,
        courses,
        setCourses,
        batches,
        setBatches,
        students,
        setStudents
      }}
    >
      {children}
    </DataContext.Provider>
  );
}