import { notFound } from "next/navigation";
import {
  ALL_PROJECTS,
  getProjectBySlug,
  getRelatedProjects,
} from "@/data/projects";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found | Vishakha" };
  }

  return {
    title: `${project.title} | Vishakha`,
    description: project.summary,
  };
}

export default async function SingleProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project.category, project.slug);

  return (
    <main className="bg-midnight text-warm-white">
      <ProjectCaseStudy project={project} relatedProjects={relatedProjects} />
      
    </main>
  );
}