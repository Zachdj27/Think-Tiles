import { useState, useEffect, useCallback, useRef } from 'react';
import SetupScreen from './components/SetupScreen';
import GameBoard from './components/GameBoard';
import GameOverScreen from './components/GameOverScreen';
import { LEVELS, BACKGROUNDS, GAME_DURATION } from './utils/gameData';
import { generatePattern, getLitCount } from './utils/generatePattern';
import './App.css';

// Game phases
const PHASE = {
  MENU: 'menu',
  MEMORIZE: 'memorize',
  RECALL: 'recall',
  GAME_OVER: 'game_over',
};

export default function App() {
  const [phase, setPhase] = useState(PHASE.MENU);
  const [difficulty, setDifficulty] = useState('normal');
  const [backgroundId, setBackgroundId] = useState('forest');
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [pattern, setPattern] = useState(new Set());
  const [playerClicks, setPlayerClicks] = useState(new Set());
  const [wrongClicks, setWrongClicks] = useState(0);
  const [wrongTiles, setWrongTiles] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [memorizeCountdown, setMemorizeCountdown] = useState(0);

  const timerRef = useRef(null);
  const memorizeTimerRef = useRef(null);

  const levelConfig = LEVELS[difficulty];
  const background = BACKGROUNDS.find((b) => b.id === backgroundId) || BACKGROUNDS[0];

  // Clear timers
  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (memorizeTimerRef.current) clearTimeout(memorizeTimerRef.current);
  }, []);

  // Start game timer
  const startGameTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setPhase(PHASE.GAME_OVER);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  // Begin a round
  const startRound = useCallback(
    (roundNum) => {
      const litCount = getLitCount(levelConfig, roundNum);
      const newPattern = generatePattern(levelConfig.gridSize, litCount);
      setPattern(newPattern);
      setPlayerClicks(new Set());
      setWrongClicks(0);
      setWrongTiles(new Set());

      // Show pattern phase
      setPhase(PHASE.MEMORIZE);
      const countdownSec = Math.ceil(levelConfig.memorizeTime / 1000);
      setMemorizeCountdown(countdownSec);

      // Countdown tick
      let remaining = countdownSec;
      const countInterval = setInterval(() => {
        remaining -= 1;
        setMemorizeCountdown(remaining);
        if (remaining <= 0) clearInterval(countInterval);
      }, 1000);

      memorizeTimerRef.current = setTimeout(() => {
        clearInterval(countInterval);
        setPhase(PHASE.RECALL);
      }, levelConfig.memorizeTime);
    },
    [levelConfig]
  );

  // Start new game
  const handleStartGame = useCallback(() => {
    clearTimers();
    setRound(1);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    startRound(1);
    startGameTimer();
  }, [clearTimers, startRound, startGameTimer]);

  // Handle tile click during recall
  const handleTileClick = useCallback(
    (index) => {
      if (phase !== PHASE.RECALL) return;
      if (playerClicks.has(index) || wrongTiles.has(index)) return;

      if (pattern.has(index)) {
        // Correct
        const newClicks = new Set(playerClicks).add(index);
        setPlayerClicks(newClicks);

        // Check if pattern complete
        if (newClicks.size === pattern.size) {
          const earned = pattern.size * levelConfig.pointsPerTile;
          setScore((s) => s + earned);
          const nextRound = round + 1;
          setRound(nextRound);
          // Short pause before next round
          memorizeTimerRef.current = setTimeout(() => {
            startRound(nextRound);
          }, 800);
        }
      } else {
        // Wrong
        const newWrong = wrongClicks + 1;
        const newWrongTiles = new Set(wrongTiles).add(index);
        setWrongTiles(newWrongTiles);
        setWrongClicks(newWrong);

        if (newWrong >= levelConfig.maxWrongClicks) {
          // Failed round - show new grid after brief pause, 0 points
          memorizeTimerRef.current = setTimeout(() => {
            const nextRound = round + 1;
            setRound(nextRound);
            startRound(nextRound);
          }, 1000);
        }
      }
    },
    [phase, pattern, playerClicks, wrongClicks, wrongTiles, levelConfig, round, startRound]
  );

  // Cleanup on unmount
  useEffect(() => () => clearTimers(), [clearTimers]);

  return (
    <div
      className="app-root"
      style={{ backgroundImage: `url(${background.url})` }}
    >
      <div className="app-overlay" />

      {phase === PHASE.MENU && (
        <SetupScreen
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          backgroundId={backgroundId}
          setBackgroundId={setBackgroundId}
          onStartGame={handleStartGame}
          backgrounds={BACKGROUNDS}
        />
      )}

      {(phase === PHASE.MEMORIZE || phase === PHASE.RECALL) && (
        <GameBoard
          gridSize={levelConfig.gridSize}
          pattern={pattern}
          playerClicks={playerClicks}
          wrongTiles={wrongTiles}
          phase={phase}
          round={round}
          score={score}
          timeLeft={timeLeft}
          memorizeCountdown={memorizeCountdown}
          onTileClick={handleTileClick}
        />
      )}

      {phase === PHASE.GAME_OVER && (
        <GameOverScreen
          round={round}
          score={score}
          onPlayAgain={handleStartGame}
          onMainMenu={() => {
            clearTimers();
            setPhase(PHASE.MENU);
          }}
        />
      )}
    </div>
  );
}
