import Player from './Player.jsx';

function Hero({ onStart }) {
  return (
    <main className="hero" id="top">
      <div className="hero-content">
        <p className="eyebrow">Home Spawn Area</p>
        <h1>Enter My Portfolio Quest</h1>
        <p>
          Explore a mysterious neon world where every location unlocks a part of my journey,
          skills, projects, and contact portal.
        </p>
        <button className="start-button" onClick={onStart}>
          Press Start
        </button>
      </div>


      
      <div className="spawn-stage" aria-label="Animated character preview">
        <Player position={{ x: 0, y: 0 }} preview />
        <div className="spawn-ring" />
      </div>
    </main>
  );
}

export default Hero;
