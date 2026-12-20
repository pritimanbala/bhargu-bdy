import {  ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function StatsPage2() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Dotted pattern background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-red-950/40 to-black">
        <div
          className="absolute inset-0 opacity-30 dots-a"
          style={{
            backgroundImage: `radial-gradient(circle, #792121 1px, transparent 1px)`,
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
            <div className="flex flex-col justify-center align-center  reveal" style={{ animationDelay: "150ms" }}>
              <img src="image5.png" className="w-[70%] h-[40%] ml-20" alt="" />
              <img src="image4.png" className="w-[70%] h-[40%] mr-20" alt="" />

            </div>

            {/* Right side - Stats */}
            <div className="flex flex-col items-center lg:items-start gap-8">
              <div className="flex items-center gap-3">
                <h2 style={{ animationDelay: "450ms" }} className="reveal text-2xl font-bold text-red-400">So Baby being with friends in 1st sem</h2>
              </div>

              {/* Big number with pixelated font style */}
              <div
                className="reveal font-black text-red-400 tracking-wider"
                style={{ animationDelay: "600ms", fontSize: "5rem", lineHeight: "1", fontFamily: "monospace" }}
              >
                along with so many friends
              </div>

              <div style={{ animationDelay: "750ms" }} className="reveal text-2xl text-red-300">
                <span>That other baby cant</span>
                <span className="bg-red-400 text-black px-3 py-1 font-bold">get close to baby.</span>
                <span> But baby didnt give up</span>
              </div>

              {/* Icons */}
             
            </div>
          </div>
        </main>

        {/* Navigation arrows */}
        <div style={{ animationDelay: "900ms" }} className="reveal flex items-center justify-between p-6">
          <Link href="/page1">
            <Button
              variant="outline"
              size="icon"
              className="border-2 border-red-400 bg-transparent text-red-400 hover:bg-red-400 hover:text-black h-14 w-14"
            >
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>

          <Link href="/page3">
            <Button
              variant="outline"
              size="icon"
              className="border-2 border-red-400 bg-transparent text-red-400 hover:bg-red-400 hover:text-black h-14 w-14"
            >
              <ArrowRight className="h-6 w-6" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
