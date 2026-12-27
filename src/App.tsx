import {
  lazy,
  Suspense,
  useState,
  useEffect,
  useCallback,
} from 'react'

import MainMenu from './components/menu/MainMenu'
import PauseMenu from './components/menu/PauseMenu'
import LoadingScreen from './components/layout/LoadingScreen'
import RecruiterView from './components/recruiter/RecruiterView'
import FullscreenButton from './components/controls/FullscreenButton'
import MobileControls from './components/controls/MobileControls'
import { useTouchDevice } from './hooks/useTouchDevice'

import type { AppMode } from './types/app.types'

const PhaserGame = lazy(
  () => import('./game/PhaserGame')
)

function App() {
  const [mode, setMode] = useState<AppMode>('menu')
  const [paused, setPaused] = useState(false)
  const [gameReady, setGameReady] = useState(false)

  const handleStartGame = () => {
    setPaused(false)
    setGameReady(false)
    setMode('game')
  }

  const handleGameReady = useCallback(() => {
    setGameReady(true)
  }, [])

  const handleExitGame = () => {
    setPaused(false)
    setGameReady(false)
    setMode('menu')

    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(console.error)
    }
  }

  const isTouchDevice = useTouchDevice()

  const [forceTouchControls, setForceTouchControls] =
    useState(false)

  const showTouchControls =
    isTouchDevice || forceTouchControls

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === 'Escape' &&
        !event.repeat &&
        mode === 'game' &&
        gameReady
      ) {
        event.preventDefault()

        setPaused((previous) => !previous)
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    )

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [mode, gameReady])

  if (mode === 'game') {
    return (
      <main className="screen-fade-in relative isolate w-full h-dvh bg-[#0a0612] overflow-hidden">

        <Suspense fallback={<LoadingScreen />}>
          <PhaserGame
            paused={paused}
            onReady={handleGameReady}
          />
        </Suspense>

        <button
          type="button"
          onClick={handleExitGame}
          className="fixed top-5 left-5 z-[9999] border border-purple-500 bg-[#0a0612] px-5 py-3 text-purple-400 text-sm font-bold cursor-pointer"
        >
          ← EXIT GAME
        </button>

        {gameReady && !paused && (
          <button
            type="button"
            onClick={() => setPaused(true)}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-[9999] border border-purple-500 bg-[#0a0612] px-5 py-3 text-purple-400 text-sm font-bold cursor-pointer"
          >
            PAUSE
          </button>
        )}

        {!paused && (
          <FullscreenButton
            touchMode={showTouchControls}
          />
        )}

        {/* Controles táctiles */}
        {gameReady && !paused && showTouchControls && (
          <MobileControls />
        )}

        {/* Activar controles desde PC */}
        {gameReady && !paused && !isTouchDevice && (
          <button
            type="button"
            onClick={() =>
              setForceTouchControls(
                (previous) => !previous
              )
            }
            className="
              fixed
              bottom-5
              left-5
              z-[9999]
              border
              border-purple-500
              bg-[#0a0612]/90
              px-4
              py-3
              text-xs
              font-bold
              text-purple-400
              cursor-pointer
            "
          >
            {
              forceTouchControls
                ? 'HIDE TOUCH'
                : 'TOUCH MODE'
            }
          </button>
        )}

        {paused && (
          <PauseMenu
            onResume={() => setPaused(false)}
            onExit={handleExitGame}
          />
        )}

      </main>
    )
  }

  if (mode === 'recruiter') {
    return (
      <RecruiterView
        onBack={() => setMode('menu')}
      />
    )
  }

  return (
    <MainMenu
      onStartGame={handleStartGame}
      onRecruiterMode={() => setMode('recruiter')}
    />
  )
}

export default App