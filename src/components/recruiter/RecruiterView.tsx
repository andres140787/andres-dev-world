interface RecruiterViewProps {
  onBack: () => void
}

export default function RecruiterView({
  onBack,
}: RecruiterViewProps) {
  return (
    <main className="screen-fade-in min-h-dvh flex flex-col items-center justify-center bg-[#0a0612] text-white px-4">

      <span className="text-cyan-400 tracking-widest text-sm">
        PROFESSIONAL PROFILE
      </span>

      <h1 className="mt-5 text-4xl font-bold text-purple-400 text-center">
        ANDRES AGUILERA
      </h1>

      <h2 className="mt-3 text-xl text-gray-300">
        Full Stack Developer
      </h2>

      <p className="mt-8 text-gray-500">
        RECRUITER MODE UNDER DEVELOPMENT
      </p>

      <button
        type="button"
        onClick={onBack}
        className="mt-10 border border-cyan-500 px-8 py-3 text-cyan-400 hover:bg-cyan-500/10 cursor-pointer"
      >
        RETURN TO MENU
      </button>

    </main>
  )
}