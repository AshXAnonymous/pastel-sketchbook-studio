import { createFileRoute } from "@tanstack/react-router";
import { getProgress } from "@/lib/progress.server";

export const Route = createFileRoute("/api/progress/$platform")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { platform } = params;
        if (platform !== "github" && platform !== "leetcode") {
          return Response.json({ error: "Unknown progress platform" }, { status: 404 });
        }

        try {
          const progress = await getProgress(platform);
          const cache =
            progress.stale || progress.partial
              ? "max-age=0, s-maxage=60"
              : "max-age=60, s-maxage=900";
          return Response.json(progress, {
            headers: { "Cache-Control": `public, ${cache}, stale-while-revalidate=60` },
          });
        } catch {
          return Response.json(
            { error: "Progress is temporarily unavailable" },
            { status: 503, headers: { "Cache-Control": "no-store" } },
          );
        }
      },
    },
  },
});
