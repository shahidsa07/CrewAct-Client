import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="container grid lg:grid-cols-2 gap-12 items-center py-20 md:py-32">
      <div className="flex flex-col items-start text-left">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Learn by Building. <br />
          <span className="text-primary">Grow by Collaborating.</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Join real-world projects, collaborate with a team, and prove
          your skills with live validation.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button size="lg">
            Join the Next Cohort
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/projects">Explore Projects</Link>
          </Button>
        </div>
      </div>
       <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-secondary/50 p-8 flex items-center justify-center">
            <Image 
                src="https://picsum.photos/seed/hero-image/800/450"
                alt="placeholder"
                width={800}
                height={450}
                className="rounded-md"
                data-ai-hint="abstract illustration"
            />
        </div>
    </section>
  );
}
