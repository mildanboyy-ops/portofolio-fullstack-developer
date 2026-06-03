"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Download, ArrowUpRight } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { SiCodepen } from "react-icons/si"
import Image from "next/image"

const STATS = [
  { value: "15+", label: "PROJECTS DELIVERED" },
  { value: "20+", label: "TECHNOLOGIES MASTERED" },
  { value: "100+", label: "API ENDPOINTS" },
  { value: "5+", label: "LIVE APPS BUILT" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col pt-20 overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-20 -left-32 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />

      <div className="container px-4 md:px-8 mx-auto relative z-10 flex-1 flex flex-col justify-center">
        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 mb-16">
          {/* Left — Text */}
          <motion.div 
            className="flex-1 flex flex-col items-start max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight mb-6 leading-[1.15]">
              Mildan <span className="text-muted-foreground/60 font-extralight mx-1">|</span> <span className="text-foreground">Full Stack Developer</span>
            </h1>
            
            <p className="text-[15px] text-muted-foreground max-w-md mb-8 leading-[1.8]">
              Building modern web applications, business systems, and digital products with a focus on performance, scalability, and elegant user experiences.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Button size="sm" render={<Link href="#contact" />} className="rounded-md px-6 h-10 text-xs font-semibold uppercase tracking-wider">
                Hire Me
              </Button>
              <Button size="sm" variant="outline" render={<Link href="#projects" />} className="rounded-md px-6 h-10 text-xs font-semibold uppercase tracking-wider border-border/60">
                View Projects <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>

            {/* Download CV */}
            <Link 
              href="/resume.pdf" 
              target="_blank"
              className="flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider mb-8"
            >
              <Download className="w-3.5 h-3.5" /> Download CV
            </Link>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <Link href="https://github.com/mildanboyy-ops" target="_blank" className="w-8 h-8 rounded-md bg-muted/40 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-all">
                <FaGithub className="w-3.5 h-3.5" />
              </Link>
              <Link href="https://www.linkedin.com/in/muhammad-mildan" target="_blank" className="w-8 h-8 rounded-md bg-muted/40 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-all">
                <FaLinkedin className="w-3.5 h-3.5" />
              </Link>
              <Link href="https://wa.me/6287892096389" target="_blank" className="w-8 h-8 rounded-md bg-muted/40 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-all">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157z"/></svg>
              </Link>
              <Link href="https://instagram.com/milldaan27" target="_blank" className="w-8 h-8 rounded-md bg-muted/40 border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-all">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 448 512"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12.2 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>
              </Link>
            </div>
          </motion.div>

          {/* Right — Workspace Image */}
          <motion.div 
            className="flex-1 w-full flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl border border-border/30 bg-card overflow-hidden shadow-2xl shadow-primary/5">
              <Image 
                src="/profile.png" 
                alt="Mildan - Full Stack Developer" 
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-border/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-1 text-foreground">{stat.value}</div>
              <div className="text-[10px] font-semibold text-muted-foreground tracking-[0.15em] uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
