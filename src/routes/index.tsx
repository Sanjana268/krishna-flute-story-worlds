import { createFileRoute } from "@tanstack/react-router";

import { DivasyaExperience } from "@/components/divasya/DivasyaExperience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Divasya Kids — A World of Wonder" },
      {
        name: "description",
        content:
          "Step into Vrindavan, meet Krishna and Moru, and discover stories, wisdom, and the wonders of ancient India.",
      },
      { property: "og:title", content: "Divasya Kids — A World of Wonder" },
      {
        property: "og:description",
        content:
          "A magical world of stories and adventures awaits little explorers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: DivasyaExperience,
});