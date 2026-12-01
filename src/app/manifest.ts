import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tátra Túra 2027",
    short_name: "Tátra Túra 2027",
    description:
      "Családi utazási notesz a szlovákiai Magas-Tátra téli utazáshoz: szállás, programok, Koliba éttermek, wellness, webkamerák és közlekedés.",
    start_url: "/",
    display: "standalone",
    background_color: "#060c14",
    theme_color: "#060c14",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
