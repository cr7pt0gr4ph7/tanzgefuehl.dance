/**
 * Former page locations, grouped by the page they redirect to.
 *
 * Each entry is the path of an HTML file without its extension: `foo` serves `/foo`,
 * whereas `foo/index` serves `/foo/`.
 */
export const redirects: Readonly<Record<string, readonly string[]>> = {
  "/": [
    "privatstunden",
    "privatstunden/index",
    "tanzen/daheim",
    "tanzen/daheim/index",
    "tanzen/zuhause",
    "tanzen/zuhause/index",
    "tanzen/zuhause/bequem-zuhause-tanzen-lernen-mit-individuellem-unterricht",
    "tanzen/zuhause/bequem-zuhause-tanzen-lernen-mit-individuellem-unterricht/index",
    "tanzen/privatstunden",
    "tanzen/privatstunden/index",
    "tanzen/privatstunden/bequem-zuhause-tanzen-lernen-mit-individuellem-unterricht",
    "tanzen/bequem-zuhause-tanzen-lernen-mit-individuellem-unterricht",
    "tanzen/bequem-zuhause-tanzen-lernen-mit-individuellem-unterricht/index",
  ],
  "/hochzeitstanz/": ["hochzeitstanz"],
  "/team/": ["team"],
  "/workshops/": ["workshops"],
};
