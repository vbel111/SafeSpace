function EntryChoiceModal({
  isOpen,
  onClose,
  onJoinVentSpace,
  onConnectCounsellor,
}) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <button
        type="button"
        aria-label="Close popup"
        onClick={onClose}
        className="absolute inset-0 bg-black/55"
      />

      <div className="relative z-10 w-full max-w-xl rounded-3xl border border-zinc-900/15 bg-white p-8 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.55)] md:p-10">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-zinc-300 px-3 py-1 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-100"
        >
          close
        </button>

        <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
          welcome to safespace
        </p>
        <h2 className="mt-3 max-w-md font-['Newsreader'] text-4xl leading-tight text-zinc-900">
          Choose how you want to continue.
        </h2>

        <div className="mt-8 grid gap-4">
          <button
            type="button"
            onClick={onJoinVentSpace}
            className="rounded-2xl border-2 border-zinc-900 bg-zinc-900 px-6 py-4 font-['Sora'] text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-zinc-800"
          >
            join a vent space
          </button>

          <button
            type="button"
            onClick={onConnectCounsellor}
            className="rounded-2xl border-2 border-zinc-900 px-6 py-4 font-['Sora'] text-sm font-semibold uppercase tracking-[0.16em] text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
          >
            connect to a counsellor
          </button>
        </div>

        <p className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-900">
          Note: Everything here is completely anonymous. You can share without
          using your real name.
        </p>
      </div>
    </div>
  )
}

export default EntryChoiceModal
