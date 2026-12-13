export const GAME_CONSTANTS = {
  NAME: 'ANDRES DEV WORLD',
  VERSION: '0.1.0',

  WIDTH: 640,
  HEIGHT: 360,

  TILE_SIZE: 32,

  WORLD: {
    WIDTH: 1280,
    HEIGHT: 960,
  },

  COLORS: {
    BACKGROUND: '#0a0612',
    PRIMARY: '#a855f7',
    SECONDARY: '#22d3ee',
    TEXT: '#ffffff',
    MUTED: '#6b7280',
  },

  PLAYER: {
    SPEED: 120,
    SPAWN_X: 640,
    SPAWN_Y: 480,
  },
} as const