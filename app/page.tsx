"use client"

import { useEffect } from "react"
import { BackgroundEffects } from "@/components/background-effects"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero-section"
import { ExecutiveSummarySection } from "@/components/sections/executive-summary-section"
import { ServicesSection } from "@/components/sections/services-section"
import { AutomationDetailsSection } from "@/components/sections/automation-details-section"
import { SecurityDetailsSection } from "@/components/sections/security-details-section"
import { FeaturesHighlightsSection } from "@/components/sections/features-highlights-section"
import { UserRolesSection } from "@/components/sections/user-roles-section"
import { ProcessSection } from "@/components/sections/process-section"
import { FAQSection } from "@/components/sections/faq-section"
import { ContactSection } from "@/components/sections/contact-section"

export default function Home() {
  const handleScrollTo = (target: string) => {
    const element = document.querySelector(target)
    if (!element) return
    element.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`)
        document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`)
      })
    }

    document.addEventListener("mousemove", handleMouseMove)
    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <div className="inspiration-page scroll-smooth bg-background selection:bg-emerald-500/30 font-sans text-muted-foreground">
      <BackgroundEffects />
      <Navigation />
      <HeroSection onScrollTo={handleScrollTo} />
      <ExecutiveSummarySection />
      <ServicesSection />
      <AutomationDetailsSection />
      <SecurityDetailsSection />
      <FeaturesHighlightsSection />
      {/* <UserRolesSection /> */}
      {/* <ProcessSection /> */}
      <FAQSection />
      <ContactSection />
    </div>
  )
}
