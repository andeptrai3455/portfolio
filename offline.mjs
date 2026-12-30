import { build } from "vite";
import fs from "node:fs";
import { resolve } from "node:path";

// Local CVs are optional. Production deployments do not use the private folder.
const inline = (name, type) =>
  "data:" + type + ";base64," + fs.readFileSync("public/" + name, "base64");
const cv = (lang) => {
  const file = "public/cv/Tran-Ngoc-An-" + lang + ".pdf";
  return fs.existsSync(file)
    ? "data:application/pdf;base64," + fs.readFileSync(file, "base64")
    : null;
};
const assets = {
  logo: inline("an.svg", "image/svg+xml"),
  beach: inline("beach.jpg", "image/jpeg"),
  VI: cv("VI"),
  EN: cv("EN"),
};
const { output } = await build({
  mode: "offline",
  logLevel: "error",
  define: { __PORTFOLIO_FILES__: JSON.stringify(assets) },
  build: {
    write: false,
    assetsInlineLimit: () => true,
    modulePreload: false,
    rolldownOptions: { output: { codeSplitting: false, format: "iife" } },
  },
});
const scripts = output.filter((x) => x.type === "chunk");
if (scripts.length !== 1) throw new Error("Expected a single offline script");
const js = scripts[0].code.replace(/<\/script/gi, "<\\/script");
const css = output
  .filter((x) => x.fileName.endsWith(".css"))
  .map((x) => x.source)
  .join("\n");
const file = resolve(process.argv[2] || "../An-Interactive.html");
fs.writeFileSync(
  file,
  `<!doctype html>
<html lang="vi"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Trần Ngọc An — Software Developer</title>
<link rel="icon" href="${assets.logo}">
<style>${css}</style>
</head><body><div id="root"></div><script>${js}</script></body></html>`,
);
console.log(file);
