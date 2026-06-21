export default function GameOverScreen({ round, score, onPlayAgain, onMainMenu }) {
  return (
    <div className="gameover-screen">
      <div className="gameover-card">
        {/* Decorative grid behind text */}
        <div className="gameover-grid-deco" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="deco-tile" />
          ))}
        </div>

        <div className="gameover-content">
          <h2 className="gameover-title">GAME OVER</h2>
          <p className="gameover-stat">ROUNDS COMPLETED: {round - 1}</p>
          <p className="gameover-stat">FINAL SCORE: {score}</p>
        </div>
      </div>

      <div className="gameover-actions">
        <button className="action-btn" onClick={onPlayAgain}>
          PLAY AGAIN
        </button>
        <button className="action-btn" onClick={onMainMenu}>
          MAIN MENU
        </button>
      </div>
    </div>
  );
}
