import Phaser from 'phaser'

import { touchInputStore } from '../systems/TouchInputStore'
import type {
  MovementInput,
  PlayerInput,
} from '../../types/input.types'

export class InputManager {
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys

  private wasd?: {
    W: Phaser.Input.Keyboard.Key
    A: Phaser.Input.Keyboard.Key
    S: Phaser.Input.Keyboard.Key
    D: Phaser.Input.Keyboard.Key
  }

  private shiftKey?: Phaser.Input.Keyboard.Key
  private interactKey?: Phaser.Input.Keyboard.Key

  private enabled = true

  constructor(scene: Phaser.Scene) {
    const keyboard = scene.input.keyboard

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

    this.shiftKey = keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SHIFT
    )

    this.interactKey = keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.E
    )

    console.log('[INPUT] InputManager ready')
  }

  getMovement(): MovementInput {
    if (!this.enabled) {
      return { x: 0, y: 0 }
    }

    let x = 0
    let y = 0

    if (
      this.cursors?.left.isDown ||
      this.wasd?.A.isDown
    ) {
      x -= 1
    }

    if (
      this.cursors?.right.isDown ||
      this.wasd?.D.isDown
    ) {
      x += 1
    }

    if (
      this.cursors?.up.isDown ||
      this.wasd?.W.isDown
    ) {
      y -= 1
    }

    if (
      this.cursors?.down.isDown ||
      this.wasd?.S.isDown
    ) {
      y += 1
    }

    // Priorizar el teclado si está siendo utilizado.
    if (x !== 0 || y !== 0) {
      return { x, y }
    }

    // Obtener movimiento del joystick.
    return touchInputStore.getMovement()
  }

  isRunning(): boolean {
    return (
      this.enabled &&
      (
        Boolean(this.shiftKey?.isDown) ||
        touchInputStore.isRunning()
      )
    )
  }

  isInteracting(): boolean {
    if (!this.enabled) {
      return false
    }

    const keyboardInteraction =
      this.interactKey
        ? Phaser.Input.Keyboard.JustDown(
            this.interactKey
          )
        : false

    const touchInteraction =
      touchInputStore.consumeInteraction()

    return (
      keyboardInteraction ||
      touchInteraction
    )
  }

  getInput(): PlayerInput {
    return {
      movement: this.getMovement(),
      running: this.isRunning(),
      interacting: this.isInteracting(),
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled

    this.reset()
  }

  isEnabled(): boolean {
    return this.enabled
  }

  reset(): void {
    if (this.cursors) {
      Object.values(this.cursors).forEach((key) => {
        key.reset()
      })
    }

    if (this.wasd) {
      Object.values(this.wasd).forEach((key) => {
        key.reset()
      })
    }

    this.shiftKey?.reset()
    this.interactKey?.reset()
    touchInputStore.reset()
  }

  destroy(): void {
    this.reset()
    this.enabled = false

    this.cursors = undefined
    this.wasd = undefined
    this.shiftKey = undefined
    this.interactKey = undefined
  }
  
}