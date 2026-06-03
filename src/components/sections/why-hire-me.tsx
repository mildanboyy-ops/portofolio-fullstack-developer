"use client"

import { motion } from "framer-motion"
import { MonitorSmartphone, Zap, ShieldCheck, Code2, Sparkles, Server } from "lucide-react"

const REASONS = [
  {
    title: "Full Stack Development",
    description: "Mampu menangani seluruh aspek pembuatan aplikasi, dari desain antarmuka (UI) hingga arsitektur server dan database (Backend).",
    icon: Server,
  },
  {
    title: "Responsive Design",
    description: "Aplikasi yang saya bangun dijamin tampil sempurna di semua perangkat, mulai dari layar HP kecil hingga monitor ultrawide.",
    icon: MonitorSmartphone,
  },
  {
    title: "Fast Performance",
    description: "Optimasi kecepatan website adalah prioritas. Loading yang cepat meningkatkan konversi dan kenyamanan pengguna.",
    icon: Zap,
  },
  {
    title: "Secure Application",
    description: "Menerapkan standar keamanan tinggi seperti RBAC, JWT, perlindungan CSRF/XSS, dan enkripsi data sensitif.",
    icon: ShieldCheck,
  },
  {
    title: "Clean & Maintainable",
    description: "Menulis kode yang rapi (Clean Code) dan terstruktur dengan arsitektur modern agar mudah dikembangkan ke depannya.",
    icon: Code2,
  },
  {
    title: "Modern UI/UX",
    description: "Memanfaatkan tren desain terkini dengan animasi halus, dark mode premium, dan interaksi yang memanjakan mata pengguna.",
    icon: Sparkles,
  }
]

export function WhyHireMeSection() {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold mb-2">Why Hire Me?</h2>
          <p className="text-sm text-muted-foreground">Nilai tambah untuk proyek Anda.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border/30 hover:border-primary/50 transition-colors flex flex-col gap-4 group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <reason.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
