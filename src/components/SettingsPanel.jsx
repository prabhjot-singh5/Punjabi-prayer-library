import { IoCloseOutline } from 'react-icons/io5';

export default function SettingsPanel({ isOpen, onClose, darkMode, setDarkMode, fontSize, setFontSize }) {
  if (!isOpen) return null;
  return (
    <>
      <button className="settings-backdrop" onClick={onClose} aria-label="Close settings" />
      <aside className="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div className="settings-head">
          <h2 id="settings-title">Reading settings</h2>
          <button className="settings-close" onClick={onClose} aria-label="Close settings"><IoCloseOutline /></button>
        </div>
        <div className="setting-row">
          <div><strong>Appearance</strong><small>Choose a comfortable theme</small></div>
          <button className="action-button" onClick={() => setDarkMode(!darkMode)}>{darkMode ? '☀ Light' : '☾ Dark'}</button>
        </div>
        <div className="setting-row">
          <div><strong>Text size</strong><small>Adjust prayer text</small></div>
          <div className="setting-control">
            <button onClick={() => setFontSize((size) => Math.max(size - 2, 16))} aria-label="Decrease text size">A−</button>
            <span>{fontSize}px</span>
            <button onClick={() => setFontSize((size) => Math.min(size + 2, 40))} aria-label="Increase text size">A+</button>
          </div>
        </div>
      </aside>
    </>
  );
}
