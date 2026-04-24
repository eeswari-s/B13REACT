import { Link } from "react-router-dom";
import Button from "../Components/button";


function Register() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Register submitted");
  };

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" /><br />
        <input type="email" placeholder="Email" /><br />
        <input type="password" placeholder="Password" /><br />

        {/* SAME reusable button */}
        <Button text="Register" />
      </form>

      <p>
        Already have an account?{" "}
        <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;
