
import { Button } from "../ui/button";
import Link from "next/link";

export function Cta() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline text-foreground">
            Start Building with Your Crew Today
          </h2>
          <p className="mt-4 text-lg leading-8 max-w-2xl mx-auto text-muted-foreground">
            Ready to stop learning in isolation? Join a cohort and start building your future, together.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button size="lg" asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#">Join a Cohort</Link>
            </Button>
          </div>
      </div>
    </section>
  );
}
