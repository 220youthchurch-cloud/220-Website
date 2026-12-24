import { Suspense, useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'

import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import { getPageMeta } from './data/pageMeta'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description } = getPageMeta(pathname)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [pathname])

  return (
    <>
      <div className='bg-white min-h-screen selection:bg-[#97afbe]'>
        <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lg'>
          Skip to content
        </a>
        <Navbar />
        <main id='main' tabIndex={-1} className='outline-none'>
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
          <ScrollRestoration />
        </main>
        <Footer />
      </div>
      <Analytics />
      <SpeedInsights />
    </>
  )
}

export default App
