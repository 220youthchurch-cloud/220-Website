import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SlideDown from '../common/SlideDown'
import Close from '../common/Close'
import { getDirectionsUrl, getEventSlug, getNextMajorEvent } from '../../data/events'
import { formatWhen } from '../../data/format'

const storageKey = (event) => `popup-dismissed-${event.id}`

const getPopupEvent = () => {
  const event = getNextMajorEvent()
  if (!event) return null
  try {
    return sessionStorage.getItem(storageKey(event)) ? null : event
  } catch {
    return event
  }
}

const EventPopup = () => {
  const [event, setEvent] = useState(getPopupEvent)

  const dismiss = () => {
    try {
      sessionStorage.setItem(storageKey(event), '1')
    } catch {
      // storage unavailable: it will show again next visit
    }
    setEvent(null)
  }

  useEffect(() => {
    if (!event) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  if (!event) return null

  return (
    <SlideDown className='fixed top-35 left-1/2 z-30 w-11/12 max-w-xl -translate-x-1/2'>
      <div
        role='dialog'
        aria-labelledby='popup-title'
        className='max-h-[calc(100dvh-10rem)] overflow-y-auto rounded-2xl border border-slate-100 bg-white p-5 shadow-2xl md:p-8'
      >
        <Close onClose={dismiss} ariaLabel='Close event popup' />

        <p className='header-font text-sm uppercase tracking-[0.12em] primary-text'>Upcoming Event</p>
        <h2 id='popup-title' className='header-font mt-1 text-2xl leading-tight section-heading-text md:text-3xl'>
          {event.title}
        </h2>
        <p className='mt-2 text-sm text-slate-600'>{formatWhen(event)}</p>
        <p className='body-font mt-3 hidden leading-7 text-slate-700 sm:block'>{event.description}</p>

        <div className='mt-4 flex flex-wrap gap-3'>
          {event.registrationLink && (
            <a href={event.registrationLink} target='_blank' rel='noopener noreferrer' className='btn-primary'>
              Register Now
            </a>
          )}
          <Link to={`/events/${getEventSlug(event)}`} className={event.registrationLink ? 'btn-secondary' : 'btn-primary'}>
            View Details
          </Link>
        </div>

        {event.location && (
          <p className='body-font mt-4 border-t border-slate-100 pt-4 text-sm text-slate-600'>
            {event.location} ·{' '}
            <a href={getDirectionsUrl(event)} target='_blank' rel='noreferrer' className='primary-text underline'>
              Get Directions
            </a>
          </p>
        )}
      </div>
    </SlideDown>
  )
}

export default EventPopup
