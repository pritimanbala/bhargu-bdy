import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Collage } from "@/components/collage"
import { Slideshow } from "@/components/slideshow"
import { memories, order } from "../memories"

export function generateStaticParams() {
  return order.map((slug) => ({ slug }))
}

export default async function MemoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const m = memories[slug]
  if (!m) notFound()
  const i = order.indexOf(slug)
  const prev = i === 0 ? "/page3" : `/${order[i - 1]}`
  const next = i < order.length - 1 ? `/${order[i + 1]}` : null
  const btn = "border-2 bg-transparent h-14 w-14 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
  const dots = `radial-gradient(circle, ${m.color} 1px, transparent 1px)`

  return (
    <div className="relative min-h-dvh bg-black overflow-hidden" style={{ color: m.color }}>
      <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, #000, ${m.tint}, #000)` }}>
        <div className="absolute inset-0 opacity-30 dots-a" style={{ backgroundImage: dots, backgroundSize: "20px 20px" }} />
        <div
          className="absolute inset-0 opacity-20 dots-b"
          style={{ backgroundImage: dots, backgroundSize: "30px 30px", backgroundPosition: "15px 15px" }}
        />
      </div>

      <div className="relative z-10 flex min-h-dvh flex-col">
        <main className="flex flex-1 items-center justify-center px-6 py-6">
          <div className="grid w-full max-w-7xl grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
            {m.slideshow ? (
              <Slideshow names={m.images} color={m.color} label={m.heading} />
            ) : (
              <Collage names={m.images} color={m.color} label={m.heading} />
            )}

            <div className="flex flex-col items-start gap-4 lg:gap-8">
              <h2 style={{ animationDelay: "450ms" }} className="reveal text-balance text-xl font-bold lg:text-2xl">{m.heading}</h2>
              <div
                className="reveal font-black tracking-wider"
                style={{ animationDelay: "600ms", fontSize: "clamp(2.5rem, 8vw, 5rem)", lineHeight: 1, fontFamily: "monospace" }}
              >
                {m.big}
              </div>
              <div style={{ animationDelay: "750ms" }} className="reveal max-w-[40ch] text-lg leading-relaxed lg:text-2xl">
                <span>{m.caption}</span>
                {m.link ? (
                  <a
                    href={m.link}
                    className="px-3 py-1 font-bold text-black underline"
                    style={{ background: m.color }}
                  >
                    {m.highlight}
                  </a>
                ) : (
                  <span className="px-3 py-1 font-bold text-black" style={{ background: m.color }}>
                    {m.highlight}
                  </span>
                )}
              </div>
            </div>
          </div>
        </main>

        <div className="flex items-center justify-between p-6">
          <Link href={prev} aria-label="Previous page">
            <Button variant="outline" size="icon" className={btn} style={{ borderColor: m.color, color: m.color }}>
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          {next && (
            <Link href={next} aria-label="Next page">
              <Button variant="outline" size="icon" className={btn} style={{ borderColor: m.color, color: m.color }}>
                <ArrowRight className="h-6 w-6" />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
