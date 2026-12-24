import React from 'react'
import { FaClock } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { formatWhen } from '../../data/format'

const EventsList = ({ events = [], emptyMessage = 'There are no events scheduled.', onEventClick }) => {
  if (!events.length) {
    return (
      <div className='rounded-2xl border border-[#dbe6ef] bg-white p-8 text-center'>
        <p className='section-body mt-0'>{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className='space-y-5'>
      {events.map((event) => (
        <article
          key={event.id}
          className='rounded-2xl border border-[#dbe6ef] bg-white shadow-sm'
        >
          <button
            type='button'
            onClick={() => onEventClick?.(event)}
            className={`${onEventClick ? 'cursor-pointer hover:bg-[#f7fbff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2c6598]/40' : ''} w-full rounded-2xl p-6 text-left transition-colors duration-200 flex flex-col gap-5 sm:flex-row sm:items-start`}
          >
            {!event.isVideo && event.mediaPath && (
              <img src={event.mediaPath} alt='' loading='lazy' className='hidden h-40 w-32 shrink-0 rounded-xl object-cover sm:block' />
            )}
            <div className='min-w-0 flex-1'>
            <div className='flex flex-wrap items-center gap-3'>
              <span className='header-font rounded-full bg-[#e8eff6] px-3 py-1 text-sm uppercase tracking-wide primary-text'>
                {event.category}
              </span>
              <h3 className='header-font text-2xl section-heading-text'>{event.title}</h3>
            </div>

            <p className='body-font mt-4 flex items-center gap-2 text-slate-700'>
              <FaClock className='primary-text' aria-hidden='true' />
              <span>{formatWhen(event)}</span>
            </p>

            <p className='body-font mt-2 flex items-center gap-2 text-slate-700'>
              <FaLocationDot className='primary-text' aria-hidden='true' />
              <span>{event.location || 'Location TBD'}</span>
            </p>

            <p className='section-body mt-4 max-w-none'>{event.description}</p>
            </div>
          </button>
        </article>
      ))}
    </div>
  )
}

export default EventsList