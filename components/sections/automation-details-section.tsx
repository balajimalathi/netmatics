"use client"

import { Icon } from "../icon"
import { networkAutomation } from "@/lib/data"
import { SectionHeader } from "../section-header"

export const AutomationDetailsSection = () => {
  const getIcon = (title: string) => {
    switch (title) {
      case "Network Device Discovery & Inventory": return "lucide:search"
      case "Configuration Management": return "lucide:settings"
      case "Provisioning & Activation": return "lucide:zap"
      case "Network Orchestration": return "lucide:workflow"
      case "Monitoring & Operational Health": return "lucide:activity"
      case "Reporting & Analytics": return "lucide:bar-chart"
      default: return "lucide:cpu"
    }
  }

  return (
    <section id="automation-details" className="relative py-24 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Automation"
          badgeColor="emerald"
          title="Discover the benefits"
          description="Explore the powerful automation features that Netmatics offers to help you scale your network operations."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border/50">
          {networkAutomation.coreCapabilities.map((capability, index) => (
            <div
              key={index}
              className="p-10 border-r border-b border-border/50 relative group transition-colors hover:bg-emerald-500/2"
            >
              <div className="absolute left-0 top-12 bottom-12 w-[2px] bg-emerald-500/0 group-hover:bg-emerald-500/40 transition-all"></div>
              
              <div className="mb-6 text-slate-400 group-hover:text-emerald-400 transition-colors">
                <Icon icon={getIcon(capability.title)} width="28" />
              </div>
              
              <h3 className="text-lg font-medium text-foreground mb-3 transition-colors group-hover:text-emerald-400">
                {capability.title}
              </h3>
              
              <p className="text-sm leading-relaxed text-slate-500 group-hover:text-slate-400 transition-colors">
                {capability.items[0]} and {capability.items[1].toLowerCase().replace(/\.$/, "")}.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
