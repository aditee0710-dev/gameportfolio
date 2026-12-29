function Navbar({ progress, coins, theme, muted, onThemeToggle, onMusicToggle }) {
  return (
    <nav className="navbar">
      <a className="brand" href="#top" aria-label="Game Portfolio Home">
        <span className="brand-mark">GP</span>
        <span>Adventure Portfolio</span>
      </a>


      
      <div className="nav-stats">
        <div className="progress-shell" title="Exploration progress">
          <span style={{ width: `${progress}%` }} />
        </div>
        <strong>{progress}%</strong>
        <span className="coin-pill">Stars {coins}/7</span>
      </div>


      
      <div className="nav-actions">
        <button onClick={onMusicToggle}>{muted ? 'Music Off' : 'Music On'}</button>
        <button onClick={onThemeToggle}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
      </div>
    </nav>
  );
}

export default Navbar;
