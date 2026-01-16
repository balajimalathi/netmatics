import { Icon } from "../icon"

export const FAQSection = () => {
  return (
    <section className="py-24 bg-transparent border-t border-border relative">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <h2 className="text-2xl font-medium text-foreground mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <details className="group bg-card/90 border border-border rounded-lg open:border-emerald-500/20 transition-colors">
            <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-5 text-muted-foreground group-hover:text-foreground transition-colors">
              <span>How much does a custom AI agent cost?</span>
              <span className="transition group-open:rotate-180">
                <Icon icon="lucide:chevron-down" />
              </span>
            </summary>
            <div className="text-slate-500 text-sm mt-0 px-5 pb-5 leading-relaxed">
              Pricing depends on complexity. Simple chatbot integrations start at lower rates, while fully autonomous
              enterprise agents require custom quoting. Book a consultation for an estimate.
            </div>
          </details>
          <details className="group bg-card/90 border border-border rounded-lg open:border-emerald-500/20 transition-colors">
            <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-5 text-muted-foreground group-hover:text-foreground transition-colors">
              <span>Do you work with startups?</span>
              <span className="transition group-open:rotate-180">
                <Icon icon="lucide:chevron-down" />
              </span>
            </summary>
            <div className="text-slate-500 text-sm mt-0 px-5 pb-5 leading-relaxed">
              Yes, we specialize in helping startups and SMEs in Jaipur and across India scale operations with minimal
              headcount using automation.
            </div>
          </details>
          <details className="group bg-card/90 border border-border rounded-lg open:border-emerald-500/20 transition-colors">
            <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-5 text-muted-foreground group-hover:text-foreground transition-colors">
              <span>Can you integrate with my existing CRM?</span>
              <span className="transition group-open:rotate-180">
                <Icon icon="lucide:chevron-down" />
              </span>
            </summary>
            <div className="text-slate-500 text-sm mt-0 px-5 pb-5 leading-relaxed">
              Absolutely. We have extensive experience integrating with HubSpot, Salesforce, Zoho, and custom databases
              using API connectors.
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}
