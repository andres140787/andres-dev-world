import Phaser from 'phaser'
import { ASSET_KEYS } from '../config/assetKeys'

export type PlayerDirection =
  | 'down'
  | 'left'
  | 'right'
  | 'up'

export class PlayerAnimationManager {
  static create(scene: Phaser.Scene): void {
    const directions: PlayerDirection[] = [
      'down',
      'left',
      'right',
      'up',
    ]

    directions.forEach((direction, index) => {
      const offset = index * 10

      const idleKey = `player-idle-${direction}`
      const walkKey = `player-walk-${direction}`

      if (!scene.anims.exists(idleKey)) {
        scene.anims.create({
          key: idleKey,
          frames: scene.anims.generateFrameNumbers(
            ASSET_KEYS.PLAYER,
            {
              start: offset,
              end: offset + 3,
            }
          ),
          frameRate: 4,
          repeat: -1,
        })
      }

      if (!scene.anims.exists(walkKey)) {
        scene.anims.create({
          key: walkKey,
          frames: scene.anims.generateFrameNumbers(
            ASSET_KEYS.PLAYER,
            {
              start: offset + 4,
              end: offset + 9,
            }
          ),
          frameRate: 10,
          repeat: -1,
        })
      }
    })

    console.log('[ANIMATION] Player animations ready')
  }
}