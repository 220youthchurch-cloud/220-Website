import EventPopup from '../components/home/EventPopup'
import Hero from '../components/home/Hero'
import Servicetime from '../components/home/Servicetime'
import MinistryHighlights from '../components/home/MinistryHighlights'
import WelcomeTo220 from '../components/home/WelcomeTo220'
import Motto from '../components/home/Motto'
import LatestMessage from '../components/home/LatestMessage'
import FollowUs from '../components/home/FollowUs'
import MapSection from '../components/common/MapSection'

const Home = () => {
  return (
    <>
      <Hero />
      <EventPopup />
      <Servicetime />
      <MinistryHighlights />
      <WelcomeTo220 />
      <Motto />
      <LatestMessage />
      <FollowUs />
      <MapSection />
    </>
  )
}

export default Home
