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
        src: "/icon",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/me/nav-avatar.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
