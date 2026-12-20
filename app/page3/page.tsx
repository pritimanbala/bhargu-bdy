import {  ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function StatsPage3() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Dotted pattern background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-green-950/40 to-black">
        <div
          className="absolute inset-0 opacity-30 dots-a"
          style={{
            backgroundImage: `radial-gradient(circle, #1db772 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div
          className="absolute inset-0 opacity-20 dots-b"
          style={{
            backgroundImage: `radial-gradient(circle, #1db772 1px, transparent 1px)`,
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
            <div className="flex flex-col justify-center align-center  reveal" style={{ animationDelay: "150ms" }}>
              <img src="image6.png" className="w-[150%]" alt="" />

            </div>

            {/* Right side - Stats */}
            <div className="flex flex-col items-center lg:items-start gap-8">
              <div className="flex items-center gap-3">
                <h2 style={{ animationDelay: "450ms" }} className="reveal text-2xl font-bold text-green-400">Baby had one of the best years in her life</h2>
              </div>

              {/* Big number with pixelated font style */}
              <div
                className="reveal font-black text-green-400 tracking-wider"
                style={{ animationDelay: "600ms", fontSize: "5rem", lineHeight: "1", fontFamily: "monospace" }}
              >
                got amazing roommates like Hall-700
              </div>

              <div style={{ animationDelay: "750ms" }} className="reveal text-2xl text-green-300">
                <span>Baby happy to see baby happy. You got some of the best of the</span>
                <span className="bg-green-400 text-black px-3 py-1 font-bold">BEST FRIENDS</span>
                <span>you can have in ur life. ik you hate the snake 😂</span>
              </div>

              {/* Icons */}
             
            </div>
          </div>
        </main>

        {/* Navigation arrows */}
        <div style={{ animationDelay: "900ms" }} className="reveal flex items-center justify-between p-6">
          <Link href="/page2">
            <Button
              variant="outline"
              size="icon"
              className="border-2 border-green-400 bg-transparent text-green-400 hover:bg-green-400 hover:text-black h-14 w-14"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>

          <Link href="/page4">
            <Button
              variant="outline"
              size="icon"
              className="border-2 border-green-400 bg-transparent text-green-400 hover:bg-green-400 hover:text-black h-14 w-14"
            >
              <ArrowRight className="h-6 w-6" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
