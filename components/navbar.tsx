"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <svg
              width="18"
              height="18"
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
          <span className="text-lg font-semibold tracking-tight text-foreground">
            ProxiMatch
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#problem"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Le problème
          </a>
          <a
            href="#solution"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Solution
          </a>
          <a
            href="#benefits"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Avantages
          </a>
          <a
            href="#proof"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Témoignages
          </a>
        </div>

        <div className="hidden md:block">
          <Button size="sm" asChild>
            <a href="#cta">Commencer</a>
          </Button>
        </div>

        <button
          className="flex md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <a
              href="#problem"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Le problème
            </a>
            <a
              href="#solution"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Solution
            </a>
            <a
              href="#benefits"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Avantages
            </a>
            <a
              href="#proof"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Témoignages
            </a>
            <Button size="sm" asChild className="w-fit">
              <a href="#cta" onClick={() => setMobileOpen(false)}>
                Commencer
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
