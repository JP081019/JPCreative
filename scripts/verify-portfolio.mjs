import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require("playwright"); } catch {
  playwright = require(process.env.PLAYWRIGHT_MODULE || path.join(process.env.USERPROFILE || process.env.HOME || "", ".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright"));
}
const executablePath = process.env.BROWSER_EXECUTABLE || ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const browser = await playwright.chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const base = process.env.TEST_BASE_URL || "http://localhost:3012";
mkdirSync(".qa", { recursive: true });
const expected = [
  { name: "Cabanas do Rio", slug: "cabanas-do-rio", image: "cabanasdorio", url: "https://cabanasdorio.com.br/" },
  { name: "Ana Paula", slug: "ana-dias", image: "anapaula", url: "https://www.anadiasreflexoterapia.com.br/" },
  { name: "Kleber Moreira", slug: "kleber-moreira", image: "kleber", url: "https://www.psicanalistaklebermoreira.com.br/" },
  { name: "Joacylanny", slug: "joacylanny", image: "joacylanny", url: "https://www.joacylannypsi.com.br/" },
  { name: "Thiemi Shimizu Zanluca", slug: "thiemi-zanluca", image: "thiemi", url: "https://www.thiemiterapias.com.br/" },
];
const result = { widths: [], errors: [] };

try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.on("pageerror", (error) => result.errors.push(error.message));

  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base, { waitUntil: "networkidle" });
    const section = page.locator("#projetos");
    const cards = section.locator(".project-card");
    assert.deepEqual(await cards.locator("h3").allTextContents(), expected.map(({ name }) => name));

    for (const { name, slug, image, url } of expected) {
      const card = cards.filter({ has: page.getByRole("heading", { name, exact: true }) });
      const link = card.getByRole("link", { name: "Conhecer projeto", exact: true });
      assert.equal(await link.getAttribute("href"), `/projetos/${slug}`);
      const external = card.getByRole("link", { name: "Visitar site", exact: true });
      assert.equal(await external.getAttribute("href"), url);
      assert.equal(await external.getAttribute("rel"), "noopener noreferrer");
      await card.scrollIntoViewIfNeeded();

      for (const [device, shot] of [["desktop", "desktop-device"], ["mobile", "mobile-device"]]) {
        const capture = card.locator(`.${shot} img`);
        await capture.evaluate((element) => element.decode());
        assert.match(await capture.getAttribute("src"), new RegExp(`${device}-${image}`));
        assert.equal(await capture.evaluate((element) => element.naturalWidth > 0), true);
      }
    }

    const logos = section.getByRole("list", { name: "Marcas no portfólio" });
    assert.deepEqual(
      await logos.locator("img").evaluateAll((images) => images.map(({ alt }) => alt)),
      ["Ana Paula", "Kleber Moreira", "Brava Spa", "Cabanas do Rio", "Injoy", "Luciana Estruque"],
    );
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    if ([390, 1440].includes(width)) {
      const card = cards.filter({ has: page.getByRole("heading", { name: "Joacylanny", exact: true }) });
      await card.screenshot({ path: `.qa/project-card-${width}.png`, style: ".site-header{visibility:hidden!important}" });
    }
    result.widths.push(width);
  }

  await page.goto(base + "/projetos", { waitUntil: "networkidle" });
  assert.equal(await page.locator(".project-card").count(), 6);
  const preview = page.locator(".project-card").filter({ has: page.getByRole("heading", { name: "Brava Spa", exact: true }) });
  assert.match(await preview.locator(".project-category").innerText(), /Prévia/);
  assert.equal(await preview.getByRole("link", { name: "Visitar site" }).count(), 0);
  assert.deepEqual(result.errors, []);
  console.log("PORTFOLIO PASS", JSON.stringify(result));
} catch (error) {
  result.errors.push(error.message);
  console.log("PORTFOLIO FAIL", JSON.stringify(result));
  process.exitCode = 1;
} finally {
  writeFileSync(".qa/portfolio-verification.json", JSON.stringify(result, null, 2));
  await browser.close();
}
