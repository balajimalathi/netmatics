import { Icon } from "../icon"
import { executiveSummary } from "@/lib/data"

export const ExecutiveSummarySection = () => {
  return (
    <section id="overview" className="relative py-32 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 font-serif text-foreground">
            {executiveSummary.title}
          </h2>
          <p className="text-lg leading-relaxed font-light text-slate-400 mb-8">
            {executiveSummary.description}
          </p> 
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {executiveSummary.valueProps.map((prop, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-border bg-card/80 hover:border-emerald-500/30 transition-colors backdrop-blur-sm"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10 flex-shrink-0">
                  <Icon icon="lucide:check" className="text-emerald-400" width="18" />
                </div>
                <p className="text-sm leading-relaxed text-slate-400">{prop}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
