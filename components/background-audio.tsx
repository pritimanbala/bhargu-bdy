"use client"
import { Volume2, VolumeX } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function BackgroundAudio() {
  const ref = useRef<HTMLAudioElement>(null)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const a = ref.current
    if (!a) return
    a.volume = 0.6
    // Browsers block sound before a user gesture: try now, else start on the first tap/key.
    const start = () => a.play().then(() => off()).catch(() => {})
    const off = () => ["pointerdown", "keydown", "touchstart"].forEach((e) => window.removeEventListener(e, start))
    start()
    ;["pointerdown", "keydown", "touchstart"].forEach((e) => window.addEventListener(e, start))
    return off
  }, [])

  return (
    <>
      <audio ref={ref} src="/snowman-official-video.mp3" loop preload="auto" muted={muted} />
      <button
        aria-label={muted ? "Unmute music" : "Mute music"}
        onClick={(e) => {
          e.stopPropagation()
          setMuted((m) => !m)
        }}
        className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/60 bg-black/50 text-white backdrop-blur hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
      >
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
    </>
  )
}
