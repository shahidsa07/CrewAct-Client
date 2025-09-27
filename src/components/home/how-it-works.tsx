
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    step: 1,
    title: "Pick a Project",
    description: "Choose from a list of guided real-world projects with complete tech stacks.",
  },
  {
    step: 2,
    title: "Join the Team",
    description: "You're matched with other team members and mentors.",
  },
  {
    step: 3,
    title: "Work with weekly Standups",
    description: "Follow real sprint workflows with live mentor check-ins.",
  },
  {
    step: 4,
    title: "Finish with a Live Skill Interview",
    description: "Get certified after a project review - a certificate that isn't just a formality.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            How It Works
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {steps.map((step) => (
            <Card key={step.step} className="text-center border-none shadow-none bg-transparent">
              <CardHeader className="items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-muted text-2xl font-bold text-foreground">
                  {step.step}
                </div>
                <CardTitle className="mt-4">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
