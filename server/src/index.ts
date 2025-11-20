import express from "express";
import cors from "cors";
import path from "node:path";
import { config } from "./config";
import {
  ensureVault,
  readTree,
  readNote,
  writeNote,
  deleteEntry,
  renameEntry,
  searchVault
} from "./fsHelpers";

async function main() {
  await ensureVault(config.vaultRoot);

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "10mb" }));

  app.get("/api/config", (_req, res) => {
    res.json({
      vaultRoot: config.vaultRoot,
      port: config.port
    });
  });

  app.get("/api/tree", async (_req, res, next) => {
    try {
      const tree = await readTree(config.vaultRoot);
      res.json(tree);
    } catch (err) {
      next(err);
    }
  });

  app.get("/api/notes", async (req, res, next) => {
    try {
      const id = String(req.query.id || "");
      if (!id) {
        res.status(400).json({ error: "Missing id" });
        return;
      }
      const content = await readNote(config.vaultRoot, id);
      res.json({ id, content });
    } catch (err) {
      next(err);
    }
  });

  app.post("/api/notes", async (req, res, next) => {
    try {
      const { id, content } = req.body as { id: string; content: string };
      if (!id) {
        res.status(400).json({ error: "Missing id" });
        return;
      }
      await writeNote(config.vaultRoot, id, content || "");
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  app.delete("/api/entries", async (req, res, next) => {
    try {
      const id = String(req.query.id || "");
      if (!id) {
        res.status(400).json({ error: "Missing id" });
        return;
      }
      await deleteEntry(config.vaultRoot, id);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  app.post("/api/entries/rename", async (req, res, next) => {
    try {
      const { fromId, toId } = req.body as { fromId: string; toId: string };
      if (!fromId || !toId) {
        res.status(400).json({ error: "Missing fromId or toId" });
        return;
      }
      await renameEntry(config.vaultRoot, fromId, toId);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  app.get("/api/search", async (req, res, next) => {
    try {
      const q = String(req.query.q || "").trim();
      if (!q) {
        res.json([]);
        return;
      }
      const results = await searchVault(config.vaultRoot, q);
      res.json(results);
    } catch (err) {
      next(err);
    }
  });

  const assetsDir = path.join(config.vaultRoot, "assets");
  app.use("/vault/assets", express.static(assetsDir));

  if (process.env.NODE_ENV === "production") {
    const clientDir = path.resolve(__dirname, "../client");
    app.use(express.static(clientDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(clientDir, "index.html"));
    });
  }

  app.use(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    (err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
      console.error(err);
      res.status(500).json({ error: "Internal server error" });
    }
  );

  app.listen(config.port, () => {
    console.log(`ClarkPad server running on http://localhost:${config.port}`);
  });
}

main().catch(err => {
  console.error("Fatal error starting server", err);
  process.exit(1);
});

