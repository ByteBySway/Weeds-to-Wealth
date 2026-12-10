// Vercel Serverless Function entrypoint: GET /api/health
export default function handler(_req: any, res: any) {
  const configured = Boolean((process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "").trim());
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    runtime: "vercel-serverless",
    geminiConfigured: configured,
  });
}
