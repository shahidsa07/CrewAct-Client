
import { ClipboardCheck, GitPullRequest, Users, Trophy } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: <ClipboardCheck className="h-8 w-8 text-accent" />,
    title: 'Agile Sprint Simulation',
    description: 'Learn agile methodologies by working in sprints, managing tasks, and collaborating with a team to deliver features.',
  },
  {
    icon: <GitPullRequest className="h-8 w-8 text-accent" />,
    title: 'Peer Code Reviews',
    description: 'Experience a professional code review workflow. Submit pull requests, receive feedback, and learn to write clean code.',
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: 'Team Collaboration',
    description: 'Work in a team of 6-8 members, guided by a mentor. Learn to communicate effectively and resolve conflicts.',
  },
  {
    icon: <Trophy className="h-8 w-8 text-accent" />,
    title: 'Gamified Learning',
    description: 'Earn points and badges for your achievements. Compete on leaderboards and stay motivated throughout your learning journey.',
  },
];

export function FeatureHighlights() {
  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            A Real-World Learning Environment
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            We simulate a professional software development environment to prepare you for the industry.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-accent/20">
                  {feature.icon}
                </div>
                <CardTitle className="mt-4">{feature.title}</CardTitle>
                <CardDescription className="mt-2">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
