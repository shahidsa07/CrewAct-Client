
"use client";

import { useState, useMemo } from 'react';
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { Search } from "lucide-react";
import Link from 'next/link';

type ProjectListProps = {
  projects: ImagePlaceholder[];
  technologies: string[];
  levels: string[];
};

export function ProjectList({ projects, technologies, levels }: ProjectListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTech, setSelectedTech] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTech = selectedTech === 'all' || project.stack.includes(selectedTech);
      const matchesLevel = selectedLevel === 'all' || project.level === selectedLevel;

      return matchesSearch && matchesTech && matchesLevel;
    });
  }, [projects, searchTerm, selectedTech, selectedLevel]);

  return (
    <div className="mt-16">
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="search"
            placeholder="Search projects..."
            className="pl-10 bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <Select value={selectedTech} onValueChange={setSelectedTech}>
            <SelectTrigger className="w-full md:w-[180px] bg-white">
              <SelectValue placeholder="Filter by technology" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Technologies</SelectItem>
              {technologies.map(tech => (
                <SelectItem key={tech} value={tech}>{tech}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedLevel} onValueChange={setSelectedLevel}>
            <SelectTrigger className="w-full md:w-[180px] bg-white">
              <SelectValue placeholder="Filter by level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              {levels.map(level => (
                <SelectItem key={level} value={level}>{level}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="block">
              <Card className="bg-white shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full text-gray-800 border-0">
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
                  <CardTitle className="pt-4 text-gray-900">{project.title}</CardTitle>
                  <Badge variant="outline" className="w-fit text-gray-600 border-gray-300">{project.level}</Badge>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  <CardDescription className="flex-grow text-gray-600">{project.description}</CardDescription>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-gray-100 text-gray-800 hover:bg-gray-200">{tech}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-gray-500">No projects found. Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
