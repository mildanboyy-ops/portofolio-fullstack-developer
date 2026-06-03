import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { TechRadarSection } from "@/components/sections/tech-radar"
import { ProjectsSection } from "@/components/sections/projects"
import { WhyHireMeSection } from "@/components/sections/why-hire-me"
import { ServicesSection } from "@/components/sections/services"
import { TimelineSection } from "@/components/sections/timeline"
import { AchievementsSection } from "@/components/sections/achievements"
import { GithubSection } from "@/components/sections/github"
import { RoadmapSection } from "@/components/sections/roadmap"
import { FaqSection } from "@/components/sections/faq"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <TechRadarSection />
      <WhyHireMeSection />
      <ProjectsSection />
      <ServicesSection />
      <TimelineSection />
      <AchievementsSection />
      <GithubSection />
      <RoadmapSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
