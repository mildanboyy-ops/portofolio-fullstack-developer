"use client"

import { motion } from "framer-motion"
import { Award, ExternalLink } from "lucide-react"

const CERTIFICATIONS = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2025",
    link: "#"
  },
  {
    title: "Advanced React Patterns",
    issuer: "Frontend Masters",
    date: "2024",
    link: "#"
  },
  {
    title: "Microservices with Node.js and React",
    issuer: "Udemy",
    date: "2024",
    link: "#"
  },
  {
    title: "PostgreSQL Advanced Optimization",
    issuer: "Coursera",
    date: "2025",
    link: "#"
  }
]

export function AchievementsSection() {
  return (
    <section id="certifications" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" /> Certifications
          </h2>
          <p className="text-sm text-muted-foreground">Professional credentials and continuous learning.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border/30 flex flex-col hover:border-primary/50 transition-colors group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="w-4 h-4 text-primary" />
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-sm font-semibold mb-1 pr-4">{cert.title}</h3>
              <p className="text-xs text-muted-foreground">{cert.issuer}</p>
              <div className="mt-auto pt-4">
                <span className="inline-block px-2 py-1 bg-muted/50 rounded-md text-[10px] font-medium tracking-wider uppercase">
                  Issued {cert.date}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
