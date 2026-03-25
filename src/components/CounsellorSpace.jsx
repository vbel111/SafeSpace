import { useState } from 'react'

import {
  COUNSELLOR_GREETING,
  COUNSELLOR_REPLY,
  COUNSELLOR_SYSTEM_MESSAGE,
  hasCrisisKeywords,
} from '../mock/mockData'

function CounsellorSpace({ onBackHome }) {
  const [sessionState, setSessionState] = useState('idle')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'system',
      text: COUNSELLOR_SYSTEM_MESSAGE,
    },
  ])
  const [sessionRating, setSessionRating] = useState('')
  const [showCrisisPrompt, setShowCrisisPrompt] = useState(false)

  const handleConnect = () => {
    setSessionState('searching')
    setTimeout(() => {
      setSessionState('connected')
    }, 1400)
    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        from: 'counsellor',
        text: COUNSELLOR_GREETING,
      },
    ])
  }

  const handleEndSession = () => {
    setSessionState('ended')
  }

  const handleSend = () => {
    const trimmed = message.trim()
    if (!trimmed || sessionState !== 'connected') {
      return
    }

    if (hasCrisisKeywords(trimmed)) {
      setShowCrisisPrompt(true)
    }

    setMessages((current) => [
      ...current,
      { id: Date.now(), from: 'you', text: trimmed },
      {
        id: Date.now() + 1,
        from: 'counsellor',
        text: COUNSELLOR_REPLY,
      },
    ])
    setMessage('')
  }

  return (
    <section className="relative z-10 px-6 py-10 md:px-10">
      <div className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-900/15 bg-white/85 p-6 shadow-[0_24px_60px_-42px_rgba(0,0,0,0.55)] backdrop-blur md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.24em] text-zinc-600">
              counsellor space
            </p>
            <h2 className="mt-2 font-['Newsreader'] text-4xl text-zinc-900 md:text-5xl">
              One-on-one anonymous support.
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
          Note: This mock session is completely anonymous.
        </p>

        {sessionState === 'idle' ? (
          <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            <p className="text-zinc-700">
              Tap below to connect with the next available counsellor.
            </p>
            <button
              type="button"
              onClick={handleConnect}
              className="mt-4 rounded-xl bg-zinc-900 px-5 py-3 font-['Sora'] text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-zinc-700"
            >
              connect now
            </button>
          </div>
        ) : null}

        {sessionState === 'searching' ? (
          <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
              searching for an available counsellor
            </p>
            <p className="mt-2 text-zinc-700">Estimated wait: less than 1 minute.</p>
          </div>
        ) : null}

        {sessionState === 'connected' ? (
          <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="max-h-72 space-y-3 overflow-y-auto rounded-xl bg-white p-4">
              {messages.map((item) => (
                <div key={item.id}>
                  <p className="font-['Sora'] text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    {item.from}
                  </p>
                  <p className="text-zinc-800">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message"
                className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-900"
              />
              <button
                type="button"
                onClick={handleSend}
                className="rounded-xl bg-zinc-900 px-4 py-3 font-['Sora'] text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-zinc-700"
              >
                send
              </button>
            </div>

            <button
              type="button"
              onClick={handleEndSession}
              className="mt-3 rounded-xl border border-zinc-700 px-4 py-3 font-['Sora'] text-xs font-semibold uppercase tracking-[0.16em] text-zinc-700 transition hover:bg-zinc-900 hover:text-white"
            >
              end session
            </button>
          </div>
        ) : null}

        {sessionState === 'ended' ? (
          <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
            <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
              session ended
            </p>
            <p className="mt-2 text-zinc-700">
              Thank you for checking in. How supported did you feel?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['1', '2', '3', '4', '5'].map((score) => (
                <button
                  key={score}
                  type="button"
                  onClick={() => setSessionRating(score)}
                  className={`rounded-lg border px-3 py-2 font-['Sora'] text-xs font-semibold ${
                    sessionRating === score
                      ? 'border-zinc-900 bg-zinc-900 text-white'
                      : 'border-zinc-300 bg-white text-zinc-700'
                  }`}
                >
                  {score}
                </button>
              ))}
            </div>
            {sessionRating ? (
              <p className="mt-3 text-sm text-emerald-700">
                Thanks. You rated this session {sessionRating}/5.
              </p>
            ) : null}
          </div>
        ) : null}

        {showCrisisPrompt ? (
          <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-4 text-amber-900">
            <p className="font-['Sora'] text-xs font-semibold uppercase tracking-[0.16em]">
              immediate support prompt
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              If you feel at immediate risk, please contact local emergency
              services or a crisis hotline immediately.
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

export default CounsellorSpace
