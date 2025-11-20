export type TreeNode = {
  name: string;
  path: string;
  type: "file" | "folder";
  children?: TreeNode[];
};

export type AppConfig = {
  vaultRoot: string;
  port: number;
};

export async function fetchConfig(): Promise<AppConfig> {
  const res = await fetch("/api/config");
  return res.json();
}

export async function fetchTree(): Promise<TreeNode[]> {
  const res = await fetch("/api/tree");
  return res.json();
}

export async function fetchNote(id: string): Promise<{ id: string; content: string }> {
  const res = await fetch(`/api/notes?id=${encodeURIComponent(id)}`);
  return res.json();
}

export async function saveNote(id: string, content: string): Promise<void> {
  await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, content })
  });
}

export async function searchNotes(
  q: string
): Promise<{ note: { id: string; title: string; path: string; tags: string[] }; snippet: string }[]> {
  const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
  return res.json();
}
