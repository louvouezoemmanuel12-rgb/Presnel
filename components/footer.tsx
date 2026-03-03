export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8 md:py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 md:flex-row md:justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary transition-transform duration-200 group-hover:scale-105">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary-foreground"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <span className="text-sm font-bold text-foreground">
            ProxiMatch
          </span>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-6">
          {[
            { label: "Conditions d'utilisation", href: "#" },
            { label: "Confidentialite", href: "#" },
            { label: "Contact", href: "#" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          {"© 2026 ProxiMatch. Tous droits reserves."}
        </p>
      </div>
    </footer>
  )
}
