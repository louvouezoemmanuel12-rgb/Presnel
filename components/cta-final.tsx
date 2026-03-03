import { Smartphone } from "lucide-react";

export function CtaFinal() {
  return (
    <section id="cta" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-accent px-8 py-16 text-center md:px-16 md:py-20">
          {/* Subtle decoration */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 h-[300px] w-[300px] rounded-full bg-primary/10" />
            <div className="absolute -bottom-16 -left-16 h-[200px] w-[200px] rounded-full bg-primary/10" />
          </div>

          <div className="relative">
            <h2 className="mx-auto max-w-lg text-balance text-3xl font-bold tracking-tight text-accent-foreground md:text-4xl">
              {"Commencez a trouver vos services locaux des maintenant"}
            </h2>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Smartphone className="h-4 w-4" />
                {"Telecharger sur iOS"}
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-accent-foreground/20 bg-accent-foreground/10 px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-foreground/20"
              >
                <Smartphone className="h-4 w-4" />
                {"Telecharger sur Android"}
              </a>
            </div>

            <p className="mt-6 text-sm text-accent-foreground/60">
              {"100% gratuit - Aucune inscription compliquee"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
