import { useRef, useState } from 'react'
import { FaPause, FaPlay } from 'react-icons/fa'

const Video = ({ videoUrl, posterUrl }) => {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggle = () => {
    const video = ref.current
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className='video-container'>
      <video
        ref={ref}
        autoPlay
        loop
        muted
        playsInline
        poster={posterUrl}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className='video-element'
      >
        <source src={videoUrl} type='video/mp4' />
      </video>
      <button
        type='button'
        onClick={toggle}
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        className='absolute bottom-4 right-4 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-black/40 text-white hover:bg-black/70'
      >
        {playing ? <FaPause aria-hidden='true' /> : <FaPlay aria-hidden='true' />}
      </button>
    </div>
  )
}

export default Video
