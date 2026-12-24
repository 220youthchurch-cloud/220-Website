import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Link } from 'react-router-dom'

import PageHeader from '../components/common/PageHeader'
import Quote from '../components/common/Quote'
import FadeIn from '../components/common/FadeIn'
import RoleCard from '../components/serve/RoleCard'
import RoleImages from '../components/serve/RoleImages'
import { getActiveRoles } from '../data/roles'

const Serve = () => {
  const activeRoles = getActiveRoles()
  const [selectedRole, setSelectedRole] = useState(null)

  return (
    <>
      <PageHeader
        title='Serving in 220'
        description={
          <Quote
            quote="As each has received a gift, use it to serve one another, as good stewards of God's varied grace."
            reference='1 Peter 4:10'
          />
        }
      />
      {/* Volunteering */}
      <FadeIn className='bg-white section-padding'>
        <div className='content-container'>
          <h2 className='section-heading section-heading-text mb-6'>Volunteering</h2>
          <p className='section-body mt-8'>
            Volunteering in 220 is not a casual decision — it is a calling. We do not throw bodies at open slots. We invite people in carefully because the souls of young people are at stake, because the witness of the gospel is precious, and because we want every leader to flourish, not flame out. Our onboarding journey is intentional. It is designed to help you understand what you are stepping into, to help us know you, and to ensure that the right person ends up in the right role at the right time.
          </p>
          <Link to='/contact?subject=I%20want%20to%20serve' className='btn-primary mt-8'>I Want to Serve</Link>
        </div>
      </FadeIn>
      {/* Roles */}
      <FadeIn className='bg-white pt-1 section-padding'>
        <div className='content-container'>
          <h2 className='section-heading section-heading-text mb-6'>The Volunteer Roles in 220</h2>
          <p className='section-body mt-8'>
            220 leaders serve across {activeRoles.length} ministry areas. Each role matters. Each role builds the body. Each role is a way to lay down your life for the next generation.
          </p>
        </div>
        <div className='content-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12'>
          {activeRoles.map((role, i) => (
            <RoleCard key={role.id} onClick={() => setSelectedRole(role)} role={role} order={i % 3} />
          ))}
        </div>
      </FadeIn>
      {/* For leaders */}
      <FadeIn className='bg-[#eef4fa] section-padding'>
        <div className='content-container'>
          <h2 className='section-heading section-heading-text mb-6'>Our Posture as Leaders</h2>
          <p className='section-body'>
            As a leader in 220, your first calling is not to teach the truth of Galatians 2:20. It is to live it. Young people will believe what you embody long before they believe what you say. When they look at you, they should see a life that has been crucified with Christ — a life that no longer revolves around itself.
          </p>
          <p className='section-body'>
            You are not required to teach systematic theology, but you are required to live, speak, and serve in alignment with our <Link to='/about/beliefs' className='primary-text underline'>Statement of Faith</Link>. If at any point your beliefs come to differ from what is confessed there — whether due to study, honest doubt, or pastoral concern — we ask that you bring that conversation to pastoral leadership in good faith rather than teach against the church or quietly drift. The unity of the body and the integrity of our witness depend on it.
          </p>
        </div>
      </FadeIn>
      <AnimatePresence>
        {selectedRole && <RoleImages key={selectedRole.id} role={selectedRole} onClose={() => setSelectedRole(null)} />}
      </AnimatePresence>
    </>
  )
}

export default Serve
