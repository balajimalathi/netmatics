"use client"

import { useEffect, useState } from "react"
import { contactInfo } from "@/lib/data"
import { Icon } from "./icon"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Overview", href: "#overview" },
  { label: "Services", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "Contact", href: "#contact" },
]

export const Navigation = () => {
  const [activeSection, setActiveSection] = useState("home")
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const sections = navLinks.map((link) => link.href.substring(1)) // Remove #

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px", // Trigger when section is in upper portion of viewport
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    // Observe all sections
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId)
      if (element) {
        observer.observe(element)
      }
    })

    // Set initial active section based on scroll position
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100 // Offset for navbar

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i])
        if (element) {
          const offsetTop = element.offsetTop
          if (scrollPosition >= offsetTop) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }

    // Check on mount and scroll
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-7xl z-50 flex justify-between items-center px-6 py-4 rounded-2xl border bg-background/80 backdrop-blur-xl border-border shadow-lg shadow-black/10">
      <Link
        href="/"
        className="flex items-center gap-2 cursor-pointer group"
        onClick={(event) => {
          event.preventDefault()
          if (pathname === "/") {
            // If already on home page, just scroll to top
            window.scrollTo({ top: 0, behavior: "smooth" })
          } else {
            // If on a different page, navigate to home
            router.push("/")
          }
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
      </Link>

      <div className="hidden md:flex items-center gap-1 p-1 rounded-full border backdrop-blur-md bg-muted/60 border-border">
        {navLinks.map((link) => {
          const sectionId = link.href.substring(1) // Remove #
          const isActive = activeSection === sectionId
          return (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById(sectionId)
                if (element) {
                  const navbarHeight = 100 // Account for floating navbar height + padding
                  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                  const offsetPosition = elementPosition - navbarHeight
                  window.scrollTo({ top: offsetPosition, behavior: "smooth" })
                }
              }}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all ${
                isActive
                  ? "text-foreground bg-muted hover:bg-muted/80"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              {link.label}
            </a>
          )
        })}
      </div>

      <div className="flex items-center gap-4">  
        <button
          onClick={(e) => {
            e.preventDefault()
            const contactElement = document.getElementById("contact")
            if (contactElement) {
              const navbarHeight = 100 // Account for floating navbar height + padding
              const elementPosition = contactElement.getBoundingClientRect().top + window.pageYOffset
              const offsetPosition = elementPosition - navbarHeight
              window.scrollTo({ top: offsetPosition, behavior: "smooth" })
            }
          }}
          className="group relative text-xs font-semibold bg-card border px-5 py-2 rounded-md transition-all overflow-hidden hover:border-emerald-500/50 shadow-[0_0_0_1px_rgba(0,0,0,0)] hover:shadow-[0_0_0_1px_rgba(16,185,129,0.2)] text-foreground border-border active:scale-95"
        >
          <span className="btn-content-slide">
            <span className="btn-text-original">Book Consultation</span>
            <span className="btn-text-hover text-emerald-300">Book Now →</span>
          </span>
        </button>
      </div>
    </nav>
  )
}
