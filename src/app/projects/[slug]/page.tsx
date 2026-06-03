"use client"

import { motion } from "framer-motion"
import { ArrowLeft, ExternalLink, CheckCircle2, Layers, Database, Lock, Activity, LayoutDashboard, Server, Route, Key } from "lucide-react"
import { FaGithub, FaDocker } from "react-icons/fa"
import { SiNextdotjs, SiNestjs, SiPostgresql, SiPrisma } from "react-icons/si"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const PROJECTS_DATA: Record<string, any> = {
  "saqumart-enterprise-pos": {
    title: "SaquMart Enterprise POS",
    category: "Full Stack",
    description: "God-Tier POS SaaS with offline-first capabilities, real-time sync, and complex RBAC. Supporting multi-branch retail operations with enterprise-grade architecture.",
    problem: "Traditional POS systems fail during internet outages and struggle with syncing large datasets across multiple branches in real-time. Most systems lack proper role-based access and offline capabilities.",
    solution: "Built a local-first offline architecture using RxDB synced to a NestJS PostgreSQL backend via WebSockets, ensuring zero downtime and 100% data integrity. Implemented granular RBAC with 20+ permission levels.",
    architecture: "The system is divided into a Next.js client application, a NestJS backend API gateway, and a PostgreSQL database. Communication is handled via REST for standard CRUD operations and WebSockets for real-time inventory syncing. A local RxDB instance on the client ensures offline operations, which automatically syncs with the server once the connection is restored.",
    databaseDesign: "Core tables include: Users, Roles, Permissions, Products, Categories, Inventory_Logs, Sales, Sale_Items, Branches. Designed with strict referential integrity and optimized indexes for fast aggregate queries.",
    lessonsLearned: "Mastered conflict resolution strategies for offline-first data sync. Learned to heavily optimize PostgreSQL queries for large dataset reporting. Implemented advanced JWT-based RBAC that dynamically updates permissions on the client.",
    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
      backend: ["NestJS", "JWT Auth", "RBAC", "WebSockets"],
      database: ["PostgreSQL", "Prisma", "RxDB (Offline)"],
      devops: ["Docker", "Nginx", "GitHub Actions", "Ubuntu Server"]
    },
    metrics: [
      { label: "Modules", value: "20+" },
      { label: "API Endpoints", value: "50+" },
      { label: "Database Tables", value: "30+" },
      { label: "User Roles", value: "5+" },
    ],
    process: [
      "Analysis & Requirements Gathering",
      "Architecture & ERD Design",
      "Backend API & WebSockets",
      "Frontend Offline-First Setup",
      "RBAC & Security Implementation",
      "Dockerization & Deployment"
    ],
    heroImage: "/saqumart-hero.png",
    screenshots: [
      { src: "/saqumart-dashboard.png", label: "Admin Dashboard" },
      { src: "/saqumart-master.png", label: "Master Data Management" },
    ],
    github: "https://github.com/mildanboyy-ops",
    live: "#"
  },
  // We can leave the others simplified for now or map them to the same structure
  "fintech-dashboard": {
    title: "FinTech Dashboard",
    category: "Frontend",
    description: "High-performance financial analytics dashboard with complex data visualization.",
    problem: "Financial data is complex and overwhelming.",
    solution: "Developed a blazing-fast React dashboard with WebSocket-based real-time data feeds.",
    architecture: "React SPA communicating with an Express Node.js backend. Websockets push live price updates to the client. Redis is used for caching frequent market data queries.",
    databaseDesign: "MongoDB collections for User Profiles, Watchlists, and Portfolio. Redis for tick data.",
    lessonsLearned: "Learned memory management in React when rendering thousands of data points on Canvas.",
    techStack: {
      frontend: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
      backend: ["Node.js", "Express", "WebSocket"],
      database: ["MongoDB", "Redis Cache"],
      devops: ["Vercel", "GitHub Actions"]
    },
    metrics: [
      { label: "Load Time", value: "<1s" },
      { label: "Data Points", value: "100K+" },
      { label: "Charts", value: "15+" },
      { label: "Real-time", value: "WebSocket" },
    ],
    process: ["Research", "Component Architecture", "Chart Integration", "Data Pipeline", "Optimization"],
    heroImage: "/fintech-dashboard.png",
    screenshots: [],
    github: "https://github.com/mildanboyy-ops",
    live: "#"
  },
  "ecommerce-microservices": {
    title: "E-Commerce Microservices",
    category: "Backend",
    description: "Scalable microservices architecture for a massive e-commerce platform.",
    problem: "Monolithic backends become bottlenecks at scale.",
    solution: "Designed a distributed microservices architecture with independent services.",
    architecture: "API Gateway routing requests to Order, Product, and User services. Services communicate asynchronously via RabbitMQ.",
    databaseDesign: "Polyglot persistence: MongoDB for Products, PostgreSQL for Orders, Redis for Cart.",
    lessonsLearned: "Mastered distributed tracing and saga pattern for distributed transactions.",
    techStack: {
      frontend: ["React Admin", "TypeScript"],
      backend: ["Node.js", "Express", "RabbitMQ", "gRPC"],
      database: ["MongoDB", "Redis", "PostgreSQL"],
      devops: ["Docker Swarm", "Nginx", "Prometheus"]
    },
    metrics: [
      { label: "Services", value: "12+" },
      { label: "API Calls", value: "14K/min" },
      { label: "Containers", value: "140+" },
      { label: "Uptime", value: "99.9%" },
    ],
    process: ["Domain-Driven Design", "Service Boundaries", "API Gateway", "Message Queue", "Container Orchestration"],
    heroImage: "/ecommerce-microservices.png",
    screenshots: [],
    github: "https://github.com/mildanboyy-ops",
    live: "#"
  }
}

export default function ProjectCaseStudy() {
  const { slug } = useParams()
  const projectSlug = typeof slug === "string" ? slug : ""
  const project = PROJECTS_DATA[projectSlug]

  if (!project) {
    return (
      <main className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <h1 className="text-4xl font-bold">Project Not Found</h1>
          <p className="text-muted-foreground">The project you're looking for doesn't exist.</p>
          <Button render={<Link href="/#projects" />}>Back to Projects</Button>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="container mx-auto px-4 md:px-8 pt-32 pb-24 flex-1">
        <Button variant="ghost" className="mb-8 gap-2 hover:bg-primary/10 hover:text-primary transition-colors" render={<Link href="/#projects" />}>
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <Badge variant="default" className="text-sm px-3 py-1">{project.category}</Badge>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="gap-2 rounded-md" render={<Link href={project.github} target="_blank" />}>
                <FaGithub className="w-4 h-4" /> Repository
              </Button>
              <Button size="sm" className="gap-2 rounded-md" render={<Link href={project.live} target="_blank" />}>
                <ExternalLink className="w-4 h-4" /> Live Demo
              </Button>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">{project.title}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mb-12 leading-relaxed">
            {project.description}
          </p>

          {/* Hero Image */}
          <div className="relative w-full aspect-video md:aspect-[21/9] rounded-2xl border border-border overflow-hidden mb-16 shadow-2xl group bg-muted/20 flex items-center justify-center">
            {project.heroImage ? (
              <Image
                src={project.heroImage}
                alt={`${project.title} Hero`}
                fill
                sizes="100vw"
                className="object-cover object-top"
                priority
              />
            ) : (
              <p className="text-muted-foreground">Image Placeholder</p>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {project.metrics.map((metric: any, i: number) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="bg-card border-border/30 text-center hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-1">{metric.value}</div>
                    <div className="text-sm text-muted-foreground font-medium">{metric.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Case Study Content */}
          <div className="space-y-16 max-w-4xl">
            {/* Background & Problem */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">01</span>
                Business Problem
              </h2>
              <div className="pl-13 text-muted-foreground leading-relaxed text-lg">
                {project.problem}
              </div>
            </section>

            {/* Solution */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">02</span>
                Solution Overview
              </h2>
              <div className="pl-13 text-muted-foreground leading-relaxed text-lg">
                {project.solution}
              </div>
            </section>

            {/* System Architecture */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">03</span>
                System Architecture
              </h2>
              <div className="pl-13 text-muted-foreground leading-relaxed mb-8">
                {project.architecture}
              </div>
              
              {/* Architecture Interactive Diagram (Mock) */}
              <div className="pl-13">
                <Card className="bg-card border-border/30 p-8 overflow-hidden relative">
                  <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />
                  <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col items-center gap-2 p-4 bg-muted/50 rounded-xl border border-border/50 hover:border-primary/50 transition-colors w-32">
                      <SiNextdotjs className="w-8 h-8 text-white" />
                      <span className="text-xs font-semibold">Frontend Client</span>
                    </div>
                    <div className="hidden md:flex h-px bg-border/50 flex-1 relative">
                       <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-border/50 rotate-45" />
                    </div>
                    <div className="flex flex-col items-center gap-2 p-4 bg-muted/50 rounded-xl border border-border/50 hover:border-primary/50 transition-colors w-32 z-10">
                      <SiNestjs className="w-8 h-8 text-red-500" />
                      <span className="text-xs font-semibold">NestJS API</span>
                    </div>
                    <div className="hidden md:flex h-px bg-border/50 flex-1 relative">
                       <div className="absolute right-0 -top-1.5 w-3 h-3 border-t-2 border-r-2 border-border/50 rotate-45" />
                    </div>
                    <div className="flex flex-col items-center gap-2 p-4 bg-muted/50 rounded-xl border border-border/50 hover:border-primary/50 transition-colors w-32">
                      <SiPostgresql className="w-8 h-8 text-blue-400" />
                      <span className="text-xs font-semibold">PostgreSQL</span>
                    </div>
                  </div>
                </Card>
              </div>
            </section>

            {/* Database & ERD */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">04</span>
                Database Design (ERD)
              </h2>
              <div className="pl-13 text-muted-foreground leading-relaxed mb-6">
                {project.databaseDesign}
              </div>
              <div className="pl-13">
                <div className="w-full aspect-[16/6] bg-muted/20 border border-border/30 rounded-xl flex items-center justify-center text-muted-foreground">
                  <Database className="w-8 h-8 mr-3 opacity-50" />
                  <span className="opacity-50">Interactive ERD Diagram (Placeholder)</span>
                </div>
              </div>
            </section>

            {/* Tech Stack Matrix */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">05</span>
                Detailed Tech Stack
              </h2>
              <div className="pl-13 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-card border-border/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2"><LayoutDashboard className="w-4 h-4 text-blue-500" /> Frontend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {project.techStack.frontend.map((t: string) => <li key={t} className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {t}</li>)}
                    </ul>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2"><Activity className="w-4 h-4 text-green-500" /> Backend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {project.techStack.backend.map((t: string) => <li key={t} className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {t}</li>)}
                    </ul>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2"><Database className="w-4 h-4 text-orange-500" /> Database</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {project.techStack.database.map((t: string) => <li key={t} className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {t}</li>)}
                    </ul>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border/30">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2"><Layers className="w-4 h-4 text-purple-500" /> DevOps</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {project.techStack.devops.map((t: string) => <li key={t} className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {t}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Results / Lessons Learned */}
            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">06</span>
                Lessons Learned
              </h2>
              <div className="pl-13 text-muted-foreground leading-relaxed text-lg">
                {project.lessonsLearned}
              </div>
            </section>
          </div>

          {/* Screenshots Gallery */}
          {project.screenshots && project.screenshots.length > 0 && (
            <section className="mt-24 border-t border-border/30 pt-16">
              <h2 className="text-3xl font-bold mb-8 text-center">Project Screenshots</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {project.screenshots.map((screenshot: any, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative w-full aspect-video rounded-xl overflow-hidden border border-border/30 group shadow-lg"
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.label}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                      <span className="text-foreground font-semibold text-lg bg-background/60 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                        {screenshot.label}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

        </motion.div>
      </div>
      
      <Footer />
    </main>
  )
}
