import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://xn--tanzgefhl-w9a.dance",
  // Emit `impressum.astro` as `/impressum.html`, but `team/index.astro` as `/team/index.html`,
  // so that the public URLs match the structure of `src/pages`.
  build: { format: "preserve" },
  // Collapse whitespace the way HTML does. The JSX-like mode would drop spaces between inline elements.
  compressHTML: true,
  vite: {
    build: {
      // Keep in sync with .browserslistrc
      target: ["chrome61", "firefox60", "safari12", "ios12"],
    },
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 5.3 still relies on these deprecated Sass features.
          quietDeps: true,
          silenceDeprecations: ["import"],
        },
      },
    },
  },
});
