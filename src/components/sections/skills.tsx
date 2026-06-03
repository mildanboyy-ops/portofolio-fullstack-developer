"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const SKILL_MATRIX = [
  {
    category: "Expert / Advanced",
    description: "Deep understanding, used in production for years.",
    color: "border-l-4 border-l-blue-500",
    skills: [
      { name: "React / Next.js", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Node.js", level: "Advanced" },
    ]
  },
  {
    category: "Proficient / Intermediate",
    description: "Strong working knowledge, comfortable building features.",
    color: "border-l-4 border-l-green-500",
    skills: [
      { name: "NestJS", level: "Intermediate" },
      { name: "PostgreSQL & Prisma", level: "Intermediate" },
      { name: "Docker", level: "Intermediate" },
      { name: "Framer Motion", level: "Intermediate" },
    ]
  },
  {
    category: "Learning / Exploring",
    description: "Currently learning and experimenting in personal projects.",
    color: "border-l-4 border-l-orange-500",
    skills: [
      { name: "Kubernetes", level: "Learning" },
      { name: "Go (Golang)", level: "Learning" },
      { name: "Web3 / Solidity", level: "Exploring" },
    ]
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-background">
      <div className="container px-4 md:px-8 mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Tech Radar & Skill Matrix</h2>
          <p className="text-muted-foreground text-lg">
            A comprehensive breakdown of my technical capabilities and continuous learning journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_MATRIX.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className={`h-full bg-muted/20 border-border/50 hover:border-border transition-colors ${group.color}`}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{group.category}</h3>
                  <p className="text-sm text-muted-foreground mb-6 h-10">{group.description}</p>
                  
                  <div className="space-y-4">
                    {group.skills.map(skill => (
                      <div key={skill.name} className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
                        <span className="font-medium">{skill.name}</span>
                        <CheckCircle2 className="w-4 h-4 text-primary opacity-50" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
