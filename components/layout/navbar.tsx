"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { NAVIGATION_ITEMS } from "@/lib/constants"

export function Navbar() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 sticky top-0 z-50" role="banner">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg"
            aria-label="Driving License E-Learning - Go to homepage"
          >
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center" aria-hidden="true">
              <span className="text-white font-bold text-sm">DL</span>
            </div>
            <h1 className="text-lg sm:text-xl font-semibold text-gray-900 hidden sm:block">
              Driving License E-Learning
            </h1>
            <h1 className="text-lg font-semibold text-gray-900 sm:hidden">DL E-Learning</h1>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6" role="navigation" aria-label="Main navigation">
          {NAVIGATION_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-2 py-1",
                pathname === item.href ? "text-blue-600" : "text-gray-600",
              )}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden p-2 text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div className="hidden md:flex items-center gap-3 sm:gap-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/profile">Profile</Link>
          </Button>
          <Button
            className="bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            size="sm"
            asChild
          >
            <Link href="/login">Sign Out</Link>
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden mt-4 pb-4 border-t border-gray-200"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col space-y-2 mt-4">
            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 text-base font-medium transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded",
                  pathname === item.href ? "text-blue-600 bg-blue-50" : "text-gray-600",
                )}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 px-4 pt-4 border-t border-gray-200">
              <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                <Link href="/profile">Profile</Link>
              </Button>
              <Button className="bg-blue-500 hover:bg-blue-600 w-full" size="sm" asChild>
                <Link href="/login">Sign Out</Link>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
