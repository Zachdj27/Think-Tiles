export default function Tile({ isLit, isCorrect, isWrong, onClick, disabled }) {
  let tileClass = 'tile';
  if (isLit) tileClass += ' tile--lit';
  if (isCorrect) tileClass += ' tile--correct';
  if (isWrong) tileClass += ' tile--wrong';

  return (
    <button
      className={tileClass}
      onClick={onClick}
      disabled={disabled || isCorrect || isWrong}
      aria-label={isLit ? 'lit tile' : 'tile'}
    />
  );
}
