import fs from "fs/promises";
import path from "path";
import clientPromise from "./mongodb";

// --- TypeScript Interfaces ---
export interface Product3D {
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

export interface ProjectProcess {
  step: string;
  description: string;
}

export interface ProjectTestimonial {
  text: string;
  author: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  deliverables: string[];
  overview: string;
  challenge: string;
  strategy: string;
  process?: ProjectProcess[];
  results: string;
  testimonial?: ProjectTestimonial | null;
  image: string;
  images?: string[];
  featured: boolean;
}

export interface BlogAuthor {
  name: string;
  avatar: string;
  role: string;
}

export interface Blog {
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

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  details: Record<string, unknown> | null;
  status: string;
  timestamp: string;
}

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  timestamp: string;
}

// --- Local File Paths ---
const DATA_DIR = path.join(process.cwd(), "src/data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products3d.json");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");
const BLOG_FILE = path.join(DATA_DIR, "blog.json");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "subscribers.json");

// --- MongoDB Cache/Flag ---
const dbName = process.env.MONGODB_DB || "portfolio_db";
const seededCollections = new Set<string>();

// Get MongoDB Database Instance
async function getMongoDb() {
  const client = await clientPromise;
  if (!client) return null;
  return client.db(dbName);
}

// Strip _id from document objects for typescript/mongodb compatibility
function stripId(item: unknown): Record<string, unknown> {
  const copy = { ...(item as Record<string, unknown>) } as { _id?: unknown; [key: string]: unknown };
  delete copy._id;
  return copy as Record<string, unknown>;
}

// Auto-seed MongoDB collection if it is empty
async function ensureSeeded(collectionName: string, localFilePath: string) {
  if (seededCollections.has(collectionName)) return;

  const db = await getMongoDb();
  if (!db) return;

  try {
    const collection = db.collection(collectionName);
    const count = await collection.countDocuments();
    if (count === 0) {
      console.log(`[Database Seeding] Seeding '${collectionName}' from local file: ${localFilePath}`);
      try {
        const fileContent = await fs.readFile(localFilePath, "utf-8");
        const items = JSON.parse(fileContent);
        if (Array.isArray(items) && items.length > 0) {
          const cleanedItems = items.map(stripId);
          await collection.insertMany(cleanedItems);
          console.log(`[Database Seeding] Seeding successful. ${items.length} items inserted.`);
        }
      } catch (err) {
        const error = err as { code?: string };
        if (error.code !== "ENOENT") {
          console.error(`[Database Seeding] Error reading local file for ${collectionName}:`, err);
        }
      }
    }
    seededCollections.add(collectionName);
  } catch (err) {
    console.error(`[Database Seeding] Error verifying seeding for ${collectionName}:`, err);
  }
}

// --- Generic Helpers ---
async function readData<T>(collectionName: string, localFilePath: string): Promise<T[]> {
  const db = await getMongoDb();
  if (db) {
    await ensureSeeded(collectionName, localFilePath);
    const items = await db.collection(collectionName).find({}).toArray();
    return items.map(stripId) as unknown as T[];
  } else {
    try {
      const data = await fs.readFile(localFilePath, "utf-8");
      return JSON.parse(data) as T[];
    } catch {
      return [];
    }
  }
}

async function writeData<T>(collectionName: string, localFilePath: string, data: T[]): Promise<void> {
  const db = await getMongoDb();
  if (db) {
    const collection = db.collection(collectionName);
    await collection.deleteMany({});
    if (data.length > 0) {
      const cleaned = data.map(stripId);
      await collection.insertMany(cleaned);
    }
  } else {
    await fs.mkdir(path.dirname(localFilePath), { recursive: true });
    await fs.writeFile(localFilePath, JSON.stringify(data, null, 2), "utf-8");
  }
}

// --- 3D Products CRUD ---
export async function getProducts3D(): Promise<Product3D[]> {
  return readData<Product3D>("products3d", PRODUCTS_FILE);
}

export async function saveProducts3D(products: Product3D[]): Promise<void> {
  await writeData<Product3D>("products3d", PRODUCTS_FILE, products);
}

// --- Projects CRUD ---
export async function getProjects(): Promise<Project[]> {
  return readData<Project>("projects", PROJECTS_FILE);
}

export async function saveProjects(projects: Project[]): Promise<void> {
  await writeData<Project>("projects", PROJECTS_FILE, projects);
}

// --- Blogs CRUD ---
export async function getBlogs(): Promise<Blog[]> {
  return readData<Blog>("blogs", BLOG_FILE);
}

export async function saveBlogs(blogs: Blog[]): Promise<void> {
  await writeData<Blog>("blogs", BLOG_FILE, blogs);
}

// --- Leads CRUD ---
export async function getLeads(): Promise<Lead[]> {
  return readData<Lead>("leads", LEADS_FILE);
}

export async function saveLeads(leads: Lead[]): Promise<void> {
  await writeData<Lead>("leads", LEADS_FILE, leads);
}

// --- Subscribers CRUD ---
export async function getSubscribers(): Promise<Subscriber[]> {
  return readData<Subscriber>("subscribers", SUBSCRIBERS_FILE);
}

export async function saveSubscribers(subscribers: Subscriber[]): Promise<void> {
  await writeData<Subscriber>("subscribers", SUBSCRIBERS_FILE, subscribers);
}
