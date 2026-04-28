// File: src/App.jsx

import React, { Suspense, lazy } from "react";
import Navbar from "./Navbar";

// lazy loading
const About = lazy(() => import("./About"));
const Projects = lazy(() => import("./Projects"));
const Skills = lazy(() => import("./Skills"));
const Resume = lazy(() => import("./Resume"));
const Contact = lazy(() => import("./Contact"));

function App() {
  return (
    <div>
      <Navbar />

      <Suspense fallback={<h2>Loading...</h2>}>
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>
    </div>
  );
}

export default App;