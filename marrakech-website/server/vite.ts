import express, { type Express } from "express";
import type { Server } from "node:http";
import path from "node:path";

export function log(message: string) { console.log(message); }

export async function setupVite(app: Express, server: Server) {
  const { createServer } = await import("vite");
  const vite = await createServer({ server: { middlewareMode: true, hmr: { server } } });
  app.use(vite.middlewares);
}

export function serveStatic(app: Express) {
  const root = path.resolve("dist/public");
  app.use(express.static(root));
  app.get("*", (_, res) => res.sendFile(path.join(root, "index.html")));
}
