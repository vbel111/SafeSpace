import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="relative z-10 flex min-h-[60vh] items-center justify-center px-6 py-16 md:px-10">
      <div className="w-full max-w-2xl rounded-3xl border border-zinc-900/15 bg-white/85 p-8 text-center shadow-[0_24px_60px_-42px_rgba(0,0,0,0.55)] backdrop-blur md:p-12">
        <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.24em] text-zinc-600">
          page not found
        </p>
        <h1 className="mt-3 font-['Newsreader'] text-5xl text-zinc-900 md:text-6xl">
          404
        </h1>
        <p className="mt-4 text-zinc-700">
          This route does not exist in the mock MVP yet.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-xl bg-zinc-900 px-5 py-3 font-['Sora'] text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-zinc-700"
        >
          back to home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
