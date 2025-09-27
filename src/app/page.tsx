
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { ProjectShowcase } from "@/components/home/project-showcase";
import { FeatureHighlights } from "@/components/home/feature-highlights";
import { CodeReviewSim } from "@/components/home/code-review-sim";
import { MentorHelpDesk } from "@/components/home/mentor-help-desk";
import { SkillsProgress } from "@/components/home/skills-progress";
import { Cta } from "@/components/home/cta";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProjectShowcase />
        <FeatureHighlights />
        <SkillsProgress />
        <CodeReviewSim />
        <MentorHelpDesk />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
