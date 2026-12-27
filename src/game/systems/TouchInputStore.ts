import type { MovementInput } from '../../types/input.types'

class TouchInputStore {
  private movement: MovementInput = {
    x: 0,
    y: 0,
  }

  private running = false
  private interacting = false

  setMovement(x: number, y: number): void {
    const length = Math.hypot(x, y)
    const divisor = Math.max(1, length)

    this.movement = {
      x: x / divisor,
      y: y / divisor,
    }
  }

  getMovement(): MovementInput {
    return { ...this.movement }
  }

  setRunning(running: boolean): void {
    this.running = running
  }

  isRunning(): boolean {
    return this.running
  }

  triggerInteraction(): void {
    this.interacting = true
  }

  consumeInteraction(): boolean {
    const interacting = this.interacting

    this.interacting = false

    return interacting
  }

  reset(): void {
    this.movement = {
      x: 0,
      y: 0,
    }

    this.running = false
    this.interacting = false
  }
}

export const touchInputStore = new TouchInputStore()