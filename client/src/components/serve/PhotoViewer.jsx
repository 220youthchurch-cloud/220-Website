import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useMotionValue } from 'motion/react'
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa'
import { useDialog } from '../../hooks/useDialog'
import GlassButton from './GlassButton'

const FLIGHT = { type: 'spring', stiffness: 190, damping: 25 }
const SWIPE_DISTANCE = 70 // pixels

// Photos swing in from the side you are heading towards.
const slide = {
  enter: (direction) => ({ x: direction * 360, opacity: 0, scale: 0.8, rotateY: direction * 45 }),
  shown: { x: 0, opacity: 1, scale: 1, rotateY: 0 },
  leave: (direction) => ({ x: direction * -360, opacity: 0, scale: 0.8, rotateY: direction * -45 }),
}

// One enlarged photo. It flies up from its tile on the wall and back down again.
// `getTile(index)` gives that tile; `shapes` maps each loaded photo to width / height;
// `spotlight` goes from 0 to 1 as the wall gives way to the photo.
const PhotoViewer = ({ title, photos, index, shapes, spotlight, getTile, onChange, onClose }) => {
  const stageRef = useRef(null)
  const thumbsRef = useRef(null)
  const isClosing = useRef(false)
  const [direction, setDirection] = useState(1)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const scale = useMotionValue(1)

  const photo = photos[index]
  const shape = shapes[photo.src] ?? (photo.wide ? 3 / 2 : 2 / 3)
  const hasMore = photos.length > 1

  // The move that would put the enlarged photo exactly over its tile.
  const poseOnWall = () => {
    const stage = stageRef.current
    const enlarged = stage.querySelector(`[data-photo="${index}"]`)
    const frame = stage.offsetParent.getBoundingClientRect()
    const tile = getTile(index).getBoundingClientRect()
    return {
      x: tile.left + tile.width / 2 - (frame.left + stage.offsetLeft + stage.offsetWidth / 2),
      y: tile.top + tile.height / 2 - (frame.top + stage.offsetTop + stage.offsetHeight / 2),
      scale: tile.width / enlarged.offsetWidth,
    }
  }

  const flyTo = (pose) => Promise.all([
    animate(x, pose.x, FLIGHT),
    animate(y, pose.y, FLIGHT),
    animate(scale, pose.scale, FLIGHT),
  ])

  const takeOff = useEffectEvent(() => {
    const wall = poseOnWall()
    x.set(wall.x)
    y.set(wall.y)
    scale.set(wall.scale)
    flyTo({ x: 0, y: 0, scale: 1 })
    animate(spotlight, 1, { duration: 0.45 })
  })

  useLayoutEffect(() => takeOff(), [])

  useEffect(() => {
    thumbsRef.current?.children[index]?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [index])

  const close = async () => {
    if (isClosing.current) return
    isClosing.current = true
    getTile(index).scrollIntoView({ block: 'nearest' })
    animate(spotlight, 0, { duration: 0.3 })
    await flyTo(poseOnWall())
    onClose()
  }

  const show = (next, heading) => {
    if (isClosing.current || next === index) return
    setDirection(heading)
    onChange(next)
  }
  const step = (by) => show((index + by + photos.length) % photos.length, by)

  const dialogRef = useDialog(close, () => getTile(index))

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  const onDragEnd = (event, { offset, velocity }) => {
    const reach = offset.x + velocity.x * 0.2
    if (reach < -SWIPE_DISTANCE) step(1)
    if (reach > SWIPE_DISTANCE) step(-1)
  }

  return (
    <div
      ref={dialogRef}
      role='dialog'
      aria-modal='true'
      aria-label={`${title} photos`}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className='absolute inset-0 z-30 flex flex-col overflow-hidden text-white outline-none [--spare:12rem] short:[--spare:2rem]'
    >
      <motion.div style={{ opacity: spotlight }} onClick={close} className='absolute inset-0 bg-[#08131f]/40' />

      <motion.div style={{ opacity: spotlight }} className='relative z-10 flex items-center justify-between px-4 py-4 short:absolute short:inset-x-0 md:px-8 md:py-6'>
        <p aria-live='polite' className='header-font text-lg'>
          <span className='mr-3 short:sr-only'>{title}</span>
          {hasMore && <span className='text-white/60'>{index + 1} / {photos.length}</span>}
        </p>
        <GlassButton label='Back to all photos' onClick={close} className='hover:rotate-90'>
          <FaTimes aria-hidden='true' />
        </GlassButton>
      </motion.div>

      <motion.div ref={stageRef} style={{ x, y, scale }} className='pointer-events-none grid min-h-0 flex-1 place-items-center px-4 md:px-24'>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={photo.src}
            data-photo={index}
            custom={direction}
            variants={slide}
            initial='enter'
            animate='shown'
            exit='leave'
            transition={{ type: 'spring', stiffness: 200, damping: 26 }}
            drag={hasMore ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={onDragEnd}
            style={{ aspectRatio: shape, width: `min(100%, calc((100dvh - var(--spare)) * ${shape}))`, transformPerspective: 1400 }}
            className={`pointer-events-auto col-start-1 row-start-1 overflow-hidden rounded-2xl shadow-2xl shadow-black/70 ring-1 ring-white/15 ${hasMore ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            <img
              src={photo.src}
              alt={`${title} team, photo ${index + 1}`}
              draggable={false}
              className='h-full w-full select-none object-cover'
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {hasMore && (
        <>
          <motion.div style={{ opacity: spotlight }} className='pointer-events-none absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 justify-between md:inset-x-8'>
            <GlassButton label='Previous photo' onClick={() => step(-1)} className='pointer-events-auto'>
              <FaChevronLeft aria-hidden='true' />
            </GlassButton>
            <GlassButton label='Next photo' onClick={() => step(1)} className='pointer-events-auto'>
              <FaChevronRight aria-hidden='true' />
            </GlassButton>
          </motion.div>

          <motion.div style={{ opacity: spotlight }} className='relative z-10 flex h-24 items-center short:hidden'>
            <div ref={thumbsRef} className='mx-auto flex max-w-full gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none]'>
              {photos.map((thumb, i) => (
                <button
                  key={thumb.src}
                  type='button'
                  aria-label={`Show photo ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => show(i, i > index ? 1 : -1)}
                  className='relative size-14 shrink-0 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
                >
                  <img
                    src={thumb.src}
                    alt=''
                    className={`h-full w-full rounded-xl object-cover transition duration-300 ${i === index ? 'opacity-100' : 'scale-90 opacity-50 hover:opacity-90'}`}
                  />
                  {i === index && <motion.span layoutId='current-photo' className='absolute inset-0 rounded-xl ring-2 ring-white' />}
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </div>
  )
}

export default PhotoViewer
