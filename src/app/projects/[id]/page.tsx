import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/lib/placeholder-images";
import { getSession } from "@/lib/session";
import Link from "next/link";

async function getProject(id: string): Promise<Project | null> {
  // In a real app, you would fetch from an API
  // For now, we'll simulate a fetch with a delay and use mock data
  // that matches the API response structure.
  
  // This is a mock implementation. Replace with actual API call.
  const projects: Project[] = [
    {
      "id": "project-1",
      "title": "Full-Stack E-commerce Platform",
      "description": "Build a complete e-commerce site from scratch, with product listings, a shopping cart, and secure payments.",
      "longDescription": "In this comprehensive project, you will build a complete e-commerce platform from the ground up. You will learn how to handle product listings, manage a shopping cart, and integrate a secure payment gateway using Stripe. This project will give you hands-on experience with full-stack development, from the front-end user interface to the back-end server logic.",
      "imageUrl": "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx3ZWIlMjBkZXZlbG9wbWVudHxlbnwwfHx8fDE3NTg5NDc0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "level": "Intermediate",
      "status": "recruiting",
      "durationWeeks": 8,
      "timeCommitment": "10-12 hrs/week",
      "techStack": ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
      "teamComposition": [
        { "role": "Frontend Developer", "count": 2, "curriculumIds": [] },
        { "role": "Backend Developer", "count": 2, "curriculumIds": [] },
        { "role": "UI/UX Designer", "count": 1, "curriculumIds": [] },
        { "role": "Project Manager", "count": 1, "curriculumIds": [] }
      ],
      "curriculums": []
    }
  ];
  
  const project = projects.find(p => p.id === id);
  if (project) return project;

  try {
    // Replace with your actual API base URL
    const res = await fetch(`http://your-api-url/api/projects/${id}`);
    if (!res.ok) {
      return null;
    }
    return res.json();
  } catch (error) {
    console.error("Failed to fetch project:", error);
    // Return mock data on fetch failure
    const mockProject = projects.find(p => p.id === 'project-1');
    if (mockProject) {
        return {...mockProject, id: id };
    }
    return null;
  }
}

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await getProject(params.id);
  const session = await getSession();

  if (!project) {
    notFound();
  }

  const applicationSteps = [
    {
      step: "01",
      title: "Submit application",
      description: "We follow an application process to carefully curate our learning community.",
    },
    {
      step: "02",
      title: "Get selected",
      description: "Upon confirmation of your acceptance, make the necessary payment to secure your spot.",
    },
    {
      step: "03",
      title: "Start your journey",
      description: "Congratulations, you're in! It's time to embark on your journey.",
    },
  ]

  const applyUrl = session ? `/apply/${project.id}` : '/login';

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-20">
        <div className="container">
          {/* Header Section */}
          <Card className="mb-12 p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-2">Hey there, you're applying for</p>
                <h1 className="text-3xl md:text-4xl font-bold font-headline">{project.title}</h1>
              </div>
              <div className="flex gap-8 mt-6 md:mt-0">
                <div>
                  <p className="text-sm text-muted-foreground">Program duration</p>
                  <p className="text-xl font-semibold">{project.durationWeeks} weeks</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Time commitment</p>
                  <p className="text-xl font-semibold">{project.timeCommitment}</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-12">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src={project.imageUrl}
                  alt={project.description}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 font-headline">About the Project</h2>
                <p className="text-muted-foreground leading-relaxed">{project.longDescription || project.description}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 font-headline">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4 font-headline">Team Composition</h2>
                <Card>
                  <CardContent className="p-6 grid grid-cols-2 md:grid-cols-3 gap-6">
                    {project.teamComposition.map(member => (
                      <div key={member.role} className="flex items-center gap-3">
                        <Users className="h-6 w-6 text-primary" />
                        <div>
                          <p className="font-semibold">{member.role}</p>
                          <p className="text-sm text-muted-foreground">{member.count} Member(s)</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <div>
                 <h2 className="text-2xl font-bold mb-4 font-headline">How to Apply</h2>
                 <div className="relative">
                    {applicationSteps.map((step, index) => (
                      <div key={step.step} className="flex gap-6 pb-10">
                         {index < applicationSteps.length -1 && <div className="absolute left-5 top-5 h-full w-px bg-border -translate-x-1/2"></div>}
                        <div className="relative z-10">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold ${index === 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                            {step.step}
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{step.title}</h3>
                          <p className="text-muted-foreground mt-1">{step.description}</p>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-1">
              <Card className="bg-secondary/50 p-8 text-center sticky top-28">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-primary/20 text-primary mb-6">
                    <Search className="h-8 w-8" />
                  </div>
                <h3 className="text-xl font-bold">We evaluate each application carefully</h3>
                <p className="text-muted-foreground mt-2 mb-6">Please provide your best answers to these questions so we can decide if this program is suitable for you.</p>
                <Button size="lg" className="w-full" asChild>
                  <Link href={applyUrl}>
                    Start Application <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
