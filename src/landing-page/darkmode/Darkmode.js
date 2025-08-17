import React, { useEffect, useState } from "react";
import './dark-mode.css'
function Darkmode() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [dark]);

  return (
    
    <button
      onClick={() => setDark(!dark)}
      className="btn btn-sm btn-outline-dark ms-3"
    >
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}

export default Darkmode;

