"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-4">
      <div className="space-y-6 max-w-md">
        <h1 className="text-8xl font-bold text-primary opacity-20">404</h1>
        <h2 className="text-2xl font-semibold">Page Not Found</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          The page you are looking for doesn't exist or has been moved. Let's get you back home.
        </p>
        <Button render={<Link href="/" />} className="gap-2 rounded-md h-10 px-6 text-xs uppercase font-semibold tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Button>
      </div>
    </main>
  )
}
