import { toLang } from "@/lib/i18n";
import { SITE_NAME, siteDescription, siteTitle } from "@/lib/site";

/** Lets a phone put the site on its home screen, in the right language. */
export const dynamic = "force-static";

export async function GET(_request: Request, { params }: RouteContext<"/[lang]/manifest.webmanifest">) {
  const lang = toLang((await params).lang);
  return Response.json(
    {
      id: "/",
      name: siteTitle[lang],
      short_name: SITE_NAME,
      description: siteDescription[lang],
      lang,
      start_url: `/${lang}`,
      scope: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#0a4da2",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );
}
