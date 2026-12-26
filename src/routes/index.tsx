import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/pies-i-kot/Landing";
import content from "@/content/pies-i-kot.json";

const title = content.title + " | polisa.one";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: content.description },
      { property: "og:title", content: title },
      { property: "og:description", content: content.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Landing,
});
