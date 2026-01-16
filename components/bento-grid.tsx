"use client"

import { features } from "@/lib/data"
import { useIntersection } from "@/hooks/use-intersection"
import { Check } from "lucide-react"

export function BentoGrid() {
  const { ref, hasIntersected } = useIntersection({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className={`py-24 sm:py-32 px-4 sm:px-6 lg:px-8 transition-opacity duration-500 ${
        hasIntersected ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`rounded-2xl border border-border bg-card p-8 sm:p-10 lg:p-12 transition-all duration-300 hover:border-emerald-500/50 ${
                feature.size === "large" ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
                {feature.title}
              </h3>
              <p className="text-lg sm:text-xl text-muted-foreground mb-6 leading-relaxed">
                {feature.description}
              </p>
              <ul className="space-y-3">
                {feature.benefits.map((benefit, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-base sm:text-lg text-foreground"
                  >
                    <Check className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
