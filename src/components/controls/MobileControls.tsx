import { useEffect } from 'react'

import VirtualJoystick from './VirtualJoystick'
import TouchActions from './TouchActions'

import { touchInputStore } from '../../game/systems/TouchInputStore'

export default function MobileControls() {
  useEffect(() => {
    touchInputStore.reset()

    const resetInput = () => {
      touchInputStore.reset()
    }

    window.addEventListener(
      'blur',
      resetInput
    )

    document.addEventListener(
      'visibilitychange',
      resetInput
    )

    return () => {
      window.removeEventListener(
        'blur',
        resetInput
      )

      document.removeEventListener(
        'visibilitychange',
        resetInput
      )

      touchInputStore.reset()
    }
  }, [])

  return (
    <div
      className="
        absolute
        inset-x-0
        bottom-16
        z-[9000]
        flex
        items-end
        justify-between
        px-4
        pointer-events-none
        sm:px-8
      "
    >
      <div className="pointer-events-auto">
        <VirtualJoystick />
      </div>

      <div className="pointer-events-auto">
        <TouchActions />
      </div>
    </div>
  )
}