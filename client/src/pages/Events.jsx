import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { FaList, FaCalendarAlt } from 'react-icons/fa'

import PageHeader from '../components/common/PageHeader'
import FadeIn from '../components/common/FadeIn'
import EventsCalendar from '../components/events/EventsCalendar'
import EventsList from '../components/events/EventsList'
import EventScreen from '../components/events/EventScreen'
import { events, findEventBySlug, getEventSlug, getPastEvents, getUpcomingEvents } from '../data/events'

const PAST_PAGE_SIZE = 4

const Events = () => {
  const [viewMode, setViewMode] = useState('list')
  const [pastShown, setPastShown] = useState(0)
  const upcomingEvents = useMemo(() => getUpcomingEvents(), [])
  const pastEvents = useMemo(() => getPastEvents(), [])
  const { slug } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()
  const selectedEvent = slug ? findEventBySlug(slug) : null

  const openEvent = (event) =>
    navigate(`/events/${getEventSlug(event)}`, { state: { fromList: true }, preventScrollReset: true })

  // Going back keeps history tidy; a shared link has nothing to go back to.
  const closeEvent = () =>
    state?.fromList ? navigate(-1) : navigate('/events', { replace: true, preventScrollReset: true })

  const viewButtonClass = (mode) =>
    `${
      viewMode === mode
        ? 'primary-bg text-white border-[#2c6598]'
        : 'bg-white primary-text border-[#c5d8e8] hover:bg-[#e8eff6]'
    } header-font inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm uppercase tracking-wide transition-colors duration-200 cursor-pointer`

  const views = [['list', 'List', FaList], ['calendar', 'Calendar', FaCalendarAlt]]

  return (
    <>
      <PageHeader
        title='Events'
        description='Check out our upcoming events and join us for worship, fellowship, and service opportunities.'
      />

      <FadeIn className='section-padding bg-[#f8fbfe]'>
        <div className='content-container'>
          <div className='flex flex-wrap items-center gap-3'>
            {views.map(([mode, label, Icon]) => (
              <button
                key={mode}
                type='button'
                aria-pressed={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={viewButtonClass(mode)}
              >
                <Icon aria-hidden='true' />
                {label}
              </button>
            ))}
          </div>

          {viewMode === 'list' ? (
            <div className='mt-8'>
              <h2 className='section-heading section-heading-text'>Upcoming Events</h2>
              <p className='section-body mt-3'>
                {upcomingEvents.length === 0
                  ? 'No events are currently scheduled.'
                  : `${upcomingEvents.length} event${upcomingEvents.length === 1 ? '' : 's'} scheduled.`}
              </p>
              <div className='mt-6'>
                <EventsList events={upcomingEvents} onEventClick={openEvent} />
              </div>

              <div className='mt-12'>
                <h2 className='header-font text-3xl section-heading-text'>Past Events</h2>
                {pastShown > 0 && (
                  <div className='mt-6'>
                    <EventsList events={pastEvents.slice(0, pastShown)} onEventClick={openEvent} />
                  </div>
                )}
                {pastShown < pastEvents.length && (
                  <button type='button' className='btn-secondary mt-6' onClick={() => setPastShown((n) => n + PAST_PAGE_SIZE)}>
                    {pastShown ? 'Show more' : 'Show past events'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className='mt-8'>
              <EventsCalendar events={events} onEventClick={openEvent} />
            </div>
          )}
        </div>
      </FadeIn>

      {selectedEvent && <EventScreen key={selectedEvent.id} event={selectedEvent} onClose={closeEvent} />}

      {slug && !selectedEvent && (
        <p role='status' className='content-container pb-12 text-center'>That event could not be found.</p>
      )}
    </>
  )
}

export default Events
