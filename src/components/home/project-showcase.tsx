
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function ProjectShowcase() {
  const projects = PlaceHolderImages.filter(p => p.id.startsWith("project-"));
  
  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary/50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Beginner-Friendly Projects
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Start with our beginner projects to build a solid foundation. Each
            project is designed to teach you a specific tech stack.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {projects.map((project) => (
              <Card key={project.title} className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
                <CardHeader>
                   <div className="relative h-48 w-full overflow-hidden rounded-lg">
                     <Image
                       src={project.imageUrl}
                       alt={project.description}
                       fill
                       className="object-cover"
                       data-ai-hint={project.imageHint}
                     />
                   </div>
                  <CardTitle className="pt-4">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  <CardDescription className="flex-grow">{project.description}</CardDescription>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
