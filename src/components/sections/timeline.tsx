"use client"

import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Code, Server } from "lucide-react"

const TIMELINE_DATA = [
  {
    year: "2026",
    title: "Freelance Full Stack Developer",
    description: "Developing enterprise-level solutions for international clients using Next.js, NestJS, and Docker.",
    icon: Briefcase,
  },
  {
    year: "2026",
    title: "Membangun SaquMart",
    description: "Architected and built a God-Tier POS SaaS platform with complex database relationships and real-time syncing.",
    icon: Code,
  },
  {
    year: "2025",
    title: "Belajar Backend Architecture",
    description: "Mastered NestJS, PostgreSQL, Prisma, and robust authentication systems including JWT and RBAC.",
    icon: Server,
  },
  {
    year: "2024",
    title: "Belajar Frontend Development",
    description: "Deep dive into React, Next.js, and modern CSS frameworks to create pixel-perfect UI/UX.",
    icon: GraduationCap,
  }
]

export function TimelineSection() {
  return (
    <section id="experience" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold mb-2">Experience Timeline</h2>
          <p className="text-sm text-muted-foreground">My journey in software development.</p>
        </motion.div>

        <div className="max-w-3xl">
          <div className="relative border-l border-border/50 pl-8 ml-4">
            {TIMELINE_DATA.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="mb-10 last:mb-0 relative"
              >
                {/* Timeline dot */}
                <div className="absolute top-1 -left-[41px] w-8 h-8 bg-background border-2 border-primary/50 rounded-full flex items-center justify-center">
                  <item.icon className="w-3.5 h-3.5 text-primary" />
                </div>

                <div className="bg-card p-6 rounded-xl border border-border/30 hover:border-primary/50 transition-colors">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-md text-xs font-semibold mb-3">
                    {item.year}
                  </span>
                  <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
