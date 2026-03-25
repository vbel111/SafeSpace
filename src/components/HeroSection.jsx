function HeroSection({ onEnterSafespace }) {
  return (
    <section className="relative z-10 flex min-h-[calc(100vh-76px)] items-center justify-center px-6 py-16">
      <div className="w-full max-w-4xl rounded-[2.5rem] border-2 border-zinc-900/70 bg-white/80 p-8 shadow-[0_20px_70px_-40px_rgba(0,0,0,0.45)] backdrop-blur md:p-14">
        <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.24em] text-zinc-600">
          anonymous mental wellness space
        </p>
        <h1 className="mt-4 max-w-3xl font-['Newsreader'] text-5xl leading-[1.02] text-zinc-900 md:text-7xl">
          Speak freely. Feel heard.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-700 md:text-lg">
          A calm space to vent anonymously and get connected to one-on-one
          support when you need it.
        </p>

        <div className="mt-10">
          <button
            type="button"
            onClick={onEnterSafespace}
            className="group rounded-2xl border-4 border-black bg-black px-10 py-6 font-['Sora'] text-xl font-bold uppercase tracking-[0.2em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-black md:px-16 md:py-7 md:text-2xl"
          >
            enter safespace
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
