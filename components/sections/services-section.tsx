import { Icon } from "../icon"

export const ServicesSection = () => {
  return (
    <section id="services" className="relative py-32 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 font-serif text-foreground">
            End-to-end <span className="font-serif text-emerald-400">digital transformation.</span>
          </h2>
          <p className="text-lg leading-relaxed font-light text-slate-400">
            We combine low-code efficiency with custom code power to deliver robust automation ecosystems for Indian and
            Global businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="md:col-span-2 row-span-2 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-emerald-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.05),transparent_50%)]"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg border bg-emerald-500/5 text-emerald-400 border-emerald-500/10">
                    <Icon icon="lucide:bot-message-square" width="24" />
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground">AI Agents &amp; Chatbots</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">
                  24/7 intelligent support for your Website and WhatsApp. Our agents can qualify leads, book appointments,
                  and handle customer queries instantly using natural language processing.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="px-3 py-2 border border-border rounded bg-muted/40 text-xs text-muted-foreground">
                  Voice Agents
                </div>
                <div className="px-3 py-2 border border-border rounded bg-muted/40 text-xs text-muted-foreground">
                  WhatsApp Bots
                </div>
                <div className="px-3 py-2 border border-border rounded bg-muted/40 text-xs text-muted-foreground">
                  Lead Gen Agents
                </div>
                <div className="px-3 py-2 border border-border rounded bg-muted/40 text-xs text-muted-foreground">
                  Support Desks
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-2 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-cyan-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-cyan-500/5 text-cyan-400 border-cyan-500/10">
                  <Icon icon="lucide:workflow" width="24" />
                </div>
                <h3 className="text-xl font-medium tracking-tight text-foreground">Workflow Automation</h3>
              </div>
              <p className="text-sm leading-relaxed mb-6 text-slate-400">
                Connect your apps. Eliminate manual data entry. We are experts in Make.com, n8n, and Zapier integration.
              </p>
              <div className="flex items-center gap-4 opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500">
                <Icon icon="logos:google-sheets" width="24" />
                <div className="w-8 h-px bg-white/20"></div>
                <Icon icon="simple-icons:n8n" width="24" className="text-red-400" />
                <div className="w-8 h-px bg-white/20"></div>
                <Icon icon="logos:slack-icon" width="24" />
              </div>
            </div>
          </div>

          <div className="md:col-span-1 lg:col-span-1 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-purple-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-white/5 text-purple-400 border-border">
                  <Icon icon="lucide:smartphone" width="24" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">Web &amp; App Dev</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Modern React/Next.js websites and React Native mobile apps designed for performance and SEO.
              </p>
            </div>
          </div>

          <div className="md:col-span-1 lg:col-span-1 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-pink-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-white/5 text-pink-400 border-border">
                  <Icon icon="lucide:palette" width="24" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">UI/UX &amp; Design</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                High-converting landing pages, logos, and social media graphics that build trust.
              </p>
            </div>
          </div>

          <div className="md:col-span-3 lg:col-span-2 group relative overflow-hidden rounded-2xl border bg-card/80 p-8 hover:border-emerald-500/30 transition-colors duration-500 shadow-lg border-border backdrop-blur-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(6,182,212,0.05),transparent_50%)]"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg border bg-white/5 text-emerald-400 border-border">
                  <Icon icon="lucide:code-2" width="24" />
                </div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">Custom AI Solutions</h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-400 mb-4">
                Need something unique? We build custom predictive models, OCR systems, and proprietary AI tools tailored
                to your specific business logic.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Discuss your project <Icon icon="lucide:arrow-right" width="12" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
