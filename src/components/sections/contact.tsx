"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Send, MapPin, Mail, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  whatsapp: z.string().min(10, "Valid WhatsApp number is required."),
  message: z.string().min(10, "Message must be at least 10 characters."),
})

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors }, reset } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      whatsapp: "",
      message: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log(values)
    setIsSubmitting(false)
    reset()
    alert("Message sent successfully!")
  }

  return (
    <section id="contact" className="py-20 border-t border-border/30">
      <div className="container px-4 md:px-8 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold mb-2">Get in Touch</h2>
          <p className="text-sm text-muted-foreground">Have a project in mind? Let's talk!</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="p-6 rounded-xl bg-card border border-border/30 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-1">Email</h3>
                <p className="text-xs text-muted-foreground">mildanboyy@gmail.com</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/30 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-1">WhatsApp</h3>
                <p className="text-xs text-muted-foreground">+62 878 9209 6389</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/30 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-1">Location</h3>
                <p className="text-xs text-muted-foreground">Jakarta, Indonesia (Remote)</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="p-8 rounded-xl bg-card border border-border/30">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs">Full Name</Label>
                    <Input id="name" placeholder="John Doe" className="bg-muted/30 border-border/50 text-sm h-10" {...register("name")} />
                    {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" className="bg-muted/30 border-border/50 text-sm h-10" {...register("email")} />
                    {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="text-xs">WhatsApp Number</Label>
                  <Input id="whatsapp" placeholder="+62..." className="bg-muted/30 border-border/50 text-sm h-10" {...register("whatsapp")} />
                  {errors.whatsapp && <p className="text-xs text-destructive">{errors.whatsapp.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xs">Your Message</Label>
                  <Textarea 
                    id="message"
                    placeholder="Tell me about your project..." 
                    className="min-h-[120px] resize-none bg-muted/30 border-border/50 text-sm"
                    {...register("message")}
                  />
                  {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                </div>

                <Button type="submit" className="w-full gap-2 h-10 text-xs font-semibold uppercase tracking-wider rounded-md" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"} 
                  <Send className="w-3.5 h-3.5" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
