"use client"

import Link from "next/link"

const FOOTER_LINKS = [
  { name: "GitHub", href: "https://github.com/mildanboyy-ops" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-mildan" },
  { name: "Sitemap", href: "#" },
  { name: "Contact", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-border/30 py-8">
      <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="font-bold text-lg tracking-tight">
          Mildan
        </Link>

        {/* Links */}
        <nav className="flex items-center gap-6">
          {FOOTER_LINKS.map(link => (
            <Link
              key={link.name}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Mildan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
