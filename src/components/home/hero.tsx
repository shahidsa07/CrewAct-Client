import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="bg-secondary/20">
      <div className="container grid lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
        <div className="flex flex-col items-start text-left">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Learn by Building. <br />
            Grow by Collaborating.
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Join real-world projects, collaborate with a team, and prove
            your skills with live validation.
          </p>
          <div className="mt-10 flex items-center justify-start gap-x-6">
            <Button size="lg">
              Join the Next Cohort
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/projects">Explore Projects</Link>
            </Button>
          </div>
        </div>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-white/10 p-4 flex items-center justify-center">
              <div className="w-full h-full bg-slate-200/80 rounded-md flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-50"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              </div>
          </div>
      </div>
    </section>
  );
}
