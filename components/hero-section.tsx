import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.59 0.19 250) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 lg:flex-row lg:gap-16">
        {/* Text content */}
        <div className="flex max-w-xl flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground">
              {"Propulsé par l'IA"}
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-5xl lg:text-6xl">
            Trouvez le meilleur service local{" "}
            <span className="text-primary">en quelques secondes</span>{" "}
            {"grâce à l'IA"}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
            {"ProxiMatch sélectionne pour vous le prestataire fiable, proche et adapté à votre besoin."}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild className="gap-2">
              <a href="#cta">
                Commencer maintenant
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#solution">Découvrir comment</a>
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-secondary text-xs font-medium text-muted-foreground"
                  >
                    {["L", "M", "S", "A"][i - 1]}
                  </div>
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {"+ 2 000 utilisateurs"}
              </span>
            </div>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative flex-shrink-0">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10">
            <Image
              src="/images/hero-mockup.jpg"
              alt="Application ProxiMatch montrant un prestataire recommandé avec distance, note et avis"
              width={480}
              height={540}
              className="object-cover"
              priority
            />
          </div>
          {/* Floating stat card */}
          <div className="absolute -bottom-4 -left-4 rounded-xl border border-border bg-card p-4 shadow-lg md:-left-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">4.8/5</p>
                <p className="text-xs text-muted-foreground">Note moyenne</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
