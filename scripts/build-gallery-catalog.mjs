import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "studio-gallery", "catalog.json");
const ignored = new Set([".git", "node_modules", ".github", "studio-gallery"]);
const imageExtensions = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"]);

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory() && ignored.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else if (entry.isFile()) files.push(absolute);
  }
  return files;
}

const allFiles = await walk(root);
const relative = (file) => path.relative(root, file).split(path.sep).join("/");
const documents = allFiles
  .filter((file) => file.toLowerCase().endsWith(".md"))
  .map((file) => ({
    path: relative(file),
    title: path.basename(file, ".md").replaceAll("-", " ").replaceAll("_", " "),
    group: relative(file).split("/")[0]
  }))
  .sort((a, b) => a.path.localeCompare(b.path));
const images = allFiles
  .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
  .map((file) => ({ path: relative(file), name: path.basename(file) }))
  .sort((a, b) => a.path.localeCompare(b.path));

const ideasPath = path.join(root, "IDEAS_BACKLOG.md");
let ideas = [];
try {
  const content = await fs.readFile(ideasPath, "utf8");
  ideas = [...content.matchAll(/^##\s+(IDEA-\d+)\s+—\s+(.+)$/gm)].map((match) => ({
    id: match[1],
    title: match[2].trim()
  }));
} catch {}

const catalog = {
  generatedAt: new Date().toISOString(),
  studio: { name: "AndyDev Game Lab", repository: "andydev-game-lab/game-studio-hub" },
  projects: [{
    id: "GAME-001",
    name: "Cacería de dinosaurios",
    status: "Diseño",
    description: "Exploración, cacería y ecología emergente en un territorio habitado por fauna moderna y prehistórica.",
    root: "projects/GAME-001",
    cover: null,
    documents: documents.filter((doc) => doc.path.startsWith("projects/GAME-001/")),
    images: images.filter((image) => image.path.startsWith("projects/GAME-001/"))
  }],
  studioDocuments: documents.filter((doc) => doc.path.startsWith("docs/") || doc.path === "README.md" || doc.path === "PROJECT_REGISTRY.md"),
  ideas,
  images
};

await fs.writeFile(output, JSON.stringify(catalog, null, 2) + "\n", "utf8");
console.log(`Studio Gallery catalog generated: ${documents.length} documents, ${images.length} images, ${ideas.length} parked ideas.`);
