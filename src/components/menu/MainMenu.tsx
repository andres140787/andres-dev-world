interface MainMenuProps {
  onStartGame: () => void
  onRecruiterMode: () => void
}

export default function MainMenu({
  onStartGame,
  onRecruiterMode,
}: MainMenuProps) {
  return (
    <main className="screen-fade-inrelative min-h-dvh flex flex-col items-center justify-center overflow-hidden bg-[#0a0612] text-white px-4">

      {/* Iluminación ambiental */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,#26103d_0%,transparent_65%)]" />

      <div className="relative z-10 flex flex-col items-center">

        <span className="text-cyan-400 tracking-[0.4em] text-sm mb-5 animate-pulse">
          SYSTEM ONLINE
        </span>

        <h1 className="text-4xl md:text-6xl font-black text-purple-500 text-center drop-shadow-[0_0_20px_#a855f7]">
          ANDRES DEV WORLD
        </h1>

        <p className="mt-4 text-gray-400 tracking-widest text-center text-sm">
          CYBERPUNK INTERACTIVE PORTFOLIO
        </p>

        <div className="flex flex-col gap-4 mt-12 w-full max-w-xs">

          <button
            type="button"
            onClick={onStartGame}
            className="border-2 border-purple-500 px-10 py-4 text-purple-400 font-bold hover:bg-purple-600 hover:text-white hover:shadow-[0_0_25px_#a855f7] transition-all duration-300 cursor-pointer"
          >
            PRESS START
          </button>

          <button
            type="button"
            onClick={onRecruiterMode}
            className="border border-cyan-500/50 px-10 py-3 text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 cursor-pointer"
          >
            RECRUITER MODE
          </button>

        </div>

        <p className="mt-12 text-xs text-gray-500">
          VERSION 0.1.0 | DEVELOPMENT MODE
        </p>

      </div>

      <footer className="absolute bottom-5 text-xs text-gray-500 text-center">
        DEVELOPED BY ANDRES AGUILERA
      </footer>

    </main>
  )
}