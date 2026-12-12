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
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/me/nav-avatar.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
