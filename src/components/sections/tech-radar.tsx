"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const TECH_DATA = [
  {
    level: "Expert",
    description: "Deep understanding, production-ready, can architect systems.",
    techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand"]
  },
  {
    level: "Advanced",
    description: "Comfortable building complex features independently.",
    techs: ["NestJS", "Node.js", "PostgreSQL", "Prisma", "Docker", "REST API", "Git"]
  },
  {
    level: "Learning / Intermediate",
    description: "Currently exploring and using in side projects.",
    techs: ["Kubernetes", "Redis", "GraphQL", "WebSockets", "Go"]
  }
]

export function TechRadarSection() {
  return (
    <section id="tech-radar" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold mb-2">Tech Radar</h2>
          <p className="text-sm text-muted-foreground">My proficiency across different technologies and tools.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TECH_DATA.map((tier, index) => (
            <motion.div
              key={tier.level}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border/30 flex flex-col h-full hover:border-primary/50 transition-colors"
            >
              <div className="mb-6">
                <h3 className="text-lg font-bold text-foreground mb-2">{tier.level}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {tier.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {tier.techs.map(tech => (
                  <Badge 
                    key={tech} 
                    variant={index === 0 ? "default" : index === 1 ? "secondary" : "outline"}
                    className="rounded-md font-medium"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
