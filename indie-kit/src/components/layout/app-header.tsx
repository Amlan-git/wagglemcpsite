"use client";

import Link from "next/link";
import { WaggleLogo } from "@/components/brand/waggle-logo";
import { UserButton } from "@/components/layout/user-button";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xs supports-backdrop-filter:bg-background/60">
      <div className="mx-auto max-w-(--breakpoint-xl) px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/app"
              aria-label="Waggle app home"
              className="flex items-center"
            >
              <WaggleLogo decorative priority className="h-7 w-auto" />
            </Link>
          </div>

          {/* User Menu */}
          <UserButton />
        </div>
      </div>
    </header>
  );
}
