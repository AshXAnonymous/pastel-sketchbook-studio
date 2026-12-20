import { createFileRoute } from "@tanstack/react-router";
import { dayMs, progressCacheMs } from "@/data/progress";
import { getProgress } from "@/lib/progress.server";

async function progressResponse({ params, request }) {
  const { platform } = params;
  const headers = { "Cache-Control": "no-store" };
  if (platform !== "github" && platform !== "leetcode") {
    return Response.json({ error: "Unknown progress platform" }, { status: 404, headers });
  }

  const progress = await getProgress(platform);
  if (!progress) {
    return Response.json(
      { error: "Progress is temporarily unavailable" },
      { status: 503, headers },
    );
  }

  // Reuse a fresh public snapshot across Vercel invocations and expire it at UTC midnight.
  if (request.method === "GET" && !progress.stale && !progress.partial) {
    const now = Date.now();
    const untilMidnight = Date.parse(progress.day) + dayMs - now;
    const remainingFreshness = Date.parse(progress.updatedAt) + progressCacheMs - now;
    const seconds = Math.floor(Math.min(untilMidnight, remainingFreshness) / 1000);
    if (seconds > 0) {
      headers["Cache-Control"] = "public, max-age=0, must-revalidate";
      headers["Vercel-CDN-Cache-Control"] = `public, s-maxage=${seconds}`;
    }
  }
  return Response.json(progress, { headers });
}

export const Route = createFileRoute("/api/progress/$platform")({
  server: {
    handlers: {
      GET: progressResponse,
      POST: progressResponse,
    },
  },
});
