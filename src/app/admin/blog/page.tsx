"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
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
import { Plus, Edit, Trash2, Eye, Clock, FileText, Search } from "lucide-react"

const MOCK_BLOGS = [
  { id: 1, title: "Building a God-Tier POS System with NestJS", slug: "god-tier-pos", category: "Backend", status: "published", publishedAt: "2026-05-01", readTime: "8 min" },
  { id: 2, title: "Understanding Docker Compose for Full Stack Apps", slug: "docker-compose-guide", category: "DevOps", status: "published", publishedAt: "2026-04-15", readTime: "5 min" },
  { id: 3, title: "Advanced TypeScript Patterns for React", slug: "ts-patterns-react", category: "Web Development", status: "draft", publishedAt: null, readTime: "12 min" },
  { id: 4, title: "PostgreSQL Performance Tuning Guide", slug: "pg-performance", category: "Database", status: "scheduled", publishedAt: "2026-06-15", readTime: "10 min" },
]

export default function AdminBlog() {
  const [search, setSearch] = useState("")
  const filtered = MOCK_BLOGS.filter(b => b.title.toLowerCase().includes(search.toLowerCase()))

  const statusColor = (s: string) => {
    if (s === "published") return "default" as const
    if (s === "scheduled") return "outline" as const
    return "secondary" as const
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Blog CMS</h1>
          <p className="text-muted-foreground">Write, schedule, and manage blog posts with a full CMS.</p>
        </div>
        <Dialog>
          <DialogTrigger render={<Button className="gap-2 rounded-full" />}>
            <Plus className="w-4 h-4" /> New Post
          </DialogTrigger>
          <DialogContent className="sm:max-w-[650px] max-h-[85vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create Blog Post</DialogTitle>
            </DialogHeader>
            <form className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input placeholder="Blog post title" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input placeholder="Web Development" />
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Input placeholder="draft / publish / schedule" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Content (Markdown)</Label>
                <Textarea placeholder="Write your blog post in Markdown..." className="min-h-[250px] font-mono text-sm" />
              </div>
              <div className="space-y-2">
                <Label>Tags (comma separated)</Label>
                <Input placeholder="nextjs, typescript, tutorial" />
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" className="flex-1">Save as Draft</Button>
                <Button type="button" className="flex-1">Publish</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search blog posts..." className="pl-10 max-w-sm" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid gap-4">
        {filtered.map((blog, index) => (
          <motion.div
            key={blog.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="border-border/50 bg-background/50 backdrop-blur-sm">
              <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <FileText className="w-5 h-5 text-primary shrink-0" />
                    <h3 className="font-bold text-lg">{blog.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                    <Badge variant={statusColor(blog.status)} className="capitalize">{blog.status}</Badge>
                    <Badge variant="outline">{blog.category}</Badge>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{blog.readTime}</span>
                    {blog.publishedAt && <span>• {blog.publishedAt}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button variant="ghost" size="icon" className="rounded-full"><Eye className="w-4 h-4" /></Button>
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
