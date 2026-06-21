// Level configuration
export const LEVELS = {
  easy: {
    label: 'Easy',
    gridSize: 4, // 4x4
    litTiles: { base: 3, perRound: 1 }, // starts with 3, +1 each round
    memorizeTime: 3000, // ms to show pattern
    maxLitTiles: 8,
    pointsPerTile: 10,
    maxWrongClicks: 2,
  },
  normal: {
    label: 'Normal',
    gridSize: 4,
    litTiles: { base: 4, perRound: 1 },
    memorizeTime: 2500,
    maxLitTiles: 10,
    pointsPerTile: 15,
    maxWrongClicks: 2,
  },
  hardcore: {
    label: 'Hardcore',
    gridSize: 4,
    litTiles: { base: 5, perRound: 1 },
    memorizeTime: 1500,
    maxLitTiles: 12,
    pointsPerTile: 25,
    maxWrongClicks: 1,
  },
};

export const BACKGROUNDS = [
  {
    id: 'forest',
    label: 'Forest Ruins',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=80',
  },
  {
    id: 'lighthouse',
    label: 'Dark Tower',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&q=80',
  },
  {
    id: 'storm',
    label: 'Storm Pass',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80',
  },
  {
    id: 'canyon',
    label: 'Ancient Canyon',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
  },
];

export const GAME_DURATION = 45; // seconds
