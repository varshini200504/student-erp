import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../api/auth.api";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await loginUser(email, password);

    if (res.data.success) {
      const role = res.data.user.role;

      localStorage.setItem("role", role);
      localStorage.setItem("token", "dummy");

      if (role === "ADMIN") navigate("/dashboard");
      else if (role === "TEACHER") navigate("/faculty/dashboard");
      else if (role === "STUDENT") navigate("/student/dashboard");
      else if (role === "PARENT") navigate("/parent/dashboard");
    }
  } catch (err) {
    alert("Invalid email or password");
  }
};


  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2 className="login-title">Welcome Back</h2>

        <form onSubmit={handleLogin}>
  <input
    type="email"
    placeholder="Enter your email"
    className="login-input"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
  />

  <input
    type="password"
    placeholder="Enter your password"
    className="login-input"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />

  <button type="submit" className="login-button">
    Login
  </button>
</form>

      </div>
    </div>
  );
}
