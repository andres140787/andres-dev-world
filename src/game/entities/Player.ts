import Phaser from 'phaser'

import { ASSET_KEYS } from '../config/assetKeys'
import { GAME_CONSTANTS } from '../config/gameConstants'

import { PlayerAnimationManager } from '../managers/PlayerAnimationManager'
import type { PlayerDirection } from '../managers/PlayerAnimationManager'

import { DepthSystem } from '../systems/DepthSystem'
import { ShadowSystem } from '../systems/ShadowSystem'

export class Player extends Phaser.Physics.Arcade.Sprite {
  private direction: PlayerDirection = 'down'

  private shadow!: Phaser.GameObjects.Ellipse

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

    // Área de colisión.
    this.setSize(14, 10)
    this.setOffset(9, 34)

    // Crear sombra.
    this.shadow = ShadowSystem.create(
      scene,
      x,
      y
    )

    // Inicializar animaciones.
    PlayerAnimationManager.create(scene)

    this.play('player-idle-down')

    // Inicializar profundidad.
    this.updateVisuals()
  }

  move(
    directionX: number,
    directionY: number
  ): void {
    if (directionX === 0 && directionY === 0) {
      this.stopMovement()
      return
    }

    const movement = new Phaser.Math.Vector2(
      directionX,
      directionY
    )

    movement
      .normalize()
      .scale(GAME_CONSTANTS.PLAYER.SPEED)

    this.setVelocity(
      movement.x,
      movement.y
    )

    this.updateDirection(
      directionX,
      directionY
    )

    this.play(
      `player-walk-${this.direction}`,
      true
    )
  }

  stopMovement(): void {
    this.setVelocity(0, 0)

    this.play(
      `player-idle-${this.direction}`,
      true
    )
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

  getDirection(): PlayerDirection {
    return this.direction
  }

  destroy(fromScene?: boolean): void {
    this.shadow?.destroy()

    super.destroy(fromScene)
  }
}