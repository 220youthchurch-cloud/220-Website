import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import Video from '../common/Video'

const HERO_VIDEO = '/events/consecrated_2025/consecrated.mp4'
const HERO_POSTER = '/events/consecrated_2025/poster.jpg'

// The video shows at once; the words rise in one after another.
const rise = (delay) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: 'easeOut' },
})

function Hero() {
  return (
    <section className='relative w-full h-screen min-h-120 max-h-215 overflow-hidden'>
      <Video videoUrl={HERO_VIDEO} posterUrl={HERO_POSTER} />

      <div className='pointer-events-none absolute inset-0 bg-black/40' />

      <div className='pointer-events-none absolute inset-0 z-20 flex items-center'>
        <div className='content-container text-white'>
          <motion.h1 {...rise(0.1)} className='header-font text-4xl md:text-6xl font-bold'>Welcome to 220 Youth</motion.h1>
          <motion.p {...rise(0.25)} className='body-font mt-4 text-base md:text-lg'>
            Growing together in faith, community, and purpose.
          </motion.p>
          <motion.div {...rise(0.4)} className='pointer-events-auto mt-6 flex flex-wrap gap-3'>
            <Link to='/contact' className='btn-primary border-[#2c6598]'>Plan a Visit</Link>
            <Link to='/events' className='btn-secondary'>Upcoming Events</Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
