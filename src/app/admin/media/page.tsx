"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Image as ImageIcon, FileText, Upload, FolderOpen, Trash2, Search, File, Download } from "lucide-react"

const MOCK_FILES = [
  { id: 1, name: "avatar-professional.jpg", type: "image", size: "1.2 MB", folder: "Images", uploadedAt: "2026-05-01" },
  { id: 2, name: "resume-2026.pdf", type: "pdf", size: "450 KB", folder: "Documents", uploadedAt: "2026-04-20" },
  { id: 3, name: "saqumart-hero.png", type: "image", size: "2.8 MB", folder: "Projects", uploadedAt: "2026-03-15" },
  { id: 4, name: "architecture-diagram.svg", type: "image", size: "120 KB", folder: "Projects", uploadedAt: "2026-03-10" },
  { id: 5, name: "certificate-react.pdf", type: "pdf", size: "800 KB", folder: "Certificates", uploadedAt: "2026-02-28" },
  { id: 6, name: "demo-pos.mp4", type: "video", size: "45 MB", folder: "Videos", uploadedAt: "2026-02-15" },
]

const FOLDERS = ["All", "Images", "Documents", "Projects", "Certificates", "Videos"]

export default function AdminMedia() {
  const [search, setSearch] = useState("")
  const [activeFolder, setActiveFolder] = useState("All")

  const filtered = MOCK_FILES
    .filter(f => activeFolder === "All" || f.folder === activeFolder)
    .filter(f => f.name.toLowerCase().includes(search.toLowerCase()))

  const getIcon = (type: string) => {
    if (type === "image") return <ImageIcon className="w-8 h-8 text-blue-500" />
    if (type === "pdf") return <FileText className="w-8 h-8 text-red-500" />
    if (type === "video") return <File className="w-8 h-8 text-purple-500" />
    return <File className="w-8 h-8 text-muted-foreground" />
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Media Manager</h1>
          <p className="text-muted-foreground">Upload and manage images, PDFs, videos, and CVs.</p>
        </div>
        <Button className="gap-2 rounded-full"><Upload className="w-4 h-4" /> Upload File</Button>
      </div>

      {/* Upload zone */}
      <Card className="border-2 border-dashed border-border/50 bg-muted/10 hover:bg-muted/20 transition-colors cursor-pointer">
        <CardContent className="p-8 flex flex-col items-center justify-center text-center">
          <Upload className="w-12 h-12 text-muted-foreground mb-4 opacity-30" />
          <h3 className="font-semibold mb-1">Drop files here or click to upload</h3>
          <p className="text-sm text-muted-foreground">Supports images, PDFs, and video files up to 50MB</p>
        </CardContent>
      </Card>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="flex flex-wrap gap-2">
          {FOLDERS.map(folder => (
            <Button
              key={folder}
              variant={activeFolder === folder ? "default" : "outline"}
              size="sm"
              className="rounded-full gap-1"
              onClick={() => setActiveFolder(folder)}
            >
              <FolderOpen className="w-3 h-3" />{folder}
            </Button>
          ))}
        </div>
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search files..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((file, index) => (
          <motion.div
            key={file.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="border-border/50 bg-background/50 backdrop-blur-sm hover:border-primary/50 transition-colors group">
              <CardContent className="p-5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-muted/50">{getIcon(file.type)}</div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{file.name}</h4>
                    <p className="text-xs text-muted-foreground">{file.size} • {file.folder}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{file.uploadedAt}</span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full"><Download className="w-3 h-3" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 rounded-full text-destructive hover:text-destructive"><Trash2 className="w-3 h-3" /></Button>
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
