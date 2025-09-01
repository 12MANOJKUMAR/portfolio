// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Home from "./pages/Home";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import FancyCursor from "./Components/FancyCursor";

function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      return saved ? saved === "dark" : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {}
  }, [isDark]);

  const handleToggleTheme = () => setIsDark((s) => !s);

  return (
      <Router>
      <div className={`app-root ${isDark ? "theme-dark" : ""}`}>
        <FancyCursor />
        <Navbar isDark={isDark} onToggleTheme={handleToggleTheme}/>
        <main className="flex-1">
          <Routes>
          <Route path="/" element={<Home isDark={isDark} />} />
          </Routes>
        </main>
        <Footer/>
      </div>
      </Router>
  );
}

export default App;
