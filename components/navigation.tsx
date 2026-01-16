import { contactInfo } from "@/lib/data"
import { Icon } from "./icon"

const navLinks = [
  { label: "Home", href: "#home", active: true },
  { label: "Overview", href: "#overview", active: false },
  { label: "Services", href: "#services", active: false },
  { label: "Features", href: "#features", active: false },
  { label: "Contact", href: "#contact", active: false },
]

export const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 border-b bg-background/80 backdrop-blur-xl border-border">
      <a
        href="#"
        className="flex items-center gap-2 cursor-pointer group"
        onClick={(event) => {
          event.preventDefault()
          window.scrollTo({ top: 0, behavior: "smooth" })
        }}
      >
        <div className="relative flex items-center justify-center w-9 h-9 transition-transform group-active:scale-95 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-lg border border-border">
          <Icon icon="lucide:cpu" className="text-emerald-400" width="20" />
          <div className="absolute inset-0 bg-emerald-500/20 blur-md rounded-full group-hover:bg-emerald-500/30 transition-all -z-10"></div>
        </div>
        <div className="flex flex-col">
          <span className="text-sm tracking-tight font-bold text-foreground leading-none">{contactInfo.companyName}</span>
          <span className="text-[9px] tracking-widest text-emerald-500 uppercase font-mono mt-0.5">
            Network Solutions
          </span>
        </div>
      </a>

      <div className="hidden md:flex items-center gap-1 p-1 rounded-full border backdrop-blur-md bg-muted/60 border-border">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${link.active
                ? "text-foreground bg-muted hover:bg-muted/80"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <a
          href="tel:+61280000000"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 text-[11px] font-medium transition-all text-emerald-400 hover:text-emerald-300 active:scale-95"
        >
          <Icon icon="lucide:phone" width="14" />
          <span>{contactInfo.phone}</span>
        </a>
        <div className="h-4 w-px hidden lg:block bg-white/10"></div>
        <button className="group relative text-xs font-semibold bg-card border px-5 py-2 rounded-md transition-all overflow-hidden hover:border-emerald-500/50 shadow-[0_0_0_1px_rgba(0,0,0,0)] hover:shadow-[0_0_0_1px_rgba(16,185,129,0.2)] text-foreground border-border active:scale-95">
          <span className="btn-content-slide">
            <span className="btn-text-original">Book Consultation</span>
            <span className="btn-text-hover text-emerald-300">Book Now →</span>
          </span>
        </button>
      </div>
    </nav>
  )
}
