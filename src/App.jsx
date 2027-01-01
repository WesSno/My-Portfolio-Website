import { useState, useEffect } from "react";
import Navbar from "./components/Header";
import Intro from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="app min-h-screen bg-white dark:bg-gray-900 transition">
      <main className="max-w-4xl m-auto">
        <Navbar theme={theme} setTheme={setTheme} />
        <Intro />
        <About />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
