"use client"
import { useEffect, useState } from "react"
import aspects from "@/app/photo-aspects.json"

const A = aspects as Record<string, number>

export function Slideshow({ names, color, label }: { names: string[]; color: string; label: string }) {
  const [cur, setCur] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setCur((c) => (c + 1) % names.length), 4200)
    return () => clearInterval(t)
  }, [names.length])

  return (
    <div className="mx-auto w-full max-w-[640px]">
      <div className="reveal relative w-full overflow-hidden rounded-lg border-2" style={{ borderColor: color, aspectRatio: A[names[0]] }}>
        {names.map((n, i) => (
          <img
            key={n}
            src={`/photos/${n}.jpeg`}
            alt={`${label}, photo ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-1000 ${
              i === cur ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-3">
        {names.map((n, i) => (
          <button
            key={n}
            aria-label={`Show photo ${i + 1}`}
            onClick={() => setCur(i)}
            className="h-3 rounded-full transition-all duration-500 focus-visible:ring-2 focus-visible:ring-white"
            style={{ background: color, width: i === cur ? 36 : 12, opacity: i === cur ? 1 : 0.4 }}
          />
        ))}
      </div>
    </div>
  )
}
