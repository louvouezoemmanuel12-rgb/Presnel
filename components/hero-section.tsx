"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative overflow-hidden bg-background pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute top-[-200px] left-1/2 -translate-x-1/2 h-[700px] w-[900px] opacity-15"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.59 0.19 250) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 lg:flex-row lg:gap-16">
        {/* Text content */}
        <div
          className="flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {"Propulse par l'IA"}
            </span>
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground text-balance sm:text-4xl md:text-5xl lg:text-[3.5rem]">
            Trouvez le meilleur service local{" "}
            <span className="text-primary">en quelques secondes</span>{" "}
            {"grace a l'IA"}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {"ProxiMatch selectionne pour vous le prestataire fiable, proche et adapte a votre besoin."}
          </p>

          <div className="mt-7 flex flex-col gap-3 w-full sm:flex-row sm:w-auto">
            <Button
              size="lg"
              asChild
              className="gap-2 text-base shadow-lg shadow-primary/25 transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98]"
            >
              <a href="#cta">
                Commencer maintenant
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <a href="#solution">{"Decouvrir comment"}</a>
            </Button>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {[
                { src: "/images/user-1.jpg", alt: "Utilisatrice 1" },
                { src: "/images/user-2.jpg", alt: "Utilisateur 2" },
                { src: "/images/user-3.jpg", alt: "Utilisatrice 3" },
                { src: "/images/user-4.jpg", alt: "Utilisateur 4" },
              ].map((user, i) => (
                <Image
                  key={i}
                  src={user.src}
                  alt={user.alt}
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-background object-cover"
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {"+ 2 000 utilisateurs"}
            </span>
          </div>
        </div>

        {/* Hero image */}
        <div
          className="relative flex-shrink-0 w-full max-w-[400px] lg:max-w-[460px]"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s",
          }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10">
            <Image
              src="/images/hero-mockup.jpg"
              alt="Application ProxiMatch montrant un prestataire recommande avec distance, note et avis"
              width={480}
              height={540}
              className="object-cover"
              style={{ width: "100%", height: "auto" }}
              priority
            />
          </div>
          {/* Floating stat card */}
          <div
            className="absolute -bottom-3 -left-3 rounded-xl border border-border bg-card p-3.5 shadow-lg sm:-bottom-4 sm:-left-6 sm:p-4"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0) scale(1)" : "translateY(16px) scale(0.95)",
              transition: "opacity 0.5s cubic-bezier(0.16,1,0.3,1) 0.6s, transform 0.5s cubic-bezier(0.16,1,0.3,1) 0.6s",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">4.8/5</p>
                <p className="text-xs text-muted-foreground">Note moyenne</p>
              </div>
            </div>
          </div>

          {/* Second floating card */}
          <div
            className="absolute -top-2 -right-2 rounded-xl border border-border bg-card p-3 shadow-lg sm:-top-3 sm:-right-4 sm:p-3.5"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0) scale(1)" : "translateY(-16px) scale(0.95)",
              transition: "opacity 0.5s cubic-bezier(0.16,1,0.3,1) 0.8s, transform 0.5s cubic-bezier(0.16,1,0.3,1) 0.8s",
            }}
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-green-600">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Disponible</p>
                <p className="text-[11px] text-muted-foreground">{"a 2.3 km"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
