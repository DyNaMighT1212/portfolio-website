import React from "react";
import { Navigate } from "react-router-dom";

function Dashboard({ isAuth }) {

  
  if (!isAuth) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome! You are logged in.</p>
    </div>
  );
}

export default Dashboard;