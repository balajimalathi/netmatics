import { Icon } from "../icon"
import { userRoles } from "@/lib/data"

export const UserRolesSection = () => {
  return (
    <section id="user-roles" className="relative py-32 bg-transparent overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6 font-serif text-foreground">
            Built for <span className="text-emerald-400">every team member</span>
          </h2>
          <p className="text-lg leading-relaxed font-light text-slate-400">
            Netmatics is designed to serve different roles within your organization, from daily operations to executive oversight.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userRoles.map((role, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-border bg-card/80 hover:border-emerald-500/30 transition-colors backdrop-blur-sm group"
            >
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
                <Icon icon={role.icon} className="text-emerald-400" width="24" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">{role.role}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
