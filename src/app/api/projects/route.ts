import { NextResponse } from "next/server";
import { getProjects, saveProjects, Project } from "@/lib/db";

export async function GET() {
  try {
    const projects = await getProjects();
    return NextResponse.json(projects);
  } catch {
    return NextResponse.json({ error: "Failed to read projects" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const projects = await getProjects();

    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    // Check for duplicate slug
    if (projects.some((project: Project) => project.slug === slug)) {
      return NextResponse.json({ error: "A project with this title/slug already exists." }, { status: 400 });
    }

    const newProject: Project = {
      slug,
      title: body.title,
      category: body.category || "Branding",
      client: body.client || "Self Project",
      year: body.year || new Date().getFullYear().toString(),
      deliverables: body.deliverables || [],
      overview: body.overview || "",
      challenge: body.challenge || "",
      strategy: body.strategy || "",
      process: body.process || [],
      results: body.results || "",
      testimonial: body.testimonial || null,
      image: body.image || "/images/project-placeholder.jpg",
      images: Array.isArray(body.images) ? body.images : [],
      featured: body.featured || false
    };

    projects.unshift(newProject);
    await saveProjects(projects);

    return NextResponse.json(newProject, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { originalSlug, ...updatedData } = body;

    if (!originalSlug) {
      return NextResponse.json({ error: "Missing original slug" }, { status: 400 });
    }

    const projects = await getProjects();
    const index = projects.findIndex((project: Project) => project.slug === originalSlug);

    if (index === -1) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const updatedProject: Project = {
      ...projects[index],
      title: updatedData.title ?? projects[index].title,
      slug: updatedData.slug ?? projects[index].slug,
      category: updatedData.category ?? projects[index].category,
      client: updatedData.client ?? projects[index].client,
      year: updatedData.year ?? projects[index].year,
      deliverables: updatedData.deliverables ?? projects[index].deliverables,
      overview: updatedData.overview ?? projects[index].overview,
      challenge: updatedData.challenge ?? projects[index].challenge,
      strategy: updatedData.strategy ?? projects[index].strategy,
      process: updatedData.process ?? projects[index].process,
      results: updatedData.results ?? projects[index].results,
      testimonial: updatedData.testimonial ?? projects[index].testimonial,
      image: updatedData.image ?? projects[index].image,
      images: Array.isArray(updatedData.images) ? updatedData.images : projects[index].images || [],
      featured: updatedData.featured ?? projects[index].featured
    };

    // If slug has changed, make sure new slug is unique
    if (updatedProject.slug !== originalSlug && projects.some((project: Project) => project.slug === updatedProject.slug)) {
      return NextResponse.json({ error: "A project with the new slug already exists" }, { status: 400 });
    }

    projects[index] = updatedProject;
    await saveProjects(projects);

    return NextResponse.json(updatedProject);
  } catch {
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return NextResponse.json({ error: "Missing project slug" }, { status: 400 });
    }

    const projects = await getProjects();
    const filteredProjects = projects.filter((project: Project) => project.slug !== slug);

    if (projects.length === filteredProjects.length) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    await saveProjects(filteredProjects);
    return NextResponse.json({ success: true, message: "Project deleted successfully" });
  } catch {
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
