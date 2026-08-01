import { sanityClient } from "./sanityClient";
import type { SanityImageSource } from "@sanity/image-url";

export type SanityProject = {
  _id: string;
  title: string;
  slug: string;
  category: "web" | "mobile" | "software" | "ai";
  summary: string;
  industry?: string;
  problem?: string;
  description: string;
  outcome?: string;
  stack: string[];
  status: string;
  confidential: boolean;
  featured: boolean;
  screenshot?: SanityImageSource;
  storeLink?: string;
};

const projectFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  category,
  summary,
  industry,
  problem,
  description,
  outcome,
  stack,
  status,
  confidential,
  featured,
  screenshot,
  storeLink
`;

export async function getProjects(): Promise<SanityProject[]> {
  return sanityClient.fetch(
    /* groq */ `*[_type == "project"] | order(featured desc, _createdAt desc){ ${projectFields} }`
  );
}

export async function getFeaturedProjects(limit = 3): Promise<SanityProject[]> {
  return sanityClient.fetch(
    /* groq */ `*[_type == "project" && featured == true] | order(_createdAt desc)[0...$limit]{ ${projectFields} }`,
    { limit }
  );
}

export async function getProjectBySlug(slug: string): Promise<SanityProject | null> {
  return sanityClient.fetch(
    /* groq */ `*[_type == "project" && slug.current == $slug][0]{ ${projectFields} }`,
    { slug }
  );
}

export async function getProjectSlugs(): Promise<{ slug: string }[]> {
  return sanityClient.fetch(/* groq */ `*[_type == "project"]{ "slug": slug.current }`);
}
