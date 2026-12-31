import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import {
  blink,
  gaze,
  smile,
  peakSmile,
  eyes,
  winkLeft,
  winkRight,
} from "./portrait/sequence.js";

const modeOffline = process.argv.includes("--offline");
const url = process.env.TEST_URL || "http://localhost:3000/";
const binary = process.env.CHROMIUM_PATH || "/usr/bin/chromium";
const browser = await chromium.launch({
  executablePath: fs.existsSync(binary) ? binary : undefined,
  args: ["--disable-webgl"],
});
const errors = [];
const html = modeOffline && fs.readFileSync("../An-Interactive.html");
const capture = process.argv.includes("--capture");
const output = process.env.CAPTURE_DIR || "/tmp";
const seen = (page, frame) =>
  page.waitForFunction((n) => window.seenFrames.includes(n), frame, {
    timeout: 8500,
  });
const pose = (page, frame) =>
  page.waitForFunction(
    (n) => Number(document.querySelector(".art img")?.dataset.frame) === n,
    frame,
    { timeout: 8000, polling: 24 },
  );

async function openPage(options, path = "") {
  const page = await browser.newPage(options);
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(8000);
  if (modeOffline) {
    // Give the standalone file a non-root path, block storage and deny all subrequests.
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new Error("Storage disabled");
        },
      });
    });
    await page.route("**/*", (route) => {
      if (route.request().isNavigationRequest())
        return route.fulfill({ contentType: "text/html", body: html });
      errors.push("External request: " + route.request().url().slice(0, 80));
      return route.abort();
    });
  }
  await page.addInitScript(() => {
    window.seenFrames = [];
    new MutationObserver((records) => {
      for (const { target } of records) {
        window.seenFrames.push(Number(target.dataset.frame));
      }
    }).observe(document, {
      subtree: true,
      attributes: true,
      attributeFilter: ["data-frame"],
    });
  });
  await page.goto(url + (modeOffline ? "local/An-Interactive.html" : path));
  await page.locator(".art img").waitFor();
  return page;
}
async function noOverflow(page) {
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
}
try {
  const p = await openPage({
    viewport: { width: 1366, height: 850 },
    locale: "vi-VN",
  });
  await seen(p, peakSmile);
  assert.equal(await p.locator(".hero h1").innerText(), "Trần Ngọc An.");
  await p.evaluate(() => document.fonts.ready);
  await noOverflow(p);
  if (capture)
    await p.screenshot({ path: output + "/An-Interactive.jpg", quality: 94 });
  await pose(p, 0);
  const art = p.locator(".art");
  const area = await art.boundingBox();
  const x = area.x + area.width * eyes.center[0],
    y = area.y + area.height * eyes.center[1];
  const pictures = new Set();
  for (const [dir, mx, my] of [
    ["left", 120, y],
    ["right", 1320, y],
    ["up", x, 10],
    ["down", x, 720],
  ]) {
    await p.mouse.move(mx, my);
    await pose(p, gaze[dir].at(-1));
    await p.locator(".art img").evaluate((img) => img.decode());
    pictures.add((await art.screenshot()).toString("base64"));
  }
  assert.equal(pictures.size, 4);
  await p.mouse.move(x, y);
  await pose(p, 0);
  console.log("Greeting, four directions and return to center passed");
  await art.click({
    position: {
      x: area.width * eyes.center[0],
      y: area.height * eyes.center[1],
    },
  });
  await pose(p, peakSmile);
  await pose(p, 0);
  await p.keyboard.press("Enter");
  await pose(p, peakSmile);
  await pose(p, 0);
  await seen(p, blink[2]);
  await pose(p, 0);
  const spot = ([u, v]) => ({ x: u * area.width, y: v * area.height });
  await art.click({ position: spot(eyes.left) });
  await pose(p, 204);
  await pose(p, 0);
  await art.click({ position: spot(eyes.right) });
  await pose(p, 214);
  await pose(p, 0);
  await p.mouse.move(x, y);
  await pose(p, 0);
  await p.keyboard.press("ArrowLeft");
  await pose(p, 204);
  await pose(p, 0);
  await p.mouse.move(area.x + area.width * 0.92, y);
  await pose(p, 52);
  await p.mouse.down();
  await pose(p, 0);
  await p.waitForTimeout(420);
  await p.mouse.move(area.x + 20, y);
  assert.equal(await art.locator("img").getAttribute("data-frame"), "0");
  await p.mouse.up();
  await pose(p, 20);
  await p.waitForTimeout(300);
  assert.equal(await art.locator("img").getAttribute("data-frame"), "20");
  const actual = new Set(await p.evaluate(() => window.seenFrames));
  for (const frame of new Set([
    ...winkLeft,
    ...winkRight,
    ...blink,
    ...smile,
    ...Object.values(gaze).flat(),
  ]))
    assert.ok(actual.has(frame), "Missing frame " + frame);
  console.log(
    "Smile, both winks, idle blink, long press and all 61 frames passed",
  );
  await p.locator(".tools button:nth-child(2)").click();
  await p.waitForSelector("html.dark");
  await p.locator(".lang").click();
  await p.waitForSelector('html[lang="en"]');
  const cv = p.locator(".outline");
  if (await cv.getAttribute("download")) {
    assert.equal(await cv.getAttribute("download"), "Tran-Ngoc-An-EN.pdf");
    if (modeOffline)
      assert.ok(
        (await cv.getAttribute("href")).startsWith(
          "data:application/pdf;base64,JVBER",
        ),
      );
  } else {
    assert.equal(await cv.getAttribute("href"), "#about");
  }
  assert.equal(await p.locator(".post").count(), 0);
  await p.locator(".cta").first().click();
  const details = async (page, selector) => {
    await page.locator(selector).first().click();
    await page.locator("dialog[open]").waitFor();
    await page.keyboard.press("Escape");
    await page.locator("dialog[open]").waitFor({ state: "hidden" });
  };
  await details(p, ".feature");
  await p.locator("nav a[href$='#work']").click();
  await details(p, ".family");
  await pose(p, 0);
  await p.locator(".stepper button").last().click();
  await p.waitForFunction(
    () =>
      Number(
        document.querySelector(".rail").style.getPropertyValue("--slide"),
      ) === 1,
  );
  await details(p, ".rirao");
  await p.locator(".stepper button").last().press("ArrowRight");
  await p.waitForFunction(
    () =>
      Number(
        document.querySelector(".rail").style.getPropertyValue("--slide"),
      ) === 2,
  );
  await details(p, ".stays");
  await p.locator("nav a[href$='#skills']").click();
  await p.locator("summary").last().click();
  await p.locator("details[open]").last().locator("li").first().waitFor();
  const popup = modeOffline ? null : p.waitForEvent("popup");
  await p.locator(".blog-link").click();
  const blog = popup ? await popup : p;
  await blog.locator(".post").first().waitFor();
  assert.equal(await blog.locator(".post").count(), 6);
  await blog.locator("input[type=search]").fill("Redux");
  assert.equal(await blog.locator(".post").count(), 1);
  await details(blog, ".post");
  await blog.locator(".back").first().click();
  await blog.locator(".art img").waitFor();
  if (popup) await blog.close();
  console.log("Project rail, skills, blog search and article dialog passed");
  await p.close();
  const m = await openPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    locale: "vi-VN",
  });
  await seen(m, peakSmile);
  await pose(m, 0);
  await m.locator(".art").tap();
  await pose(m, peakSmile);
  if (capture)
    await m.screenshot({ path: output + "/An-Interactive-mobile.png" });
  await pose(m, 0);
  const mobileBounds = await m.locator(".art").boundingBox();
  await m.touchscreen.tap(
    mobileBounds.x + mobileBounds.width * eyes.right[0],
    mobileBounds.y + mobileBounds.height * eyes.right[1],
  );
  await pose(m, 214);
  await pose(m, 0);
  await noOverflow(m);
  await m.setViewportSize({ width: 320, height: 700 });
  await noOverflow(m);
  await m.close();
  console.log("Theme, language, CV, dialogs and mobile tap passed");
  const r = await openPage({
    viewport: { width: 820, height: 800 },
    reducedMotion: "reduce",
  });
  assert.equal(await r.locator(".stepper").isVisible(), false);
  await r.mouse.move(15, 200);
  await r.waitForTimeout(550);
  await noOverflow(r);
  assert.deepEqual(await r.evaluate(() => window.seenFrames), []);
  await r.locator(".art").click();
  await pose(r, peakSmile);
  await pose(r, 0);
  await r.close();
  if (!modeOffline) {
    const missing = await openPage({ reducedMotion: "reduce" }, "missing-page");
    assert.equal(await missing.locator("h1").innerText(), "404.");
    await missing.close();
  }
  assert.deepEqual(errors, []);
  console.log(
    modeOffline
      ? "Standalone build passed with no network or localStorage"
      : "Website passed without WebGL",
  );
} finally {
  await browser.close();
}
