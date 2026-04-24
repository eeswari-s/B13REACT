import { useState } from "react";

function Form({ setFormData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormData({
      name,
      email
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Candidate Form</h2>

      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;
