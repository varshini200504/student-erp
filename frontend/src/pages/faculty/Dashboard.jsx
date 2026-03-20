import { useEffect, useState } from "react";
import { getFacultyDashboard } from "../../api/faculty/dashboard.api";

export default function FacultyDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getFacultyDashboard();
    setData(res.data.data);
  };

  if (!data) return <h2>Loading Faculty Dashboard...</h2>;

  return (
    <div>
      <h1>Faculty Dashboard</h1>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <Card title="Classes" value={data.classes.total_classes} />
        <Card title="Subjects" value={data.classes.total_subjects} />
        <Card title="Students" value={data.students.total_students} />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{
      background: "#fff",
      padding: 20,
      borderRadius: 8,
      minWidth: 180
    }}>
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
  );
}
