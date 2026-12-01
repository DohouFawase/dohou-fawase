import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import ProjectDetails from "./project-details";

type Props = { params: Promise<{ id: string }> };

async function getProject(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Unable to load project: ${error.message}`);
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) return { title: "Projet introuvable" };
  return {
    title: `${project.title} | Dohou Fawase`,
    description: project.description || `Découvrir les détails du projet ${project.title}.`,
    openGraph: {
      title: `${project.title} | Dohou Fawase`,
      description: project.description || `Détails du projet ${project.title}.`,
      images: project.image_url ? [project.image_url] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();
  return <ProjectDetails project={project} />;
}
