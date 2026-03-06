"use client"

import { useEffect, useRef } from "react"
import Hls from "hls.js"

export default function HLSPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const videoSrc = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"

    if (Hls.isSupported() && video) {
      const hls = new Hls();
      hls.loadSource(videoSrc)
      hls.attachMedia(video)
    } else if (video?.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoSrc
    }
  }, [])

  return (
    <video
      ref={videoRef}
      controls
      width="800"
    />
  )
}
