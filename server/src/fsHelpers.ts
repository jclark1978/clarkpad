import fs from "node:fs/promises";
import path from "node:path";

export type NoteMetadata = {
  id: string;
  title: string;
  path: string;
  tags: string[];
};

export type TreeNode = {
  name: string;
  path: string;
  type: "file" | "folder";
  children?: TreeNode[];
};

const isMarkdown = (filename: string) => filename.toLowerCase().endsWith(".md");

export async function ensureVault(vaultRoot: string) {
  await fs.mkdir(vaultRoot, { recursive: true });
}

export async function readTree(root: string, rel = ""): Promise<TreeNode[]> {
  const dir = path.join(root, rel);
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const folders: TreeNode[] = [];
  const files: TreeNode[] = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const entryRel = path.join(rel, entry.name);
    if (entry.isDirectory()) {
      const children = await readTree(root, entryRel);
      folders.push({
        name: entry.name,
        path: entryRel,
        type: "folder",
        children
      });
    } else if (entry.isFile() && isMarkdown(entry.name)) {
      files.push({
        name: entry.name,
        path: entryRel,
        type: "file"
      });
    }
  }

  folders.sort((a, b) => a.name.localeCompare(b.name));
  files.sort((a, b) => a.name.localeCompare(b.name));

  return [...folders, ...files];
}

export async function readNote(vaultRoot: string, relPath: string) {
  const full = path.join(vaultRoot, relPath);
  return fs.readFile(full, "utf8");
}

export async function writeNote(vaultRoot: string, relPath: string, content: string) {
  const full = path.join(vaultRoot, relPath);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, content, "utf8");
}

export async function deleteEntry(vaultRoot: string, relPath: string) {
  const full = path.join(vaultRoot, relPath);
  await fs.rm(full, { recursive: true, force: true });
}

export async function renameEntry(
  vaultRoot: string,
  fromRel: string,
  toRel: string
) {
  const fromFull = path.join(vaultRoot, fromRel);
  const toFull = path.join(vaultRoot, toRel);
  await fs.mkdir(path.dirname(toFull), { recursive: true });
  await fs.rename(fromFull, toFull);
}

export async function searchVault(
  vaultRoot: string,
  query: string
): Promise<{ note: NoteMetadata; snippet: string }[]> {
  const results: { note: NoteMetadata; snippet: string }[] = [];

  async function walk(rel = "") {
    const dir = path.join(vaultRoot, rel);
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const entryRel = path.join(rel, entry.name);
      const full = path.join(vaultRoot, entryRel);
      if (entry.isDirectory()) {
        await walk(entryRel);
      } else if (entry.isFile() && isMarkdown(entry.name)) {
        const content = await fs.readFile(full, "utf8");
        const lowerContent = content.toLowerCase();
        const lowerQuery = query.toLowerCase();
        const title = entry.name.replace(/\.md$/i, "");
        const tags = Array.from(new Set((content.match(/#[a-zA-Z0-9/_-]+/g) || []).map(t => t.slice(1))));

        const index = lowerContent.indexOf(lowerQuery);
        if (index !== -1 || title.toLowerCase().includes(lowerQuery)) {
          const snippetStart = Math.max(0, index - 40);
          const snippetEnd = Math.min(content.length, index + query.length + 40);
          const snippet =
            index === -1
              ? content.slice(0, 80)
              : content.slice(snippetStart, snippetEnd).replace(/\s+/g, " ");

          results.push({
            note: {
              id: entryRel,
              title,
              path: entryRel,
              tags
            },
            snippet
          });
        }
      }
    }
  }

  await walk();
  return results;
}

