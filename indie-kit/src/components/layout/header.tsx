"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { useState } from "react";
import { WaggleLogo } from "@/components/brand/waggle-logo";
import { ThemeSwitcher } from "@/components/theme-switcher";

const navItems: { label: string; href: string }[] = [];

const GITHUB_URL = "https://github.com/Abhigyan-Shekhar/Waggle-mcp";
const PYPI_URL = "https://pypi.org/project/waggle-mcp/";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xs supports-backdrop-filter:bg-background/60">
      <div className="w-full px-6 sm:px-10 lg:px-14 xl:px-16 2xl:px-20">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              aria-label="Waggle home"
              className="flex items-center"
            >
              <WaggleLogo
                decorative
                priority
                className="h-7 w-auto sm:h-8"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA — left to right: GitHub · PyPI · Theme */}
          <div className="hidden items-center gap-5 md:flex">
            <Link
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              <Github className="size-4" />
              View on GitHub
            </Link>
            <Link
              href={PYPI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              Install from PyPI
              <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <ThemeSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeSwitcher />
            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
              onClick={() => setIsMenuOpen((v) => !v)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="border-t border-border/40 md:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2">
              <Link
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                <Github className="size-4" />
                View on GitHub
              </Link>
              <Link
                href={PYPI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md px-3 py-2.5 text-base font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                Install from PyPI
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
