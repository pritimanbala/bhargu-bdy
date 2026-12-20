import {  ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function StatsPage() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Dotted pattern background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-950/40 to-black">
        <div
          className="absolute inset-0 opacity-30 dots-a"
          style={{
            backgroundImage: `radial-gradient(circle, #d946ef 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div
          className="absolute inset-0 opacity-20 dots-b"
          style={{
            backgroundImage: `radial-gradient(circle, #d946ef 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
            backgroundPosition: "15px 15px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        

        {/* Main content */}
        <main className="flex flex-1 items-center justify-center px-6">
          <div className="grid w-full max-w-7xl grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - 3D wireframe objects */}
            <div className="flex flex-col reveal" style={{ animationDelay: "150ms" }}>
              <img src="image2.png" className="w-full" alt="" />

            </div>

            {/* Right side - Stats */}
            <div className="flex flex-col items-center lg:items-start gap-8">
              <div className="flex items-center gap-3">
                <h2 style={{ animationDelay: "450ms" }} className="reveal text-2xl font-bold text-fuchsia-400">So our Bhagi is turning 20 year old grandma. Fuckin</h2>
              </div>

              {/* Big number with pixelated font style */}
              <div
                className="reveal font-black text-fuchsia-400 tracking-wider"
                style={{ animationDelay: "600ms", fontSize: "8rem", lineHeight: "1", fontFamily: "monospace" }}
              >
                20
              </div>

              <div style={{ animationDelay: "750ms" }} className="reveal text-2xl text-fuchsia-300">
                <span>so lets see some of her </span>
                <span className="bg-fuchsia-400 text-black px-3 py-1 font-bold">Good memories</span>
                <span></span>
              </div>

              {/* Icons */}
             
            </div>
          </div>
        </main>

        {/* Navigation arrows */}
        <div style={{ animationDelay: "900ms" }} className="reveal flex items-center justify-between p-6">
          <Link href="/">
            <Button
              variant="outline"
              size="icon"
              className="border-2 border-fuchsia-400 bg-transparent text-fuchsia-400 hover:bg-fuchsia-400 hover:text-black h-14 w-14"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>

          <Link href="/page2">
          <Button
            variant="outline"
            size="icon"
            className="border-2 border-fuchsia-400 bg-transparent text-fuchsia-400 hover:bg-fuchsia-400 hover:text-black h-14 w-14"
          >
            <ArrowRight className="h-6 w-6" />
          </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
