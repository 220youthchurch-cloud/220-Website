import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { FaExpandAlt } from 'react-icons/fa'

const MAX_TILT = 10 // degrees
const TILT_SPRING = { stiffness: 220, damping: 18 }

const CollageTile = ({ photo, delay, isLifted, label, onOpen, onShape, ref }) => {
  const rotateX = useSpring(0, TILT_SPRING)
  const rotateY = useSpring(0, TILT_SPRING)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.4), transparent 55%)`

  // Lean towards the cursor and catch the light there.
  const followCursor = (event) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    rotateX.set((0.5 - y) * 2 * MAX_TILT)
    rotateY.set((x - 0.5) * 2 * MAX_TILT)
    glareX.set(x * 100)
    glareY.set(y * 100)
  }

  const settle = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    // Photos land on the wall one by one, like cards being dealt.
    <motion.div
      initial={{ opacity: 0, y: 180, rotate: photo.index % 2 ? 10 : -10, scale: 0.75 }}
      animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 85, damping: 14, delay }}
    >
      <motion.button
        ref={ref}
        type='button'
        aria-label={label}
        onClick={onOpen}
        onPointerMove={followCursor}
        onPointerLeave={settle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        style={{ rotateX, rotateY, transformPerspective: 900, opacity: isLifted ? 0 : 1 }}
        className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white/10 shadow-2xl shadow-black/50 ring-1 ring-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${photo.wide ? 'aspect-3/2' : 'aspect-2/3'}`}
      >
        <img
          src={photo.src}
          alt=''
          decoding='async'
          onLoad={({ currentTarget: image }) => onShape(photo.src, image.naturalWidth / image.naturalHeight)}
          className='h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110'
        />
        <motion.span
          style={{ backgroundImage: glare }}
          className='absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
        />
        <span className='absolute bottom-3 right-3 inline-flex size-9 translate-y-2 items-center justify-center rounded-full bg-black/45 text-sm text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'>
          <FaExpandAlt aria-hidden='true' />
        </span>
      </motion.button>
    </motion.div>
  )
}

export default CollageTile
