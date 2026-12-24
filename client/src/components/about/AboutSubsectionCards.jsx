import React from 'react'
import { Link } from 'react-router-dom'
import { FaBullseye, FaChurch, FaCross } from 'react-icons/fa'
import FadeIn from '../common/FadeIn'

const AboutSubsectionCards = () => {
  const subsections = [
    {
      id: 1,
      title: 'What Is 220?',
      subtitle: 'Our Name & Identity',
      description: 'Learn about the origins and meaning behind our name and how it shapes who we are.',
      link: '/about/what-is-220',
      icon: FaChurch,
      image: '/misc/img5.jpg',
      color: 'from-[#2c6598] to-[#1f5079]',
    },
    {
      id: 2,
      title: 'Mission & Vision',
      subtitle: 'Where We Are Heading',
      description: 'Why 220 exists: to tell this generation that their identity is in Christ.',
      link: '/about/mission-vision',
      icon: FaBullseye,
      image: '/misc/img8.jpg',
      color: 'from-[#1f5079] to-[#2c6598]',
    },
    {
      id: 3,
      title: 'What We Believe',
      subtitle: 'Our Core Convictions',
      description: 'The essential truths of the Christian faith that we believe, teach, and confess.',
      link: '/about/beliefs',
      icon: FaCross,
      image: '/misc/img12.jpg',
      color: 'from-[#2c6598] to-[#1f5079]',
    },
  ]

  return (
    <FadeIn className='bg-[#f3f7fb] section-padding'>
      <div className='content-container'>
        <div className='text-center mb-16'>
          <h2 className='section-heading section-heading-text mb-4'>Learn More About Us</h2>
          <p className='section-body max-w-2xl mx-auto'>
            Dive deeper into who we are, what we stand for, and where we're going as a faith community.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {subsections.map((section) => (
            <Link key={section.id} to={section.link} className='group'>
              <div className='h-full bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col'>
                {/* Image Section */}
                <div className='relative h-48 overflow-hidden bg-gray-200'>
                  <img
                    src={section.image}
                    alt=''
                    className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
                    loading='lazy'
                  />
                  <div className={`absolute inset-0 bg-linear-to-t ${section.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                </div>

                {/* Content Section */}
                <div className='flex flex-col grow p-6'>
                  <section.icon className='primary-text mb-3 text-3xl' aria-hidden='true' />
                  <h3 className='header-font text-xl section-heading-text mb-2'>{section.title}</h3>
                  <p className='header-font text-sm primary-text mb-3 uppercase tracking-wide'>
                    {section.subtitle}
                  </p>
                  <p className='body-font text-sm text-slate-700 grow mb-4'>
                    {section.description}
                  </p>

                  {/* CTA */}
                  <div className='inline-flex items-center primary-text header-font group-hover:text-[#1f5079] transition-colors duration-200'>
                    <span>Learn More</span>
                    <span className='ml-2 group-hover:translate-x-1 transition-transform duration-200'>→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </FadeIn>
  )
}

export default AboutSubsectionCards
