import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../Services/Api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await Api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login Successful ");
      navigate("/products");
    } catch (err) {
      alert("Invalid Credentials ");
    }
  };



  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #4facfe, #00f2fe)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      background: "#ffffff",
      padding: "40px",
      borderRadius: "12px",
      width: "350px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
      textAlign: "center",
    },
    title: {
      marginBottom: "25px",
      fontSize: "24px",
      fontWeight: "bold",
      color: "#333",
    },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "15px",
      borderRadius: "6px",
      border: "1px solid #ccc",
      fontSize: "14px",
      outline: "none",
    },
    button: {
      width: "100%",
      padding: "10px",
      borderRadius: "6px",
      border: "none",
      background: "#4facfe",
      color: "#fff",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
    },
    footerText: {
      marginTop: "15px",
      fontSize: "13px",
      color: "#555",
    },
    link: {
      color: "#4facfe",
      cursor: "pointer",
      fontWeight: "600",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        <p style={styles.footerText}>
          Don't have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;