import React from 'react'
import { FaMapMarkerAlt, FaEnvelope, FaClock } from 'react-icons/fa'

import SocialMediaPlatforms from '../../components/common/SocialMediaPlatforms'


import { CHURCH_ADDRESS, CONTACT_EMAIL, DIRECTIONS_URL, FRIDAY_PRAYER_TIME, SUNDAY_SERVICE_TIMES } from '../../data/church'

const contactDetails = [
  {
    title: 'Address',
    icon: FaMapMarkerAlt,
    lines: CHURCH_ADDRESS.split(/, (.*)/).filter(Boolean),
    href: DIRECTIONS_URL,
    actionText: 'Get Directions →',
    external: true,
  },
  {
    title: 'Email',
    icon: FaEnvelope,
    lines: [CONTACT_EMAIL],
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    title: 'Service Times',
    icon: FaClock,
    lines: [`Sunday Worship: ${SUNDAY_SERVICE_TIMES.join(' & ')}`, `Friday Prayer: ${FRIDAY_PRAYER_TIME}`],
  },
]

const ContactInfo = () => {
  return (
  <div>
    <div className='space-y-8'>
      <div>
        <h2 className='section-heading section-heading-text'>Get in Touch</h2>
        <p className='section-body max-w-2xl'>
          We would love to hear from you. Whether you have questions about our services,
          want to learn more about our church, or need prayer, please reach out to us.
        </p>
      </div>

      <div className='space-y-4'>
        {contactDetails.map((contact) => (
          <div key={contact.title} className='flex items-start gap-4'>
            <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8eff6] primary-text'>
              {React.createElement(contact.icon, { className: 'h-6 w-6' })}
            </div>

            {contact.href ? (
              <a
                href={contact.href}
                target={contact.external ? '_blank' : undefined}
                rel={contact.external ? 'noopener noreferrer' : undefined}
                className='group block'
              >
                <h3 className='mb-1 font-semibold section-heading-text'>{contact.title}</h3>
                <p className='text-slate-700 transition-colors group-hover:primary-text'>
                  {contact.lines.map((line, index) => (
                    <React.Fragment key={line}>
                      {line}
                      {index < contact.lines.length - 1 ? <br /> : null}
                    </React.Fragment>
                  ))}
                </p>
                {contact.actionText ? (
                  <span className='mt-1 inline-block text-sm font-medium primary-text transition-colors group-hover:text-[#1f5079]'>
                    {contact.actionText}
                  </span>
                ) : null}
              </a>
            ) : (
              <div>
                <h3 className='mb-1 font-semibold section-heading-text'>{contact.title}</h3>
                <p className='text-slate-700'>
                  {contact.lines.map((line, index) => (
                    <React.Fragment key={line}>
                      {line}
                      {index < contact.lines.length - 1 ? <br /> : null}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div>
        <h3 className='mb-4 font-semibold section-heading-text'>Follow Us</h3>
        <div className='flex flex-wrap gap-4'>
          <SocialMediaPlatforms className='gap-2' buttonClassName='primary-bg hover:text-black' displayTitle={false} />
        </div>
      </div>
    </div>
  </div>
  )
}

export default ContactInfo