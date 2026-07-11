import { useEffect, useMemo, useRef, useState } from 'react';
import Player from './Player.jsx';

const WORLD = { width: 1250, height: 760 };
const PLAYER = { width: 38, height: 54 };

const areas = [
  { id: 'about', name: 'About Me Forest', x: 170, y: 150, w: 210, h: 150, icon: 'Forest' },
  { id: 'skills', name: 'Skills Dungeon', x: 770, y: 115, w: 210, h: 160, icon: 'Dungeon' },
  { id: 'projects', name: 'Projects Castle', x: 485, y: 350, w: 255, h: 180, icon: 'Castle' },
  { id: 'experience', name: 'Experience Mountain', x: 140, y: 525, w: 250, h: 150, icon: 'Mountain' },
  { id: 'contact', name: 'Contact Portal', x: 890, y: 500, w: 220, h: 155, icon: 'Portal' }
];

const obstacles = [
  { x: 575, y: 170, w: 95, h: 88 },
  { x: 410, y: 610, w: 110, h: 80 },
  { x: 1030, y: 300, w: 95, h: 95 }
];

const coins = [
  { id: 1, x: 95, y: 95 },
  { id: 2, x: 525, y: 120 },
  { id: 3, x: 1060, y: 120 },
  { id: 4, x: 690, y: 300 },
  { id: 5, x: 230, y: 440 },
  { id: 6, x: 825, y: 615 },
  { id: 7, x: 1150, y: 680 }
];

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function GameMap({ visited, coins: coinCount, muted, onCoinCollect, onOpenSection }) {
  const [position, setPosition] = useState({ x: 605, y: 575 });
  const [keys, setKeys] = useState({});
  const [collected, setCollected] = useState([]);
  const [hint, setHint] = useState('Walk into glowing locations to unlock each section.');
  const audioRef = useRef(null);

  const camera = useMemo(() => {
    const viewWidth = Math.min(window.innerWidth, 1120);
    const viewHeight = Math.min(window.innerHeight - 150, 680);
    return {
      x: Math.min(0, Math.max(viewWidth - WORLD.width, viewWidth / 2 - position.x)),
      y: Math.min(0, Math.max(viewHeight - WORLD.height, viewHeight / 2 - position.y))
    };
  }, [position]);

  useEffect(() => {
    function down(event) {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(event.key)) {
        event.preventDefault();
        setKeys((current) => ({ ...current, [event.key.toLowerCase()]: true }));
      }
    }

    function up(event) {
      setKeys((current) => ({ ...current, [event.key.toLowerCase()]: false }));
    }

    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    const loop = setInterval(() => {
      setPosition((current) => {
        let next = { ...current };
        const speed = 8;

        if (keys.arrowup || keys.w) next.y -= speed;
        if (keys.arrowdown || keys.s) next.y += speed;
        if (keys.arrowleft || keys.a) next.x -= speed;
        if (keys.arrowright || keys.d) next.x += speed;

        next.x = Math.max(10, Math.min(WORLD.width - PLAYER.width - 10, next.x));
        next.y = Math.max(10, Math.min(WORLD.height - PLAYER.height - 10, next.y));

        const playerBox = { x: next.x, y: next.y, w: PLAYER.width, h: PLAYER.height };
        const blocked = obstacles.some((rock) => overlaps(playerBox, rock));
        return blocked ? current : next;
      });
    }, 25);

    return () => clearInterval(loop);
  }, [keys]);

  useEffect(() => {
    const playerBox = { x: position.x, y: position.y, w: PLAYER.width, h: PLAYER.height };

    areas.forEach((area) => {
      if (overlaps(playerBox, area) && !visited.includes(area.id)) {
        setHint(`${area.name} unlocked`);
        onOpenSection(area.id);
      }
    });

    coins.forEach((coin) => {
      const coinBox = { x: coin.x, y: coin.y, w: 28, h: 28 };
      if (!collected.includes(coin.id) && overlaps(playerBox, coinBox)) {
        setCollected((current) => [...current, coin.id]);
        onCoinCollect();
        setHint('Star collected');
      }
    });
  }, [position, collected, visited, onCoinCollect, onOpenSection]);

  useEffect(() => {
    if (muted) return;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 185;
    gain.gain.value = 0.015;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    audioRef.current = context;
    return () => context.close();
  }, [muted]);

  return (
    <main className="game-layout">
      <aside className="quest-panel glass">
        <p className="eyebrow">Quest Log</p>
        <h2>Explore the Portfolio Map</h2>
        <p>{hint}</p>
        <div className="visited-list">
          {areas.map((area) => (
            <span key={area.id} className={visited.includes(area.id) ? 'done' : ''}>
              {area.name}
            </span>
          ))}
        </div>
      </aside>

      <section className="viewport glass">
        <div
          className="world"
          style={{
            width: WORLD.width,
            height: WORLD.height,
            transform: `translate(${camera.x}px, ${camera.y}px)`
          }}
        >
          <div className="grid-floor" />
          {areas.map((area) => (
            <button
              key={area.id}
              className={`map-area ${area.id} ${visited.includes(area.id) ? 'visited' : ''}`}
              style={{ left: area.x, top: area.y, width: area.w, height: area.h }}
              onClick={() => onOpenSection(area.id)}
            >
              <strong>{area.icon}</strong>
              <span>{area.name}</span>
            </button>
          ))}

          {obstacles.map((rock, index) => (
            <div key={index} className="obstacle" style={{ left: rock.x, top: rock.y, width: rock.w, height: rock.h }} />
          ))}

          {coins.map((coin) =>
            collected.includes(coin.id) ? null : (
              <div key={coin.id} className="coin" style={{ left: coin.x, top: coin.y }} />
            )
          )}

          <Player position={position} />
        </div>
      </section>

      <aside className="minimap glass">
        <strong>Minimap</strong>
        <div className="mini-world">
          {areas.map((area) => (
            <span
              key={area.id}
              className={visited.includes(area.id) ? 'visited' : ''}
              style={{
                left: `${(area.x / WORLD.width) * 100}%`,
                top: `${(area.y / WORLD.height) * 100}%`
              }}
            />
          ))}
          <i style={{ left: `${(position.x / WORLD.width) * 100}%`, top: `${(position.y / WORLD.height) * 100}%` }} />
        </div>
        <p>Stars: {coinCount}/7</p>
      </aside>
    </main>
  );
}

export default GameMap;
