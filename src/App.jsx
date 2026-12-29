import { useEffect, useMemo, useState } from 'react';
import './App.css';
import Navbar from "./assets/components/Navbar.jsx";
import Hero from "./assets/components/Hero.jsx";
import GameMap from "./assets/components/GameMap.jsx";
import About from "./assets/components/About.jsx";
import Skills from "./assets/components/Skills.jsx";
import Projects from "./assets/components/Projects.jsx";
import Experience from "./assets/components/Experience.jsx";
import Contact from "./assets/components/Contact.jsx";
import Footer from "./assets/components/Footer.jsx";

const sectionComponents = {
  about: About,
  skills: Skills,
  projects: Projects,
  experience: Experience,
  contact: Contact
};



function App() {
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [visited, setVisited] = useState([]);
  const [coins, setCoins] = useState(0);
  const [theme, setTheme] = useState('dark');
  const [muted, setMuted] = useState(true);
  const [completePopup, setCompletePopup] = useState(false);

  const totalSections = 5;
  const progress = Math.round((visited.length / totalSections) * 100);
  const ActiveComponent = activeSection ? sectionComponents[activeSection] : null;

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (visited.length === totalSections) {
      setCompletePopup(true);
    }
  }, [visited.length]);

  useEffect(() => {
    document.body.className = theme === 'light' ? 'light-mode' : '';
  }, [theme]);

  const stars = useMemo(() => Array.from({ length: 34 }, (_, index) => index), []);

  function openSection(id) {
    setActiveSection(id);
    setVisited((current) => (current.includes(id) ? current : [...current, id]));
  }

  function closeSection() {
    setActiveSection(null);
  }

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-orb" />
        <h1>Loading Adventure Portfolio</h1>
        <p>Building the neon world...</p>
      </div>
    );
  }
  return (
    <div className={`app ${theme}`}>
      <div className="custom-cursor" />
      <div className="animated-bg">
        {stars.map((star) => (
          <span key={star} style={{ '--i': star }} />
        ))}
      </div>

      <Navbar
        progress={progress}
        coins={coins}
        theme={theme}
        muted={muted}
        onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        onMusicToggle={() => setMuted(!muted)}
      />

      {!started ? (
        <Hero onStart={() => setStarted(true)} />
      ) : (
        <GameMap
          visited={visited}
          coins={coins}
          muted={muted}
          onCoinCollect={() => setCoins((value) => value + 1)}
          onOpenSection={openSection}
        />
      )}

      <Footer />

      {ActiveComponent && (
        <div className="modal-backdrop" onClick={closeSection}>
          <section className="section-modal" onClick={(event) => event.stopPropagation()}>
            <button className="close-button" onClick={closeSection} aria-label="Close section">
              X
            </button>
            <ActiveComponent />
          </section>
        </div>
      )}

      {completePopup && (
        <div className="achievement-popup">
          <div className="confetti">
            {Array.from({ length: 28 }, (_, index) => (
              <i key={index} style={{ '--i': index }} />
            ))}
          </div>
          <strong>Achievement Unlocked</strong>
          <span>Portfolio fully explored!</span>
          <button onClick={() => setCompletePopup(false)}>Nice</button>
        </div>
      )}

      <div className="scroll-indicator">Explore with WASD or Arrow Keys</div>
    </div>
  );
}

export default App;
