// Копирует артефакты реестра в public/registry для локальной разработки.
//
// Источник по приоритету: соседний клон `../lattice-registry` (свежие файлы
// сразу после `npm run build`), иначе — публичный GitHub Pages.
// В CI реестр кладётся в dist напрямую (см. .github/workflows/deploy.yml).

import { copyFile, mkdir, readdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const DEST = path.resolve("public/registry");
const NEIGHBOUR = path.resolve("../lattice-registry");
const REMOTE = "https://xevfy.github.io/lattice-registry";

const files = ["index.json", "index.json.sig"];

await mkdir(path.join(DEST, "projects"), { recursive: true });

if (existsSync(path.join(NEIGHBOUR, "index.json"))) {
  for (const file of files) {
    if (existsSync(path.join(NEIGHBOUR, file))) {
      await copyFile(path.join(NEIGHBOUR, file), path.join(DEST, file));
    }
  }
  const projects = await readdir(path.join(NEIGHBOUR, "projects"));
  for (const file of projects.filter((name) => name.endsWith(".project.json"))) {
    await copyFile(path.join(NEIGHBOUR, "projects", file), path.join(DEST, "projects", file));
  }
  console.log("registry: скопировано из ../lattice-registry");
} else {
  for (const file of files) {
    const response = await fetch(`${REMOTE}/${file}`);
    if (!response.ok) throw new Error(`${REMOTE}/${file}: HTTP ${response.status}`);
    await writeFile(path.join(DEST, file), Buffer.from(await response.arrayBuffer()));
  }
  const index = JSON.parse(await readFile(path.join(DEST, "index.json"), "utf8"));
  await Promise.all(
    index.projects.map(async (project) => {
      const file = `${project.id}.project.json`;
      const response = await fetch(`${REMOTE}/projects/${file}`);
      if (!response.ok) throw new Error(`${REMOTE}/projects/${file}: HTTP ${response.status}`);
      await writeFile(path.join(DEST, "projects", file), Buffer.from(await response.arrayBuffer()));
    }),
  );
  console.log("registry: скачано с", REMOTE);
}
