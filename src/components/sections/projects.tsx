"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import Link from "next/link"
import Image from "next/image"

const PROJECTS = [
  {
    id: 1,
    slug: "fintech-dashboard",
    title: "Enterprise Analytics",
    image: "/fintech-dashboard.png",
    description: "A high-performance dashboard connecting real-time data streams with advanced visualization and pattern recognition.",
    links: [
      { label: "Live Demo", href: "#", icon: ArrowUpRight },
      { label: "GitHub", href: "https://github.com/mildanboyy-ops", icon: FaGithub },
    ]
  },
  {
    id: 2,
    slug: "saqumart-enterprise-pos",
    title: "Omnichannel POS",
    image: "/saqumart-hero.png",
    description: "A robust Point-of-Sale system integrating cloud inventory, multi-store sync, and offline-first architecture.",
    links: [
      { label: "Case Study", href: "/projects/saqumart-enterprise-pos", icon: ArrowUpRight },
    ]
  },
  {
    id: 3,
    slug: "ecommerce-microservices",
    title: "SaaS CRM Core",
    image: "/ecommerce-microservices.png",
    description: "Scalable cloud-native architecture for a customer relationship management tool built with NestJS microservices.",
    links: [
      { label: "GitHub", href: "https://github.com/mildanboyy-ops", icon: FaGithub },
    ]
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-xl font-semibold">Featured Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group rounded-xl overflow-hidden bg-card border border-border/30 hover:border-border/60 transition-all flex flex-col"
            >
              {/* Image */}
              <Link href={`/projects/${project.slug}`} className="block relative h-44 w-full overflow-hidden bg-muted/30">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                />
              </Link>
              
              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="text-base font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-xs text-muted-foreground leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>
                
                {/* Links */}
                <div className="flex items-center gap-5 pt-3 border-t border-border/20">
                  {project.links.map((link) => (
                    <Link 
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <link.icon className="w-3.5 h-3.5" /> {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
