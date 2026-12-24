import { AnimatePresence, motion } from 'motion/react'

// The current photo, blurred and slowly drifting, with moving light over it.
const GalleryBackdrop = ({ src }) => (
  <div aria-hidden='true' className='absolute inset-0 isolate overflow-hidden bg-[#08131f]'>
    <div className='absolute inset-0 animate-drift'>
      <AnimatePresence>
        <motion.img
          key={src}
          src={src}
          alt=''
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4 }}
          className='absolute inset-0 h-full w-full object-cover blur-2xl brightness-150 saturate-200'
        />
      </AnimatePresence>
    </div>
    {/* Turns white walls and skies blue instead of washing the screen out. */}
    <div className='absolute inset-0 bg-[#8fb0e0] mix-blend-multiply' />
    <div className='absolute -left-1/4 -top-1/3 size-[90vmax] animate-glow rounded-full bg-[radial-gradient(circle,rgba(44,101,152,0.65),transparent_60%)]' />
    <div className='absolute -bottom-1/3 -right-1/4 size-[80vmax] animate-glow rounded-full bg-[radial-gradient(circle,rgba(143,184,223,0.3),transparent_60%)] [animation-delay:-8s] [animation-direction:alternate-reverse]' />
    {/* Darker behind the text: at the top on phones, on the left on large screens. */}
    <div className='absolute inset-0 bg-linear-to-b from-[#08131f]/80 via-[#08131f]/55 via-60% to-[#08131f]/25 lg:bg-linear-to-r lg:via-32% lg:to-[#08131f]/10 lg:to-65%' />
  </div>
)

export default GalleryBackdrop
