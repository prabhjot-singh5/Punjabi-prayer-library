import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { IoArrowBack, IoCheckmarkCircle, IoCheckmarkCircleOutline, IoShareSocialOutline, IoCopyOutline } from 'react-icons/io5';
import { prayers } from '../data/prayers';
import Header from '../components/Header';
import SettingsPanel from '../components/SettingsPanel';

const readStored = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
};

export default function Prayer({ darkMode, setDarkMode, fontSize, setFontSize }) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [completedIds, setCompletedIds] = useState(() => readStored('completedPrayers'));
  const [notice, setNotice] = useState('');
  const { id } = useParams();
  const prayer = prayers.find((item) => item.id === id);
  if (!prayer) return <div className={`app-shell ${darkMode ? 'dark' : ''}`}><Header onSettingsClick={() => setIsSettingsOpen(true)} /><main className="reader-wrap"><h1>Prayer not found</h1><Link className="back-link" to="/">Return to the library</Link></main></div>;

  const isCompleted = completedIds.includes(prayer.id);
  const toggleCompleted = () => {
    const next = isCompleted ? completedIds.filter((item) => item !== prayer.id) : [...completedIds, prayer.id];
    setCompletedIds(next);
    localStorage.setItem('completedPrayers', JSON.stringify(next));
  };
  const copyPrayer = async () => {
    try {
      await navigator.clipboard.writeText(`${prayer.title}\n\n${prayer.content}`);
      setNotice('Prayer copied');
      window.setTimeout(() => setNotice(''), 2000);
    } catch { setNotice('Copy is unavailable in this browser'); }
  };
  const sharePrayer = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: prayer.title, text: `Read ${prayer.title} in Punjabi Prayer Library`, url: window.location.href }); } catch { /* Share sheet dismissed. */ }
    } else copyPrayer();
  };

  return (
    <div className={`app-shell ${darkMode ? 'dark' : ''}`}>
      <Header title="Prayer Library" onSettingsClick={() => setIsSettingsOpen(true)} />
      <main className="reader-wrap">
        <div className="reader-top">
          <Link to="/" className="back-link"><IoArrowBack /> <span>Library</span></Link>
          <div className="reader-actions">
            <button className="icon-button" onClick={copyPrayer} aria-label="Copy prayer" title="Copy"><IoCopyOutline /></button>
            <button className="icon-button" onClick={sharePrayer} aria-label="Share prayer" title="Share"><IoShareSocialOutline /></button>
          </div>
        </div>
        <section className="reader-hero"><span className="eyebrow">Punjabi prayer</span><h1>{prayer.title}</h1><p>Read slowly, at a size that feels comfortable.</p></section>
        <div className="reader-toolbar"><span className="toolbar-label">Reading text</span><div className="size-controls"><button onClick={() => setFontSize((size) => Math.max(size - 2, 16))} aria-label="Decrease text size">A−</button><span>{fontSize}px</span><button onClick={() => setFontSize((size) => Math.min(size + 2, 40))} aria-label="Increase text size">A+</button></div></div>
        <article className="reading-card">
          <div className="reading-text" lang="pa" style={{ fontSize: `${fontSize}px` }}>{prayer.content.trim()}</div>
          <footer className="reading-footer"><span>{notice || 'A moment of stillness, whenever you need it.'}</span><button className="action-button" onClick={toggleCompleted}>{isCompleted ? <IoCheckmarkCircle /> : <IoCheckmarkCircleOutline />}{isCompleted ? 'Completed' : 'Mark as read'}</button></footer>
        </article>
      </main>
      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} darkMode={darkMode} setDarkMode={setDarkMode} fontSize={fontSize} setFontSize={setFontSize} />
    </div>
  );
}
