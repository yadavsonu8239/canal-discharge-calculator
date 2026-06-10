import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Canal Water Discharge Calculator",
    short_name: "Canal Discharge",
    description:
      "Calculate canal water discharge (Cusecs) for field use. Works offline.",
    start_url: "/",
    display: "standalone",
    background_color: "#172554",
    theme_color: "#172554",
    orientation: "portrait-primary",
    categories: ["utilities", "productivity"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
