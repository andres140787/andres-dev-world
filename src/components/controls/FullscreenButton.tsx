import { useEffect, useState } from 'react'

interface FullscreenButtonProps {
  touchMode?: boolean
}

export default function FullscreenButton({
  touchMode = false,
}: FullscreenButtonProps) {
  const [isFullscreen, setIsFullscreen] = useState(
    () => Boolean(document.fullscreenElement)
  )

  const [error, setError] = useState('')

  // Detectar compatibilidad real del navegador.
  const isSupported =
    document.fullscreenEnabled === true &&
    typeof document.documentElement.requestFullscreen
      === 'function' &&
    typeof document.exitFullscreen === 'function'

  useEffect(() => {
    const handleChange = () => {
      setIsFullscreen(
        Boolean(document.fullscreenElement)
      )
    }

    document.addEventListener(
      'fullscreenchange',
      handleChange
    )

    return () => {
      document.removeEventListener(
        'fullscreenchange',
        handleChange
      )
    }
  }, [])

  const toggleFullscreen = async () => {
    if (!isSupported) {
      return
    }

    setError('')

    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (error) {
      console.warn('[FULLSCREEN]', error)

      setError('Fullscreen unavailable')
    }
  }

  // Ocultar el botón si el navegador no es compatible.
  if (!isSupported) {
    return null
  }

  return (
    <div
      className="
        fixed
        top-5
        right-5
        z-[9999]
        flex
        flex-col
        items-end
        gap-2
      "
    >
      <button
        type="button"
        onClick={toggleFullscreen}
        aria-label={
          isFullscreen
            ? 'Salir de pantalla completa'
            : 'Activar pantalla completa'
        }
        aria-pressed={isFullscreen}
        className={`
          border-2
          border-cyan-500
          bg-[#0a0612]/90
          text-cyan-400
          font-bold
          cursor-pointer
          hover:bg-cyan-950
          transition-all
          ${
            touchMode
              ? 'px-3 py-2 text-xs'
              : 'px-5 py-3 text-sm'
          }
        `}
      >
        {
          isFullscreen
            ? 'EXIT FULLSCREEN'
            : 'FULLSCREEN'
        }
      </button>

      {error && (
        <span
          role="status"
          className="bg-black/90 px-2 py-1 text-xs text-red-400"
        >
          {error}
        </span>
      )}
    </div>
  )
}