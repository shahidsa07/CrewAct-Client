
import { Button } from "../ui/button";

export function Cta() {
  return (
    <section className="py-20 md:py-32">
      <div className="container text-center">
        <div className="bg-primary/90 text-primary-foreground p-10 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Ready to Leap into Your Tech Career?
          </h2>
          <p className="mt-4 text-lg leading-8 max-w-2xl mx-auto">
            Join a community of builders, learners, and mentors. Start your first project today and build the portfolio that gets you hired.
          </p>
          <div className="mt-10">
            <Button
              size="lg"
              variant="secondary"
              className="bg-background text-foreground hover:bg-background/90"
            >
              Start Your Free Trial
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
