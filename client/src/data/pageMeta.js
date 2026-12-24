const SITE = '220 For Life'
const DEFAULT_DESCRIPTION = 'The Youth & Young Adults Ministry of Gospel Light Eritrean Baptist Church in Dallas, TX.'

const pages = {
  '/': ['220 For Life | Youth & Young Adults Ministry, Dallas'],
  '/about': ['About Us', 'Who we are and what 220 For Life is about.'],
  '/about/what-is-220': ['What is 220?', 'The meaning behind our name, from Galatians 2:20.'],
  '/about/mission-vision': ['Mission & Vision', 'Why 220 exists and where we are heading.'],
  '/about/beliefs': ['Statement of Faith', 'The essential beliefs of 220 and Gospel Light Eritrean Baptist Church.'],
  '/serve': ['Serve', 'Volunteer roles in 220 and how to get involved.'],
  '/events': ['Events', 'Upcoming services, conferences and gatherings.'],
  '/sermons': ['Sermons', 'Watch recent messages from 220.'],
  '/contact': ['Contact', 'Address, service times and a way to reach us.'],
  '/give': ['Give', 'Support the ministry of 220.'],
}

export function getPageMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const key = path.startsWith('/events/') ? '/events' : path
  const [title, description = DEFAULT_DESCRIPTION] = pages[key] || ['Page Not Found']
  return { title: key === '/' ? title : `${title} | ${SITE}`, description }
}
