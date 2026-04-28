import React from "react";

function ContactCard({ name, email, phone, address }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      margin: "10px",
      borderRadius: "10px",
      width: "250px"
    }}>
      <h3>{name}</h3>
      <p><b>Email:</b> {email}</p>
      <p><b>Phone:</b> {phone}</p>
      <p><b>Address:</b> {address}</p>
    </div>
  );
}

export default ContactCard;