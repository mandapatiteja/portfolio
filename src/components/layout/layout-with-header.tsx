import React from "react"
import { Header } from "./header"
import { HeroBackground } from "./hero-background"
import { PORTFOLIO_PROFILE } from "@/data/portfolio"

export const LayoutWithHeader = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <div className="font-[family-name:var(--font-exo2)] font-medium w-screen">
      <HeroBackground>
        <Header />

        <main className="overflow-auto overflow-x-hidden container mx-auto flex-1 p-4 md:p-6">
          {children}
        </main>
        <footer className="mx-auto mb-6 flex w-[95%] max-w-7xl flex-wrap items-center justify-center rounded-3xl border border-white/10 bg-white/10 px-6 py-4 text-center text-sm text-zinc-600 shadow-sm backdrop-blur-xl dark:text-zinc-300 md:text-base">
          {PORTFOLIO_PROFILE.footer}
        </footer>
      </HeroBackground>
    </div>
  )
}
