"use client"

import { motion } from "framer-motion"
import { Monitor, Smartphone, Database, Cloud, BarChart, LayoutGrid } from "lucide-react"

const SERVICES = [
  {
    title: "Company Profile",
    description: "Beautiful, SEO-optimized landing pages and company profiles that convert visitors into clients.",
    icon: LayoutGrid,
  },
  {
    title: "Dashboard Admin",
    description: "Complex, data-heavy administrative dashboards with advanced charts and table management.",
    icon: BarChart,
  },
  {
    title: "POS System",
    description: "Robust Point of Sale systems with offline capabilities, inventory management, and multi-branch sync.",
    icon: Monitor,
  },
  {
    title: "Mobile Apps",
    description: "Cross-platform mobile applications that provide native-like experiences on iOS and Android.",
    icon: Smartphone,
  },
  {
    title: "ERP & CRM Solutions",
    description: "Custom Enterprise Resource Planning and Customer Relationship Management software tailored to your business flow.",
    icon: Database,
  },
  {
    title: "Cloud Infrastructure",
    description: "Scalable, secure, and cost-effective cloud deployments using Docker, Kubernetes, and AWS.",
    icon: Cloud,
  }
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold mb-2">Services I Offer</h2>
          <p className="text-sm text-muted-foreground">End-to-end software development solutions.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border/30 hover:border-primary/50 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
