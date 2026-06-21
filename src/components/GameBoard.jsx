import Tile from './Tile';

const PHASE_MEMORIZE = 'memorize';

export default function GameBoard({
  gridSize,
  pattern,
  playerClicks,
  wrongTiles,
  phase,
  round,
  score,
  timeLeft,
  memorizeCountdown,
  onTileClick,
}) {
  const total = gridSize * gridSize;
  const isMemorize = phase === PHASE_MEMORIZE;

  // Timer color: red when <= 10s
  const timerColor = timeLeft <= 10 ? '#e74c3c' : '#fff';
  const timerPercent = (timeLeft / 45) * 100;

  return (
    <div className="game-board-screen">
      {/* HUD */}
      <div className="hud">
        <div className="hud-stat">
          ROUND: <span>{round}</span>
        </div>
        <div className="hud-timer" style={{ color: timerColor }}>
          <svg className="timer-ring" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
            <circle
              cx="18"
              cy="18"
              r="15.9"
              fill="none"
              stroke={timerColor}
              strokeWidth="2"
              strokeDasharray="100"
              strokeDashoffset={100 - timerPercent}
              strokeLinecap="round"
              style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1s linear' }}
            />
          </svg>
          <span className="timer-num">{timeLeft}s</span>
        </div>
        <div className="hud-stat">
          SCORE: <span>{score}</span>
        </div>
      </div>

      {/* Instruction */}
      <p className="phase-label">
        {isMemorize
          ? `Memorize the pattern… ${memorizeCountdown > 0 ? memorizeCountdown : ''}`
          : 'Recall the pattern'}
      </p>

      {/* Grid */}
      <div
        className="tile-grid"
        style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
      >
        {Array.from({ length: total }, (_, i) => {
          const isLit = isMemorize && pattern.has(i);
          const isCorrect = !isMemorize && playerClicks.has(i);
          const isWrong = !isMemorize && wrongTiles.has(i);

          return (
            <Tile
              key={i}
              isLit={isLit}
              isCorrect={isCorrect}
              isWrong={isWrong}
              disabled={isMemorize}
              onClick={() => onTileClick(i)}
            />
          );
        })}
      </div>
    </div>
  );
}
