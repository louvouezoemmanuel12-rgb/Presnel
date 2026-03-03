import { Button } from "@/components/ui/button"
import { AnimateIn } from "@/components/animate-in"

export function CtaSection() {
  return (
    <section id="cta" className="relative overflow-hidden bg-primary py-16 md:py-24">
      {/* Decorative bg glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, oklch(0.7 0.15 250) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, oklch(0.5 0.2 250) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <AnimateIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-primary-foreground text-balance sm:text-3xl md:text-4xl">
            Commencez a trouver vos services locaux des maintenant
          </h2>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2.5 min-w-[200px] text-base bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] sm:min-w-[220px]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              {"Telecharger sur iOS"}
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="gap-2.5 min-w-[200px] text-base bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] sm:min-w-[220px]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              {"Telecharger sur Android"}
            </Button>
          </div>

          <p className="mt-6 text-sm text-primary-foreground/70">
            {"100% gratuit \u2013 Aucune inscription compliquee"}
          </p>
        </AnimateIn>
      </div>
    </section>
  )
}
