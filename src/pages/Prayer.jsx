import React, { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import { prayers } from "../data/prayers";
import Header from "../components/Header";
import SettingsPanel from "../components/SettingsPanel";

function Prayer({
  darkMode,
  setDarkMode,
  fontSize,
  setFontSize,
}) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const { id } = useParams();
  const prayer = prayers.find((p) => p.id === id);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }

      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  if (!prayer) {
    return <h1>Prayer Not Found</h1>;
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${darkMode
        ? "bg-zinc-900 text-white"
        : "bg-white text-black"
        }`}
    >
      <Header
        title={prayer.title}
        showBack={true}
        onSettingsClick={() => setIsSettingsOpen(true)}
        darkMode={darkMode}
        isVisible={isHeaderVisible}
      />

      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">
          {prayer.title}
        </h1>

        <p
          style={{ fontSize: `${fontSize}px` }}
          className="leading-relaxed whitespace-pre-line"
        >
          {prayer.content}
        </p>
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

export default Prayer;