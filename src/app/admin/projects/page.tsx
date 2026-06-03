"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, Eye, EyeOff, Search, Image as ImageIcon } from "lucide-react"
import { FaGithub } from "react-icons/fa"

const MOCK_PROJECTS = [
  { id: 1, title: "SaquMart Enterprise POS", slug: "saqumart", category: "Full Stack", status: "published", tech: ["Next.js", "NestJS", "PostgreSQL"], createdAt: "2026-01-15" },
  { id: 2, title: "FinTech Dashboard", slug: "fintech-dashboard", category: "Frontend", status: "published", tech: ["React", "TypeScript", "Recharts"], createdAt: "2026-02-20" },
  { id: 3, title: "E-Commerce Microservices", slug: "ecommerce-ms", category: "Backend", status: "draft", tech: ["Node.js", "RabbitMQ", "Docker"], createdAt: "2026-03-10" },
]

export default function AdminProjects() {
  const [search, setSearch] = useState("")
  const filtered = MOCK_PROJECTS.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Project Management</h1>
          <p className="text-muted-foreground">Create, edit, and manage your portfolio projects.</p>
        </div>
        <Dialog>
          <DialogTrigger render={<Button className="gap-2 rounded-full" />}>
            <Plus className="w-4 h-4" /> Add Project
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
            </DialogHeader>
            <form className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input placeholder="Project Title" />
                </div>
                <div className="space-y-2">
                  <Label>Slug</Label>
                  <Input placeholder="project-slug" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Project description..." className="min-h-[100px]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input placeholder="Full Stack" />
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Input placeholder="draft / published" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>GitHub URL</Label>
                  <Input placeholder="https://github.com/..." />
                </div>
                <div className="space-y-2">
                  <Label>Live Demo URL</Label>
                  <Input placeholder="https://..." />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Technologies (comma separated)</Label>
                <Input placeholder="Next.js, NestJS, PostgreSQL" />
              </div>
              <div className="space-y-2">
                <Label>Cover Image</Label>
                <div className="h-32 border-2 border-dashed border-border rounded-xl flex items-center justify-center cursor-pointer hover:bg-muted/20 transition-colors">
                  <div className="text-center text-muted-foreground">
                    <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <span className="text-sm">Click to upload</span>
                  </div>
                </div>
              </div>
              <Button type="button" className="w-full">Save Project</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search projects..." className="pl-10 max-w-sm" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid gap-4">
        {filtered.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="border-border/50 bg-background/50 backdrop-blur-sm">
              <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg">{project.title}</h3>
                    <Badge variant={project.status === "published" ? "default" : "secondary"}>
                      {project.status === "published" ? <><Eye className="w-3 h-3 mr-1" /> Published</> : <><EyeOff className="w-3 h-3 mr-1" /> Draft</>}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Badge variant="outline">{project.category}</Badge>
                    <span>•</span>
                    <span>{project.createdAt}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs bg-muted px-2 py-0.5 rounded-md font-medium">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button variant="ghost" size="icon" className="rounded-full"><Edit className="w-4 h-4" /></Button>
                  <Button variant="ghost" size="icon" className="rounded-full text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
