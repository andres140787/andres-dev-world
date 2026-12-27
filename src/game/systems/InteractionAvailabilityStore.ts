import type { InteractionTarget } from '../../types/interaction.types'

type Listener = () => void

class InteractionAvailabilityStore {
  private target: InteractionTarget | null = null

  private listeners = new Set<Listener>()

  getSnapshot = (): InteractionTarget | null => {
    return this.target
  }

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener)

    return () => {
      this.listeners.delete(listener)
    }
  }

  setTarget(target: InteractionTarget | null): void {
    if (this.target === target) {
      return
    }

    this.target = target

    this.listeners.forEach((listener) => {
      listener()
    })
  }

  reset(): void {
    this.setTarget(null)
  }
}

export const interactionAvailabilityStore =
  new InteractionAvailabilityStore()