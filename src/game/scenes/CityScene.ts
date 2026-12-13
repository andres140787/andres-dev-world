import Phaser from 'phaser'

import { GAME_LAYERS } from '../config/gameLayers'
import { DepthSystem } from '../systems/DepthSystem'
import { SCENE_KEYS } from '../config/sceneKeys'
import { GAME_CONSTANTS } from '../config/gameConstants'
import { GAME_EVENTS } from '../config/gameEvents'
import { EventBus } from '../EventBus'

import { Player } from '../entities/Player'

import { CITY_BUILDINGS } from '../../data/cityBuildings'
import type { CityBuilding } from '../../data/cityBuildings'

export class CityScene extends Phaser.Scene {
  private player!: Player

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys

  private wasd!: {
    W: Phaser.Input.Keyboard.Key
    A: Phaser.Input.Keyboard.Key
    S: Phaser.Input.Keyboard.Key
    D: Phaser.Input.Keyboard.Key
  }

  private cityGraphics!: Phaser.GameObjects.Graphics

  constructor() {
    super(SCENE_KEYS.CITY)
  }

  create(): void {
    console.log('[CITY] Creating Cyber City...')

    const { WIDTH, HEIGHT } = GAME_CONSTANTS.WORLD

    // Configurar los límites del mundo.
    this.physics.world.setBounds(
      0,
      0,
      WIDTH,
      HEIGHT
    )

    this.cameras.main.setBounds(
      0,
      0,
      WIDTH,
      HEIGHT
    )

    this.cityGraphics = this.add.graphics()
    this.cityGraphics.setDepth(GAME_LAYERS.GROUND)

    // Construir el escenario.
    this.createGround()
    this.createRoads()
    this.createCrosswalks()

    // Crear personaje.
    this.player = new Player(
      this,
      GAME_CONSTANTS.PLAYER.SPAWN_X,
      GAME_CONSTANTS.PLAYER.SPAWN_Y
    )

    this.events.on(
      Phaser.Scenes.Events.POST_UPDATE,
      this.updatePlayerVisuals,
      this
    )

    this.events.once(
      Phaser.Scenes.Events.SHUTDOWN,
      () => {
        this.events.off(
          Phaser.Scenes.Events.POST_UPDATE,
          this.updatePlayerVisuals,
          this
        )
      }
    )

    // Construir edificios.
    CITY_BUILDINGS.forEach((building) => {
      this.createBuilding(building)
    })

    this.createStreetLights()

    // Configurar controles.
    this.createControls()

    // Configurar cámara.
    this.cameras.main.startFollow(
      this.player,
      true,
      0.1,
      0.1
    )

    this.cameras.main.setRoundPixels(true)

    // Interfaz provisional.
    this.createHUD()

    console.log('[CITY] Cyber City ready')

    EventBus.emit(
      GAME_EVENTS.SCENE_READY,
      this
    )
  }

  private createGround(): void {
    const { WIDTH, HEIGHT } = GAME_CONSTANTS.WORLD

    const graphics = this.cityGraphics

    graphics.fillStyle(0x171522, 1)
    graphics.fillRect(0, 0, WIDTH, HEIGHT)

    graphics.lineStyle(1, 0x292438, 0.6)

    for (let x = 0; x <= WIDTH; x += 32) {
      graphics.lineBetween(x, 0, x, HEIGHT)
    }

    for (let y = 0; y <= HEIGHT; y += 32) {
      graphics.lineBetween(0, y, WIDTH, y)
    }
  }

  private createRoads(): void {
    const { WIDTH, HEIGHT } = GAME_CONSTANTS.WORLD
    const graphics = this.cityGraphics

    // Aceras.
    graphics.fillStyle(0x393342, 1)

    graphics.fillRect(520, 0, 240, HEIGHT)
    graphics.fillRect(0, 240, WIDTH, 96)
    graphics.fillRect(0, 544, WIDTH, 112)

    // Calles.
    graphics.fillStyle(0x202331, 1)

    graphics.fillRect(544, 0, 192, HEIGHT)
    graphics.fillRect(0, 256, WIDTH, 64)
    graphics.fillRect(0, 560, WIDTH, 80)

    // Bordes de las calles.
    graphics.lineStyle(2, 0x555168, 1)

    graphics.lineBetween(544, 0, 544, HEIGHT)
    graphics.lineBetween(736, 0, 736, HEIGHT)

    graphics.lineBetween(0, 256, WIDTH, 256)
    graphics.lineBetween(0, 320, WIDTH, 320)

    graphics.lineBetween(0, 560, WIDTH, 560)
    graphics.lineBetween(0, 640, WIDTH, 640)

    // Líneas centrales discontinuas.
    graphics.fillStyle(0x8b8498, 0.8)

    for (let y = 0; y < HEIGHT; y += 48) {
      if (
        (y >= 240 && y < 336) ||
        (y >= 544 && y < 656)
      ) {
        continue
      }

      graphics.fillRect(638, y, 4, 24)
    }

    for (let x = 0; x < WIDTH; x += 48) {
      if (x >= 520 && x < 760) {
        continue
      }

      graphics.fillRect(x, 286, 24, 4)
      graphics.fillRect(x, 598, 24, 4)
    }
  }

  private createCrosswalks(): void {
    const graphics = this.cityGraphics

    graphics.fillStyle(0xb0a9ba, 0.65)

    // Pasos peatonales.
    for (const y of [226, 338, 530, 658]) {
      for (let x = 556; x < 724; x += 20) {
        graphics.fillRect(x, y, 10, 14)
      }
    }
  }

  private createBuilding(building: CityBuilding): void {
    const {
      x,
      y,
      width,
      height,
      color,
      name,
    } = building

    const graphics = this.add.graphics()

    const buildingDepth = DepthSystem.getDepth(
      y + height
    )

    // Sombra del edificio.
    graphics.fillStyle(0x08060e, 0.7)
    graphics.fillRect(
      x + 8,
      y + 8,
      width,
      height
    )

    // Estructura principal.
    graphics.fillStyle(0x292039, 1)
    graphics.fillRect(x, y, width, height)

    // Contorno neón.
    graphics.lineStyle(2, color, 1)
    graphics.strokeRect(x, y, width, height)

    // Techo.
    graphics.fillStyle(0x191627, 1)

    graphics.fillRect(
      x + 12,
      y + 12,
      width - 24,
      height - 60
    )

    // Detalles del techo.
    graphics.fillStyle(0x383049, 1)

    graphics.fillRect(
      x + 28,
      y + 26,
      48,
      36
    )

    graphics.fillRect(
      x + width - 84,
      y + 22,
      48,
      48
    )

    // Ventanas iluminadas.
    for (
      let windowX = x + 24;
      windowX < x + width - 24;
      windowX += 44
    ) {
      graphics.fillStyle(color, 0.15)

      graphics.fillRect(
        windowX - 3,
        y + height - 42,
        30,
        24
      )

      graphics.fillStyle(color, 0.75)

      graphics.fillRect(
        windowX,
        y + height - 39,
        24,
        18
      )
    }

    // Entrada principal.
    graphics.fillStyle(0x0a0612, 1)

    graphics.fillRect(
      x + width / 2 - 20,
      y + height - 36,
      40,
      36
    )

    graphics.lineStyle(2, color, 1)

    graphics.strokeRect(
      x + width / 2 - 20,
      y + height - 36,
      40,
      36
    )

    // Letrero del edificio.
    const hexColor = Phaser.Display.Color
      .IntegerToColor(color)
      .rgba

    this.add.text(
      x + width / 2,
      y + 84,
      name,
      {
        fontFamily: 'monospace',
        fontSize: '16px',
        fontStyle: 'bold',
        color: hexColor,
        backgroundColor: '#0a0612',
        padding: {
          x: 12,
          y: 6,
        },
      }
    ).setOrigin(0.5).setDepth(buildingDepth + 0.01)

    graphics.setDepth(buildingDepth)

    // Crear cuerpo estático para las colisiones.
    const collisionBody = this.add.rectangle(
      x + width / 2,
      y + height / 2,
      width,
      height
    )

    collisionBody.setVisible(false)

    this.physics.add.existing(
      collisionBody,
      true
    )

    this.physics.add.collider(
      this.player,
      collisionBody
    )
  }

  private createStreetLights(): void {
    const positions = [
      { x: 528, y: 80 },
      { x: 752, y: 80 },

      { x: 528, y: 400 },
      { x: 752, y: 400 },

      { x: 528, y: 480 },
      { x: 752, y: 480 },

      { x: 528, y: 720 },
      { x: 752, y: 720 },

      { x: 528, y: 880 },
      { x: 752, y: 880 },
    ]

    positions.forEach(({ x, y }) => {
      // Iluminación sobre el suelo.
      const glow = this.add.graphics()

      glow.fillStyle(0x22d3ee, 0.04)
      glow.fillCircle(x, y, 26)

      glow.fillStyle(0x22d3ee, 0.08)
      glow.fillCircle(x, y, 18)

      glow.fillStyle(0x22d3ee, 0.15)
      glow.fillCircle(x, y, 10)

      glow.setDepth(GAME_LAYERS.DECORATION)

      // Estructura independiente.
      const lamp = this.add.graphics()

      lamp.fillStyle(0x777789, 1)
      lamp.fillRect(x - 2, y, 4, 16)

      lamp.fillStyle(0x22d3ee, 1)
      lamp.fillRect(x - 6, y - 3, 12, 6)

      lamp.setDepth(
        DepthSystem.getDepth(y + 16)
      )
    })
  }

  private createControls(): void {
    const keyboard = this.input.keyboard

    if (!keyboard) {
      return
    }

    this.cursors = keyboard.createCursorKeys()

    this.wasd = {
      W: keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.W
      ),
      A: keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.A
      ),
      S: keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.S
      ),
      D: keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.D
      ),
    }
  }

  private createHUD(): void {
    const { width, height } = this.scale

    this.add.text(
      width - 12,
      12,
      'CYBER CITY // DISTRICT 01',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
        color: '#22d3ee',
        backgroundColor: '#0a0612',
        padding: {
          x: 8,
          y: 5,
        },
      }
    )
      .setOrigin(1, 0)
      .setScrollFactor(0)
      .setDepth(GAME_LAYERS.HUD)

    this.add.text(
      width / 2,
      height - 12,
      'WASD / ARROWS - MOVE',
      {
        fontFamily: 'monospace',
        fontSize: '10px',
        color: '#c084fc',
        backgroundColor: '#0a0612',
        padding: {
          x: 8,
          y: 5,
        },
      }
    )
      .setOrigin(0.5, 1)
      .setScrollFactor(0)
      .setDepth(100)
  }

  private updatePlayerVisuals(): void {
    if (this.player?.active) {
      this.player.updateVisuals()
    }
  }

  update(): void {
    if (
      !this.player ||
      !this.cursors ||
      !this.wasd
    ) {
      return
    }

    let directionX = 0
    let directionY = 0

    if (
      this.cursors.left.isDown ||
      this.wasd.A.isDown
    ) {
      directionX -= 1
    }

    if (
      this.cursors.right.isDown ||
      this.wasd.D.isDown
    ) {
      directionX += 1
    }

    if (
      this.cursors.up.isDown ||
      this.wasd.W.isDown
    ) {
      directionY -= 1
    }

    if (
      this.cursors.down.isDown ||
      this.wasd.S.isDown
    ) {
      directionY += 1
    }

    if (directionX === 0 && directionY === 0) {
      this.player.stopMovement()
      return
    }

    this.player.move(
      directionX,
      directionY
    )
  }
}