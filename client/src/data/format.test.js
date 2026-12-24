import { describe, expect, it } from 'vitest'
import { formatWhen, getCalendarUrl } from './format'

describe('event formatting', () => {
  it('writes a weekly event', () => {
    expect(formatWhen({ recurring: true, date: 'Sunday', startTime: '10:00 AM & 12:30 PM', endTime: '' }))
      .toBe('Every Sunday · 10:00 AM & 12:30 PM')
  })

  it('writes a single day with its start time', () => {
    expect(formatWhen({ start: '2026-12-24', end: '2026-12-24', startTime: 'Dec 24 6:00 PM', endTime: '' }))
      .toBe('Thu, Dec 24, 2026 · 6:00 PM')
  })

  it('writes a single day with a time range', () => {
    expect(formatWhen({ start: '2026-07-10', end: '2026-07-10', startTime: 'Jul 10 5:30 PM', endTime: 'Jul 10 10:00 PM' }))
      .toBe('Fri, Jul 10, 2026 · 5:30 PM – 10:00 PM')
  })

  it('writes several days', () => {
    expect(formatWhen({ start: '2026-11-20', end: '2026-11-22' })).toBe('Fri, Nov 20 – Sun, Nov 22, 2026')
  })

  it('writes several days with their start and end times', () => {
    expect(formatWhen({ start: '2026-11-20', end: '2026-11-22', startTime: 'Nov 20 9:00 AM', endTime: 'Nov 22 10:00 AM' }))
      .toBe('Fri, Nov 20 · 9:00 AM – Sun, Nov 22, 2026 · 10:00 AM')
  })
})

describe('calendar links', () => {
  const datesFor = (event) => new URL(getCalendarUrl(event)).searchParams.get('dates')

  it('adds an event without times as all-day, ending the day after', () => {
    const url = new URL(getCalendarUrl({ title: 'Camp', start: '2026-12-31', end: '2026-12-31', location: 'Here' }))
    expect(url.searchParams.get('dates')).toBe('20261231/20270101')
    expect(url.searchParams.get('text')).toBe('Camp')
  })

  it('uses the start and end times, in Dallas time', () => {
    const event = { title: 'Conference', start: '2026-11-20', end: '2026-11-22', startTime: 'Nov 20 9:00 AM', endTime: 'Nov 22 12:30 PM' }
    expect(datesFor(event)).toBe('20261120T090000/20261122T123000')
    expect(new URL(getCalendarUrl(event)).searchParams.get('ctz')).toBe('America/Chicago')
  })

  it('allows two hours when no end time is given', () => {
    expect(datesFor({ title: 'Christmas Eve', start: '2026-12-24', end: '2026-12-24', startTime: 'Dec 24 6:00 PM', endTime: '' }))
      .toBe('20261224T180000/20261224T200000')
  })

  it('keeps several days without an end time as all-day', () => {
    expect(datesFor({ title: 'Retreat', start: '2026-06-11', end: '2026-06-14', startTime: 'Jun 11 9:00 AM', endTime: '' }))
      .toBe('20260611/20260615')
  })

  it('carries a late start over midnight', () => {
    expect(datesFor({ title: 'Watch Night', start: '2026-12-31', end: '2026-12-31', startTime: 'Dec 31 11:00 PM', endTime: '' }))
      .toBe('20261231T230000/20270101T010000')
  })
})
