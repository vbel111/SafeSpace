import { useMemo, useState } from 'react'

import {
  INITIAL_VENTS,
  VENT_MAX_LENGTH,
  VENT_NOTE,
  getJustNowTimestamp,
  hasCrisisKeywords,
} from '../mock/mockData'

function VentSpace({ onBackHome }) {
  const [ventText, setVentText] = useState('')
  const [vents, setVents] = useState(INITIAL_VENTS)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showCrisisPrompt, setShowCrisisPrompt] = useState(false)

  const characterCount = ventText.length
  const isTooLong = characterCount > VENT_MAX_LENGTH
  const canPost = ventText.trim().length > 0 && !isTooLong

  const note = useMemo(() => VENT_NOTE, [])

  const handlePostVent = () => {
    if (!canPost) {
      return
    }

    if (hasCrisisKeywords(ventText)) {
      setShowCrisisPrompt(true)
    }

    const nextVent = {
      id: Date.now(),
      content: ventText.trim(),
      createdAt: getJustNowTimestamp(),
    }

    setVents((current) => [nextVent, ...current])
    setVentText('')
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 2200)
  }

  return (
    <section className="relative z-10 px-6 py-10 md:px-10">
      <div className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-900/15 bg-white/85 p-6 shadow-[0_24px_60px_-42px_rgba(0,0,0,0.55)] backdrop-blur md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.24em] text-zinc-600">
              vent space
            </p>
            <h2 className="mt-2 font-['Newsreader'] text-4xl text-zinc-900 md:text-5xl">
              Share what is on your mind.
            </h2>
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="rounded-xl border border-zinc-900 px-4 py-2 font-['Sora'] text-xs font-semibold uppercase tracking-[0.18em] transition hover:bg-zinc-900 hover:text-white"
          >
            back home
          </button>
        </div>

        <p className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {note}
        </p>

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
          <label
            htmlFor="ventInput"
            className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600"
          >
            your anonymous vent
          </label>
          <textarea
            id="ventInput"
            value={ventText}
            onChange={(event) => setVentText(event.target.value)}
            placeholder="Type what you are feeling..."
            rows={5}
            className="mt-2 w-full resize-none rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none ring-0 transition placeholder:text-zinc-400 focus:border-zinc-900"
          />
          <div className="mt-2 flex items-center justify-between">
            <p className="font-['Sora'] text-[11px] uppercase tracking-[0.16em] text-zinc-500">
              max {VENT_MAX_LENGTH} characters
            </p>
            <p
              className={`font-['Sora'] text-[11px] uppercase tracking-[0.16em] ${
                isTooLong ? 'text-rose-700' : 'text-zinc-500'
              }`}
            >
              {characterCount}/{VENT_MAX_LENGTH}
            </p>
          </div>
          {isTooLong ? (
            <p className="mt-2 text-sm text-rose-700">
              Please shorten your message before posting.
            </p>
          ) : null}
          <button
            type="button"
            onClick={handlePostVent}
            disabled={!canPost}
            className="mt-3 rounded-xl bg-zinc-900 px-5 py-3 font-['Sora'] text-xs font-semibold uppercase tracking-[0.18em] text-white transition enabled:hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            post to vent space
          </button>
          {showSuccess ? (
            <p className="mt-3 rounded-lg bg-emerald-100 px-3 py-2 text-sm text-emerald-900">
              Vent posted anonymously.
            </p>
          ) : null}
        </div>

        <div className="mt-6 space-y-3">
          {vents.length === 0 ? (
            <p className="rounded-xl border border-dashed border-zinc-300 bg-white px-4 py-6 text-center text-zinc-600">
              No vents yet. Be the first anonymous voice here.
            </p>
          ) : null}
          {vents.map((vent) => (
            <article
              key={vent.id}
              className="rounded-2xl border border-zinc-200 bg-white p-4"
            >
              <p className="text-base leading-relaxed text-zinc-800">{vent.content}</p>
              <p className="mt-2 font-['Sora'] text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                anonymous • {vent.createdAt}
              </p>
            </article>
          ))}
        </div>

        {showCrisisPrompt ? (
          <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-4 text-amber-900">
            <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.16em]">
              immediate support prompt
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              If you feel at immediate risk, please contact local emergency
              services or a crisis hotline right now. You do not have to handle
              this alone.
            </p>
            <button
              type="button"
              onClick={() => setShowCrisisPrompt(false)}
              className="mt-3 rounded-lg border border-amber-700 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition hover:bg-amber-200"
            >
              dismiss
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default VentSpace
