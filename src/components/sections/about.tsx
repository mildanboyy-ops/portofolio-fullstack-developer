"use client"

import { motion } from "framer-motion"

const ARSENAL = [
  "react", "next.js", "typescript", "nest.js", "express",
  "postgresql", "prisma", "docker", "nginx"
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* About Me */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl font-semibold mb-6">About Me</h2>
            <p className="text-[14px] text-muted-foreground leading-[1.9] text-justify">
              I bridge the gap between complex backend logic and seamless frontend interactions. With a deep focus on architectural integrity and clean code, I build scalable systems that drive business value. My approach integrates modern design principles with robust engineering practices.
            </p>
          </motion.div>

          {/* Tech Arsenal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h2 className="text-xl font-semibold mb-6">Tech Arsenal</h2>
            <div className="flex flex-wrap gap-2.5">
              {ARSENAL.map((tech) => (
                <span 
                  key={tech} 
                  className="px-4 py-1.5 rounded-full text-xs font-medium bg-primary/15 text-primary border border-primary/20 hover:bg-primary/25 transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
