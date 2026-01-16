import { Icon } from "../icon"

type HeroSectionProps = {
  onScrollTo: (target: string) => void
}

export const HeroSection = ({ onScrollTo }: HeroSectionProps) => {
  return (
    <main
      id="home"
      className="min-h-screen flex flex-col overflow-hidden w-full z-10 pt-32 pb-20 relative items-center"
    >
      <div className="text-center max-w-5xl z-20 mx-auto px-6 relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[11px] font-medium mb-8 animate-fade-in shadow-[0_0_20px_rgba(16,185,129,0.1)] text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-emerald-400"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Enterprise Network Solutions Platform</span>
        </div>

        <h1 className="md:text-8xl leading-[0.95] text-5xl font-medium text-foreground tracking-tight font-newsreader mb-8">
          Network automation
          <br />
          <span className="bg-clip-text text-transparent font-newsreader bg-gradient-to-r from-emerald-300 via-cyan-300 to-emerald-300">
            that thinks for you.
          </span>
        </h1>

        <p className="leading-relaxed text-base max-w-2xl mx-auto mb-10 font-light text-slate-400">
          Deploy, secure, and manage your network infrastructure without the complexity. Built for{" "}
          <span className="text-foreground font-medium">Australian enterprises</span> with{" "}
          <span className="text-foreground font-medium">multi-vendor support</span> and{" "}
          <span className="text-foreground font-medium">enterprise-grade automation</span> and security capabilities.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-5">
          <div className="btn-glow-border group cursor-pointer w-full md:w-auto">
            <button
              onClick={() => onScrollTo("#contact")}
              className="relative z-10 w-full md:w-auto block px-8 py-3.5 bg-card text-sm font-semibold rounded-[5px] transition-all hover:bg-muted active:bg-muted/80 text-foreground"
            >
              <span className="btn-content-slide">
                <span className="btn-text-original">Explore Solutions</span>
                <span className="btn-text-hover text-emerald-300">View Services</span>
              </span>
            </button>
          </div>

          <button
            onClick={() => onScrollTo("#services")}
            className="group flex transition-all md:w-auto text-sm font-medium bg-card w-full border-0 rounded-md pt-3 pr-6 pb-3 pl-6 gap-x-2 gap-y-2 items-center justify-center hover:text-foreground text-muted-foreground active:scale-95"
          >
            <Icon
              icon="lucide:network"
              className="text-slate-500 group-hover:text-emerald-400 transition-colors"
              width="16"
            />
            <span className="border-b border-transparent group-hover:border-slate-500 transition-all">
              Explore Solutions
            </span>
          </button>
        </div>
      </div>

      {/* <DashboardPreview /> */}

      <div className="horizon-ring"></div>
    </main>
  )
}
