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
    RUN_SPEED: 210,

    WALK_ANIMATION_FPS: 10,
    RUN_ANIMATION_FPS: 16,

    SPAWN_X: 640,
    SPAWN_Y: 480,
  },

  INTERACTION: {
    DEFAULT_RADIUS: 48,
    ENTRANCE_OFFSET: 12,
    LOCK_DURATION: 250,
  },

} as const