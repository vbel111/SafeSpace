import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="relative z-10 px-6 py-5 md:px-10">
      <nav className="mx-auto flex w-full max-w-6xl justify-center">
        <div className="flex w-full max-w-xl items-center justify-between rounded-full border border-zinc-800/20 bg-white/70 px-3 py-2 text-zinc-900 shadow-[0_12px_30px_-20px_rgba(0,0,0,0.5)] backdrop-blur">
          <Link
            to="/"
            className="rounded-full bg-zinc-900 px-5 py-2 font-['Sora'] text-sm font-semibold uppercase tracking-[0.18em] text-white md:text-base"
          >
            safespace
          </Link>
          <div className="flex items-center gap-1 font-['Sora'] text-[11px] font-semibold uppercase tracking-[0.2em] md:text-sm">
            <Link
              to="/#about"
              className="rounded-full px-4 py-2 transition hover:bg-zinc-900/10"
            >
              about
            </Link>
            <Link
              to="/#contact"
              className="rounded-full px-4 py-2 transition hover:bg-zinc-900/10"
            >
              contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
