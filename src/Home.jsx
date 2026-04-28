
import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Home() {
  const { theme, setLight, setDark } = useContext(ThemeContext);

  const style = {
    backgroundColor: theme === "light" ? "white" : "black",
    color: theme === "light" ? "black" : "white",
    height: "100vh",
    textAlign: "center",
    paddingTop: "50px"
  };

  return (
    <div style={style}>
      <h1>{theme.toUpperCase()} THEME</h1>

      <button onClick={setLight}>Light Mode</button>
      <button onClick={setDark} style={{ marginLeft: "10px" }}>
        Dark Mode
      </button>
    </div>
  );
}

export default Home;