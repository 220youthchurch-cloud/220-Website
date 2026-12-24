const TIME_ZONE = 'America/Chicago'
const TWO_HOURS = 2 * 60 * 60 * 1000

const toDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const day = (date, options) => date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', ...options })

// "Dec 24 6:00 PM" -> "6:00 PM"
const clock = (value) => String(value || '').replace(/^[A-Z][a-z]{2} \d{1,2} /, '')

const dotted = (...parts) => parts.filter(Boolean).join(' · ')

const isOneDay = (event) => !event.end || event.end === event.start

export function formatWhen(event) {
  if (event.recurring) return dotted(`Every ${event.date}`, event.startTime)

  const startTime = clock(event.startTime)
  const endTime = clock(event.endTime)
  const start = toDate(event.start)

  if (isOneDay(event)) {
    return dotted(day(start, { year: 'numeric' }), [startTime, endTime].filter(Boolean).join(' – '))
  }
  return `${dotted(day(start), startTime)} – ${dotted(day(toDate(event.end), { year: 'numeric' }), endTime)}`
}

// Puts "Dec 24 6:00 PM" on a date. Gives null when there is no time.
const withTime = (date, value) => {
  const match = clock(value).match(/^(\d{1,2}):(\d{2}) ([AP])M$/)
  if (!match) return null
  const hours = (Number(match[1]) % 12) + (match[3] === 'P' ? 12 : 0)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, Number(match[2]))
}

const pad = (number) => String(number).padStart(2, '0')
const dayStamp = (date) => `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`
const timeStamp = (date) => `${dayStamp(date)}T${pad(date.getHours())}${pad(date.getMinutes())}00`

// Google Calendar "add event" link. A one-day event with no end time is given
// two hours; events with no usable times are added as all-day.
export function getCalendarUrl(event) {
  const firstDay = toDate(event.start)
  const lastDay = toDate(event.end || event.start)
  const from = withTime(firstDay, event.startTime)
  const to = withTime(lastDay, event.endTime) ?? (from && isOneDay(event) ? new Date(from.getTime() + TWO_HOURS) : null)

  const dayAfter = new Date(lastDay.getFullYear(), lastDay.getMonth(), lastDay.getDate() + 1)
  const dates = from && to
    ? `${timeStamp(from)}/${timeStamp(to)}`
    : `${dayStamp(firstDay)}/${dayStamp(dayAfter)}`

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates,
    ctz: TIME_ZONE,
    location: event.address || event.location || '',
    details: event.description || '',
  })
  return `https://calendar.google.com/calendar/render?${params}`
}
