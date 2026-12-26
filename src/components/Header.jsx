import { Link } from 'react-router-dom';
import { IoSettingsOutline } from 'react-icons/io5';

export default function Header({ title = 'Prayer Library', onSettingsClick }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="brand" aria-label="Punjabi Prayer Library home">
          <span className="brand-mark" aria-hidden="true">☼</span>
          <span className="brand-copy"><strong>{title}</strong><span>Read • Reflect • Remember</span></span>
        </Link>
        <button className="icon-button" onClick={onSettingsClick} aria-label="Open reading settings" title="Settings">
          <IoSettingsOutline size={21} />
        </button>
      </div>
    </header>
  );
}
