import { ThemeToggle } from "@/components/theme-toggle"
import { Icon } from "../icon"
import { contactInfo } from "@/lib/data"

export const ContactSection = () => {
  return (
    <section id="contact" className="overflow-hidden bg-transparent w-full border-border border-t pt-24 pb-12 relative">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="relative rounded-2xl border border-border bg-card/80 backdrop-blur-2xl p-8 md:p-12 overflow-hidden shadow-2xl mb-20">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none"></div>

          <div className="flex flex-col md:flex-row gap-12 justify-between">
            <div className="max-w-md">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Icon icon="lucide:network" className="text-emerald-400" width="24" />
                </div>
                <span className="text-xl font-semibold text-foreground">{contactInfo.companyName}</span>
              </div>
              <p className="text-sm text-slate-400 mb-8">
                Enterprise-grade network automation and security solutions for Australian enterprises. Building accessible, customer-focused network infrastructure management.
              </p>

              <div className="space-y-4 text-sm text-slate-400">
                <div className="flex items-start gap-3">
                  <Icon icon="lucide:mail" className="mt-1 text-emerald-500" />
                  <div>
                    <p className="text-foreground">Email</p>
                    <a href={`mailto:${contactInfo.email}`} className="hover:text-emerald-400 transition-colors">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icon icon="lucide:phone" className="mt-1 text-emerald-500" />
                  <div>
                    <p className="text-foreground">Phone</p>
                    <a href={`tel:${contactInfo.phone}`} className="hover:text-emerald-400 transition-colors">
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icon icon="lucide:globe" className="mt-1 text-emerald-500" />
                  <div>
                    <p className="text-foreground">Website</p>
                    <a href={contactInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
                      {contactInfo.website}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-sm">
              <form
                action="https://innoinmedia.app.n8n.cloud/form/46bb1391-0172-4fbc-85d1-3266e762ec05"
                method="POST"
                className="space-y-4"
              >
                <h3 className="text-foreground font-medium mb-4">Start your transformation</h3>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full bg-white/80 dark:bg-black/40 border border-border rounded-md px-4 py-3 text-sm text-foreground focus:border-emerald-500/50 focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Work Email"
                  required
                  className="w-full bg-white/80 dark:bg-black/40 border border-border rounded-md px-4 py-3 text-sm text-foreground focus:border-emerald-500/50 focus:outline-none transition-colors"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  className="w-full bg-white/80 dark:bg-black/40 border border-border rounded-md px-4 py-3 text-sm text-foreground focus:border-emerald-500/50 focus:outline-none transition-colors"
                />
                <textarea
                  name="message"
                  placeholder="Tell us about your project..."
                  rows={3}
                  className="w-full bg-white/80 dark:bg-black/40 border border-border rounded-md px-4 py-3 text-sm text-foreground focus:border-emerald-500/50 focus:outline-none transition-colors"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 rounded-md transition-all active:scale-95"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-wrap gap-6 text-sm text-muted-foreground items-center justify-between">
            <div>
              <a href={`mailto:${contactInfo.email}`} className="hover:text-emerald-400 transition-colors mr-6">
                {contactInfo.email}
              </a>
              <a href={`tel:${contactInfo.phone}`} className="hover:text-emerald-400 transition-colors">
              {contactInfo.phone}
              </a>
            </div>
            <div className="flex gap-4">
              <a href="/privacy" className="hover:text-foreground">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-foreground">
                Terms
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-muted-foreground">© {new Date().getFullYear()} {contactInfo.companyName}. All rights reserved. Built for Australian enterprises.</div>

        <ThemeToggle />
      </div>
    </section>
  )
}
