import { Icon } from "../icon"

export const ServicesSection = () => {
  return (
    <section id="services" className="relative py-32 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 font-serif text-foreground">
            Comprehensive <span className="font-serif text-emerald-400">network solutions.</span>
          </h2>
          <p className="text-lg leading-relaxed font-light text-slate-400">
            Two core modules designed to automate, secure, and manage your network infrastructure. Built for Australian enterprises with multi-vendor support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="md:col-span-2 row-span-2 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-emerald-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.05),transparent_50%)]"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg border bg-emerald-500/5 text-emerald-400 border-emerald-500/10">
                    <Icon icon="lucide:network" width="24" />
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground">Network Automation</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">
                  Automate network configuration, deployment, and operations to reduce manual effort and human error. Deploy changes in seconds, not hours.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="px-3 py-2 border border-border rounded bg-muted/40 text-xs text-muted-foreground">
                  Device Discovery
                </div>
                <div className="px-3 py-2 border border-border rounded bg-muted/40 text-xs text-muted-foreground">
                  Config Management
                </div>
                <div className="px-3 py-2 border border-border rounded bg-muted/40 text-xs text-muted-foreground">
                  Orchestration
                </div>
                <div className="px-3 py-2 border border-border rounded bg-muted/40 text-xs text-muted-foreground">
                  Real-time Monitoring
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-2 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-cyan-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-cyan-500/5 text-cyan-400 border-cyan-500/10">
                  <Icon icon="lucide:shield-check" width="24" />
                </div>
                <h3 className="text-xl font-medium tracking-tight text-foreground">Network Security</h3>
              </div>
              <p className="text-sm leading-relaxed mb-6 text-slate-400">
                Protect network infrastructure and data through comprehensive security controls, threat detection, and automated response capabilities.
              </p>
              <div className="flex items-center gap-4 opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500">
                <Icon icon="lucide:shield-alert" width="24" />
                <div className="w-8 h-px bg-white/20"></div>
                <Icon icon="lucide:lock" width="24" />
                <div className="w-8 h-px bg-white/20"></div>
                <Icon icon="lucide:eye" width="24" />
              </div>
            </div>
          </div>

          <div className="md:col-span-1 lg:col-span-1 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-purple-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-white/5 text-purple-400 border-border">
                  <Icon icon="lucide:server" width="24" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">Multi-vendor Support</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Support for Cisco, HPE, Juniper, Dell, Arista, and more. No vendor lock-in.
              </p>
            </div>
          </div>

          <div className="md:col-span-1 lg:col-span-1 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-pink-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-white/5 text-pink-400 border-border">
                  <Icon icon="lucide:check-circle-2" width="24" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">Compliance Ready</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Automated compliance verification for PCI-DSS, ISO 27001, and more.
              </p>
            </div>
          </div>

          <div className="md:col-span-3 lg:col-span-2 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-emerald-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(6,182,212,0.05),transparent_50%)]"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-white/5 text-emerald-400 border-border">
                  <Icon icon="lucide:activity" width="24" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">24/7 Monitoring</h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-400 mb-4">
                Always-on visibility into your network health and performance with real-time alerts and historical data retention.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Learn more <Icon icon="lucide:arrow-right" width="12" />
              </a>
            </div>
          </div>
          
          <div className="md:col-span-1 lg:col-span-1 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-blue-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-blue-500/5 text-blue-400 border-blue-500/10">
                  <Icon icon="lucide:search" width="24" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">Device Discovery</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Auto-discover network devices and maintain a central inventory with multi-vendor compatibility.
              </p>
            </div>
          </div>

          <div className="md:col-span-1 lg:col-span-1 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-orange-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-orange-500/5 text-orange-400 border-orange-500/10">
                  <Icon icon="lucide:workflow" width="24" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">Network Orchestration</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Workflow automation engine for multi-step operations with IT service management integration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
