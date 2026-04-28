import React from "react";
import "./App.css";

function Blog() {
  // Static Data
  const title = "10 Tips for react.js";
  const author = "Yash";
  const description =
    "In today's fast-paced world, effective web development is very essential";
  const image = ".assets/bali.jpg";

  // Inline Styles
  const containerStyle = {
    border: "1px solid #ccc",
    padding: "20px",
    margin: "20px",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9",
    textAlign: "center",
  };

  const titleStyle = {
    color: "#2c3e50",
    fontSize: "24px",
    marginBottom: "10px",
  };

  const authorStyle = {
    color: "#7f8c8d",
    fontStyle: "italic",
    marginBottom: "10px",
  };

  const descStyle = {
    fontSize: "16px",
    color: "#333",
  };

  return (
    <div style={containerStyle} className="blog-container">
      <h1 style={titleStyle}>{title}</h1>
      <p style={authorStyle}>By {author}</p>
      <img src={image} alt="blog" className="blog-image" />
      <p style={descStyle}>{description}</p>
    </div>
  );
}

export default Blog;