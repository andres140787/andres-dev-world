interface PauseMenuProps {
  onResume: () => void
  onExit: () => void
}

export default function PauseMenu({
  onResume,
  onExit,
}: PauseMenuProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
      className="absolute inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
    >
      <div className="w-full max-w-md border-2 border-purple-500 bg-[#120b20] p-10 text-center shadow-[0_0_35px_#581c87]">

        <p className="text-xs tracking-[0.3em] text-cyan-400">
          SYSTEM SUSPENDED
        </p>

        <h2
          id="pause-title"
          className="mt-5 text-3xl font-black text-purple-400"
        >
          GAME PAUSED
        </h2>

        <div className="mt-10 flex flex-col gap-4">

          <button
            type="button"
            onClick={onResume}
            autoFocus
            className="border-2 border-purple-500 px-6 py-4 font-bold text-purple-400 hover:bg-purple-600 hover:text-white cursor-pointer transition-colors"
          >
            RESUME GAME
          </button>

          <button
            type="button"
            onClick={onExit}
            className="border border-cyan-500 px-6 py-4 text-cyan-400 hover:bg-cyan-950 cursor-pointer transition-colors"
          >
            MAIN MENU
          </button>

        </div>

        <p className="mt-8 text-xs text-gray-500">
          PRESS ESC TO RESUME
        </p>

      </div>
    </div>
  )
}