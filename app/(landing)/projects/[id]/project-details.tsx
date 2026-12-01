"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Layers3, Link2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageProvider";

type Project = {
  id: string;
  title: string;
  title_en?: string | null;
  description?: string | null;
  description_en?: string | null;
  image_url?: string | null;
  project_url?: string | null;
  github_url?: string | null;
  stack?: string[] | string | null;
  architecture?: string | null;
  performance?: string | null;
  technical_choices?: string | null;
  results?: string | null;
  context?: string | null;
  use_cases?: string | null;
  key_features?: string | null;
  contribution?: string | null;
  challenges?: string | null;
};

function parseStack(stack: Project["stack"]): string[] {
  if (Array.isArray(stack)) return stack;
  if (!stack) return [];
  try {
    const parsed: unknown = JSON.parse(stack);
    if (Array.isArray(parsed)) return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    // Older projects may store the stack as a comma-separated string.
  }
  return stack.split(",").map((item) => item.trim()).filter(Boolean);
}

export default function ProjectDetails({ project }: { project: Project }) {
  const { language } = useLanguage();
  const en = language === "en";
  const title = en ? project.title_en?.trim() || project.title : project.title;
  const description = en ? project.description_en?.trim() || project.description : project.description;
  const stack = parseStack(project.stack);
  const sections = [
    { title: en ? "Context and needs" : "Contexte et besoin", content: project.context, number: "01" },
    { title: en ? "Use cases" : "Cas d’utilisation", content: project.use_cases, number: "02" },
    { title: en ? "Key features" : "Fonctionnalités clés", content: project.key_features, number: "03" },
    { title: en ? "Architecture" : "Architecture", content: project.architecture, number: "04" },
    { title: en ? "Performance" : "Performances", content: project.performance, number: "05" },
    { title: en ? "Technical choices" : "Choix techniques", content: project.technical_choices, number: "06" },
    { title: en ? "My contribution" : "Ma contribution", content: project.contribution, number: "07" },
    { title: en ? "Challenges and solutions" : "Défis rencontrés et solutions", content: project.challenges, number: "08" },
    { title: en ? "Results" : "Résultats", content: project.results, number: "09" },
  ];

  return (
    <main className="min-h-[70vh] bg-white text-black">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-10 lg:px-16">
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-black/55 transition hover:text-orange-700">
          <ArrowLeft className="h-4 w-4" /> {en ? "All projects" : "Tous les projets"}
        </Link>

        <header className="mt-10 max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-700">{en ? "Project case study" : "Étude de projet"}</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl">{title}</h1>
          {description && <p className="mt-5 max-w-2xl whitespace-pre-line text-base leading-relaxed text-black/60 sm:text-lg">{description}</p>}
          <div className="mt-7 flex flex-wrap gap-3">
            {project.project_url && <a href={project.project_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-xs font-semibold text-white transition hover:bg-orange-700">{en ? "Open the project" : "Voir le projet"}<ArrowUpRight className="h-4 w-4" /></a>}
            {project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-xs font-semibold transition hover:border-orange-600 hover:text-orange-700"><Link2 className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" /></a>}
          </div>
        </header>

        {project.image_url && <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-black/10 bg-stone-100"><img src={project.image_url} alt={title} className="max-h-[620px] w-full object-cover" /></div>}

        <section className="mt-14" aria-labelledby="stack-heading">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-orange-50 text-orange-700"><Layers3 className="h-5 w-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/40">{en ? "Technologies" : "Technologies"}</p><h2 id="stack-heading" className="text-xl font-bold">{en ? "Complete technology stack" : "Stack technique complet"}</h2></div></div>
          {stack.length ? <div className="mt-5 flex flex-wrap gap-2.5">{stack.map((tech, index) => <span key={`${tech}-${index}`} className="rounded-full border border-black/10 bg-[#f7f6f3] px-4 py-2 text-sm font-medium text-black/70">{tech}</span>)}</div> : <p className="mt-4 text-sm text-black/45">{en ? "No technologies have been added yet." : "Aucune technologie n’a encore été renseignée."}</p>}
        </section>

        <section className="mt-16 border-t border-black/10 pt-10" aria-labelledby="details-heading">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-700">{en ? "Under the hood" : "Conception et réalisation"}</p>
          <h2 id="details-heading" className="mt-2 text-3xl font-extrabold tracking-tight">{en ? "How the project was built" : "Comment le projet est construit"}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {sections.map((section) => <article key={section.number} className="min-h-48 rounded-2xl border border-black/10 bg-[#fbfaf8] p-6 sm:p-7"><p className="text-[10px] font-bold tracking-[0.16em] text-orange-700">{section.number}</p><h3 className="mt-3 text-lg font-bold">{section.title}</h3><p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-black/60">{section.content?.trim() || (en ? "Details coming soon." : "Détails à venir.")}</p></article>)}
          </div>
        </section>
      </div>
    </main>
  );
}
