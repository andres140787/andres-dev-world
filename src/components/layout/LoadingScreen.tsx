export default function LoadingScreen() {
  return (
    <div
      role="status"
      className="w-full h-dvh flex flex-col items-center justify-center bg-[#0a0612] text-white"
    >
      <div className="w-16 h-16 border-4 border-purple-950 border-t-purple-500 animate-spin" />

      <h2 className="mt-8 text-purple-400 text-xl font-bold tracking-widest">
        INITIALIZING SYSTEM
      </h2>

      <p className="mt-3 text-cyan-400 text-xs tracking-widest animate-pulse">
        LOADING GAME ENGINE...
      </p>

      <div className="mt-8 w-64 h-2 bg-purple-950 overflow-hidden">
        <div className="h-full w-full bg-purple-500 animate-pulse" />
      </div>
    </div>
  )
}