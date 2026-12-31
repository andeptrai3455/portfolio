import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteOrigin = env.SITE_ORIGIN ||
    (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : "");

  return {
    plugins: [{
      name: "social-preview",
      transformIndexHtml(html) {
        const marker = "<!-- Social preview image -->";
        if (!siteOrigin) return html.replace(marker, "");

        const origin = new URL(siteOrigin);
        if (origin.protocol !== "https:" || origin.username || origin.password ||
            origin.pathname !== "/" || origin.search || origin.hash) {
          throw new Error("SITE_ORIGIN must be a bare HTTPS origin");
        }
        return html.replace(marker, `<meta property="og:image" content="${origin.origin}/cover.jpg" />`);
      },
    }],
  };
});
