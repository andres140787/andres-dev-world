import { PLAYER_STATES } from '../../types/player.types'
import type { PlayerState } from '../../types/player.types'

const STATE_TRANSITIONS: Record<
  PlayerState,
  readonly PlayerState[]
> = {
  idle: [
    PLAYER_STATES.WALK,
    PLAYER_STATES.RUN,
    PLAYER_STATES.INTERACT,
    PLAYER_STATES.DISABLED,
  ],

  walk: [
    PLAYER_STATES.IDLE,
    PLAYER_STATES.RUN,
    PLAYER_STATES.INTERACT,
    PLAYER_STATES.DISABLED,
  ],

  run: [
    PLAYER_STATES.IDLE,
    PLAYER_STATES.WALK,
    PLAYER_STATES.INTERACT,
    PLAYER_STATES.DISABLED,
  ],

  interact: [
    PLAYER_STATES.IDLE,
    PLAYER_STATES.DISABLED,
  ],

  disabled: [
    PLAYER_STATES.IDLE,
  ],
}

export class PlayerStateMachine {
  private state: PlayerState = PLAYER_STATES.IDLE

  getState(): PlayerState {
    return this.state
  }

  isState(state: PlayerState): boolean {
    return this.state === state
  }

  canTransition(nextState: PlayerState): boolean {
    return (
      this.state === nextState ||
      STATE_TRANSITIONS[this.state].includes(nextState)
    )
  }

  transition(nextState: PlayerState): boolean {
    if (this.state === nextState) {
      return true
    }

    if (!this.canTransition(nextState)) {
      return false
    }

    const previousState = this.state

    this.state = nextState

    console.log(
      `[PLAYER STATE] ${previousState} -> ${nextState}`
    )

    return true
  }

  canControl(): boolean {
    return (
      this.state === PLAYER_STATES.IDLE ||
      this.state === PLAYER_STATES.WALK ||
      this.state === PLAYER_STATES.RUN
    )
  }
}