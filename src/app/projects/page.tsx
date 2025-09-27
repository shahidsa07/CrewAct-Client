import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProjectList } from "@/components/projects/project-list";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function ProjectsPage() {
  const projects = PlaceHolderImages;
  const technologies = [...new Set(projects.flatMap(p => p.stack))];
  const levels = [...new Set(projects.map(p => p.level))];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-12 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              Explore Projects
            </h1>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Find the perfect project to build your skills and portfolio.
            </p>
          </div>

          <ProjectList projects={projects} technologies={technologies} levels={levels} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
