import { Component, lazy, Suspense } from 'react'
import { CHURCH_ADDRESS, DIRECTIONS_URL } from '../../data/church'

// The map library is large, so it is downloaded separately.
const ChurchMap = lazy(() => import('./ChurchMap'))

const MapFallback = () => (
  <section className='flex h-96 flex-col items-center justify-center gap-5 bg-[#eef4fa] px-6 text-center'>
    <p className='header-font text-2xl section-heading-text'>{CHURCH_ADDRESS}</p>
    <a href={DIRECTIONS_URL} target='_blank' rel='noreferrer' className='btn-secondary'>
      Get Directions
    </a>
  </section>
)

// The map is an extra. If it can't load, show the address rather than lose the page.
class MapBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <MapFallback /> : this.props.children
  }
}

const MapSection = () => (
  <MapBoundary>
    <Suspense fallback={<div className='h-96' />}>
      <ChurchMap />
    </Suspense>
  </MapBoundary>
)

export default MapSection
