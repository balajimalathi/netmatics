"use client"

import { Button } from "@/components/ui/button"
import { heroData } from "@/lib/data"
import { useIntersection } from "@/hooks/use-intersection"

export function Hero() {
  const { ref, hasIntersected } = useIntersection({ threshold: 0.2 })

  return (
    <section
      ref={ref}
      className={`min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 transition-opacity duration-500 ${
        hasIntersected ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-6xl mx-auto text-center space-y-8 sm:space-y-12">
        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-foreground leading-[0.9]">
          {heroData.headline}
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {heroData.subheadline}
        </p>
        <div className="pt-4">
          <Button
            size="lg"
            className="text-base sm:text-lg px-8 py-6 h-auto rounded-full bg-emerald-500 hover:bg-emerald-600 text-white border-0"
            onClick={() => {
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            {heroData.cta}
          </Button>
        </div>
      </div>
    </section>
  )
}
