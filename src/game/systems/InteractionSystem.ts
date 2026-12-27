import { EventBus } from '../EventBus'
import { GAME_EVENTS } from '../config/gameEvents'

import type { Player } from '../entities/Player'
import type { PlayerDirection } from '../managers/PlayerAnimationManager'
import type { InteractionTarget } from '../../types/interaction.types'

export interface InteractionPayload {
  sceneKey: string
  x: number
  y: number
  direction: PlayerDirection
  target: InteractionTarget
}

export class InteractionSystem {
  private targets = new Map<string, InteractionTarget>()

  register(target: InteractionTarget): void {
    this.targets.set(target.id, target)

    console.log(
      '[INTERACTION] Target registered:',
      target.name
    )
  }

  unregister(id: string): void {
    this.targets.delete(id)
  }

  getTargets(): InteractionTarget[] {
    return Array.from(this.targets.values())
  }

  getNearestTarget(
    player: Player
  ): InteractionTarget | null {
    // Posición de los pies del personaje.
    const playerX = player.x

    const playerY =
      player.y + player.displayHeight / 2 - 5

    let nearestTarget: InteractionTarget | null = null
    let nearestDistance = Infinity

    for (const target of this.targets.values()) {
      const distance = Math.hypot(
        target.x - playerX,
        target.y - playerY
      )

      if (
        distance <= target.radius &&
        distance < nearestDistance
      ) {
        nearestTarget = target
        nearestDistance = distance
      }
    }

    return nearestTarget
  }

  requestInteraction(
    player: Player,
    sceneKey: string
  ): InteractionTarget | null {
    const target = this.getNearestTarget(player)

    if (!target) {
      console.log(
        '[INTERACTION] No target in range'
      )

      return null
    }

    const payload: InteractionPayload = {
      sceneKey,
      x: player.x,
      y: player.y,
      direction: player.getDirection(),
      target,
    }

    console.log(
      '[INTERACTION] Target selected:',
      payload
    )

    EventBus.emit(
      GAME_EVENTS.PLAYER_INTERACT,
      payload
    )

    return target
  }

  clear(): void {
    this.targets.clear()
  }
}