import { chromium } from "playwright";
import { loadEnv } from "vite";
import fs from "node:fs";
import { content } from "./data.js";
const env = loadEnv("development", process.cwd());
const contact = [env.VITE_CONTACT_EMAIL, env.VITE_ZALO_URL?.split("/").pop()]
  .filter(Boolean)
  .join(" · ");
fs.mkdirSync("private", { recursive: true });
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
page.on("pageerror", console.error);
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.screenshot({ path: "/tmp/s.png" });
await page.locator(".hero").screenshot({ path: "public/cover.jpg" });
await page.locator(".lang").click();
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: "/tmp/m.png" });
await page.locator(".card").first().click();
await page.waitForSelector("dialog[open]");
await page.keyboard.press("Escape");
await page.goto("http://localhost:3000/blog");
await page.locator(".post").last().click();
await page.waitForSelector("dialog[open]");
await page.keyboard.press("Escape");
for (let lang of ["VI", "EN"]) {
  const t = (a, b) => (lang === "VI" ? b : a);
  let { jobs, projects } = content(t);
  await page.setContent(`<style>body{font:14px/1.55 Arial;color:#252931;margin:55px}h1{font-size:40px;margin:0;letter-spacing:-2px}h2{color:#0666bf;font-size:15px;border-bottom:1px solid #ccd;padding-bottom:5px;margin-top:27px}h3{margin:15px 0 4px;font-size:15px}small{float:right;font-size:13px;font-weight:400}</style>
<h1>Trần Ngọc An</h1>Software Developer · React & TypeScript · Da Nang, Vietnam<br>${contact}
<h2>${t("Experience", "Kinh nghiệm")}</h2>${jobs
    .slice(0, 2)
    .map(
      ([date, name, role, body]) =>
        `<h3><small>${date}</small>${name} · ${role}</h3>${body}`,
    )
    .join("")}
<h2>${t("Selected personal projects · AI-assisted", "Dự án cá nhân · có AI hỗ trợ")}</h2>${projects
    .filter((project) => project.links.length)
    .map(
      ({ title: name, tech, body, links }) =>
        `<h3>${name} · ${tech}</h3>${body}<br>${links.map(([label, url]) => `<a href="${url}">${label}</a>`).join(" · ")}`,
    )
    .join("")}
<h2>${t("Skills", "Kỹ năng")}</h2>React, JavaScript, TypeScript, Redux Toolkit, Zustand, SCSS, CSS Modules, Tailwind CSS, Ant Design, Fluent UI, Material UI, SharePoint, SPFx, Git, Jira, Figma
<h2>${t("Education", "Học vấn")}</h2>${jobs[2].join("　")}`);
  await page.pdf({
    path: "private/Tran-Ngoc-An-" + lang + ".pdf",
    format: "A4",
  });
}
await browser.close();
