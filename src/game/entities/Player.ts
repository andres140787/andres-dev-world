import Phaser from 'phaser'

import { ASSET_KEYS } from '../config/assetKeys'
import { GAME_CONSTANTS } from '../config/gameConstants'

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number
  ) {
    super(scene, x, y, ASSET_KEYS.PLAYER)

    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.setCollideWorldBounds(true)
    this.setDepth(10)

    // Área de colisión alrededor de los pies.
    this.setSize(18, 14)
    this.setOffset(7, 18)
  }

  move(directionX: number, directionY: number): void {
    const direction = new Phaser.Math.Vector2(
      directionX,
      directionY
    )

    direction
      .normalize()
      .scale(GAME_CONSTANTS.PLAYER.SPEED)

    this.setVelocity(
      direction.x,
      direction.y
    )
  }

  stopMovement(): void {
    this.setVelocity(0, 0)
  }
}