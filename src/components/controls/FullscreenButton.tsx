import { useEffect, useState } from 'react'

export default function FullscreenButton() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const handleChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }

    handleChange()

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
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (error) {
      console.error('[FULLSCREEN]', error)
    }
  }

  return (
    <button
      type="button"
      onClick={toggleFullscreen}
      className="fixed bottom-5 right-5 z-[9999] border-2 border-cyan-500 bg-[#0a0612] px-5 py-3 text-cyan-400 text-sm font-bold cursor-pointer hover:bg-cyan-950 transition-all"
    >
      {isFullscreen ? 'EXIT FULLSCREEN' : 'FULLSCREEN'}
    </button>
  )
}