import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#f1f5f9",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "10px",
          width: "340px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>Student ERP</h2>

        {/* ADMIN */}
        <button
          onClick={() => navigate("/login/admin")}
          style={btnStyle}
        >
          Admin Login
        </button>

        {/* FACULTY */}
        <button
          onClick={() => navigate("/login/faculty")}
          style={{ ...btnStyle, marginTop: "15px" }}
        >
          Faculty Login
        </button>

        {/* STUDENT */}
        <button
          onClick={() => navigate("/login/student")}
          style={{
            ...btnStyle,
            marginTop: "15px",
            background: "#16a34a",
          }}
        >
          Student Login
        </button>

        {/* PARENT */}
        <button
          onClick={() => navigate("/login/parent")}
          style={{
            ...btnStyle,
            marginTop: "15px",
            background: "#7c3aed",
          }}
        >
          Parent Login
        </button>
      </div>
    </div>
  );
}

const btnStyle = {
  width: "100%",
  padding: "12px",
  background: "#1d4ed8",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "16px",
};
