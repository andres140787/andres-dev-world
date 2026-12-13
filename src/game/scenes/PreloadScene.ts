import Phaser from 'phaser'

import { SCENE_KEYS } from '../config/sceneKeys'
import { GAME_CONSTANTS } from '../config/gameConstants'
import { ASSET_KEYS } from '../config/assetKeys'
import { ASSET_PATHS } from '../config/assetPaths'

export class PreloadScene extends Phaser.Scene {
  private progressBar!: Phaser.GameObjects.Graphics
  private progressText!: Phaser.GameObjects.Text
  private assetText!: Phaser.GameObjects.Text

  private failedAssets: string[] = []

  constructor() {
    super(SCENE_KEYS.PRELOAD)
  }

  init(): void {
    this.failedAssets = []

    console.log('[PRELOAD] Preparing asset loader')
  }

  preload(): void {
    const { width, height } = this.scale

    this.cameras.main.setBackgroundColor(
      GAME_CONSTANTS.COLORS.BACKGROUND
    )

    // Título
    this.add.text(
      width / 2,
      height / 2 - 85,
      GAME_CONSTANTS.NAME,
      {
        fontFamily: 'monospace',
        fontSize: '26px',
        fontStyle: 'bold',
        color: GAME_CONSTANTS.COLORS.PRIMARY,
      }
    ).setOrigin(0.5)

    // Mensaje principal
    this.add.text(
      width / 2,
      height / 2 - 45,
      'LOADING CYBERPUNK WORLD',
      {
        fontFamily: 'monospace',
        fontSize: '13px',
        color: GAME_CONSTANTS.COLORS.SECONDARY,
      }
    ).setOrigin(0.5)

    // Contenedor de la barra
    const progressBox = this.add.graphics()

    progressBox.fillStyle(0x241333, 1)

    progressBox.fillRect(
      width / 2 - 162,
      height / 2 - 12,
      324,
      24
    )

    progressBox.lineStyle(1, 0xa855f7, 1)

    progressBox.strokeRect(
      width / 2 - 162,
      height / 2 - 12,
      324,
      24
    )

    // Barra de progreso
    this.progressBar = this.add.graphics()

    // Porcentaje
    this.progressText = this.add.text(
      width / 2,
      height / 2 + 32,
      '0%',
      {
        fontFamily: 'monospace',
        fontSize: '18px',
        color: GAME_CONSTANTS.COLORS.SECONDARY,
      }
    ).setOrigin(0.5)

    // Recurso actual
    this.assetText = this.add.text(
      width / 2,
      height / 2 + 65,
      'INITIALIZING ASSET LOADER...',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
        color: GAME_CONSTANTS.COLORS.MUTED,
      }
    ).setOrigin(0.5)

    // Registrar eventos del cargador
    this.load.on(
      'progress',
      this.handleProgress,
      this
    )

    this.load.on(
      'fileprogress',
      this.handleFileProgress,
      this
    )

    this.load.on(
      'loaderror',
      this.handleLoadError,
      this
    )

    this.load.once(
      'complete',
      this.handleComplete,
      this
    )

    // Limpiar eventos al salir de la escena
    this.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      this.cleanup,
      this
    )

    // Cargar recursos
    /*this.load.svg(
      ASSET_KEYS.PLAYER,
      ASSET_PATHS.PLAYER
    )*/

    this.load.spritesheet(
      ASSET_KEYS.PLAYER,
      ASSET_PATHS.PLAYER,
      {
        frameWidth: 32,
        frameHeight: 48,
      }
    )
  }

  private handleProgress(value: number): void {
    const { width, height } = this.scale

    this.progressBar.clear()

    this.progressBar.fillStyle(0xa855f7, 1)

    this.progressBar.fillRect(
      width / 2 - 158,
      height / 2 - 8,
      316 * value,
      16
    )

    this.progressText.setText(
      `${Math.floor(value * 100)}%`
    )
  }

  private handleFileProgress(
    file: Phaser.Loader.File
  ): void {
    this.assetText.setText(`LOADING: ${file.key}`)

    console.log('[PRELOAD] Loading asset:', file.key)
  }

  private handleLoadError(
    file: Phaser.Loader.File
  ): void {
    this.failedAssets.push(file.key)

    console.error(
      '[PRELOAD] Failed to load asset:',
      file.key
    )
  }

  private handleComplete(): void {
    if (this.failedAssets.length > 0) {
      this.assetText
        .setText('ERROR LOADING ASSETS')
        .setColor('#ef4444')

      return
    }

    this.handleProgress(1)

    this.assetText
      .setText('ALL ASSETS LOADED')
      .setColor(GAME_CONSTANTS.COLORS.SECONDARY)

    console.log('[PRELOAD] All assets loaded')
  }

  create(): void {
    if (this.failedAssets.length > 0) {
      console.error(
        '[PRELOAD] Initialization stopped:',
        this.failedAssets
      )

      return
    }

    this.time.delayedCall(1200, () => {
      console.log('[PRELOAD] Starting next scene')

      this.scene.start(SCENE_KEYS.CITY)
    })
  }

  private cleanup(): void {
    this.load.off(
      'progress',
      this.handleProgress,
      this
    )

    this.load.off(
      'fileprogress',
      this.handleFileProgress,
      this
    )

    this.load.off(
      'loaderror',
      this.handleLoadError,
      this
    )

    this.load.off(
      'complete',
      this.handleComplete,
      this
    )
  }
}