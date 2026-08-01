import { NextRequest, NextResponse } from "next/server";
import { getProjects, createProject } from "@/lib/db";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  const projects = getProjects();
  return NextResponse.json({ projects });
}

export async function POST(req: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  const body = await req.json();
  const required = ["title", "slug", "category", "summary", "description"];
  for (const field of required) {
    if (!body[field]) {
      return NextResponse.json({ error: `${field} is required` }, { status: 400 });
    }
  }
  const project = createProject({
    id: crypto.randomUUID(),
    title: body.title,
    slug: body.slug,
    category: body.category,
    summary: body.summary,
    description: body.description,
    stack: body.stack || [],
    status: body.status || "In progress",
    confidential: !!body.confidential,
    image: body.image || "/projects/default.svg",
    featured: !!body.featured,
  });
  return NextResponse.json({ project }, { status: 201 });
}
