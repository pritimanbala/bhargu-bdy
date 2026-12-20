import {  Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Page() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Dotted pattern background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-emerald-950/30 to-black">
        <div
          className="absolute inset-0 opacity-30 dots-a"
          style={{
            backgroundImage: `radial-gradient(circle, #10b981 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div
          className="absolute inset-0 opacity-20 dots-b"
          style={{
            backgroundImage: `radial-gradient(circle, #10b981 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
            backgroundPosition: "15px 15px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}


        {/* Main content */}
        <main className="flex flex-1 flex-col items-center justify-center px-6 pb-32 mt-20">
          <h1 style={{ animationDelay: "100ms" }} className="reveal mb-8 text-center font-black tracking-tighter text-emerald-400">
            <span className="block text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] xl:text-[14rem]">CHECKPOINT</span>
          </h1>

          <p style={{ animationDelay: "450ms" }} className="reveal mb-12 text-center text-2xl font-semibold text-emerald-400 sm:text-3xl md:text-4xl">
            19 years of our Christmas Baby 😘
          </p>

          {/* Icons */}


          {/* CTA Button */}
          <Link href="/page1" className="reveal" style={{ animationDelay: "700ms" }}>
            <Button
              size="lg"
              className="border-2 border-emerald-400 bg-transparent px-12 py-6 text-xl font-bold text-emerald-400 hover:bg-emerald-400 hover:text-black transition-all"
            >
              <Play className="mr-2 h-6 w-6 fill-current" />
              START
            </Button>
          </Link>

        </main>

        {/* Footer */}
        <footer style={{ animationDelay: "900ms" }} className="reveal flex items-end justify-between pt-6 px-6 pb-2">
          {/* WUMP badge */}

          {/* Privacy text */}
          <div className="max-w-2xl text-center">
            <p className="text-sm text-emerald-400">
              No AI was harmed to make this website
              
              .
            </p>
          </div>

          {/* Music credit */}
          <div className="text-sm text-emerald-400">Ur babyyyyyyyyyy</div>
        </footer>
      </div>
    </div>
  )
}
