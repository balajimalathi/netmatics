import { Icon } from "../icon"
import { executiveSummary } from "@/lib/data"
import { SectionHeader } from "../section-header"

export const ExecutiveSummarySection = () => {
  return (
    <section id="overview" className="relative py-32 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Overview"
          badgeColor="emerald"
          title={executiveSummary.title}
          description={executiveSummary.description}
        />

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
