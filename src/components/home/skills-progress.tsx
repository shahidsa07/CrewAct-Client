
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const skills = [
  { name: 'React', level: 75 },
  { name: 'Node.js', level: 60 },
  { name: 'TypeScript', level: 80 },
  { name: 'Agile Methodologies', level: 90 },
  { name: 'Team Collaboration', level: 85 },
];

export function SkillsProgress() {
  return (
    <section id="progress" className="py-20 md:py-32 bg-secondary/50">
      <div className="container grid gap-12 md:grid-cols-2 items-center">
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Track Your Growth
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Our platform provides detailed analytics on your skills development. Watch your expertise grow as you complete projects and tasks, giving you tangible proof of your abilities for future employers.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Your Current Skills</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-base font-medium text-foreground">{skill.name}</span>
                  <span className="text-sm font-medium text-muted-foreground">{skill.level}%</span>
                </div>
                <Progress value={skill.level} aria-label={`${skill.name} progress`} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
