"use client"

import { motion } from "framer-motion"
import { FaGithub, FaCodeBranch, FaStar } from "react-icons/fa"
import { GitCommit, BookOpen } from "lucide-react"

export function GithubSection() {
  return (
    <section id="github" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
              <FaGithub className="w-5 h-5" /> GitHub Activity
            </h2>
            <p className="text-sm text-muted-foreground">Open source contributions and personal repositories.</p>
          </motion.div>
          <motion.a
            href="https://github.com/mildanboyy-ops"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary hover:underline underline-offset-4"
          >
            View Profile →
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Repositories", value: "24", icon: BookOpen, color: "text-blue-500" },
            { label: "Contributions", value: "847", icon: GitCommit, color: "text-green-500" },
            { label: "Pull Requests", value: "32", icon: FaCodeBranch, color: "text-purple-500" },
            { label: "Stars Earned", value: "15", icon: FaStar, color: "text-yellow-500" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border/30 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors"
            >
              <stat.icon className={`w-6 h-6 mb-3 ${stat.color}`} />
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
