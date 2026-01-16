"use client"

import { Icon } from "../icon"
import { networkAutomation } from "@/lib/data"
import { useState } from "react"

export const AutomationDetailsSection = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  return (
    <section id="automation-details" className="relative py-32 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Icon icon="lucide:network" className="text-emerald-400" width="28" />
            </div>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight font-serif text-foreground">
              Network Automation Module
            </h2>
          </div>
          <p className="text-lg leading-relaxed font-light text-slate-400">
            {networkAutomation.purpose}
          </p>
        </div>

        <div className="space-y-4 mb-16">
          {networkAutomation.coreCapabilities.map((capability, index) => (
            <details
              key={index}
              open={expandedIndex === index}
              onToggle={(e) => {
                setExpandedIndex(e.currentTarget.open ? index : null)
              }}
              className="group bg-card/80 border border-border rounded-xl overflow-hidden hover:border-emerald-500/30 transition-colors"
            >
              <summary className="flex justify-between items-center cursor-pointer list-none p-6 text-foreground font-medium hover:text-emerald-400 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Icon icon="lucide:chevron-right" className="text-emerald-400 transition-transform group-open:rotate-90" width="18" />
                  </div>
                  <span>{capability.title}</span>
                </div>
              </summary>
              <div className="px-6 pb-6 ml-14">
                <ul className="space-y-3">
                  {capability.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3 text-sm text-slate-400">
                      <Icon icon="lucide:check-circle-2" className="text-emerald-400 mt-0.5 flex-shrink-0" width="16" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-xl border border-border bg-card/80 backdrop-blur-sm">
            <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-3">
              <Icon icon="lucide:layers" className="text-emerald-400" width="20" />
              Infrastructure Components
            </h3>
            <ul className="space-y-3">
              {networkAutomation.infrastructureComponents.map((component, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-slate-400">
                  <Icon icon="lucide:circle" className="text-emerald-400 mt-1.5 flex-shrink-0" width="8" />
                  <span>{component}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card/80 backdrop-blur-sm">
            <h3 className="text-lg font-medium text-foreground mb-4 flex items-center gap-3">
              <Icon icon="lucide:code" className="text-cyan-400" width="20" />
              Technology & Compatibility
            </h3>
            <ul className="space-y-3">
              {networkAutomation.technology.map((tech, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-slate-400">
                  <Icon icon="lucide:circle" className="text-cyan-400 mt-1.5 flex-shrink-0" width="8" />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
