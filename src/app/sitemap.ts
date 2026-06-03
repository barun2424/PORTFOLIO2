import { MetadataRoute } from "next";
import { getProjects, getBlogs } from "@/lib/db";
import servicesData from "@/data/services.json";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://barunbordoloi.com";

  // Static routes
  const staticRoutes = [
    "",
    "/about",
    "/portfolio",
    "/services",
    "/clients",
    "/testimonials",
    "/pricing",
    "/blog",
    "/case-studies",
    "/contact",
    "/book-consultation",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Fetch dynamic content from DB
  const projectsData = await getProjects();
  const blogData = await getBlogs();

  // Dynamic portfolio routes
  const portfolioRoutes = projectsData.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic blog routes
  const blogRoutes = blogData.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dynamic services routes (servicesData remains static JSON)
  const servicesRoutes = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...portfolioRoutes, ...blogRoutes, ...servicesRoutes];
}
