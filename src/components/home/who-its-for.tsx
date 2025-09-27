
import { User, Briefcase, FileText, X } from 'lucide-react';

const audiences = [
  {
    icon: <User className="h-8 w-8 text-foreground" />,
    title: "Students",
    description: "Build a resume that's not just coursework.",
  },
  {
    icon: <Briefcase className="h-8 w-8 text-foreground" />,
    title: "Career Switchers",
    description: "Gain experience before your first tech role.",
  },
  {
    icon: <FileText className="h-8 w-8 text-foreground" />,
    title: "Working Professionals",
    description: "Switch stacks or level up your dev skills.",
  },
  {
    icon: <X className="h-8 w-8 text-foreground" />,
    title: "Stuck Learners",
    description: "Break tutorial hell and ship real software.",
  },
];

export function WhoItsFor() {
  return (
    <section id="who-its-for" className="py-20 md:py-32 bg-secondary/50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Who it's For
          </h2>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {audiences.map((audience) => (
            <div key={audience.title} className="text-center p-6 border rounded-lg bg-card">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg border">
                    {audience.icon}
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-7 text-foreground">
                    {audience.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-muted-foreground">
                    {audience.description}
                </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
