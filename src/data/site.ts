/** Site-wide settings. The base URL is configured as `site` in `astro.config.ts`. */
export const site = {
  title: "Tanzgefühl - Tanzunterricht mit Begeisterung",
  lang: "de",
  locale: "de_DE",
  shareImage: "/assets/img/SharePreview.jpg",
  /** Name and alternate names published as structured data for search engines. */
  seo: {
    name: "Tanzgefühl Tanzunterricht in Bonn",
    alternateNames: [
      "Tanzgefühl - Tanzunterricht in Bonn",
      "Tanzgefühl in Bonn",
      "Tanzgefühl Bonn",
      "Tanzgefühl",
      "Tanzgefühl - Tanzunterricht mit Begeisterung",
      "Lukas Waslowski | Tanzgefühl - Tanzunterricht mit Begeisterung",
      "Lukas Waslowski | Tanzgefühl",
    ],
  },
} as const;
