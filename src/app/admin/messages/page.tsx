"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageSquare, Mail, Phone, Search, Eye, Trash2, Reply } from "lucide-react"

const MOCK_MESSAGES = [
  { id: 1, name: "Ahmad Rizky", email: "ahmad@example.com", whatsapp: "+6281234567890", message: "I want to build an enterprise ERP system. Are you available?", status: "new", createdAt: "2026-06-01" },
  { id: 2, name: "Sarah Johnson", email: "sarah@techcorp.com", whatsapp: "+1234567890", message: "Looking for a full stack developer for a 3-month project.", status: "read", createdAt: "2026-05-28" },
  { id: 3, name: "Budi Santoso", email: "budi@startup.id", whatsapp: "+6289876543210", message: "Need a company profile website with CMS. What's your rate?", status: "replied", createdAt: "2026-05-25" },
]

export default function AdminMessages() {
  const [search, setSearch] = useState("")
  const filtered = MOCK_MESSAGES.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.message.toLowerCase().includes(search.toLowerCase()))

  const statusColor = (s: string) => {
    if (s === "new") return "default" as const
    if (s === "read") return "secondary" as const
    return "outline" as const
  }

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Contact Messages</h1>
        <p className="text-muted-foreground">Manage incoming messages from the contact form. Status: New → Read → Replied.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border/50 bg-background/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-full bg-blue-500/10 text-blue-500"><MessageSquare className="w-4 h-4" /></div>
            <div><p className="text-xs text-muted-foreground">Total</p><p className="text-xl font-bold">{MOCK_MESSAGES.length}</p></div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-background/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-full bg-green-500/10 text-green-500"><Eye className="w-4 h-4" /></div>
            <div><p className="text-xs text-muted-foreground">New</p><p className="text-xl font-bold">{MOCK_MESSAGES.filter(m => m.status === "new").length}</p></div>
          </CardContent>
        </Card>
        <Card className="border-border/50 bg-background/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-full bg-orange-500/10 text-orange-500"><Reply className="w-4 h-4" /></div>
            <div><p className="text-xs text-muted-foreground">Replied</p><p className="text-xl font-bold">{MOCK_MESSAGES.filter(m => m.status === "replied").length}</p></div>
          </CardContent>
        </Card>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search messages..." className="pl-10 max-w-sm" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid gap-4">
        {filtered.map((msg, index) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className={`border-border/50 bg-background/50 backdrop-blur-sm ${msg.status === "new" ? "border-l-4 border-l-primary" : ""}`}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-lg">{msg.name}</h3>
                      <Badge variant={statusColor(msg.status)} className="capitalize">{msg.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{msg.email}</span>
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{msg.whatsapp}</span>
                    </div>
                    <p className="text-sm bg-muted/30 p-3 rounded-lg border border-border/50">{msg.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{msg.createdAt}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button variant="outline" size="sm" className="gap-1"><Reply className="w-3 h-3" /> Reply</Button>
                    <Button variant="ghost" size="icon" className="rounded-full text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
