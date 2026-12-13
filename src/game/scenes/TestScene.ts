import Phaser from 'phaser'
import { EventBus } from '../EventBus'
import { GAME_EVENTS } from '../config/gameEvents'
import { SCENE_KEYS } from '../config/sceneKeys'
import { ASSET_KEYS } from '../config/assetKeys'

export class TestScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.TEST)
  }

  create(): void {
    const { width, height } = this.scale

    this.cameras.main.setBackgroundColor('#0a0612')

    const graphics = this.add.graphics()

    graphics.lineStyle(1, 0x392050, 0.5)

    for (let x = 0; x <= width; x += 32) {
      graphics.lineBetween(x, 0, x, height)
    }

    for (let y = 0; y <= height; y += 32) {
      graphics.lineBetween(0, y, width, y)
    }

    this.add.text(
      width / 2,
      height / 2 - 60,
      'ANDRES DEV WORLD',
      {
        fontFamily: 'monospace',
        fontSize: '24px',
        color: '#c084fc',
        fontStyle: 'bold',
      }
    ).setOrigin(0.5)

    this.add.text(
      width / 2,
      height / 2,
      'PHASER ENGINE ONLINE',
      {
        fontFamily: 'monospace',
        fontSize: '14px',
        color: '#22d3ee',
      }
    ).setOrigin(0.5)

    this.add.image(
      width / 2,
      height / 2 + 60,
      ASSET_KEYS.PLAYER
    ).setScale(2)

    // Notificar a React que la escena está preparada
    EventBus.emit(GAME_EVENTS.SCENE_READY, this)
  }
}