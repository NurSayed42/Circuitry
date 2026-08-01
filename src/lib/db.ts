import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

export type Project = {
  id: string;
  title: string;
  slug: string;
  category: "web" | "mobile" | "software" | "ai";
  summary: string;
  description: string;
  stack: string[];
  status: string;
  confidential: boolean;
  image: string;
  featured: boolean;
};

export type Message = {
  id: string;
  name: string;
  email: string;
  service: string;
  message: string;
  createdAt: string;
};

type DBShape = {
  projects: Project[];
  messages: Message[];
};

function readDB(): DBShape {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeDB(data: DBShape) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export function getProjects(): Project[] {
  return readDB().projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return readDB().projects.find((p) => p.slug === slug);
}

export function createProject(project: Project) {
  const db = readDB();
  db.projects.unshift(project);
  writeDB(db);
  return project;
}

export function updateProject(id: string, updates: Partial<Project>) {
  const db = readDB();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.projects[idx] = { ...db.projects[idx], ...updates };
  writeDB(db);
  return db.projects[idx];
}

export function deleteProject(id: string) {
  const db = readDB();
  db.projects = db.projects.filter((p) => p.id !== id);
  writeDB(db);
}

export function getMessages(): Message[] {
  return readDB().messages;
}

export function createMessage(message: Message) {
  const db = readDB();
  db.messages.unshift(message);
  writeDB(db);
  return message;
}
