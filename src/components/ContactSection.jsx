function ContactSection() {
  return (
    <section id="contact" className="relative z-10 px-6 pb-16 md:px-10">
      <div className="mx-auto grid w-full max-w-5xl gap-6 rounded-3xl border border-zinc-900/15 bg-zinc-900 p-8 text-white shadow-[0_20px_50px_-35px_rgba(0,0,0,0.6)] md:grid-cols-2 md:p-12">
        <div>
          <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.24em] text-zinc-300">
            contact
          </p>
          <h2 className="mt-3 font-['Newsreader'] text-4xl leading-tight md:text-5xl">
            Reach out to the Safespace team.
          </h2>
          <p className="mt-4 text-zinc-300">
            Questions, partnerships, or counselor onboarding requests.
          </p>
        </div>
        <div className="space-y-4 font-['Sora'] text-sm md:text-base">
          <p>
            Email: <span className="font-semibold">hello@safespace.app</span>
          </p>
          <p>
            Support: <span className="font-semibold">support@safespace.app</span>
          </p>
          <p>
            Hours: <span className="font-semibold">Mon - Fri, 9AM - 6PM</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
