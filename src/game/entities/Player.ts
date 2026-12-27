import Phaser from 'phaser'

import { ASSET_KEYS } from '../config/assetKeys'
import { GAME_CONSTANTS } from '../config/gameConstants'

import { PlayerAnimationManager } from '../managers/PlayerAnimationManager'
import type { PlayerDirection } from '../managers/PlayerAnimationManager'

import { DepthSystem } from '../systems/DepthSystem'
import { ShadowSystem } from '../systems/ShadowSystem'
import { PlayerStateMachine } from '../systems/PlayerStateMachine'

import { PLAYER_STATES } from '../../types/player.types'
import type { PlayerState } from '../../types/player.types'

export class Player extends Phaser.Physics.Arcade.Sprite {
  private direction: PlayerDirection = 'down'

  private shadow!: Phaser.GameObjects.Ellipse

  private readonly stateMachine =
    new PlayerStateMachine()

  private interactionRemaining = 0

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number
  ) {
    super(scene, x, y, ASSET_KEYS.PLAYER, 0)

    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.setScale(1.4)
    this.setCollideWorldBounds(true)

    // Mantener nuestra caja de colisión.
    this.setSize(14, 10)
    this.setOffset(9, 34)

    // Crear sombra.
    this.shadow = ShadowSystem.create(
      scene,
      x,
      y
    )

    // Registrar animaciones.
    PlayerAnimationManager.create(scene)

    this.play('player-idle-down')

    this.updateVisuals()
  }

  move(
    directionX: number,
    directionY: number,
    running = false
  ): void {
    if (!this.canControl()) {
      return
    }

    if (directionX === 0 && directionY === 0) {
      this.stopMovement()
      return
    }

    const nextState = running
      ? PLAYER_STATES.RUN
      : PLAYER_STATES.WALK

    if (!this.stateMachine.transition(nextState)) {
      return
    }

    const speed = running
      ? GAME_CONSTANTS.PLAYER.RUN_SPEED
      : GAME_CONSTANTS.PLAYER.SPEED

    const movement = new Phaser.Math.Vector2(
      directionX,
      directionY
    )

    movement.normalize().scale(speed)

    this.setVelocity(
      movement.x,
      movement.y
    )

    this.updateDirection(
      directionX,
      directionY
    )

    this.play(
      `player-${nextState}-${this.direction}`,
      true
    )
  }

  stopMovement(): void {
    if (!this.canControl()) {
      return
    }

    this.setVelocity(0, 0)

    this.stateMachine.transition(
      PLAYER_STATES.IDLE
    )

    this.play(
      `player-idle-${this.direction}`,
      true
    )
  }

  beginInteraction(): boolean {
    if (!this.canControl()) {
      return false
    }

    if (
      !this.stateMachine.transition(
        PLAYER_STATES.INTERACT
      )
    ) {
      return false
    }

    this.setVelocity(0, 0)

    this.interactionRemaining =
      GAME_CONSTANTS.INTERACTION.LOCK_DURATION

    this.play(
      `player-idle-${this.direction}`,
      true
    )

    return true
  }

  updateState(delta: number): void {
    if (
      !this.stateMachine.isState(
        PLAYER_STATES.INTERACT
      )
    ) {
      return
    }

    this.interactionRemaining -= delta

    if (this.interactionRemaining <= 0) {
      this.interactionRemaining = 0

      this.stateMachine.transition(
        PLAYER_STATES.IDLE
      )

      this.play(
        `player-idle-${this.direction}`,
        true
      )
    }
  }

  setControlsEnabled(enabled: boolean): void {
    if (!enabled) {
      this.interactionRemaining = 0

      this.stateMachine.transition(
        PLAYER_STATES.DISABLED
      )

      this.setVelocity(0, 0)

      this.play(
        `player-idle-${this.direction}`,
        true
      )

      return
    }

    if (
      this.stateMachine.isState(
        PLAYER_STATES.DISABLED
      )
    ) {
      this.stateMachine.transition(
        PLAYER_STATES.IDLE
      )

      this.play(
        `player-idle-${this.direction}`,
        true
      )
    }
  }

  canControl(): boolean {
    return this.stateMachine.canControl()
  }

  getState(): PlayerState {
    return this.stateMachine.getState()
  }

  isRunning(): boolean {
    return this.stateMachine.isState(
      PLAYER_STATES.RUN
    )
  }

  getDirection(): PlayerDirection {
    return this.direction
  }

  private updateDirection(
    directionX: number,
    directionY: number
  ): void {
    if (
      Math.abs(directionX) >
      Math.abs(directionY)
    ) {
      this.direction =
        directionX < 0 ? 'left' : 'right'
    } else if (directionY !== 0) {
      this.direction =
        directionY < 0 ? 'up' : 'down'
    }
  }

  updateVisuals(): void {
    const feetY =
      this.y + this.displayHeight / 2 - 5

    const depth = DepthSystem.getDepth(feetY)

    this.setDepth(depth)

    ShadowSystem.update(
      this.shadow,
      this.x,
      feetY,
      depth
    )
  }

  destroy(fromScene?: boolean): void {
    this.shadow?.destroy()

    super.destroy(fromScene)
  }
}