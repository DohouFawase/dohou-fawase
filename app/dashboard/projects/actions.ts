"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

// 1. CREATE
export async function createProjectAction(formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const title_en = ((formData.get("title_en") as string) || "").trim() || null;
  const description = formData.get("description") as string;
  const description_en = ((formData.get("description_en") as string) || "").trim() || null;
  const architecture = ((formData.get("architecture") as string) || "").trim() || null;
  const performance = ((formData.get("performance") as string) || "").trim() || null;
  const technical_choices = ((formData.get("technical_choices") as string) || "").trim() || null;
  const results = ((formData.get("results") as string) || "").trim() || null;
  const context = ((formData.get("context") as string) || "").trim() || null;
  const use_cases = ((formData.get("use_cases") as string) || "").trim() || null;
  const key_features = ((formData.get("key_features") as string) || "").trim() || null;
  const contribution = ((formData.get("contribution") as string) || "").trim() || null;
  const challenges = ((formData.get("challenges") as string) || "").trim() || null;
  const image_url = formData.get("image_url") as string;
  const project_url = formData.get("project_url") as string;
  const github_url = formData.get("github_url") as string;
  const featured = formData.get("featured") === "on";

  const rawStack = formData.get("stack") as string;
  const stack = rawStack
    ? rawStack.split(",").map((item) => item.trim()).filter(Boolean)
    : [];

  const { error } = await supabase.from("projects").insert({
    title,
    title_en,
    description,
    description_en,
    architecture,
    performance,
    technical_choices,
    results,
    context,
    use_cases,
    key_features,
    contribution,
    challenges,
    image_url,
    project_url,
    github_url,
    featured,
    stack,
  });

  if (error) {
    throw new Error(`Erreur lors de la création : ${error.message}`);
  }

  revalidatePath("/admin/projects");
  revalidatePath("/admin/dashboard");
}

// 2. UPDATE
export async function updateProjectAction(id: string, formData: FormData) {
  const supabase = await createClient();

  const title = formData.get("title") as string;
  const title_en = ((formData.get("title_en") as string) || "").trim() || null;
  const description = formData.get("description") as string;
  const description_en = ((formData.get("description_en") as string) || "").trim() || null;
  const architecture = ((formData.get("architecture") as string) || "").trim() || null;
  const performance = ((formData.get("performance") as string) || "").trim() || null;
  const technical_choices = ((formData.get("technical_choices") as string) || "").trim() || null;
  const results = ((formData.get("results") as string) || "").trim() || null;
  const context = ((formData.get("context") as string) || "").trim() || null;
  const use_cases = ((formData.get("use_cases") as string) || "").trim() || null;
  const key_features = ((formData.get("key_features") as string) || "").trim() || null;
  const contribution = ((formData.get("contribution") as string) || "").trim() || null;
  const challenges = ((formData.get("challenges") as string) || "").trim() || null;
  const image_url = formData.get("image_url") as string;
  const project_url = formData.get("project_url") as string;
  const github_url = formData.get("github_url") as string;
  const featured = formData.get("featured") === "on";

  const rawStack = formData.get("stack") as string;
  const stack = rawStack
    ? rawStack.split(",").map((item) => item.trim()).filter(Boolean)
    : [];

  const { error } = await supabase
    .from("projects")
    .update({
      title,
      title_en,
      description,
      description_en,
      architecture,
      performance,
      technical_choices,
      results,
      context,
      use_cases,
      key_features,
      contribution,
      challenges,
      image_url,
      project_url,
      github_url,
      featured,
      stack,
    })
    .eq("id", id);

  if (error) {
    throw new Error(`Erreur lors de la mise à jour : ${error.message}`);
  }

  revalidatePath("/admin/projects");
  revalidatePath("/admin/dashboard");
}

// 3. DELETE
export async function deleteProjectAction(projectId: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId);

  if (error) {
    throw new Error(`Erreur lors de la suppression : ${error.message}`);
  }

  revalidatePath("/admin/projects");
  revalidatePath("/admin/dashboard");
}
