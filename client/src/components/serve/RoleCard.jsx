import { motion } from 'motion/react'
import { FaImages } from 'react-icons/fa'
import { getRolePhotos } from '../../data/roles'

const RoleCard = ({ onClick, role, order }) => {
  const photoCount = getRolePhotos(role).length

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: order * 0.1, ease: 'easeOut' }}
    >
      <button
        type='button'
        className='group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#dbe6ef] bg-white text-left shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2c6598]/40'
        onClick={onClick}
      >
        <div className='relative h-56 w-full overflow-hidden bg-gray-200'>
          <img
            src={`${role.imagesPath}/header.jpg`}
            alt=''
            className='h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110'
            loading='lazy'
          />
          <div className='absolute inset-0 bg-linear-to-t from-[#10263b]/70 to-transparent to-60%' />
          <span className='absolute bottom-4 left-5 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[#2c6598]'>
            <FaImages aria-hidden='true' />
            {photoCount} photo{photoCount === 1 ? '' : 's'}
          </span>
        </div>
        <div className='flex grow flex-col p-6'>
          <h3 className='section-heading text-xl section-heading-text transition-colors duration-300 group-hover:primary-text'>{role.title}</h3>
          <p className='section-body'>{role.description}</p>
        </div>
      </button>
    </motion.article>
  )
}

export default RoleCard
