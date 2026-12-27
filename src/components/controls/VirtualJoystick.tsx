import { useEffect, useRef, useState } from 'react'

import type { PointerEvent } from 'react'

import { touchInputStore } from '../../game/systems/TouchInputStore'

const MAX_DISTANCE = 36
const DEAD_ZONE = 0.15

export default function VirtualJoystick() {
  const pointerId = useRef<number | null>(null)

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  const resetJoystick = () => {
    pointerId.current = null

    setPosition({
      x: 0,
      y: 0,
    })

    touchInputStore.setMovement(0, 0)
  }

  useEffect(() => {
    return () => {
      touchInputStore.setMovement(0, 0)
    }
  }, [])

  const updateJoystick = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    const bounds =
      event.currentTarget.getBoundingClientRect()

    const centerX =
      bounds.left + bounds.width / 2

    const centerY =
      bounds.top + bounds.height / 2

    let x = event.clientX - centerX
    let y = event.clientY - centerY

    const distance = Math.hypot(x, y)

    if (distance > MAX_DISTANCE) {
      x = (x / distance) * MAX_DISTANCE
      y = (y / distance) * MAX_DISTANCE
    }

    setPosition({ x, y })

    const normalizedX = x / MAX_DISTANCE
    const normalizedY = y / MAX_DISTANCE

    if (
      Math.hypot(normalizedX, normalizedY) <
      DEAD_ZONE
    ) {
      touchInputStore.setMovement(0, 0)

      return
    }

    touchInputStore.setMovement(
      normalizedX,
      normalizedY
    )
  }

  const handlePointerDown = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (pointerId.current !== null) {
      return
    }

    if (
      event.pointerType === 'mouse' &&
      event.button !== 0
    ) {
      return
    }

    event.preventDefault()

    pointerId.current = event.pointerId

    event.currentTarget.setPointerCapture(
      event.pointerId
    )

    updateJoystick(event)
  }

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      pointerId.current !== event.pointerId
    ) {
      return
    }

    event.preventDefault()

    updateJoystick(event)
  }

  const handlePointerEnd = (
    event: PointerEvent<HTMLDivElement>
  ) => {
    if (
      pointerId.current !== event.pointerId
    ) {
      return
    }

    resetJoystick()
  }

  return (
    <div
      aria-label="Joystick de movimiento"
      className="
        relative
        h-32
        w-32
        touch-none
        select-none
        rounded-full
        border-2
        border-purple-500/70
        bg-[#0a0612]/80
        shadow-[0_0_20px_#581c8755]
        cursor-grab
        active:cursor-grabbing
      "
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onLostPointerCapture={handlePointerEnd}
    >
      {/* Anillo interior */}
      <div className="absolute inset-3 rounded-full border border-purple-500/20 pointer-events-none" />

      {/* Indicadores de dirección */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-purple-400 text-xs pointer-events-none">
        ▲
      </div>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-purple-400 text-xs pointer-events-none">
        ▼
      </div>

      <div className="absolute left-2 top-1/2 -translate-y-1/2 text-purple-400 text-xs pointer-events-none">
        ◀
      </div>

      <div className="absolute right-2 top-1/2 -translate-y-1/2 text-purple-400 text-xs pointer-events-none">
        ▶
      </div>

      {/* Palanca central */}
      <div
        className="
          absolute
          top-1/2
          left-1/2
          h-14
          w-14
          rounded-full
          border-2
          border-purple-300
          bg-purple-600/80
          shadow-[0_0_15px_#a855f7]
          pointer-events-none
        "
        style={{
          transform: `
            translate(
              calc(-50% + ${position.x}px),
              calc(-50% + ${position.y}px)
            )
          `,
        }}
      >
        <div className="absolute inset-2 rounded-full border border-purple-200/40" />
      </div>
    </div>
  )
}