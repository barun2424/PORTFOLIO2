import { NextResponse } from "next/server";
import { getBlogs, saveBlogs, Blog } from "@/lib/db";

export async function GET() {
  try {
    const blogs = await getBlogs();
    return NextResponse.json(blogs);
  } catch {
    return NextResponse.json({ error: "Failed to read blogs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const blogs = await getBlogs();

    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    // Check for duplicate slug
    if (blogs.some((blog: Blog) => blog.slug === slug)) {
      return NextResponse.json({ error: "A blog post with this title/slug already exists." }, { status: 400 });
    }

    const newBlog: Blog = {
      slug,
      title: body.title,
      category: body.category || "General",
      publishDate: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      readTime: body.readTime || `${Math.ceil((body.content || "").split(/\s+/).length / 200)} min read`,
      author: {
        name: "Barun Bordoloi",
        avatar: "/images/author-barun.jpg",
        role: "Founder & Creative Director"
      },
      tags: body.tags || [],
      summary: body.summary || "",
      content: body.content || "",
      relatedSlugs: body.relatedSlugs || []
    };

    blogs.unshift(newBlog);
    await saveBlogs(blogs);

    return NextResponse.json(newBlog, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create blog post" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { originalSlug, ...updatedData } = body;

    if (!originalSlug) {
      return NextResponse.json({ error: "Missing original slug" }, { status: 400 });
    }

    const blogs = await getBlogs();
    const index = blogs.findIndex((blog: Blog) => blog.slug === originalSlug);

    if (index === -1) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 });
    }

    const updatedBlog: Blog = {
      ...blogs[index],
      title: updatedData.title ?? blogs[index].title,
      slug: updatedData.slug ?? blogs[index].slug,
      category: updatedData.category ?? blogs[index].category,
      readTime: updatedData.readTime ?? blogs[index].readTime,
      tags: updatedData.tags ?? blogs[index].tags,
      summary: updatedData.summary ?? blogs[index].summary,
      content: updatedData.content ?? blogs[index].content,
      relatedSlugs: updatedData.relatedSlugs ?? blogs[index].relatedSlugs
    };

    // If slug has changed, make sure new slug is unique
    if (updatedBlog.slug !== originalSlug && blogs.some((blog: Blog) => blog.slug === updatedBlog.slug)) {
      return NextResponse.json({ error: "A blog post with the new slug already exists" }, { status: 400 });
    }

    blogs[index] = updatedBlog;
    await saveBlogs(blogs);

    return NextResponse.json(updatedBlog);
  } catch {
    return NextResponse.json({ error: "Failed to update blog post" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return NextResponse.json({ error: "Missing blog slug" }, { status: 400 });
    }

    const blogs = await getBlogs();
    const filteredBlogs = blogs.filter((blog: Blog) => blog.slug !== slug);

    if (blogs.length === filteredBlogs.length) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 });
    }

    await saveBlogs(filteredBlogs);
    return NextResponse.json({ success: true, message: "Blog post deleted successfully" });
  } catch {
    return NextResponse.json({ error: "Failed to delete blog post" }, { status: 500 });
  }
}
