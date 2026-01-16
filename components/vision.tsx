"use client"

import { vision } from "@/lib/data"
import { useIntersection } from "@/hooks/use-intersection"

export function Vision() {
  const { ref, hasIntersected } = useIntersection({ threshold: 0.2 })

  return (
    <section
      ref={ref}
      className={`py-24 sm:py-32 px-4 sm:px-6 lg:px-8 transition-opacity duration-500 ${
        hasIntersected ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
          {vision.title}
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed">
          {vision.statement}
        </p>
      </div>
    </section>
  )
}
