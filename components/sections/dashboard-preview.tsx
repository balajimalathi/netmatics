import { Icon } from "../icon"

export const DashboardPreview = () => {
  return (
    <div className="dashboard-container w-full max-w-6xl z-20 mx-auto px-4 mt-16 relative">
      <div className="dashboard-ui relative w-full rounded-xl border bg-card overflow-hidden shadow-2xl border-border">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent -translate-y-full animate-[scan_8s_linear_infinite] pointer-events-none z-30"></div>

        <div className="h-10 border-b bg-muted/40 flex items-center px-4 justify-between select-none border-border">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5 opacity-50">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
            </div>
            <div className="h-4 w-px mx-1 bg-white/10"></div>
            <div className="flex items-center gap-2 text-[10px] px-2 py-0.5 rounded border bg-background/60 border-border text-muted-foreground">
              <Icon icon="lucide:workflow" width="10" />
              <span className="font-mono">innoin-workflow-manager</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              SYSTEM ONLINE
            </div>
          </div>
        </div>

        <div className="flex h-[450px]">
          <div className="w-14 md:w-56 border-r bg-muted/30 flex flex-col justify-between py-4 border-border">
            <div className="space-y-1 px-2">
              <div className="flex items-center gap-3 px-3 py-2 rounded-md border text-xs cursor-pointer bg-emerald-500/10 border-emerald-500/20 text-emerald-300">
                <Icon icon="lucide:activity" width="14" />
                <span className="hidden md:inline font-medium">Dashboard</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-muted-foreground rounded-md transition-all text-xs cursor-pointer hover:text-foreground hover:bg-muted/60">
                <Icon icon="lucide:bot" width="14" />
                <span className="hidden md:inline">Active Agents</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-muted-foreground rounded-md transition-all text-xs cursor-pointer hover:text-foreground hover:bg-muted/60">
                <Icon icon="lucide:users" width="14" />
                <span className="hidden md:inline">CRM Sync</span>
              </div>
            </div>
            <div className="px-4 hidden md:block">
              <div className="text-[10px] uppercase tracking-widest mb-2 font-semibold text-muted-foreground">
                Leads Captured
              </div>
              <div className="w-full h-1 rounded-full overflow-hidden mb-1 bg-muted/60">
                <div className="bg-emerald-500 w-[85%] h-full rounded-full shadow-[0_0_10px_#10b981]"></div>
              </div>
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>Weekly Goal</span>
                <span className="text-foreground">85%</span>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-hidden flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border bg-gradient-to-br from-muted/40 to-transparent border-border">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Messages Processed</div>
                <div className="text-xl font-medium font-mono text-foreground">45,201</div>
                <div className="text-[10px] mt-1 flex items-center gap-1 text-emerald-400">
                  <Icon icon="lucide:arrow-up-right" width="10" /> +12%
                </div>
              </div>
              <div className="p-4 rounded-lg border bg-gradient-to-br from-muted/40 to-transparent border-border">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Cost Per Lead</div>
                <div className="text-xl font-medium font-mono text-foreground">₹14.2</div>
                <div className="text-[10px] mt-1 flex items-center gap-1 text-emerald-400">
                  <Icon icon="lucide:arrow-down-right" width="10" /> -30%
                </div>
              </div>
              <div className="p-4 rounded-lg border bg-gradient-to-br from-muted/40 to-transparent border-border">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Uptime</div>
                <div className="text-xl font-medium font-mono text-foreground">99.99%</div>
                <div className="text-[10px] text-muted-foreground mt-1">Systems Nominal</div>
              </div>
            </div>

            <div className="flex-1 rounded-lg border bg-background p-4 relative overflow-hidden flex items-center justify-center border-border">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: "radial-gradient(circle, #333 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              ></div>

              <div className="absolute left-[20%] top-[40%] bg-card border border-border rounded-lg p-3 shadow-xl z-10 w-32">
                <div className="flex items-center gap-2 mb-2">
                  <Icon icon="logos:whatsapp-icon" width="16" />
                  <span className="text-[10px] text-foreground font-medium">New Lead</span>
                </div>
                <div className="h-1 w-full bg-emerald-500/20 rounded"></div>
              </div>

              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <path
                  d="M 220 190 C 300 190, 300 150, 380 150"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2"
                  strokeDasharray="4"
                  className="opacity-30"
                ></path>
                <circle cx="300" cy="170" r="3" fill="#10b981" className="animate-ping"></circle>
              </svg>

              <div className="absolute left-[45%] top-[30%] bg-card border border-emerald-500/30 rounded-lg p-3 shadow-[0_0_20px_rgba(16,185,129,0.1)] z-10 w-36">
                <div className="flex items-center gap-2 mb-2">
                  <Icon icon="lucide:brain-circuit" className="text-emerald-400" width="16" />
                  <span className="text-[10px] text-foreground font-medium">Innoin Agent</span>
                </div>
                <div className="text-[9px] text-slate-500 leading-tight">Analyzing intent &amp; drafting response...</div>
              </div>

              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <path
                  d="M 520 150 C 600 150, 600 220, 680 220"
                  fill="none"
                  stroke="#64748b"
                  strokeWidth="2"
                  strokeDasharray="4"
                  className="opacity-30"
                ></path>
              </svg>

              <div className="absolute left-[70%] top-[45%] bg-card border border-border rounded-lg p-3 shadow-xl z-10 w-32">
                <div className="flex items-center gap-2 mb-2">
                  <Icon icon="logos:hubspot" width="16" />
                  <span className="text-[10px] text-foreground font-medium">Update CRM</span>
                </div>
                <div className="h-1 w-full bg-orange-500/20 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
