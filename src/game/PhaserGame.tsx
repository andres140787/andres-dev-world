import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

import { createGameConfig } from './config/gameConfig'
import { GAME_EVENTS } from './config/gameEvents'
import { SCENE_KEYS } from './config/sceneKeys'
import { EventBus } from './EventBus'

interface PhaserGameProps {
  paused: boolean
  onReady: () => void
}

export default function PhaserGame({
  paused,
  onReady,
}: PhaserGameProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)

  useEffect(() => {
    const container = containerRef.current

    if (!container) {
      return
    }

    const handleSceneReady = (scene: Phaser.Scene) => {
      console.log(
        '[REACT] Escena preparada:',
        scene.scene.key
      )

      EventBus.emit(GAME_EVENTS.GAME_READY, scene)

      if (scene.scene.key === SCENE_KEYS.CITY) {
        onReady()
      }
    }

    EventBus.on(
      GAME_EVENTS.SCENE_READY,
      handleSceneReady
    )

    const frameId = requestAnimationFrame(() => {
      if (!gameRef.current) {
        gameRef.current = new Phaser.Game(
          createGameConfig(container)
        )
      }
    })

    return () => {
      cancelAnimationFrame(frameId)

      EventBus.off(
        GAME_EVENTS.SCENE_READY,
        handleSceneReady
      )

      if (gameRef.current) {
        gameRef.current.destroy(true)
        gameRef.current = null
      }
    }
  }, [onReady])

  // Administrar el estado de pausa.
  useEffect(() => {
    const game = gameRef.current

    if (!game) {
      return
    }

    const city = game.scene.getScene(SCENE_KEYS.CITY)

    if (!city) {
      return
    }

    if (
      paused &&
      game.scene.isActive(SCENE_KEYS.CITY)
    ) {
      city.input.keyboard?.resetKeys()

      game.scene.pause(SCENE_KEYS.CITY)

      EventBus.emit(GAME_EVENTS.PAUSE_GAME)

      console.log('[GAME] Game paused')
    }

    if (
      !paused &&
      game.scene.isPaused(SCENE_KEYS.CITY)
    ) {
      city.input.keyboard?.resetKeys()

      game.scene.resume(SCENE_KEYS.CITY)

      EventBus.emit(GAME_EVENTS.RESUME_GAME)

      console.log('[GAME] Game resumed')
    }
  }, [paused])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
    />
  )
}