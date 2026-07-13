import React from 'react';
import { Link } from "react-router-dom";
import { prayers } from "../data/prayers.js";
import { useState } from "react";
import SettingsPanel from "../components/SettingsPanel";
import Header from "../components/Header";

function Home({
  darkMode,
  setDarkMode,
  fontSize,
  setFontSize,
}) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${darkMode
        ? "bg-zinc-900 text-white"
        : "bg-gray-100 text-black"
        }`}
    >
      <Header
        title="Punjabi Prayer Library"
        onSettingsClick={() => setIsSettingsOpen(true)}
        darkMode={darkMode}
        isVisible={true}
      />

      <div className="max-w-6xl mx-auto p-4">
        <div className="space-y-4">
          {prayers.map((prayer) => (
            <Link
              key={prayer.id}
              to={`/prayer/${prayer.id}`}
              className={`block p-5 rounded-2xl shadow-md active:scale-95 transition-all duration-300 ${darkMode
                ? "bg-zinc-800 text-white border border-zinc-800"
                : "bg-white text-black border border-gray-200"
                }`}
            >
              <h2 className="text-xl font-semibold">
                {prayer.title}
              </h2>
            </Link>
          ))}
        </div>
      </div>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        fontSize={fontSize}
        setFontSize={setFontSize}
      />
    </div>
  );
}

export default Home;