import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { handleDemo } from "./routes/demo";
import { handleImageUpload } from "./routes/upload";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Serve static files from public directory (including uploads)
  app.use(
    "/uploads",
    express.static(path.join(process.cwd(), "public", "uploads")),
  );
  app.use(express.static(path.join(process.cwd(), "public")));

  // API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Image upload endpoint
  app.post("/api/upload", handleImageUpload);

  return app;
}
