function AboutSection() {
  return (
    <section id="about" className="relative z-10 px-6 py-16 md:px-10">
      <div className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-900/15 bg-white/75 p-8 shadow-[0_20px_50px_-38px_rgba(0,0,0,0.45)] backdrop-blur md:p-12">
        <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.24em] text-zinc-600">
          about safespace
        </p>
        <h2 className="mt-3 font-['Newsreader'] text-4xl leading-tight text-zinc-900 md:text-5xl">
          A gentle, anonymous place to release what you are carrying.
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-700 md:text-lg">
          Safespace is designed for people who need to vent without judgment and
          connect with one-on-one counselor support in moments that feel heavy.
          The experience is simple, private, and focused on emotional safety.
        </p>
      </div>
    </section>
  )
}

export default AboutSection
