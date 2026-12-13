import Phaser from 'phaser'

import { SCENE_KEYS } from '../config/sceneKeys'
import { GAME_CONSTANTS } from '../config/gameConstants'

export class BootScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.BOOT)
  }

  init(): void {
    console.log('[BOOT] Initializing system...')

    // Registrar información global del videojuego
    this.registry.set('gameName', GAME_CONSTANTS.NAME)
    this.registry.set('gameVersion', GAME_CONSTANTS.VERSION)

    this.registry.set('playerSpeed', GAME_CONSTANTS.PLAYER.SPEED)
    this.registry.set('tileSize', GAME_CONSTANTS.TILE_SIZE)

    console.log('[BOOT] Global configuration loaded')
  }

  create(): void {
    const { width, height } = this.scale

    this.cameras.main.setBackgroundColor(
      GAME_CONSTANTS.COLORS.BACKGROUND
    )

    this.add.text(
      width / 2,
      height / 2 - 45,
      GAME_CONSTANTS.NAME,
      {
        fontFamily: 'monospace',
        fontSize: '26px',
        fontStyle: 'bold',
        color: GAME_CONSTANTS.COLORS.PRIMARY,
      }
    ).setOrigin(0.5)

    this.add.text(
      width / 2,
      height / 2,
      'BOOTING SYSTEM...',
      {
        fontFamily: 'monospace',
        fontSize: '14px',
        color: GAME_CONSTANTS.COLORS.SECONDARY,
      }
    ).setOrigin(0.5)

    const statusText = this.add.text(
      width / 2,
      height / 2 + 35,
      'INITIALIZING CORE MODULES',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
        color: GAME_CONSTANTS.COLORS.MUTED,
      }
    ).setOrigin(0.5)

    // Animación del mensaje de estado
    this.tweens.add({
      targets: statusText,
      alpha: 0.2,
      duration: 500,
      yoyo: true,
      repeat: -1,
    })

    // Transición provisional a la escena de prueba
    this.time.delayedCall(2000, () => {
      console.log('[BOOT] System initialization completed')

      //this.scene.start(SCENE_KEYS.TEST) //Escena de prueba
      this.scene.start(SCENE_KEYS.PRELOAD)
    })
  }
}