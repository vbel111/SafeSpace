export const VENT_MAX_LENGTH = 280

export const INITIAL_VENTS = [
  {
    id: 1,
    content: 'Feeling overwhelmed today, but I am trying to breathe through it.',
    createdAt: 'just now',
  },
]

export const VENT_NOTE =
  'This is a mock anonymous vent feed. Posts here are demo-only and not stored permanently.'

export const COUNSELLOR_SYSTEM_MESSAGE =
  'You are anonymous here. Your counsellor will only see your alias.'

export const COUNSELLOR_GREETING =
  'Hi, I am here with you. Share what feels most urgent right now.'

export const COUNSELLOR_REPLY =
  'Thank you for sharing that. I am listening and we can take this step by step.'

export const CRISIS_KEYWORDS = [
  'suicide',
  'kill myself',
  'self harm',
  'end my life',
  'hurt myself',
  'die',
]

export function hasCrisisKeywords(text) {
  const normalized = text.toLowerCase()
  return CRISIS_KEYWORDS.some((word) => normalized.includes(word))
}

export function getJustNowTimestamp() {
  return 'just now'
}
