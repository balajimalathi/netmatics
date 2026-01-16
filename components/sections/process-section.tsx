import { Icon } from "../icon"

export const ProcessSection = () => {
  return (
    <section id="process" className="relative py-24 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-medium text-foreground tracking-tight font-serif mb-4">Deployment Roadmap</h2>
          <p className="text-slate-400">From concept to production in 4 weeks.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-6 rounded-xl border border-border bg-muted/30 hover:bg-muted/50 transition-colors relative group backdrop-blur-sm">
            <div className="text-4xl font-bold text-foreground/10 absolute right-4 top-4 group-hover:text-emerald-500/10 transition-colors">
              01
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-900/20 flex items-center justify-center mb-4 text-emerald-400 border border-emerald-500/20">
              <Icon icon="lucide:search" width="20" />
            </div>
            <h3 className="text-foreground font-medium mb-2">Discovery</h3>
            <p className="text-sm text-slate-500">
              We analyze your bottlenecks and identify high-ROI automation opportunities.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-border bg-muted/30 hover:bg-muted/50 transition-colors relative group backdrop-blur-sm">
            <div className="text-4xl font-bold text-foreground/10 absolute right-4 top-4 group-hover:text-cyan-500/10 transition-colors">
              02
            </div>
            <div className="w-10 h-10 rounded-full bg-cyan-900/20 flex items-center justify-center mb-4 text-cyan-400 border border-cyan-500/20">
              <Icon icon="lucide:code-2" width="20" />
            </div>
            <h3 className="text-foreground font-medium mb-2">Build</h3>
            <p className="text-sm text-slate-500">
              Developing agents, connecting APIs (Make/Zapier), and setting up the infrastructure.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-border bg-muted/30 hover:bg-muted/50 transition-colors relative group backdrop-blur-sm">
            <div className="text-4xl font-bold text-foreground/10 absolute right-4 top-4 group-hover:text-purple-500/10 transition-colors">
              03
            </div>
            <div className="w-10 h-10 rounded-full bg-purple-900/20 flex items-center justify-center mb-4 text-purple-400 border border-purple-500/20">
              <Icon icon="lucide:rocket" width="20" />
            </div>
            <h3 className="text-foreground font-medium mb-2">Deploy</h3>
            <p className="text-sm text-slate-500">
              Live implementation, staff training, and rigorous testing on your live servers.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-border bg-muted/30 hover:bg-muted/50 transition-colors relative group backdrop-blur-sm">
            <div className="text-4xl font-bold text-foreground/10 absolute right-4 top-4 group-hover:text-orange-500/10 transition-colors">
              04
            </div>
            <div className="w-10 h-10 rounded-full bg-orange-900/20 flex items-center justify-center mb-4 text-orange-400 border border-orange-500/20">
              <Icon icon="lucide:bar-chart-2" width="20" />
            </div>
            <h3 className="text-foreground font-medium mb-2">Scale</h3>
            <p className="text-sm text-slate-500">
              Continuous monitoring, analytics reporting, and iterative improvements.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
