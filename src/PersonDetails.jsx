import React from "react";

// Sample Data
const personsData = [
  { name: "John Doe", dateOfBirth: "1990-01-15" },
  { name: "Jane Smith", dateOfBirth: "1985-05-20" },
  { name: "Alice Johnson", dateOfBirth: "1995-09-10" },
];

function PersonDetails() {

  // Age calculation function
  const calculateAge = (dob) => {
    const birthYear = new Date(dob).getFullYear();
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
  };

  return (
    <div>
      <h2>Person Details</h2>

      {personsData.map((person, index) => (
        <div key={index}>
          <p>Name: {person.name}</p>
          <p>DOB: {person.dateOfBirth}</p>
          <p>Age: {calculateAge(person.dateOfBirth)}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default PersonDetails;