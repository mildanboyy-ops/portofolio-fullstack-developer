"use client"

import { motion } from "framer-motion"
import { FaWhatsapp, FaEnvelope } from "react-icons/fa"
import Link from "next/link"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function FloatingContact() {
  return (
    <div className="fixed bottom-8 left-8 z-50 flex flex-col gap-4">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 1 }}
            >
              <Link
                href="https://wa.me/6287892096389"
                target="_blank"
                className="w-12 h-12 rounded-full bg-green-500 text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform hover:shadow-green-500/50"
              >
                <FaWhatsapp className="w-6 h-6" />
              </Link>
            </motion.div>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>Chat via WhatsApp</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 1.1 }}
            >
              <Link
                href="mailto:mildanboyy@gmail.com"
                className="w-12 h-12 rounded-full bg-blue-500 text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform hover:shadow-blue-500/50"
              >
                <FaEnvelope className="w-5 h-5" />
              </Link>
            </motion.div>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>Send an Email</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}
