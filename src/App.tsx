import { useState } from "react";
import "./App.css";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "app dark" : "app light"}>
      <button className="theme-btn" onClick={() => setDark(!dark)}>
        {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>
    </div>
  );
}
