import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { scanLeafCore } from "./api/scan-leaf";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing large JSON payloads (for base64 leaf image uploads)
app.use(express.json({ limit: "25mb" }));

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    runtime: "express-server",
    geminiConfigured: Boolean(
      (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "").trim()
    ),
  });
});

// Gemini Vision API endpoint for plant leaf biosecurity verification (shared with Vercel /api/scan-leaf.ts)
app.post("/api/scan-leaf", async (req, res) => {
  const result = await scanLeafCore(req.body);
  res.status(result.status).json(result.body);
});

// Vite middleware setup
async function startServer() {
  // Always serve static files from public directory directly (favicons, icons, manifest, svg)
  const publicPath = path.join(process.cwd(), "public");
  app.use(express.static(publicPath));

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false, // Explicitly disable Vite HMR WebSocket to eliminate "WebSocket closed without opened"
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Weeds to Wealth server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
