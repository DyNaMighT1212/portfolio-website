import React, { useState } from "react";

function Booking() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", time: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      setMessage("Please fill all fields");
      return;
    }

    if (!form.email.includes("@")) {
      setMessage("Invalid email");
      return;
    }

    setMessage("Appointment Booked ");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Booking Form</h2>

      <input name="name" placeholder="Full Name" onChange={handleChange} /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} /><br />

      <input type="date" name="date" onChange={handleChange} /><br />
      <input type="time" name="time" onChange={handleChange} /><br />

      <button type="submit">Book</button>

      <p>{message}</p>
    </form>
  );
}

export default Booking;