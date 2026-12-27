import Phaser from 'phaser'

import { ASSET_KEYS } from '../config/assetKeys'
import { GAME_CONSTANTS } from '../config/gameConstants'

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
      const runKey = `player-run-${direction}`

      // Animación de reposo.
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

      // Animación de caminata.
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
          frameRate:
            GAME_CONSTANTS.PLAYER.WALK_ANIMATION_FPS,
          repeat: -1,
        })
      }

      // Animación de carrera.
      if (!scene.anims.exists(runKey)) {
        scene.anims.create({
          key: runKey,
          frames: scene.anims.generateFrameNumbers(
            ASSET_KEYS.PLAYER,
            {
              start: offset + 4,
              end: offset + 9,
            }
          ),
          frameRate:
            GAME_CONSTANTS.PLAYER.RUN_ANIMATION_FPS,
          repeat: -1,
        })
      }
    })

    console.log(
      '[ANIMATION] Idle, walk and run animations ready'
    )
  }
}