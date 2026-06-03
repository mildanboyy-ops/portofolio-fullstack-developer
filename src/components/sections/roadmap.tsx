"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Circle, Clock } from "lucide-react"

const ROADMAP = [
  {
    status: "completed",
    version: "v1.0",
    title: "Portfolio Launch",
    description: "Initial release with full stack architecture showcase.",
    date: "June 2026",
    icon: CheckCircle2,
    color: "text-primary"
  },
  {
    status: "in-progress",
    version: "v1.1",
    title: "Blog CMS Integration",
    description: "Adding dynamic blog engine with Markdown support.",
    date: "July 2026",
    icon: Clock,
    color: "text-yellow-500"
  },
  {
    status: "planned",
    version: "v1.2",
    title: "API Playground",
    description: "Interactive Swagger documentation for public APIs.",
    date: "August 2026",
    icon: Circle,
    color: "text-muted-foreground"
  },
  {
    status: "planned",
    version: "v2.0",
    title: "SaaS Launch",
    description: "Releasing my first commercial SaaS product.",
    date: "Late 2026",
    icon: Circle,
    color: "text-muted-foreground"
  }
]

export function RoadmapSection() {
  return (
    <section id="roadmap" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold mb-2">Public Roadmap & Changelog</h2>
          <p className="text-sm text-muted-foreground">What I've shipped and what's coming next.</p>
        </motion.div>

        <div className="space-y-6">
          {ROADMAP.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 rounded-xl border flex gap-4 items-start transition-colors ${
                item.status === 'completed' ? 'bg-primary/5 border-primary/20' : 'bg-card border-border/30'
              }`}
            >
              <item.icon className={`w-5 h-5 mt-0.5 shrink-0 ${item.color}`} />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{item.version}</span>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                <p className="text-xs font-medium text-muted-foreground/60">{item.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
