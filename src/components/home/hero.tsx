import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="container flex flex-col items-center py-20 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Learn by Building. Ship Real Projects.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Project Leap is where you learn software development and AI skills
          through project-based, team-driven, mentor-guided learning. Stop
          doing tutorials, start building your portfolio.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Start Your Free Trial <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/projects">Explore Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
