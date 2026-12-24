import Close from '../common/Close'
import { useDialog } from '../../hooks/useDialog'
import { getDirectionsUrl, isPastEvent } from '../../data/events'
import { formatWhen, getCalendarUrl } from '../../data/format'

const EventScreen = ({ event, onClose }) => {
  const dialogRef = useDialog(onClose)
  const past = isPastEvent(event)
  const detailsMarkup = event.detailedDescription || `<p>${event.description || ''}</p>`

  return (
    <div
      ref={dialogRef}
      role='dialog'
      aria-modal='true'
      aria-labelledby='event-title'
      tabIndex={-1}
      className='fixed inset-0 z-90 overflow-y-auto bg-[#f8fbfe] outline-none'
    >
      <div className='content-container py-8 md:py-12'>
        <Close onClose={onClose} ariaLabel={`Close ${event.title} details`} />

        <section className='rounded-3xl bg-white p-6 shadow-sm md:p-10'>
          <div className='flex flex-col gap-8 md:flex-row-reverse md:items-center'>
            <div className='md:w-[46%]'>
              {event.isVideo ? (
                <div className='aspect-video overflow-hidden rounded-2xl bg-slate-200'>
                  <video className='h-full w-full object-contain bg-black' src={event.mediaPath} controls playsInline />
                </div>
              ) : (
                <img className='w-full rounded-2xl object-cover' src={event.mediaPath} alt={`${event.title} flyer`} />
              )}
            </div>

            <div className='md:w-[54%] md:pr-8'>
              <h1 id='event-title' className='header-font text-4xl leading-tight section-heading-text md:text-5xl'>
                {event.title}
              </h1>
              <p className='body-font mt-4 text-lg text-slate-700'>{formatWhen(event)}</p>
              {past && <p className='body-font mt-2 text-slate-600'>This event has ended.</p>}
            </div>
          </div>

          <div className='mt-10 grid gap-10 md:grid-cols-3'>
            <aside className='space-y-8 md:col-span-1'>
              <div>
                <h2 className='header-font text-sm uppercase tracking-[0.12em] primary-text'>Location</h2>
                <p className='body-font mt-3 whitespace-pre-wrap text-slate-700'>
                  {event.location || 'Location TBD'}
                  {event.address && `\n${event.address}`}
                </p>
                {event.location && (
                  <div className='mt-4 flex flex-wrap gap-3'>
                    <a href={getDirectionsUrl(event)} target='_blank' rel='noreferrer' className='btn-secondary'>
                      Get Directions
                    </a>
                  </div>
                )}
              </div>

              {!past && (
                <div className='flex flex-wrap gap-3'>
                  {event.registrationLink && (
                    <a href={event.registrationLink} target='_blank' rel='noreferrer' className='btn-primary'>
                      Register Now
                    </a>
                  )}
                  {!event.recurring && (
                    <a href={getCalendarUrl(event)} target='_blank' rel='noreferrer' className='btn-secondary'>
                      Add to Calendar
                    </a>
                  )}
                </div>
              )}
            </aside>

            <section className='md:col-span-2'>
              <h2 className='header-font text-3xl section-heading-text'>Details</h2>
              <div
                className='rich-text mt-4 body-font leading-8 text-slate-700 [&_h1]:header-font [&_h1]:mb-4 [&_h1]:text-2xl [&_h1]:section-heading-text [&_p]:mb-4'
                dangerouslySetInnerHTML={{ __html: detailsMarkup }}
              />
            </section>
          </div>
        </section>
      </div>
    </div>
  )
}

export default EventScreen
