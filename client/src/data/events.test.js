import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  events, findEventBySlug, getDirectionsUrl, getEventSlug, getNextMajorEvent,
  getPastEvents, getUpcomingEvents, isEventOnDate, isPastEvent,
} from './events'

const at = (s) => new Date(s)
const conference = { id: 1, title: 'New Year Conference', category: 'Conference', start: '2026-12-31', end: '2027-01-02' }

describe('event dates', () => {
  it('keeps a popup-worthy conference until its last day ends', () => {
    expect(getNextMajorEvent(at('2026-12-31T08:00'), [conference])).toBe(conference)
    expect(getNextMajorEvent(at('2027-01-02T23:00'), [conference])).toBe(conference)
    expect(getNextMajorEvent(at('2027-01-03T00:00'), [conference])).toBeUndefined()
  })

  it('handles ranges that cross a month and year', () => {
    expect(getUpcomingEvents(at('2026-12-23T12:00'), [conference])).toEqual([conference])
    expect(isEventOnDate(conference, at('2027-01-01T12:00'))).toBe(true)
  })

  it('knows past events from future and weekly ones', () => {
    expect(isPastEvent(conference, at('2027-01-03T09:00'))).toBe(true)
    expect(isPastEvent(conference, at('2027-01-02T09:00'))).toBe(false)
    expect(isPastEvent({ recurring: true, weekday: 0 }, at('2030-01-01'))).toBe(false)
  })

  it('lists past events newest first', () => {
    const older = { id: 2, title: 'Old', start: '2025-01-01', end: '2025-01-01' }
    expect(getPastEvents(at('2027-02-01'), [older, conference])).toEqual([conference, older])
  })
})

describe('event data', () => {
  it('gives every dated event valid ISO dates', () => {
    for (const e of events.filter((e) => !e.recurring)) {
      expect(e.start, e.title).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(e.end >= e.start, e.title).toBe(true)
    }
  })

  it('gives each event a unique slug that finds it again', () => {
    expect(new Set(events.map(getEventSlug)).size).toBe(events.length)
    for (const e of events) expect(findEventBySlug(getEventSlug(e))).toBe(e)
  })

  it('keeps registration links out of descriptions, where they would outlive the event', () => {
    for (const e of events.filter((e) => e.registrationLink)) {
      expect(e.detailedDescription, e.title).not.toContain(e.registrationLink)
    }
  })

  it('sends directions to a street address for on-site events', () => {
    const sunday = events.find((e) => e.recurring)
    expect(decodeURIComponent(getDirectionsUrl(sunday))).toContain('11110 Garland Rd')
  })
})

describe('Sunday service times', () => {
  afterEach(() => {
    vi.doUnmock('./church.js')
    vi.resetModules()
  })

  it('come from church.js, so one edit updates the Events page too', async () => {
    vi.resetModules()
    vi.doMock('./church.js', () => ({ CHURCH_ADDRESS: '1 Test St', SUNDAY_SERVICE_TIMES: ['9:15 AM', '11:45 AM'] }))
    const sunday = (await import('./events')).events.find((e) => e.recurring)

    expect(sunday.startTime).toBe('9:15 AM & 11:45 AM')
    expect(sunday.description).toContain('9:15 AM or 11:45 AM')
    expect(sunday.detailedDescription).toContain('9:15 AM or 11:45 AM')
  })
})
