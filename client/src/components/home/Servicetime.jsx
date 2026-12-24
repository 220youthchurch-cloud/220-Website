import { FaRegClock } from 'react-icons/fa'
import FadeIn from '../common/FadeIn'
import { DIRECTIONS_URL, SUNDAY_SERVICE_TIMES } from '../../data/church'

// "10:00 AM" -> "10:00a"
const short = (time) => time.replace(' AM', 'a').replace(' PM', 'p')

const Servicetime = () => {
  return (
    <FadeIn className='py-10 section-padding bg-white'>
      <div className='flex flex-col items-center px-4'>
        <FaRegClock size={30} aria-hidden='true' />
        <div className='header-font text-3xl sm:text-[2.5rem] text-center font-extrabold'>
          <h2>Join us Every Sunday</h2>
          <p>{SUNDAY_SERVICE_TIMES.map(short).join(' & ')}</p>
          <a href={DIRECTIONS_URL} target='_blank' rel='noreferrer' className='btn-secondary mt-5'>
            Get Directions
          </a>
        </div>
      </div>
    </FadeIn>
  )
}

export default Servicetime
