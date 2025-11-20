import React, { useEffect, useState } from "react";
import { fetchTree, fetchNote, saveNote, searchNotes, fetchConfig, TreeNode } from "./api";
import { Editor } from "./Editor";

type SearchResult = {
  note: { id: string; title: string; path: string; tags: string[] };
  snippet: string;
};

export const App: React.FC = () => {
  const [tree, setTree] = useState<TreeNode[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [isDirty, setIsDirty] = useState(false);
  const [vaultRoot, setVaultRoot] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    void (async () => {
      const cfg = await fetchConfig();
      setVaultRoot(cfg.vaultRoot);
      await refreshTree();
    })();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setResults([]);
      return;
    }
    const handle = setTimeout(async () => {
      const r = await searchNotes(search.trim());
      setResults(r);
    }, 250);
    return () => clearTimeout(handle);
  }, [search]);

  async function refreshTree() {
    const t = await fetchTree();
    setTree(t);
  }

  async function handleNewNote() {
    const title = prompt("New note title:");
    if (!title) return;
    const slug =
      title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "note";
    const id = `${slug}.md`;
    const initial = `# ${title}\n\n`;
    await saveNote(id, initial);
    await refreshTree();
    await openNote(id);
  }

  async function openNote(id: string) {
    if (isDirty && selectedId && !confirm("Discard unsaved changes?")) return;
    setSelectedId(id);
    const n = await fetchNote(id);
    setContent(n.content);
    setIsDirty(false);
  }

  async function handleSave() {
    if (!selectedId) return;
    await saveNote(selectedId, content);
    setIsDirty(false);
    await refreshTree();
  }

  function renderTree(nodes: TreeNode[]) {
    return (
      <ul>
        {nodes.map(node => (
          <li key={node.path}>
            {node.type === "folder" ? (
              <>
                <div className="tree-folder">{node.name}</div>
                {node.children && renderTree(node.children)}
              </>
            ) : (
              <button
                className={
                  "tree-file" +
                  (selectedId === node.path ? " tree-file-selected" : "")
                }
                onClick={() => void openNote(node.path)}
              >
                {node.name.replace(/\.md$/i, "")}
              </button>
            )}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <header className="sidebar-header">
          <div>
            Vault
            {vaultRoot && (
              <div className="vault-path">
                {vaultRoot}
              </div>
            )}
          </div>
          <button className="new-note-button" onClick={() => void handleNewNote()}>
            + New note
          </button>
        </header>
        <div className="tree">{renderTree(tree)}</div>
      </aside>
      <main className="main">
        <header className="main-header">
          <div className="search-wrapper">
            <input
              className="search-input"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search.trim() && results.length > 0 && (
              <div className="search-dropdown">
                {results.map(r => (
                  <button
                    key={r.note.id}
                    className="search-result"
                    onClick={() => {
                      void openNote(r.note.path);
                      setSearch("");
                      setResults([]);
                    }}
                  >
                    <div className="search-title">{r.note.title}</div>
                    <div className="search-path">{r.note.path}</div>
                    <div className="search-snippet">{r.snippet}</div>
                    {r.note.tags.length > 0 && (
                      <div className="search-tags">
                        {r.note.tags.map(t => (
                          <span key={t} className="tag">
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={() => void handleSave()} disabled={!isDirty || !selectedId}>
            Save
          </button>
        </header>
        <section className="content">
          <div className="editor-pane">
            {selectedId ? (
              <Editor
                value={content}
                onChange={v => {
                  setContent(v);
                  setIsDirty(true);
                }}
              />
            ) : (
              <div className="placeholder">Select a note from the left, or create a new one.</div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
