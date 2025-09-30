
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Cta } from "@/components/home/cta";
import { HowItWorks } from "@/components/home/how-it-works";
import { WhoItsFor } from "@/components/home/who-its-for";
import { PainPoints } from "@/components/home/pain-points";
import { ProblemSolution } from "@/components/home/problem-solution";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <PainPoints />
      </main>
      <Footer />
    </div>
  );
}
