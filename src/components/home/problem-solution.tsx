
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Users, FileCode, Handshake, Repeat, UserX, Award, ShieldOff, GanttChart, ListChecks, Laptop } from "lucide-react";

const problems = [
  {
    icon: <Repeat className="h-8 w-8 text-primary" />,
    title: "Tutorial Hell",
    description: "Endless tutorials without practical application leave you stuck in a loop.",
  },
  {
    icon: <UserX className="h-8 w-8 text-primary" />,
    title: "No Teamwork",
    description: "Learning alone misses the crucial skill of collaborating with others.",
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: "Certificates Without Credibility",
    description: "Generic certificates lack the real-world validation recruiters seek.",
  },
  {
    icon: <ShieldOff className="h-8 w-8 text-primary" />,
    title: "No Recruiter Trust",
    description: "Lack of practical experience makes it hard to gain recruiter confidence.",
  },
];

const solutions = [
  {
    icon: <Laptop className="h-6 w-6 text-primary-foreground" />,
    title: "Real Projects",
    description: "Work on projects that mirror real-world challenges.",
  },
  {
    icon: <Users className="h-6 w-6 text-primary-foreground" />,
    title: "Cohort-Based Learning",
    description: "Learn alongside peers, fostering collaboration and support.",
  },
  {
    icon: <GanttChart className="h-6 w-6 text-primary-foreground" />,
    title: "Weekly Standups",
    description: "Track progress, share insights, and stay aligned.",
  },
  {
    icon: <ListChecks className="h-6 w-6 text-primary-foreground" />,
    title: "Build + Learn Tasks",
    description: "Reinforce concepts through practical application.",
  },
  {
    icon: <CheckCircle2 className="h-6 w-6 text-primary-foreground" />,
    title: "Skill Validation",
    description: "Earn credible recognition through project completion.",
  },
  {
    icon: <Handshake className="h-6 w-6 text-primary-foreground" />,
    title: "Hiring Partner Connections",
    description: "Connect with companies actively seeking your skills.",
  },
]

export function ProblemSolution() {
  return (
    <section>
        {/* Problems */}
        <div className="py-20 md:py-32" style={{ backgroundColor: '#0F1D24' }}>
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
                    The Problem
                </h2>
                <p className="mt-4 text-lg leading-8 text-muted-foreground">
                    Traditional learning methods fall short in today's fast-paced world.
                </p>
            </div>
            <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {problems.map((problem) => (
                    <Card key={problem.title} className="bg-secondary/30 text-center p-6 rounded-xl border-border/50">
                        <CardContent className="flex flex-col items-center justify-center gap-4">
                           <div className="p-4 bg-secondary/50 rounded-lg">
                             {problem.icon}
                           </div>
                            <h3 className="text-xl font-bold">{problem.title}</h3>
                            <p className="text-muted-foreground">{problem.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </div>
        </div>

        {/* Solutions */}
        <div className="py-20 md:py-32 bg-[#F5F5F5]">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-headline">
                    The Solution
                </h2>
                <p className="mt-4 text-lg leading-8 text-primary">
                    A platform built for learning by doing.
                </p>
            </div>
             <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {solutions.map((solution) => (
                     <Card key={solution.title} className="bg-primary text-primary-foreground p-6">
                        <div className="flex items-start gap-4">
                            {solution.icon}
                            <div>
                                <h3 className="text-lg font-semibold">{solution.title}</h3>
                                <p className="text-primary-foreground/80 mt-1">{solution.description}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
          </div>
        </div>
    </section>
  );
}
