import { Icon } from "../icon"
import { faqs } from "@/lib/data"
import { SectionHeader } from "../section-header"

export const FAQSection = () => {
  return (
    <section className="py-24 bg-transparent border-t border-border relative">
      <div className="absolute inset-0 bg-background/70 -z-10"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="FAQ"
          badgeColor="emerald"
          title="Frequently Asked Questions"
        />
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-card/90 border border-border rounded-lg open:border-emerald-500/20 transition-colors"
            >
              <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-5 text-muted-foreground group-hover:text-foreground transition-colors">
                <span>{faq.question}</span>
                <span className="transition group-open:rotate-180">
                  <Icon icon="lucide:chevron-down" />
                </span>
              </summary>
              <div className="text-slate-500 text-sm mt-0 px-5 pb-5 leading-relaxed">{faq.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
