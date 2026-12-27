import { useState, useEffect } from "react";
import Navbar from "./components/Header";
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
    <div className="app min-h-screen bg-white dark:bg-gray-900 transition sm:w-11/12 md:w-10/12 m-auto">
      <Navbar theme={theme} setTheme={setTheme} />
    </div>
  );
}

export default App;
