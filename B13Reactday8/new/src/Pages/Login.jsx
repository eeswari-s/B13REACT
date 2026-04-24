import { Link } from "react-router-dom";
import Button from "../Components/button";


function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login submitted");
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" /><br />
        <input type="password" placeholder="Password" /><br />

        {/* SAME reusable button */}
        <Button text="Login" />
      </form>

      <p>
        Don’t have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;
