import { useEffect,  useRef,  useState,  useSyncExternalStore,} from 'react'
import type { PointerEvent } from 'react'
import { touchInputStore } from '../../game/systems/TouchInputStore'
import { interactionAvailabilityStore } from '../../game/systems/InteractionAvailabilityStore'

export default function TouchActions() {

  const [running, setRunning] = useState(false)
  const runPointer = useRef<number | null>(null)

  const interactionTarget = useSyncExternalStore(
    interactionAvailabilityStore.subscribe,
    interactionAvailabilityStore.getSnapshot
  )

  const canInteract = interactionTarget !== null

  useEffect(() => {
    return () => {
      touchInputStore.setRunning(false)
    }
  }, [])

  const startRunning = (
    event: PointerEvent<HTMLButtonElement>
  ) => {
    if (runPointer.current !== null) {
      return
    }

    if (
      event.pointerType === 'mouse' &&
      event.button !== 0
    ) {
      return
    }

    event.preventDefault()

    runPointer.current = event.pointerId

    event.currentTarget.setPointerCapture(
      event.pointerId
    )

    setRunning(true)

    touchInputStore.setRunning(true)
  }

  const stopRunning = (
    event: PointerEvent<HTMLButtonElement>
  ) => {
    if (
      runPointer.current !== event.pointerId
    ) {
      return
    }

    runPointer.current = null

    setRunning(false)

    touchInputStore.setRunning(false)
  }

  return (
    <div className="flex items-end gap-4">

      {/* Botón correr */}
      <button
        type="button"
        aria-label="Correr"
        aria-pressed={running}
        onPointerDown={startRunning}
        onPointerUp={stopRunning}
        onPointerCancel={stopRunning}
        onLostPointerCapture={stopRunning}
        className={`
          h-14
          w-14
          rounded-full
          border-2
          border-purple-500
          text-xs
          font-bold
          touch-none
          select-none
          ${
            running
              ? 'bg-purple-600 text-white'
              : 'bg-[#0a0612]/80 text-purple-400'
          }
        `}
      >
        RUN
      </button>

      {/* Botón interactuar */}
      <button
        type="button"
        aria-label={
          canInteract
            ? `Interactuar con ${interactionTarget.name}`
            : 'Interactuar'
        }
        title={
          canInteract
            ? interactionTarget.name
            : 'No hay objetos cercanos'
        }
        onClick={() => {
          touchInputStore.triggerInteraction()
        }}
        className={`
          flex
          h-20
          w-20
          flex-col
          items-center
          justify-center
          rounded-full
          border-2
          touch-none
          select-none
          cursor-pointer
          transition-all
          duration-200

          ${
            canInteract
              ? `
                border-cyan-300
                bg-cyan-950/90
                text-cyan-300
                shadow-[0_0_20px_#22d3ee]
                active:bg-cyan-600
                active:text-white
              `
              : `
                border-cyan-900
                bg-[#0a0612]/80
                text-cyan-700
                opacity-60
              `
          }
        `}
      >
        <span className="text-2xl font-bold">
          E
        </span>

        <span className="text-[9px]">
          ACTION
        </span>
      </button>

    </div>
  )
}