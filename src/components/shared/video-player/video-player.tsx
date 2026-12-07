import { PlayIcon } from '@phosphor-icons/react'
import { useRef, useState } from 'react'
import type { VideoPlayerProperties } from './video-player.types'

const VideoPlayer = (properties: VideoPlayerProperties) => {
  const {
    src,
    ariaLabel,
    className,
    autoPlay = false,
    interactive = false,
    loop = false,
    muted = true,
    preload = 'metadata',
  } = properties
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      void video.play().catch(() => undefined)
    } else {
      video.pause()
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        aria-label={ariaLabel}
        className={className}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
        preload={preload}
        onClick={interactive ? togglePlayback : undefined}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {interactive && !isPlaying && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label="Play video"
          className="absolute left-1/2 top-1/2 z-20 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <PlayIcon size={28} weight="fill" aria-hidden="true" />
        </button>
      )}
    </>
  )
}

export { VideoPlayer }
