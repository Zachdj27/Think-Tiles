import { useState } from 'react';

const DIFFICULTY_COLORS = {
  easy: '#4caf7d',
  normal: '#4a90d9',
  hardcore: '#c0392b',
};

export default function SetupScreen({
  difficulty,
  setDifficulty,
  backgroundId,
  setBackgroundId,
  onStartGame,
  backgrounds,
}) {
  const [panel, setPanel] = useState(null); // null | 'difficulty' | 'background'

  const togglePanel = (name) => setPanel((p) => (p === name ? null : name));

  return (
    <div className="setup-screen">
      <h1 className="game-title">THINK TILES</h1>

      <nav className="main-menu">
        <button className="menu-item" onClick={onStartGame}>
          NEW GAME
        </button>
        <button
          className={`menu-item ${panel === 'background' ? 'active' : ''}`}
          onClick={() => togglePanel('background')}
        >
          CHANGE BACKGROUND
        </button>
        <button
          className={`menu-item ${panel === 'difficulty' ? 'active' : ''}`}
          onClick={() => togglePanel('difficulty')}
        >
          SELECT LEVEL
        </button>
      </nav>

      {panel === 'difficulty' && (
        <div className="panel difficulty-panel">
          <h2 className="panel-title">Select Difficulty</h2>
          {['easy', 'normal', 'hardcore'].map((d) => (
            <button
              key={d}
              className="difficulty-btn"
              style={{
                borderColor: DIFFICULTY_COLORS[d],
                background:
                  difficulty === d
                    ? `${DIFFICULTY_COLORS[d]}33`
                    : 'rgba(0,0,0,0.45)',
              }}
              onClick={() => {
                setDifficulty(d);
                setPanel(null);
              }}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
              {difficulty === d && <span className="check">✓</span>}
            </button>
          ))}
        </div>
      )}

      {panel === 'background' && (
        <div className="panel background-panel">
          <h2 className="panel-title">Select Background</h2>
          <div className="bg-grid">
            {backgrounds.map((bg) => (
              <button
                key={bg.id}
                className={`bg-thumb ${backgroundId === bg.id ? 'selected' : ''}`}
                onClick={() => {
                  setBackgroundId(bg.id);
                  setPanel(null);
                }}
                style={{ backgroundImage: `url(${bg.url})` }}
              >
                {backgroundId === bg.id && <span className="bg-check">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
