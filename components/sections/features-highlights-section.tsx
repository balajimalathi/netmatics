import { Icon } from "../icon"
import { keyFeatures } from "@/lib/data"

export const FeaturesHighlightsSection = () => {
  return (
    <section id="features" className="relative py-32 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 font-serif text-foreground">
            Key Features <span className="text-emerald-400">Highlights</span>
          </h2>
          <p className="text-lg leading-relaxed font-light text-slate-400">
            Comprehensive capabilities across network automation and security to power your infrastructure management.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border border-border bg-card/80 backdrop-blur-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <Icon icon="lucide:network" className="text-emerald-400" width="28" />
              </div>
              <h3 className="text-2xl font-medium text-foreground">Network Automation</h3>
            </div>
            <ul className="space-y-4">
              {keyFeatures.automation.map((feature, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="mt-0.5 flex-shrink-0">
                    <Icon icon="lucide:check-circle-2" className="text-emerald-400" width="20" />
                  </div>
                  <span className="text-base text-slate-400 leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-2xl border border-border bg-card/80 backdrop-blur-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                <Icon icon="lucide:shield-check" className="text-cyan-400" width="28" />
              </div>
              <h3 className="text-2xl font-medium text-foreground">Network Security</h3>
            </div>
            <ul className="space-y-4">
              {keyFeatures.security.map((feature, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="mt-0.5 flex-shrink-0">
                    <Icon icon="lucide:check-circle-2" className="text-cyan-400" width="20" />
                  </div>
                  <span className="text-base text-slate-400 leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
