/**
 * Generate a random pattern of lit tile indices for a given grid size and count.
 * @param {number} gridSize - e.g. 4 means 4x4 = 16 tiles
 * @param {number} count - how many tiles to light up
 * @returns {Set<number>} set of lit tile indices
 */
export function generatePattern(gridSize, count) {
  const total = gridSize * gridSize;
  const indices = Array.from({ length: total }, (_, i) => i);
  // Fisher-Yates shuffle then take first `count`
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return new Set(indices.slice(0, count));
}

/**
 * Calculate how many tiles to light for a given round.
 */
export function getLitCount(levelConfig, round) {
  const count = levelConfig.litTiles.base + (round - 1) * levelConfig.litTiles.perRound;
  return Math.min(count, levelConfig.maxLitTiles);
}
