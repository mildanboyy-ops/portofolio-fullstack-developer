"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    question: "Apa saja layanan yang Anda tawarkan?",
    answer: "Saya menawarkan layanan full-stack development, mulai dari Landing Page, Sistem Dashboard, Web ERP, hingga arsitektur cloud dan CI/CD pipeline."
  },
  {
    question: "Berapa lama waktu pengerjaan sebuah proyek?",
    answer: "Tergantung kompleksitas. Sebuah landing page memakan waktu 1-2 minggu, sedangkan sistem custom seperti ERP atau POS memakan waktu 1-3 bulan."
  },
  {
    question: "Apakah melayani maintenance setelah proyek selesai?",
    answer: "Tentu. Saya menyediakan paket maintenance bulanan untuk memastikan aplikasi berjalan optimal, termasuk security patch dan minor update."
  },
  {
    question: "Teknologi apa yang digunakan?",
    answer: "Next.js untuk Frontend, NestJS untuk Backend, dan PostgreSQL. Semuanya di-deploy menggunakan Docker."
  }
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold mb-2">FAQ</h2>
          <p className="text-sm text-muted-foreground">Pertanyaan yang sering diajukan.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <Accordion className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border/30">
                <AccordionTrigger className="text-left font-medium py-5 hover:no-underline hover:text-primary transition-colors text-sm">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
