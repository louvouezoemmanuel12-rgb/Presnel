import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/5" />
        <div className="absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-primary/5" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 lg:flex-row lg:gap-16">
        {/* Text content */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary">
            {"Propulse par l'IA"}
          </span>

          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {"Trouvez le meilleur service local en quelques "}
            <span className="text-primary">secondes</span>
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            {"ProxiMatch selectionne pour vous le prestataire fiable, proche et adapte a votre besoin."}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Commencer maintenant
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#solution"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              {"Comment ca marche"}
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-10 flex items-center gap-8">
            <div>
              <p className="text-2xl font-bold text-foreground">{"95%"}</p>
              <p className="text-xs text-muted-foreground">{"trouvent en < 3 min"}</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-2xl font-bold text-foreground">4.8/5</p>
              <p className="text-xs text-muted-foreground">note moyenne</p>
            </div>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative flex flex-1 items-center justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute inset-0 -m-4 rounded-3xl bg-primary/10" />
            <Image
              src="/images/hero-mockup.jpg"
              alt="Mockup de l'application ProxiMatch montrant un prestataire recommande"
              width={500}
              height={600}
              className="relative rounded-2xl shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
