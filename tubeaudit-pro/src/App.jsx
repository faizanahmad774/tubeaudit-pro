import { useState, useEffect } from "react";
import Landing from "./pages/Landing";
import Audit from "./pages/Audit";

export default function App() {
  const [view, setView] = useState("landing");
  const [darkMode, setDarkMode] = useState(true);

  // Apply theme to HTML body
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-[#050505] text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* GLOBAL THEME TOGGLE */}
      <button 
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-6 right-6 z-[100] p-3 rounded-full bg-indigo-600 text-white shadow-xl hover:scale-110 transition-transform"
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>

      {view === "landing" ? (
        <Landing onStart={() => setView("audit")} darkMode={darkMode} />
      ) : (
        <Audit onBack={() => setView("landing")} darkMode={darkMode} />
      )}
    </div>
  );
}