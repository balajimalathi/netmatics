import { Icon } from "../icon"

export const ProcessSection = () => {
  return (
    <section id="process" className="relative py-24 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-medium text-foreground tracking-tight font-serif mb-4">Platform Roadmap</h2>
          <p className="text-slate-400">A phased approach to comprehensive network solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-xl border border-border bg-muted/30 hover:bg-muted/50 transition-colors relative group backdrop-blur-sm">
            <div className="text-4xl font-bold text-foreground/10 absolute right-4 top-4 group-hover:text-emerald-500/10 transition-colors">
              01
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-900/20 flex items-center justify-center mb-4 text-emerald-400 border border-emerald-500/20">
              <Icon icon="lucide:network" width="20" />
            </div>
            <h3 className="text-foreground font-medium mb-2">Phase 1 (MVP)</h3>
            <p className="text-xs text-emerald-400 mb-3 font-medium">Network Automation & Network Security</p>
            <p className="text-sm text-slate-500">
              This initial release focuses on two core capabilities: comprehensive network automation for device discovery, configuration management, and orchestration, plus enterprise-grade security with NAC, segmentation, and threat detection.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-border bg-muted/30 hover:bg-muted/50 transition-colors relative group backdrop-blur-sm">
            <div className="text-4xl font-bold text-foreground/10 absolute right-4 top-4 group-hover:text-cyan-500/10 transition-colors">
              02
            </div>
            <div className="w-10 h-10 rounded-full bg-cyan-900/20 flex items-center justify-center mb-4 text-cyan-400 border border-cyan-500/20">
              <Icon icon="lucide:cloud" width="20" />
            </div>
            <h3 className="text-foreground font-medium mb-2">Phase 2 (Future)</h3>
            <p className="text-xs text-cyan-400 mb-3 font-medium">Cybersecurity & Cloud Solutions</p>
            <p className="text-sm text-slate-500">
              Planned for future expansion post-MVP. Extended cybersecurity capabilities and comprehensive cloud solution integrations to further enhance network infrastructure management and protection.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
