import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaTimes } from 'react-icons/fa'

import { getRolePhotos } from '../../data/roles'
import { arrangePhotos, getColumnWidths } from '../../utils/collage'
import { useDialog } from '../../hooks/useDialog'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import CollageTile from './CollageTile'
import GalleryBackdrop from './GalleryBackdrop'
import GlassButton from './GlassButton'
import PhotoViewer from './PhotoViewer'

const PHONE = '(max-width: 39.99rem)'
const THREE_COLUMNS = '(min-width: 40rem) and (max-width: 63.99rem), (min-width: 80rem)'
const BACKGROUND_CHANGE = 7000 // milliseconds

// How far each column lags behind (+) or runs ahead of (-) the scroll.
const COLUMN_DRIFT = [0.05, -0.1, 0.02]

const useColumnCount = (photoCount) => {
  const isPhone = useMediaQuery(PHONE)
  const fitsThree = useMediaQuery(THREE_COLUMNS)
  if (photoCount < 3) return isPhone ? 1 : 2
  return photoCount > 4 && fitsThree ? 3 : 2
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

const CollageColumn = ({ position, width, scrollY, children }) => {
  const y = useTransform(scrollY, (scrolled) => scrolled * COLUMN_DRIFT[position])
  return (
    <motion.div style={{ y, flexGrow: width }} className={`min-w-0 basis-0 ${position % 2 ? 'mt-10 lg:mt-20' : ''}`}>
      <div className='flex animate-float flex-col gap-3 sm:gap-5' style={{ animationDelay: `${position * -3}s` }}>
        {children}
      </div>
    </motion.div>
  )
}

const RoleImages = ({ role, onClose }) => {
  const dialogRef = useDialog(onClose)
  const scrollerRef = useRef(null)
  const tiles = useRef([])
  const { scrollY } = useScroll({ container: scrollerRef })

  const photos = getRolePhotos(role)
  const columns = arrangePhotos(photos, useColumnCount(photos.length))
  const columnWidths = getColumnWidths(columns)
  const [enlarged, setEnlarged] = useState(null)
  const [shapes, setShapes] = useState({})

  // 0 shows the wall, 1 shows one enlarged photo.
  const spotlight = useMotionValue(0)
  const wallOpacity = useTransform(spotlight, (value) => 1 - value)

  // The background moves slowly through the team's photos.
  const [ambient, setAmbient] = useState(0)
  useEffect(() => {
    if (photos.length < 2) return
    const timer = setInterval(() => setAmbient((i) => (i + 1) % photos.length), BACKGROUND_CHANGE)
    return () => clearInterval(timer)
  }, [photos.length])

  const isSoloPortrait = photos.length === 1 && !photos[0].wide

  return (
    <motion.div
      ref={dialogRef}
      role='dialog'
      aria-modal='true'
      aria-labelledby='role-title'
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className='fixed inset-0 z-90 text-white outline-none'
    >
      <GalleryBackdrop src={photos[enlarged ?? ambient].src} />

      <motion.div ref={scrollerRef} style={{ opacity: wallOpacity }} className='absolute inset-0 overflow-y-auto overflow-x-hidden overscroll-contain'>
        <div className='mx-auto flex max-w-7xl flex-col gap-10 px-5 pb-24 pt-20 sm:px-8 lg:flex-row lg:gap-16 lg:py-0'>
          <div className='lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-84 lg:shrink-0 lg:flex-col lg:justify-center'>
            <motion.p {...rise(0.1)} className='header-font text-sm uppercase tracking-[0.25em] text-[#b9d5ee]'>Serve with 220</motion.p>
            <h2 id='role-title' className='mt-3 font-heading text-5xl font-black leading-none tracking-tight md:text-6xl'>
              {role.title.split(' ').map((word, i) => (
                <Fragment key={word}>
                  <span className='-mb-2 inline-block overflow-hidden pb-2 align-bottom'>
                    <motion.span
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className='inline-block'
                    >
                      {word}
                    </motion.span>
                  </span>{' '}
                </Fragment>
              ))}
            </h2>
            <motion.p {...rise(0.35)} className='body-font mt-6 text-lg leading-8 text-white/85'>{role.description}</motion.p>
            <motion.div {...rise(0.5)} className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-4'>
              <Link
                to={`/contact?subject=${encodeURIComponent(`I want to serve: ${role.title}`)}`}
                className='header-font group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[#10263b] shadow-xl shadow-black/40 transition duration-300 hover:bg-[#8fb8df] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50'
              >
                I&apos;m Interested
                <FaArrowRight aria-hidden='true' className='transition-transform duration-300 group-hover:translate-x-1.5' />
              </Link>
              <span className='text-sm text-white/80'>
                {photos.length === 1 ? 'Tap the photo to enlarge' : `${photos.length} photos · tap one to enlarge`}
              </span>
            </motion.div>
          </div>

          <div className={`flex min-w-0 flex-1 items-start gap-3 sm:gap-5 lg:min-h-dvh lg:items-center lg:py-24 ${isSoloPortrait ? 'mx-auto w-full max-w-md' : ''}`}>
            {columns.map((column, position) => (
              <CollageColumn key={position} position={position} width={columnWidths[position]} scrollY={scrollY}>
                {column.map((photo, row) => (
                  <CollageTile
                    key={photo.src}
                    ref={(node) => { tiles.current[photo.index] = node }}
                    photo={photo}
                    delay={0.15 + (position + row * columns.length) * 0.08}
                    isLifted={photo.index === enlarged}
                    label={`Enlarge photo ${photo.index + 1} of ${photos.length}`}
                    onOpen={() => setEnlarged(photo.index)}
                    onShape={(src, shape) => setShapes((known) => ({ ...known, [src]: shape }))}
                  />
                ))}
              </CollageColumn>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div style={{ opacity: wallOpacity }} className='absolute right-4 top-4 z-20 md:right-8 md:top-6'>
        <GlassButton label={`Close ${role.title} photos`} onClick={onClose} className='hover:rotate-90'>
          <FaTimes aria-hidden='true' />
        </GlassButton>
      </motion.div>

      {enlarged !== null && (
        <PhotoViewer
          title={role.title}
          photos={photos}
          index={enlarged}
          shapes={shapes}
          spotlight={spotlight}
          getTile={(index) => tiles.current[index]}
          onChange={setEnlarged}
          onClose={() => setEnlarged(null)}
        />
      )}
    </motion.div>
  )
}

export default RoleImages
