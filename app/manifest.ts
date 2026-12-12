import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chiedozie Onyekwelu (Dozie) — Full-Stack Software Engineer",
    short_name: "Chiedozie",
    description:
      "Full-Stack Software Engineer building production-ready web & mobile applications with Next.js, TypeScript, React, React Native, Node.js, and Convex.",
    start_url: "/",
    display: "standalone",
    background_color: "#100E0D",
    theme_color: "#100E0D",
    icons: [
      {
        src: "/icon-192.png?v=3",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png?v=3",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico?v=3",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
