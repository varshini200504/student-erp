import { useEffect, useState } from "react";
import { getFacultyClasses } from "../../api/faculty/classes.api";
import "./styles/faculty.css"; // new CSS file

export default function FacultyClasses() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    const res = await getFacultyClasses();
    console.log("FACULTY CLASSES API:", res.data);
    setClasses(res.data.data);
  };

  return (
    <div>
      <h1>My Classes</h1>

      <table className="students-table">
        <thead>
          <tr>
            <th>Class</th>
            <th>Section</th>
            <th>Subject</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c, i) => (
            <tr key={i}>
              <td>{c.class_name}</td>
              <td>{c.section}</td>
              <td>{c.subject_name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}