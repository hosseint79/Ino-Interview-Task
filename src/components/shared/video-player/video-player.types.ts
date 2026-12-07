import type { VideoHTMLAttributes } from 'react'

interface VideoPlayerProperties
  extends Pick<VideoHTMLAttributes<HTMLVideoElement>, 'loop' | 'muted' | 'preload'> {
  src: string
  ariaLabel: string
  className?: string
  autoPlay?: boolean
  interactive?: boolean
}

export type { VideoPlayerProperties }
