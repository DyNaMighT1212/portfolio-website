
function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#333" }}>
      <a href="#about" style={{ color: "white", marginRight: "10px" }}>About</a>
      <a href="#projects" style={{ color: "white", marginRight: "10px" }}>Projects</a>
      <a href="#skills" style={{ color: "white", marginRight: "10px" }}>Skills</a>
      <a href="#contact" style={{ color: "white" }}>Contact</a>
    </nav>
  );
}

export default Navbar;