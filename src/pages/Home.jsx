import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { IoSearchOutline, IoChevronForward, IoHeart, IoHeartOutline } from 'react-icons/io5';
import { prayers } from '../data/prayers.js';
import SettingsPanel from '../components/SettingsPanel';
import Header from '../components/Header';

const readStored = (key) => {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
};

export default function Home({ darkMode, setDarkMode, fontSize, setFontSize }) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All prayers');
  const [savedIds, setSavedIds] = useState(() => readStored('savedPrayers'));
  const completedIds = readStored('completedPrayers');
  const progressById = readStored('readingProgress');
  const lastPrayerId = localStorage.getItem('lastPrayerId');
  const lastPrayer = prayers.find((prayer) => prayer.id === lastPrayerId);
  const localDay = new Date();
  localDay.setHours(0, 0, 0, 0);
  const todayIndex = Math.floor(localDay.getTime() / 86400000) % prayers.length;
  const dailyPrayer = prayers[todayIndex];
  const filters = ['All prayers', 'Saved', 'Completed'];
  const visiblePrayers = useMemo(() => prayers.filter((prayer) => {
    const matchesQuery = prayer.title.toLowerCase().includes(query.trim().toLowerCase());
    const matchesFilter = filter === 'All prayers' || (filter === 'Saved' ? savedIds.includes(prayer.id) : completedIds.includes(prayer.id));
    return matchesQuery && matchesFilter;
  }), [query, filter, savedIds, completedIds]);
  const toggleSaved = (event, id) => {
    event.preventDefault();
    event.stopPropagation();
    const next = savedIds.includes(id) ? savedIds.filter((saved) => saved !== id) : [...savedIds, id];
    setSavedIds(next);
    localStorage.setItem('savedPrayers', JSON.stringify(next));
  };

  return (
    <div className={`app-shell ${darkMode ? 'dark' : ''}`}>
      <Header onSettingsClick={() => setIsSettingsOpen(true)} />
      <main className="home-wrap">
        <section className="welcome">
          <div className="welcome-copy">
            <span className="eyebrow">A quiet moment for you</span>
            <h1>Make space for prayer.</h1>
            <p>Find a familiar prayer, settle into the words, and return whenever you need a moment of reflection.</p>
          </div>
          <div className="welcome-art" aria-hidden="true">ੴ</div>
        </section>

        <section className="quick-row" aria-label="Quick reading">
          {lastPrayer && <Link to={`/prayer/${lastPrayer.id}`} className="continue-card">
            <span className="continue-icon" aria-hidden="true">↗</span>
            <span className="continue-copy"><span className="eyebrow">Pick up where you left off</span><strong>{lastPrayer.title}</strong><span className="progress-track"><span style={{ width: `${progressById[lastPrayer.id] || 0}%` }} /></span></span>
            <span className="continue-percent">{progressById[lastPrayer.id] || 0}%</span>
          </Link>}
          <Link to={`/prayer/${dailyPrayer.id}`} className="daily-card">
            <span className="daily-sun" aria-hidden="true">✦</span><span><span className="eyebrow">A prayer for today</span><strong>{dailyPrayer.title}</strong><small>Take a quiet moment</small></span><IoChevronForward />
          </Link>
        </section>

        <div className="section-heading">
          <div><h2>Your prayer library</h2><p>{prayers.length} prayers to read at your own pace</p></div>
          <label className="search-box"><IoSearchOutline size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search prayers" aria-label="Search prayers" /></label>
        </div>
        <nav className="filters" aria-label="Prayer filters">
          {filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`filter-chip ${filter === item ? 'active' : ''}`} aria-pressed={filter === item}>{item}</button>)}
        </nav>

        {visiblePrayers.length ? <div className="prayer-grid">
          {visiblePrayers.map((prayer) => {
            const isSaved = savedIds.includes(prayer.id);
            const isCompleted = completedIds.includes(prayer.id);
            const prayerSymbol = ['hanuman-chalisa', 'lakshmi-chalisa'].includes(prayer.id) ? 'ॐ' : 'ੴ';
            return <Link key={prayer.id} to={`/prayer/${prayer.id}`} className="prayer-card">
              <span className="card-symbol" aria-hidden="true">{prayerSymbol}</span>
              <span className="card-text"><h3>{prayer.title}</h3><p>{isCompleted ? 'Completed · ' : ''}Punjabi prayer · Read anytime</p></span>
              <button className={`save-button ${isSaved ? 'saved' : ''}`} onClick={(event) => toggleSaved(event, prayer.id)} aria-label={isSaved ? `Remove ${prayer.title} from saved` : `Save ${prayer.title}`} title={isSaved ? 'Remove saved prayer' : 'Save prayer'}>{isSaved ? <IoHeart /> : <IoHeartOutline />}</button>
              <IoChevronForward className="card-arrow" />
            </Link>;
          })}
        </div> : <div className="empty-state">{filter === 'Saved' ? 'Your saved prayers will appear here.' : filter === 'Completed' ? 'Prayers you finish will appear here.' : 'No prayers match your search.'}</div>}
        <p className="bottom-note">Take your time. Your reading preferences stay saved on this device.</p>
      </main>
      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} darkMode={darkMode} setDarkMode={setDarkMode} fontSize={fontSize} setFontSize={setFontSize} />
    </div>
  );
}
