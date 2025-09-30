
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProjectList } from "@/components/projects/project-list";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { ImagePlaceholder } from "@/lib/placeholder-images";


async function getProjects(): Promise<ImagePlaceholder[]> {
    // In a real app, you would fetch from an API endpoint like /api/projects
    // For now, we are returning the static data.
    // When the API is ready, you can replace this with a fetch call.
    try {
        // Replace with your actual API endpoint
        // const res = await fetch('http://your-api-url/api/projects');
        // if (!res.ok) {
        //     // Fallback to mock data if API fails
        //     return PlaceHolderImages;
        // }
        // const projects = await res.json();
        // return projects;
        
        // Simulating API call by returning mock data
        return Promise.resolve(PlaceHolderImages);
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        return PlaceHolderImages; // Fallback to mock data
    }
}


export default async function ProjectsPage() {
  const projects = await getProjects();
  const technologies = [...new Set(projects.flatMap(p => p.stack))];
  const levels = [...new Set(projects.map(p => p.level))];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-[#F5F5F5]">
        <div className="container py-12 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-headline">
              Explore Projects
            </h1>
            <p className="mt-4 text-lg leading-8 text-primary">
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

