"use client"

import { Icon } from "../icon"
import { networkSecurity } from "@/lib/data"
import { SectionHeader } from "../section-header"

export const SecurityDetailsSection = () => {
  const getIcon = (title: string) => {
    switch (title) {
      case "Network Access Control (NAC)": return "lucide:user-check"
      case "Network Segmentation": return "lucide:layers"
      case "Intrusion Detection & Prevention (IDPS)": return "lucide:shield-alert"
      case "Firewall Management": return "lucide:lock"
      case "Threat Monitoring & Response": return "lucide:eye"
      case "Compliance & Auditing": return "lucide:clipboard-check"
      default: return "lucide:shield"
    }
  }

  return (
    <section id="security-details" className="relative py-24 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Security"
          badgeColor="cyan"
          title="Secured by design"
          description="Comprehensive security controls and monitoring capabilities designed to protect your most critical infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border/50">
          {networkSecurity.coreCapabilities.map((capability, index) => (
            <div
              key={index}
              className="p-10 border-r border-b border-border/50 relative group transition-colors hover:bg-cyan-500/2"
            >
              <div className="absolute left-0 top-12 bottom-12 w-[2px] bg-cyan-500/0 group-hover:bg-cyan-500/40 transition-all"></div>
              
              <div className="mb-6 text-slate-400 group-hover:text-cyan-400 transition-colors">
                <Icon icon={getIcon(capability.title)} width="28" />
              </div>
              
              <h3 className="text-lg font-medium text-foreground mb-3 transition-colors group-hover:text-cyan-400">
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
