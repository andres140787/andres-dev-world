export interface MovementInput {
  x: number
  y: number
}

export interface PlayerInput {
  movement: MovementInput
  running: boolean
  interacting: boolean
}