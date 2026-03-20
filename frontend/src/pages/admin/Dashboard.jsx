import { useEffect, useState } from "react";
import { getDashboardStats } from "../../api/dashboard.api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats().then(res => setStats(res.data.data));
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "15px", marginTop: "20px" }}>
        <Card title="Students" value={stats.students} />
        <Card title="Teachers" value={stats.teachers} />
        <Card title="Parents" value={stats.parents} />
        <Card title="Classes" value={stats.classes} />
        <Card title="Pending Fees" value={`₹${stats.pendingFees}`} />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{
      padding: "20px",
      background: "#fff",
      borderRadius: "10px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.05)"
    }}>
      <h3>{title}</h3>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}
