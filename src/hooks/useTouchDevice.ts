import { useEffect, useState } from 'react'

export function useTouchDevice(): boolean {
  const [isTouchDevice, setIsTouchDevice] =
    useState(() => {
      return (
        navigator.maxTouchPoints > 0 ||
        window.matchMedia(
          '(any-pointer: coarse)'
        ).matches
      )
    })

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(any-pointer: coarse)'
    )

    const updateDevice = () => {
      setIsTouchDevice(
        navigator.maxTouchPoints > 0 ||
        mediaQuery.matches
      )
    }

    mediaQuery.addEventListener(
      'change',
      updateDevice
    )

    return () => {
      mediaQuery.removeEventListener(
        'change',
        updateDevice
      )
    }
  }, [])

  return isTouchDevice
}