"use client";

import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Mail,
  BookOpen,
  Briefcase,
  LogOut,
  Lock,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  Archive,
  Save,
  X,
  Users,
  Package,
  Upload
} from "lucide-react";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  details: Record<string, string> | null;
  status: string;
  timestamp: string;
}

interface BlogAuthor {
  name: string;
  avatar: string;
  role: string;
}

interface Blog {
  slug: string;
  title: string;
  category: string;
  publishDate: string;
  readTime: string;
  author: BlogAuthor;
  tags: string[];
  summary: string;
  content: string;
  relatedSlugs: string[];
}

interface ProjectProcess {
  step: string;
  description: string;
}

interface ProjectTestimonial {
  text: string;
  author: string;
}

interface Project {
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  deliverables: string[];
  overview: string;
  challenge: string;
  strategy: string;
  process: ProjectProcess[];
  results: string;
  testimonial: ProjectTestimonial | null;
  image: string;
  images?: string[];
  featured: boolean;
}

interface Subscriber {
  id: string;
  name: string;
  email: string;
  timestamp: string;
}

interface Product3D {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  quantity: number;
  deliveryTime: string;
  image: string;
  images?: string[];
  material: string;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState("overview"); // overview, leads, blogs, projects

  // Data States
  const [leads, setLeads] = useState<Lead[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [products3d, setProducts3d] = useState<Product3D[]>([]);

  // Modal / Form States for 3D Products
  const [products3dModalOpen, setProducts3dModalOpen] = useState(false);
  const [editingProduct3d, setEditingProduct3d] = useState<Product3D | null>(null);
  const [product3dForm, setProduct3dForm] = useState({
    title: "",
    slug: "",
    description: "",
    price: "",
    quantity: "",
    deliveryTime: "",
    image: "",
    images: "",
    material: "PLA Tough (FDM)"
  });

  // Loading States
  const [loading, setLoading] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingShowcase, setUploadingShowcase] = useState(false);

  // Modal / Form States
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Form Fields - Blog
  const [blogForm, setBlogForm] = useState({
    title: "",
    slug: "",
    category: "",
    summary: "",
    content: "",
    tags: "",
    readTime: ""
  });

  // Form Fields - Project
  const [projectForm, setProjectForm] = useState({
    title: "",
    slug: "",
    category: "",
    client: "",
    year: "",
    deliverables: "",
    overview: "",
    challenge: "",
    strategy: "",
    results: "",
    testimonialText: "",
    testimonialAuthor: "",
    image: "",
    images: "",
    featured: false
  });

  // Fetch all CMS databases
  const fetchData = async () => {
    setLoading(true);
    try {
      const [leadsRes, blogsRes, projectsRes, subscribersRes, products3dRes] = await Promise.all([
        fetch("/api/leads"),
        fetch("/api/blog"),
        fetch("/api/projects"),
        fetch("/api/subscribers"),
        fetch("/api/products3d")
      ]);

      if (leadsRes.ok) setLeads(await leadsRes.json());
      if (blogsRes.ok) setBlogs(await blogsRes.json());
      if (projectsRes.ok) setProjects(await projectsRes.json());
      if (subscribersRes.ok) setSubscribers(await subscribersRes.json());
      if (products3dRes.ok) setProducts3d(await products3dRes.json());
    } catch (error) {
      console.error("Error fetching admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Load Auth from sessionStorage
  useEffect(() => {
    const isAuth = sessionStorage.getItem("admin_auth") === "true";
    if (isAuth) {
      setTimeout(() => {
        setIsAuthenticated(true);
        fetchData();
      }, 0);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default fallback password: b70023n_admin
    const correctPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "b70023n_admin";
    if (password === correctPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
      setAuthError("");
      fetchData();
    } else {
      setAuthError("Incorrect password. Please try again.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_auth");
    setPassword("");
  };

  // Leads CRUD Actions
  const updateLeadStatus = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/leads", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((lead) => (lead.id === id ? { ...lead, status } : lead))
        );
        if (selectedLead && selectedLead.id === id) {
          setSelectedLead((prev) => prev ? { ...prev, status } : null);
        }
      }
    } catch (error) {
      console.error("Error updating lead:", error);
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;
    try {
      const res = await fetch(`/api/leads?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads((prev) => prev.filter((lead) => lead.id !== id));
        setSelectedLead(null);
      }
    } catch (error) {
      console.error("Error deleting lead:", error);
    }
  };

  const deleteSubscriber = async (id: string) => {
    if (!confirm("Are you sure you want to delete this subscriber?")) return;
    try {
      const res = await fetch(`/api/subscribers?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setSubscribers((prev) => prev.filter((sub) => sub.id !== id));
      }
    } catch (error) {
      console.error("Error deleting subscriber:", error);
    }
  };

  // Blogs CRUD Actions
  const openBlogModal = (blog: Blog | null = null) => {
    if (blog) {
      setEditingBlog(blog);
      setBlogForm({
        title: blog.title,
        slug: blog.slug,
        category: blog.category,
        summary: blog.summary,
        content: blog.content,
        tags: blog.tags.join(", "),
        readTime: blog.readTime || ""
      });
    } else {
      setEditingBlog(null);
      setBlogForm({
        title: "",
        slug: "",
        category: "",
        summary: "",
        content: "",
        tags: "",
        readTime: ""
      });
    }
    setBlogModalOpen(true);
  };

  const saveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) return;

    const payload = {
      title: blogForm.title,
      slug: blogForm.slug || undefined,
      category: blogForm.category,
      summary: blogForm.summary,
      content: blogForm.content,
      tags: blogForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
      readTime: blogForm.readTime || undefined
    };

    try {
      if (editingBlog) {
        // Edit Mode
        const res = await fetch("/api/blog", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            originalSlug: editingBlog.slug,
            ...payload
          })
        });
        if (res.ok) {
          const updated = await res.json();
          setBlogs((prev) =>
            prev.map((b) => (b.slug === editingBlog.slug ? updated : b))
          );
          setBlogModalOpen(false);
        } else {
          const errData = await res.json();
          alert(errData.error || "Failed to update blog");
        }
      } else {
        // Create Mode
        const res = await fetch("/api/blog", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const created = await res.json();
          setBlogs((prev) => [created, ...prev]);
          setBlogModalOpen(false);
        } else {
          const errData = await res.json();
          alert(errData.error || "Failed to create blog");
        }
      }
    } catch (error) {
      console.error("Error saving blog:", error);
    }
  };

  const deleteBlog = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    try {
      const res = await fetch(`/api/blog?slug=${slug}`, { method: "DELETE" });
      if (res.ok) {
        setBlogs((prev) => prev.filter((b) => b.slug !== slug));
      }
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  // Projects CRUD Actions
  const openProjectModal = (project: Project | null = null) => {
    if (project) {
      setEditingProject(project);
      setProjectForm({
        title: project.title,
        slug: project.slug,
        category: project.category,
        client: project.client || "",
        year: project.year || "",
        deliverables: project.deliverables.join(", "),
        overview: project.overview || "",
        challenge: project.challenge || "",
        strategy: project.strategy || "",
        results: project.results || "",
        testimonialText: project.testimonial?.text || "",
        testimonialAuthor: project.testimonial?.author || "",
        image: project.image || "",
        images: project.images ? project.images.join(", ") : "",
        featured: project.featured || false
      });
    } else {
      setEditingProject(null);
      setProjectForm({
        title: "",
        slug: "",
        category: "",
        client: "",
        year: "",
        deliverables: "",
        overview: "",
        challenge: "",
        strategy: "",
        results: "",
        testimonialText: "",
        testimonialAuthor: "",
        image: "",
        images: "",
        featured: false
      });
    }
    setProjectModalOpen(true);
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.overview) return;

    const testimonial = projectForm.testimonialText
      ? { text: projectForm.testimonialText, author: projectForm.testimonialAuthor || "Anonymous" }
      : null;

    const payload = {
      title: projectForm.title,
      slug: projectForm.slug || undefined,
      category: projectForm.category,
      client: projectForm.client,
      year: projectForm.year,
      deliverables: projectForm.deliverables.split(",").map((d) => d.trim()).filter(Boolean),
      overview: projectForm.overview,
      challenge: projectForm.challenge,
      strategy: projectForm.strategy,
      results: projectForm.results,
      testimonial,
      image: projectForm.image || "/images/project-placeholder.jpg",
      images: projectForm.images ? projectForm.images.split(",").map((img) => img.trim()).filter(Boolean) : [],
      featured: projectForm.featured
    };

    try {
      if (editingProject) {
        // Edit Mode
        const res = await fetch("/api/projects", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            originalSlug: editingProject.slug,
            ...payload
          })
        });
        if (res.ok) {
          const updated = await res.json();
          setProjects((prev) =>
            prev.map((p) => (p.slug === editingProject.slug ? updated : p))
          );
          setProjectModalOpen(false);
        } else {
          const errData = await res.json();
          alert(errData.error || "Failed to update project");
        }
      } else {
        // Create Mode
        const res = await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const created = await res.json();
          setProjects((prev) => [created, ...prev]);
          setProjectModalOpen(false);
        } else {
          const errData = await res.json();
          alert(errData.error || "Failed to create project");
        }
      }
    } catch (error) {
      console.error("Error saving project:", error);
    }
  };

  const deleteProject = async (slug: string) => {
    if (!confirm("Are you sure you want to delete this project entry?")) return;
    try {
      const res = await fetch(`/api/projects?slug=${slug}`, { method: "DELETE" });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.slug !== slug));
      }
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingCover(true);
    try {
      const formData = new FormData();
      formData.append("files", files[0]);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        if (data.urls && data.urls.length > 0) {
          setProjectForm((prev) => ({ ...prev, image: data.urls[0] }));
        }
      } else {
        alert("Failed to upload cover image.");
      }
    } catch (err) {
      console.error("Cover upload error:", err);
      alert("Error uploading cover image.");
    } finally {
      setUploadingCover(false);
    }
  };

  const handleShowcaseUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingShowcase(true);
    try {
      const formData = new FormData();
      for (let i = 0; i < files.length; i++) {
        formData.append("files", files[i]);
      }

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        if (data.urls && data.urls.length > 0) {
          const uploadedList = data.urls.join(", ");
          setProjectForm((prev) => {
            const existing = prev.images ? prev.images.trim() : "";
            const delimiter = existing ? ", " : "";
            return {
              ...prev,
              images: existing + delimiter + uploadedList
            };
          });
        }
      } else {
        alert("Failed to upload showcase photos.");
      }
    } catch (err) {
      console.error("Showcase upload error:", err);
      alert("Error uploading showcase photos.");
    } finally {
      setUploadingShowcase(false);
    }
  };

  // 3D Products CRUD Actions
  const openProducts3dModal = (product: Product3D | null = null) => {
    if (product) {
      setEditingProduct3d(product);
      setProduct3dForm({
        title: product.title,
        slug: product.slug || "",
        description: product.description,
        price: product.price.toString(),
        quantity: product.quantity.toString(),
        deliveryTime: product.deliveryTime,
        image: product.image,
        images: product.images ? product.images.join(", ") : "",
        material: product.material
      });
    } else {
      setEditingProduct3d(null);
      setProduct3dForm({
        title: "",
        slug: "",
        description: "",
        price: "",
        quantity: "",
        deliveryTime: "",
        image: "",
        images: "",
        material: "PLA Tough (FDM)"
      });
    }
    setProducts3dModalOpen(true);
  };

  const saveProduct3d = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product3dForm.title || !product3dForm.price) return;

    const payload = {
      title: product3dForm.title,
      slug: product3dForm.slug || undefined,
      description: product3dForm.description,
      price: Number(product3dForm.price),
      quantity: Number(product3dForm.quantity) || 0,
      deliveryTime: product3dForm.deliveryTime,
      image: product3dForm.image || "/images/project-placeholder.jpg",
      images: product3dForm.images ? product3dForm.images.split(",").map((img) => img.trim()).filter(Boolean) : [],
      material: product3dForm.material
    };

    try {
      if (editingProduct3d) {
        // Edit Mode
        const res = await fetch("/api/products3d", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingProduct3d.id,
            ...payload
          })
        });
        if (res.ok) {
          const updated = await res.json();
          setProducts3d((prev) =>
            prev.map((p) => (p.id === editingProduct3d.id ? updated : p))
          );
          setProducts3dModalOpen(false);
        } else {
          const errData = await res.json();
          alert(errData.error || "Failed to update product");
        }
      } else {
        // Create Mode
        const res = await fetch("/api/products3d", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const created = await res.json();
          setProducts3d((prev) => [created, ...prev]);
          setProducts3dModalOpen(false);
        } else {
          const errData = await res.json();
          alert(errData.error || "Failed to create product");
        }
      }
    } catch (error) {
      console.error("Error saving 3D product:", error);
    }
  };

  const deleteProduct3d = async (id: string) => {
    if (!confirm("Are you sure you want to delete this 3D product?")) return;
    try {
      const res = await fetch(`/api/products3d?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts3d((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md glass-card rounded-3xl p-8 border border-border space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-2">
              <Lock size={22} />
            </div>
            <h1 className="font-heading text-2xl font-black uppercase tracking-wider text-foreground">
              Admin Login
            </h1>
            <p className="text-xs text-muted">
              Enter password to access Barun Bordoloi creative dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                Access Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:border-primary transition-colors"
                placeholder="••••••••"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-500 font-semibold">{authError}</p>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-primary hover:bg-primary-hover text-black font-bold text-xs rounded-xl uppercase tracking-widest transition-all glow-primary"
            >
              Authenticate Section
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 min-h-[90vh]">
      {/* Top Admin Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 glass-card rounded-2xl border border-border gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-black font-bold font-heading text-lg">
            B
          </div>
          <div>
            <h1 className="font-heading text-lg font-extrabold uppercase tracking-wide text-foreground">
              Creative Control Center
            </h1>
            <p className="text-[10px] text-muted uppercase tracking-widest">
              WordPress-style File-based dynamic CMS
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-start">
          <button
            onClick={fetchData}
            className="px-4 py-2 border border-border rounded-xl text-xs font-semibold text-foreground hover:bg-surface transition-all"
          >
            Sync Data
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-1.5 px-4 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-xl text-xs font-bold transition-all"
          >
            <LogOut size={13} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-3 glass-card rounded-2xl p-4 border border-border flex flex-row lg:flex-col overflow-x-auto gap-2 lg:gap-1 lg:space-y-1 no-scrollbar shrink-0 w-full lg:w-auto">
          <span className="hidden lg:block text-[9px] uppercase tracking-wider text-muted font-bold px-3 mb-2">
            Navigation
          </span>
          <button
            onClick={() => setActiveTab("overview")}
            className={`w-auto lg:w-full flex items-center space-x-2.5 px-4 py-3 text-xs font-bold rounded-xl transition-all whitespace-nowrap lg:whitespace-normal shrink-0 ${
              activeTab === "overview"
                ? "bg-primary text-black"
                : "text-muted hover:text-foreground hover:bg-surface"
            }`}
          >
            <LayoutDashboard size={15} />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab("leads")}
            className={`w-auto lg:w-full flex items-center justify-between px-4 py-3 text-xs font-bold rounded-xl transition-all whitespace-nowrap lg:whitespace-normal shrink-0 gap-3 ${
              activeTab === "leads"
                ? "bg-primary text-black"
                : "text-muted hover:text-foreground hover:bg-surface"
            }`}
          >
            <div className="flex items-center space-x-2.5">
              <Mail size={15} />
              <span>Leads Inbox</span>
            </div>
            {leads.filter((l) => l.status === "new").length > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[9px] font-black ${
                  activeTab === "leads" ? "bg-black text-primary" : "bg-primary text-black"
                }`}
              >
                {leads.filter((l) => l.status === "new").length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("blogs")}
            className={`w-auto lg:w-full flex items-center space-x-2.5 px-4 py-3 text-xs font-bold rounded-xl transition-all whitespace-nowrap lg:whitespace-normal shrink-0 ${
              activeTab === "blogs"
                ? "bg-primary text-black"
                : "text-muted hover:text-foreground hover:bg-surface"
            }`}
          >
            <BookOpen size={15} />
            <span>Blog Articles</span>
          </button>

          <button
            onClick={() => setActiveTab("projects")}
            className={`w-auto lg:w-full flex items-center space-x-2.5 px-4 py-3 text-xs font-bold rounded-xl transition-all whitespace-nowrap lg:whitespace-normal shrink-0 ${
              activeTab === "projects"
                ? "bg-primary text-black"
                : "text-muted hover:text-foreground hover:bg-surface"
            }`}
          >
            <Briefcase size={15} />
            <span>Portfolio & Case Studies</span>
          </button>

          <button
            onClick={() => setActiveTab("subscribers")}
            className={`w-auto lg:w-full flex items-center space-x-2.5 px-4 py-3 text-xs font-bold rounded-xl transition-all whitespace-nowrap lg:whitespace-normal shrink-0 ${
              activeTab === "subscribers"
                ? "bg-primary text-black"
                : "text-muted hover:text-foreground hover:bg-surface"
            }`}
          >
            <Users size={15} />
            <span>Newsletter Subscribers</span>
          </button>

          <button
            onClick={() => setActiveTab("products3d")}
            className={`w-auto lg:w-full flex items-center space-x-2.5 px-4 py-3 text-xs font-bold rounded-xl transition-all whitespace-nowrap lg:whitespace-normal shrink-0 ${
              activeTab === "products3d"
                ? "bg-primary text-black"
                : "text-muted hover:text-foreground hover:bg-surface"
            }`}
          >
            <Package size={15} />
            <span>3D Products Store</span>
          </button>
        </aside>

        {/* Content Panel */}
        <main className="lg:col-span-9 space-y-6">
          {loading && (
            <div className="py-20 text-center text-sm font-semibold text-muted">
              Syncing file content...
            </div>
          )}

          {!loading && activeTab === "overview" && (
            <div className="space-y-6">
              {/* Statistics Row */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="border border-border bg-surface p-5 rounded-2xl space-y-1">
                  <span className="text-[10px] uppercase font-bold text-muted tracking-wider">Inbox Leads</span>
                  <div className="text-3xl font-heading font-black text-primary">{leads.length}</div>
                </div>
                <div className="border border-border bg-surface p-5 rounded-2xl space-y-1">
                  <span className="text-[10px] uppercase font-bold text-muted tracking-wider">Published Blogs</span>
                  <div className="text-3xl font-heading font-black text-primary">{blogs.length}</div>
                </div>
                <div className="border border-border bg-surface p-5 rounded-2xl space-y-1">
                  <span className="text-[10px] uppercase font-bold text-muted tracking-wider">Case Studies</span>
                  <div className="text-3xl font-heading font-black text-primary">{projects.length}</div>
                </div>
                <div className="border border-border bg-surface p-5 rounded-2xl space-y-1">
                  <span className="text-[10px] uppercase font-bold text-muted tracking-wider">Subscribers</span>
                  <div className="text-3xl font-heading font-black text-primary">{subscribers.length}</div>
                </div>
                <div className="border border-border bg-surface p-5 rounded-2xl space-y-1">
                  <span className="text-[10px] uppercase font-bold text-muted tracking-wider">3D Products</span>
                  <div className="text-3xl font-heading font-black text-primary">{products3d.length}</div>
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="glass-card p-6 rounded-2xl border border-border space-y-4">
                <h3 className="font-heading font-extrabold text-sm uppercase tracking-wide">
                  Quick Actions
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      setActiveTab("blogs");
                      openBlogModal(null);
                    }}
                    className="flex items-center space-x-1.5 px-4 py-2.5 bg-primary text-black rounded-lg text-xs font-bold hover:bg-primary-hover transition-all"
                  >
                    <Plus size={14} />
                    <span>Create New Blog Post</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("projects");
                      openProjectModal(null);
                    }}
                    className="flex items-center space-x-1.5 px-4 py-2.5 bg-primary text-black rounded-lg text-xs font-bold hover:bg-primary-hover transition-all"
                  >
                    <Plus size={14} />
                    <span>Add Project & Case Study</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("products3d");
                      openProducts3dModal(null);
                    }}
                    className="flex items-center space-x-1.5 px-4 py-2.5 bg-primary text-black rounded-lg text-xs font-bold hover:bg-primary-hover transition-all"
                  >
                    <Plus size={14} />
                    <span>Add 3D Product to Sell</span>
                  </button>
                </div>
              </div>

              {/* Recent Leads Preview */}
              <div className="border border-border bg-surface rounded-2xl p-6 space-y-4">
                <h3 className="font-heading font-extrabold text-sm uppercase tracking-wide">
                  Recent Inbox Items
                </h3>
                {leads.length === 0 ? (
                  <p className="text-xs text-muted italic">No client leads submitted yet.</p>
                ) : (
                  <div className="space-y-3">
                    {leads.slice(0, 3).map((lead) => (
                      <div
                        key={lead.id}
                        onClick={() => {
                          setSelectedLead(lead);
                          setActiveTab("leads");
                        }}
                        className="flex justify-between items-center p-3.5 bg-background border border-border hover:border-primary/20 rounded-xl cursor-pointer transition-all"
                      >
                        <div className="space-y-1">
                          <span className="block font-bold text-xs text-foreground">{lead.name}</span>
                          <span className="block text-[10px] text-muted">{lead.service}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              lead.status === "new"
                                ? "bg-primary/20 text-primary border border-primary/20"
                                : "bg-neutral-800 text-muted"
                            }`}
                          >
                            {lead.status}
                          </span>
                          <span className="text-[10px] text-muted">
                            {new Date(lead.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab: Leads Inbox */}
          {!loading && activeTab === "leads" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide">
                  Leads Inbox ({leads.length})
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Leads List */}
                <div className="lg:col-span-7 space-y-3 max-h-[60vh] overflow-y-auto pr-2 no-scrollbar">
                  {leads.length === 0 ? (
                    <div className="p-12 text-center text-xs text-muted border border-dashed border-border rounded-2xl">
                      Inbox is empty. Submit a contact form on the website to test.
                    </div>
                  ) : (
                    leads.map((lead) => (
                      <div
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                          selectedLead?.id === lead.id
                            ? "bg-primary/10 border-primary"
                            : "bg-surface border-border hover:border-muted"
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="block font-bold text-xs text-foreground">{lead.name}</span>
                            <span className="text-[10px] text-muted">{lead.email}</span>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              lead.status === "new"
                                ? "bg-primary/20 text-primary border border-primary/20"
                                : lead.status === "contacted"
                                ? "bg-blue-500/20 text-blue-400 border border-blue-500/20"
                                : "bg-neutral-800 text-muted border border-border"
                            }`}
                          >
                            {lead.status}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-muted border-t border-border/50 pt-2">
                          <span>{lead.service}</span>
                          <span>{new Date(lead.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Lead Details Reader */}
                <div className="lg:col-span-5">
                  {selectedLead ? (
                    <div className="glass-card rounded-2xl p-6 border border-border space-y-6">
                      <div className="flex justify-between items-start border-b border-border pb-4">
                        <div>
                          <h3 className="font-heading font-extrabold text-sm text-foreground">
                            {selectedLead.name}
                          </h3>
                          <span className="text-[10px] text-muted block mt-0.5">
                            ID: {selectedLead.id}
                          </span>
                        </div>
                        <button
                          onClick={() => deleteLead(selectedLead.id)}
                          className="p-2 text-red-400 hover:text-red-500 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-all"
                          title="Delete Lead"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="space-y-4 text-xs">
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-muted font-bold">
                            Contact Info
                          </span>
                          <span className="block font-semibold text-foreground mt-1">
                            Email: {selectedLead.email || "N/A"}
                          </span>
                          <span className="block font-semibold text-foreground mt-0.5">
                            Phone: {selectedLead.phone || "N/A"}
                          </span>
                        </div>

                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-muted font-bold">
                            Inquiry Service
                          </span>
                          <span className="block text-foreground mt-1 bg-surface px-2.5 py-1.5 rounded-lg border border-border font-semibold">
                            {selectedLead.service}
                          </span>
                        </div>

                        {selectedLead.details && (
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-muted font-bold mb-1">
                              Calculated Estimator Parameters
                            </span>
                            <div className="bg-surface border border-border p-3 rounded-lg space-y-1">
                              {Object.entries(selectedLead.details).map(([key, val]) => (
                                <div key={key} className="flex justify-between text-[11px]">
                                  <span className="text-muted capitalize">{key}:</span>
                                  <span className="font-semibold text-foreground">{val}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-muted font-bold">
                            Client Message
                          </span>
                          <p className="text-foreground leading-relaxed mt-1.5 p-3.5 bg-background border border-border rounded-lg whitespace-pre-wrap">
                            {selectedLead.message}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2 border-t border-border">
                        {selectedLead.status !== "contacted" && (
                          <button
                            onClick={() => updateLeadStatus(selectedLead.id, "contacted")}
                            className="flex-grow flex items-center justify-center space-x-1.5 py-2.5 bg-primary text-black text-xs font-bold rounded-lg uppercase tracking-wide hover:bg-primary-hover transition-all"
                          >
                            <CheckCircle size={13} />
                            <span>Mark Contacted</span>
                          </button>
                        )}
                        {selectedLead.status !== "archived" && (
                          <button
                            onClick={() => updateLeadStatus(selectedLead.id, "archived")}
                            className="flex-grow flex items-center justify-center space-x-1.5 py-2.5 border border-border text-muted hover:text-foreground hover:bg-surface text-xs font-bold rounded-lg uppercase tracking-wide transition-all"
                          >
                            <Archive size={13} />
                            <span>Archive Lead</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 text-center text-xs text-muted border border-dashed border-border rounded-2xl">
                      Select a lead from the inbox to read details.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Tab: Blog Articles */}
          {!loading && activeTab === "blogs" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide">
                  Articles Manager ({blogs.length})
                </h2>
                <button
                  onClick={() => openBlogModal(null)}
                  className="flex items-center space-x-1 px-3 py-2 bg-primary text-black font-bold text-xs rounded-xl uppercase tracking-wider hover:bg-primary-hover transition-all"
                >
                  <Plus size={14} />
                  <span>Create Article</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {blogs.length === 0 ? (
                  <p className="text-sm text-muted">No blog posts found. Click Create Article to add one.</p>
                ) : (
                  blogs.map((blog) => (
                    <div
                      key={blog.slug}
                      className="p-5 bg-surface border border-border rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] text-primary font-bold uppercase tracking-wider">
                          {blog.category}
                        </span>
                        <h3 className="font-heading font-bold text-md text-foreground">{blog.title}</h3>
                        <span className="text-[11px] text-muted block">
                          Published: {blog.publishDate} • {blog.readTime || "5 min read"}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                        <button
                          onClick={() => openBlogModal(blog)}
                          className="flex items-center space-x-1 px-3 py-2 border border-border hover:border-muted rounded-xl text-xs text-foreground font-semibold transition-all"
                        >
                          <Edit size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => deleteBlog(blog.slug)}
                          className="flex items-center space-x-1 px-3 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-xl text-xs font-bold transition-all"
                        >
                          <Trash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab: Portfolio & Case Studies */}
          {!loading && activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide">
                  Portfolio & Case Studies Manager ({projects.length})
                </h2>
                <button
                  onClick={() => openProjectModal(null)}
                  className="flex items-center space-x-1 px-3 py-2 bg-primary text-black font-bold text-xs rounded-xl uppercase tracking-wider hover:bg-primary-hover transition-all"
                >
                  <Plus size={14} />
                  <span>Add Project / Case Study</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {projects.length === 0 ? (
                  <p className="text-sm text-muted">No projects or case studies found. Click Add Project / Case Study to start.</p>
                ) : (
                  projects.map((project) => (
                    <div
                      key={project.slug}
                      className="p-5 bg-surface border border-border rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] text-primary font-bold uppercase tracking-wider">
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-[8px] font-bold uppercase">
                              Featured
                            </span>
                          )}
                        </div>
                        <h3 className="font-heading font-bold text-md text-foreground">{project.title}</h3>
                        <span className="text-[11px] text-muted block">
                          Client: {project.client || "Self Project"} • Year: {project.year}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                        <button
                          onClick={() => openProjectModal(project)}
                          className="flex items-center space-x-1 px-3 py-2 border border-border hover:border-muted rounded-xl text-xs text-foreground font-semibold transition-all"
                        >
                          <Edit size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => deleteProject(project.slug)}
                          className="flex items-center space-x-1 px-3 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-xl text-xs font-bold transition-all"
                        >
                          <Trash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Tab: Newsletter Subscribers */}
          {!loading && activeTab === "subscribers" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide">
                  Newsletter Subscribers ({subscribers.length})
                </h2>
              </div>

              <div className="border border-border bg-surface rounded-2xl overflow-hidden">
                {subscribers.length === 0 ? (
                  <div className="p-12 text-center text-xs text-muted">
                    No newsletter subscribers found.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-border bg-background/50 text-[10px] uppercase font-bold tracking-wider text-muted">
                          <th className="p-4">Name</th>
                          <th className="p-4">Email Address</th>
                          <th className="p-4">Subscribed At</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {subscribers.map((sub) => (
                          <tr key={sub.id} className="hover:bg-background/20 transition-colors">
                            <td className="p-4 font-semibold text-foreground">{sub.name}</td>
                            <td className="p-4 text-muted">{sub.email}</td>
                            <td className="p-4 text-muted">
                              {sub.timestamp ? new Date(sub.timestamp).toLocaleString() : "N/A"}
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => deleteSubscriber(sub.id)}
                                className="p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-all"
                                title="Remove Subscriber"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab: 3D Products Catalog Manager */}
          {!loading && activeTab === "products3d" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide">
                  3D Products Catalog Manager ({products3d.length})
                </h2>
                <button
                  onClick={() => openProducts3dModal(null)}
                  className="flex items-center space-x-1 px-3 py-2 bg-primary text-black font-bold text-xs rounded-xl uppercase tracking-wider hover:bg-primary-hover transition-all"
                >
                  <Plus size={14} />
                  <span>Add 3D Product</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {products3d.length === 0 ? (
                  <p className="text-sm text-muted">No 3D products found. Click Add 3D Product to start selling.</p>
                ) : (
                  products3d.map((product) => (
                    <div
                      key={product.id}
                      className="p-5 bg-surface border border-border rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 rounded-xl bg-neutral-900 border border-border flex items-center justify-center overflow-hidden shrink-0">
                          {product.image ? (
                            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                          ) : (
                            <Package size={24} className="text-muted" />
                          )}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] text-primary font-bold uppercase tracking-wider">
                              {product.material}
                            </span>
                            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${product.quantity > 0 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                              {product.quantity > 0 ? `${product.quantity} in stock` : "Out of Stock"}
                            </span>
                          </div>
                          <h3 className="font-heading font-bold text-md text-foreground">{product.title}</h3>
                          <span className="text-[11px] text-muted block">
                            Price: <strong>₹{product.price.toLocaleString("en-IN")}</strong> • Delivery: {product.deliveryTime}
                          </span>
                          {product.slug && (
                            <a
                              href={`/3d-printing/${product.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] text-primary hover:underline block mt-1"
                            >
                              View Details Page →
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
                        <button
                          onClick={() => openProducts3dModal(product)}
                          className="flex items-center space-x-1 px-3 py-2 border border-border hover:border-muted rounded-xl text-xs text-foreground font-semibold transition-all"
                        >
                          <Edit size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => deleteProduct3d(product.id)}
                          className="flex items-center space-x-1 px-3 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-xl text-xs font-bold transition-all"
                        >
                          <Trash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: Blog Editor */}
      {blogModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="w-full max-w-2xl bg-surface border border-border rounded-3xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto no-scrollbar">
            <button
              onClick={() => setBlogModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-muted hover:text-foreground hover:bg-background rounded-full transition-all"
            >
              <X size={18} />
            </button>

            <div>
              <h3 className="font-heading font-black text-xl text-foreground uppercase tracking-wide">
                {editingBlog ? "Edit Blog Article" : "Create Blog Article"}
              </h3>
              <p className="text-xs text-muted">
                Changes will write directly to src/data/blog.json
              </p>
            </div>

            <form onSubmit={saveBlog} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={blogForm.title}
                    onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Article title"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Slug Override (Optional)
                  </label>
                  <input
                    type="text"
                    value={blogForm.slug}
                    onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="future-of-ai-video-production"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Category
                  </label>
                  <input
                    type="text"
                    value={blogForm.category}
                    onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="AI Video Generation"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Read Time (e.g. 5 min read)
                  </label>
                  <input
                    type="text"
                    value={blogForm.readTime}
                    onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="6 min read"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Tags (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={blogForm.tags}
                    onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="AI, Video, Generative AI"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                  Article Summary / Snippet *
                </label>
                <textarea
                  required
                  rows={2}
                  value={blogForm.summary}
                  onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                  className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Summarize the core premise of the article in 2 sentences..."
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                  Content (Markdown Supported) *
                </label>
                <textarea
                  required
                  rows={8}
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                  className="w-full bg-background border border-border text-foreground text-sm rounded-xl p-4 focus:outline-none focus:border-primary transition-colors resize-none font-sans"
                  placeholder="Write post content here. Markdown formatting is supported..."
                />
              </div>

              <div className="flex gap-4 pt-2 border-t border-border">
                <button
                  type="submit"
                  className="flex-grow flex items-center justify-center space-x-1.5 py-3.5 bg-primary text-black text-xs font-bold rounded-xl uppercase tracking-widest hover:bg-primary-hover transition-all glow-primary"
                >
                  <Save size={13} />
                  <span>Save Article</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBlogModalOpen(false)}
                  className="px-6 py-3.5 border border-border text-foreground hover:bg-surface text-xs font-bold rounded-xl uppercase tracking-widest transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Project Editor */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="w-full max-w-2xl bg-surface border border-border rounded-3xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto no-scrollbar">
            <button
              onClick={() => setProjectModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-muted hover:text-foreground hover:bg-background rounded-full transition-all"
            >
              <X size={18} />
            </button>

            <div>
              <h3 className="font-heading font-black text-xl text-foreground uppercase tracking-wide">
                {editingProject ? "Edit Case Study / Project" : "Add Case Study / Project"}
              </h3>
              <p className="text-xs text-muted">
                Changes will write directly to src/data/projects.json (updates both Portfolio and Case Studies pages)
              </p>
            </div>

            <form onSubmit={saveProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="e.g. Durand Cup sports visual package"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Slug Override (Optional)
                  </label>
                  <input
                    type="text"
                    value={projectForm.slug}
                    onChange={(e) => setProjectForm({ ...projectForm, slug: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="durand-cup-branding"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Category
                  </label>
                  <input
                    type="text"
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Government Campaigns"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={projectForm.client}
                    onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Assam Police"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Release Year
                  </label>
                  <input
                    type="text"
                    value={projectForm.year}
                    onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="2024"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Cover Image URL *
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.image}
                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="/images/project-placeholder.jpg"
                  />
                  <div className="mt-2">
                    <label className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-border bg-background/50 hover:bg-surface text-[10px] font-bold uppercase rounded-lg cursor-pointer transition-colors text-primary">
                      <Upload size={12} />
                      <span>{uploadingCover ? "Uploading..." : "Upload Cover"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploadingCover}
                        onChange={handleCoverUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Additional Photos (Comma-Separated)
                  </label>
                  <input
                    type="text"
                    value={projectForm.images}
                    onChange={(e) => setProjectForm({ ...projectForm, images: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="/images/project-top.jpg, /images/project-full.jpg"
                  />
                  <div className="mt-2">
                    <label className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-border bg-background/50 hover:bg-surface text-[10px] font-bold uppercase rounded-lg cursor-pointer transition-colors text-primary">
                      <Upload size={12} />
                      <span>{uploadingShowcase ? "Uploading..." : "Upload Slides"}</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        disabled={uploadingShowcase}
                        onChange={handleShowcaseUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Deliverables (Comma Separated List)
                  </label>
                  <input
                    type="text"
                    value={projectForm.deliverables}
                    onChange={(e) => setProjectForm({ ...projectForm, deliverables: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Logo design, Motion Graphics, Branding guidelines"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 py-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={projectForm.featured}
                  onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                  className="rounded border-border bg-background text-primary focus:ring-primary w-4 h-4"
                />
                <label htmlFor="featured" className="text-xs font-bold uppercase tracking-wider text-muted select-none">
                  Display as Featured Project on Homepage
                </label>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                  Project Overview *
                </label>
                <textarea
                  required
                  rows={2}
                  value={projectForm.overview}
                  onChange={(e) => setProjectForm({ ...projectForm, overview: e.target.value })}
                  className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Summary details describing what the project entails..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Challenge Details
                  </label>
                  <textarea
                    rows={3}
                    value={projectForm.challenge}
                    onChange={(e) => setProjectForm({ ...projectForm, challenge: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="What problems were we solving?"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Strategy / Approach
                  </label>
                  <textarea
                    rows={3}
                    value={projectForm.strategy}
                    onChange={(e) => setProjectForm({ ...projectForm, strategy: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="What specific strategies did we deploy?"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Project Results
                  </label>
                  <textarea
                    rows={3}
                    value={projectForm.results}
                    onChange={(e) => setProjectForm({ ...projectForm, results: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="What outcomes did the client achieve?"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border pt-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Client Testimonial Quote
                  </label>
                  <textarea
                    rows={2}
                    value={projectForm.testimonialText}
                    onChange={(e) => setProjectForm({ ...projectForm, testimonialText: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Their feedback quotation..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Testimonial Author Title
                  </label>
                  <input
                    type="text"
                    value={projectForm.testimonialAuthor}
                    onChange={(e) => setProjectForm({ ...projectForm, testimonialAuthor: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="e.g. Media Cell Coordinator, Assam Police"
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-2 border-t border-border">
                <button
                  type="submit"
                  className="flex-grow flex items-center justify-center space-x-1.5 py-3.5 bg-primary text-black text-xs font-bold rounded-xl uppercase tracking-widest hover:bg-primary-hover transition-all glow-primary"
                >
                  <Save size={13} />
                  <span>Save Project</span>
                </button>
                <button
                  type="button"
                  onClick={() => setProjectModalOpen(false)}
                  className="px-6 py-3.5 border border-border text-foreground hover:bg-surface text-xs font-bold rounded-xl uppercase tracking-widest transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: 3D Product Editor */}
      {products3dModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="w-full max-w-2xl bg-surface border border-border rounded-3xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto no-scrollbar">
            <button
              onClick={() => setProducts3dModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-muted hover:text-foreground hover:bg-background rounded-full transition-all"
            >
              <X size={18} />
            </button>

            <div>
              <h3 className="font-heading font-black text-xl text-foreground uppercase tracking-wide">
                {editingProduct3d ? "Edit 3D Product" : "Add 3D Product"}
              </h3>
              <p className="text-xs text-muted">
                Configure physical item details, quantity parameters, and photos.
              </p>
            </div>

            <form onSubmit={saveProduct3d} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={product3dForm.title}
                    onChange={(e) => setProduct3dForm({ ...product3dForm, title: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="Low-Poly Geometric Planter"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Slug Override (Optional)
                  </label>
                  <input
                    type="text"
                    value={product3dForm.slug}
                    onChange={(e) => setProduct3dForm({ ...product3dForm, slug: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="low-poly-geometric-planter"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                  Material Composition *
                </label>
                <select
                  value={product3dForm.material}
                  onChange={(e) => setProduct3dForm({ ...product3dForm, material: e.target.value })}
                  className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="PLA Tough (FDM)">PLA Tough (FDM)</option>
                  <option value="PETG Durable (FDM)">PETG Durable (FDM)</option>
                  <option value="ABS Tough (FDM)">ABS Tough (FDM)</option>
                  <option value="TPU Flexible (FDM)">TPU Flexible (FDM)</option>
                  <option value="SLA Standard Resin">SLA Standard Resin</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Price (INR ₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={product3dForm.price}
                    onChange={(e) => setProduct3dForm({ ...product3dForm, price: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="499"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={product3dForm.quantity}
                    onChange={(e) => setProduct3dForm({ ...product3dForm, quantity: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="15"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Delivery Speed *
                  </label>
                  <input
                    type="text"
                    required
                    value={product3dForm.deliveryTime}
                    onChange={(e) => setProduct3dForm({ ...product3dForm, deliveryTime: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="3-5 business days"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Cover Image Path *
                  </label>
                  <input
                    type="text"
                    required
                    value={product3dForm.image}
                    onChange={(e) => setProduct3dForm({ ...product3dForm, image: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="/images/geometric-planter.jpg"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                    Additional Photos (Comma-Separated)
                  </label>
                  <input
                    type="text"
                    value={product3dForm.images}
                    onChange={(e) => setProduct3dForm({ ...product3dForm, images: e.target.value })}
                    className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                    placeholder="/images/planter-1.jpg, /images/planter-2.jpg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-muted mb-2">
                  Product Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={product3dForm.description}
                  onChange={(e) => setProduct3dForm({ ...product3dForm, description: e.target.value })}
                  className="w-full bg-background border border-border text-foreground text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Detail specifications of this printed item..."
                />
              </div>

              <div className="flex gap-4 pt-2 border-t border-border">
                <button
                  type="submit"
                  className="flex-grow flex items-center justify-center space-x-1.5 py-3.5 bg-primary text-black text-xs font-bold rounded-xl uppercase tracking-widest hover:bg-primary-hover transition-all glow-primary"
                >
                  <Save size={13} />
                  <span>Save Product</span>
                </button>
                <button
                  type="button"
                  onClick={() => setProducts3dModalOpen(false)}
                  className="px-6 py-3.5 border border-border text-foreground hover:bg-surface text-xs font-bold rounded-xl uppercase tracking-widest transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
