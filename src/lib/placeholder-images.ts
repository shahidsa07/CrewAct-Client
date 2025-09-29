import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  title: string;
  stack: string[];
  description: string;
  imageUrl: string;
  imageHint: string;
  level: string;
};

// This type is based on the GET /api/projects/{projectId} endpoint
export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  level: string;
  status: string;
  durationWeeks: number;
  timeCommitment: string;
  techStack: string[];
  teamComposition: {
    role: string;
    count: number;
    curriculumIds: string[];
  }[];
  curriculums: {
    id: string;
    name: string;
    description: string;
    tabs: any[]; // You might want to define a more specific type for tabs
  }[];
}

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
