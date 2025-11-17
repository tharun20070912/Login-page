import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './common.css'
function Login() {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleLogin() {
    // 🟦 Validate empty inputs
    if (!role || !username || !password) {
      alert("All fields are required");
      return;
    }

    // 🟥 Admin Login
    if (role === "Admin") {
      if (username === "Boss" && password === "boss123") {
        localStorage.setItem("role", "Boss");
        navigate("/admin");
      } 
      else if (username === "Employee" && password === "emp123") {
        localStorage.setItem("role", "Employee");
        navigate("/admin");
      } 
      else {
        alert("Invalid Admin credentials");
      }
      return;
    }

    // 🟩 User Login
    if (role === "User") {
      if (username === "User1" && password === "user123") {
        localStorage.setItem("role", "user");
        navigate("/user");
      } else {
        alert("Invalid User credentials");
      }
      return;
    }

    alert("Role must be Admin or User");
  }

  return (
    <div id="login-container">
      <h2 id="login-title">Login</h2>

      <input
        id="role-input"
        className="login-input"
        type="text"
        placeholder="Enter Admin or User"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <input
        id="username-input"
        className="login-input"
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        id="password-input"
        className="login-input"
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button id="login-btn" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;
