import React, { useState } from "react";
function Registration() {
  const [form, setForm] = useState({
    first: "", last: "", email: "", password: "", confirm: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.first || !form.last || !form.email || !form.password || !form.confirm) {
      setError("All fields are required");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Invalid email");
      return;
    }

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setSuccess("Registration Successful ");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registration Form</h2>

      <input name="first" placeholder="First Name" onChange={handleChange} /><br />
      <input name="last" placeholder="Last Name" onChange={handleChange} /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br />
      <input name="confirm" type="password" placeholder="Confirm Password" onChange={handleChange} /><br />

      <button type="submit">Register</button>

      <p style={{ color: "red" }}>{error}</p>
      <p style={{ color: "green" }}>{success}</p>
    </form>
  );
}

export default Registration;