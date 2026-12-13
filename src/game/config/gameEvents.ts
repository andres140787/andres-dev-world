export const GAME_EVENTS = {
  SCENE_READY: 'scene-ready',
  GAME_READY: 'game-ready',

  PLAYER_MOVE: 'player-move',
  PLAYER_INTERACT: 'player-interact',

  OPEN_DIALOG: 'open-dialog',
  CLOSE_DIALOG: 'close-dialog',

  OPEN_PROJECT: 'open-project',
  CLOSE_PROJECT: 'close-project',

  OPEN_INVENTORY: 'open-inventory',
  CLOSE_INVENTORY: 'close-inventory',

  CHANGE_SCENE: 'change-scene',

  PAUSE_GAME: 'pause-game',
  RESUME_GAME: 'resume-game',

  RETURN_TO_MENU: 'return-to-menu',
} as const