"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Command } from "cmdk"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Search, FolderGit2, FileText, Code2, Mail, LayoutDashboard, User } from "lucide-react"

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false)
    command()
  }, [])

  return (
    <>
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground bg-muted/50 border border-border rounded-full cursor-pointer hover:bg-muted transition-colors" onClick={() => setOpen(true)}>
        <Search className="w-4 h-4" />
        <span>Search portfolio...</span>
        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
          <span className="text-xs">⌘</span>K
        </kbd>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-0 overflow-hidden shadow-2xl rounded-xl border-border bg-background/80 backdrop-blur-xl sm:max-w-[600px]">
          <DialogTitle className="sr-only">Command Palette</DialogTitle>
          <Command className="w-full flex flex-col overflow-hidden bg-transparent" loop>
            <div className="flex items-center border-b border-border px-3" cmdk-input-wrapper="">
              <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              <Command.Input 
                placeholder="Type a command or search..." 
                className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            
            <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2">
              <Command.Empty className="py-6 text-center text-sm">No results found.</Command.Empty>
              
              <Command.Group heading="Pages" className="text-xs font-medium text-muted-foreground px-2 py-1.5">
                <Command.Item
                  onSelect={() => runCommand(() => router.push("/"))}
                  className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm outline-none hover:bg-primary/10 hover:text-primary aria-selected:bg-primary/10 aria-selected:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                >
                  <User className="mr-2 h-4 w-4" />
                  Home / About
                </Command.Item>
                <Command.Item
                  onSelect={() => runCommand(() => router.push("/#projects"))}
                  className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm outline-none hover:bg-primary/10 hover:text-primary aria-selected:bg-primary/10 aria-selected:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                >
                  <FolderGit2 className="mr-2 h-4 w-4" />
                  Projects
                </Command.Item>
                <Command.Item
                  onSelect={() => runCommand(() => router.push("/#contact"))}
                  className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm outline-none hover:bg-primary/10 hover:text-primary aria-selected:bg-primary/10 aria-selected:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Contact
                </Command.Item>
              </Command.Group>

              <Command.Group heading="Admin" className="text-xs font-medium text-muted-foreground px-2 py-1.5 mt-2">
                <Command.Item
                  onSelect={() => runCommand(() => router.push("/admin"))}
                  className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm outline-none hover:bg-primary/10 hover:text-primary aria-selected:bg-primary/10 aria-selected:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                >
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </Command.Item>
                <Command.Item
                  onSelect={() => runCommand(() => window.open("http://localhost:4000/api/docs", "_blank"))}
                  className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm outline-none hover:bg-primary/10 hover:text-primary aria-selected:bg-primary/10 aria-selected:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                >
                  <Code2 className="mr-2 h-4 w-4" />
                  API Documentation (Swagger)
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  )
}
