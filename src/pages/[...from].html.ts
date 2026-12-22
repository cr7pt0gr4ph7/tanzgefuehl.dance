import type { APIRoute, GetStaticPaths } from "astro";
import { redirects } from "../data/redirects";

interface Props {
  target: string;
}

export const getStaticPaths = (() =>
  Object.entries(redirects).flatMap(([target, sources]) =>
    sources.map((from) => ({ params: { from }, props: { target } })),
  )) satisfies GetStaticPaths;

/** GitHub Pages has no server-side redirects, so we publish a small HTML page instead. */
export const GET: APIRoute<Props> = ({ props, site }) => {
  const url = new URL(props.target, site).href;

  return new Response(
    `<!DOCTYPE html>
<html lang="de">
  <meta charset="utf-8">
  <title>Weiterleitung&hellip;</title>
  <link rel="canonical" href="${url}">
  <script>location="${url}"</script>
  <meta http-equiv="refresh" content="0; url=${url}">
  <meta name="robots" content="noindex">
  <h1>Weiterleitung&hellip;</h1>
  <a href="${url}">Klicken Sie hier, falls Sie nicht automatisch weitergeleitet werden.</a>
</html>
`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
};
