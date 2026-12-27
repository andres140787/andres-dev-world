export const PLAYER_STATES = {
  IDLE: 'idle',
  WALK: 'walk',
  RUN: 'run',
  INTERACT: 'interact',
  DISABLED: 'disabled',
} as const

export type PlayerState =
  (typeof PLAYER_STATES)[keyof typeof PLAYER_STATES]