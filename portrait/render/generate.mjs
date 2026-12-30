import { chromium } from "playwright";
import fs from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.argv[2] || resolve(root, "../frames"));
fs.mkdirSync(output, { recursive: true });
const poses = new Map([[0, {}]]);
// Rotation travels through five distances per direction.
for (const [first, x, y] of [
  [16, -1, 0],
  [48, 1, 0],
  [84, 0, -1],
  [115, 0, 1],
]) {
  [0.16, 0.38, 0.64, 0.87, 1].forEach((t, i) =>
    poses.set(first + i, { x: x * t, y: y * t }),
  );
}
[0.22, 0.66, 1, 0.9, 0.55, 0.16].forEach((t, i) =>
  poses.set(9 + i, { shut: [t, t] }),
);
for (const side of [-1, 1]) {
  [0.17, 0.48, 0.8, 1, 0.88, 0.62, 0.34, 0.11].forEach((t, i) => {
    poses.set((side === -1 ? 201 : 211) + i, {
      shut: side === -1 ? [t, 0] : [0, t],
      lift: 0.18 * t,
      tilt: side * 0.82 * t,
    });
  });
}
const ease = (t) => {
  t = Math.max(0, Math.min(t, 1));
  return t * t * (3 - 2 * t);
};
[138, 139, 140, 141, 142, 143, 144, 146, 148, 150, 153].forEach((id, i) => {
  const t = (i + 1) / 11;
  poses.set(id, {
    smile: ease((t - 0.08) / 0.86),
    lift: ease(t / 0.87),
    tilt: ease(t),
    nod: Math.sin(t * Math.PI) * 0.9 - 0.12 * t,
  });
});
[179, 180, 181, 182, 183, 184, 185].forEach((id, i) => {
  const t = (7 - i) / 12;
  poses.set(id, {
    smile: ease(t),
    lift: ease(t * 1.08),
    tilt: ease(t),
    nod: -0.18 * Math.sin(t * Math.PI),
  });
});
const binary = process.env.CHROMIUM_PATH || "/usr/bin/chromium";
const browser = await chromium.launch({
  executablePath: fs.existsSync(binary) ? binary : undefined,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage();
  p.on("console", (m) => {
    if (m.type() === "error") console.error(m.text().slice(0, 1500));
  });
  p.on("pageerror", (e) => console.error(e.message));
  // Keep everything local. The atlas and renderer are build inputs only.
  const local = new Map([
    ["/model.js", resolve(root, "model.js")],
    ["/expressions.png", resolve(root, "expressions.png")],
    [
      "/three.module.js",
      resolve(root, "../../node_modules/three/build/three.module.js"),
    ],
    [
      "/three.core.js",
      resolve(root, "../../node_modules/three/build/three.core.js"),
    ],
  ]);
  await p.route("**/*", (r) => {
    const path = new URL(r.request().url()).pathname;
    if (path === "/")
      return r.fulfill({
        contentType: "text/html",
        body: '<script type="importmap">{"imports":{"three":"/three.module.js"}}</script>',
      });
    return local.has(path) ? r.fulfill({ path: local.get(path) }) : r.abort();
  });
  await p.goto("http://portrait.local/");
  await p.evaluate(async () => {
    window.draw = await (await import("/model.js")).createRig();
  });
  const order = new Set([
    0,
    153,
    143,
    11,
    204,
    214,
    20,
    52,
    88,
    119,
    ...poses.keys(),
  ]);
  for (const id of order) {
    const webp = await p.evaluate((pose) => window.draw(pose), poses.get(id));
    fs.writeFileSync(
      resolve(output, String(id).padStart(3, "0") + ".webp"),
      Buffer.from(webp, "base64"),
    );
  }
  console.log(poses.size, "frames saved in", output);
} finally {
  await browser.close();
}
