"use client"

import { motion } from "framer-motion"
import { Users, FolderGit2, FileText, MessageSquare, ArrowUpRight, ArrowDownRight, GitCommit, GitPullRequest, GitMerge } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const STATS = [
  {
    title: "Total Visitors",
    value: "12,345",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Total Projects",
    value: "14",
    change: "+2",
    trend: "up",
    icon: FolderGit2,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Published Blogs",
    value: "32",
    change: "+5",
    trend: "up",
    icon: FileText,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "New Messages",
    value: "128",
    change: "-2.4%",
    trend: "down",
    icon: MessageSquare,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
]

export default function AdminOverview() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your portfolio today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="border-border/50 bg-background/50 backdrop-blur-sm shadow-sm h-full">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trend === "up" ? "text-green-500" : "text-destructive"
                  }`}>
                    {stat.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    {stat.change}
                  </div>
                </div>
                <div>
                  <h3 className="text-muted-foreground font-medium text-sm mb-1">{stat.title}</h3>
                  <div className="text-3xl font-bold">{stat.value}</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card className="border-border/50 bg-background/50 backdrop-blur-sm shadow-sm h-full">
            <CardHeader>
              <CardTitle>Visitor Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full flex items-center justify-center border-2 border-dashed border-border/50 rounded-xl bg-muted/10">
                <div className="text-muted-foreground flex flex-col items-center gap-2">
                  <Users className="w-8 h-8 opacity-20" />
                  <span>Chart visualization goes here (e.g. Recharts)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          className="lg:col-span-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <Card className="border-border/50 bg-background/50 backdrop-blur-sm shadow-sm h-full">
            <CardHeader>
              <CardTitle>Coding Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 text-blue-500 rounded-full">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Repositories</p>
                  <p className="text-2xl font-bold">48</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-500/10 text-green-500 rounded-full">
                  <GitCommit className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Commits (Year)</p>
                  <p className="text-2xl font-bold">1,204</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-purple-500/10 text-purple-500 rounded-full">
                  <GitPullRequest className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pull Requests</p>
                  <p className="text-2xl font-bold">86</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-500/10 text-orange-500 rounded-full">
                  <GitMerge className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Contributions</p>
                  <p className="text-2xl font-bold">342</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
