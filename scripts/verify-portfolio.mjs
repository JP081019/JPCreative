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
const result = { featured: [], brands: [], checks: [], external: null, errors: [] };

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on("pageerror", (error) => result.errors.push(error.message));
  await page.goto(base, { waitUntil: "networkidle" });
  result.featured = await page.locator(".project-tab strong").allTextContents();
  const newProjects = [
    { name: "Joacylanny", slug: "joacylanny", image: "joacylanny", url: "https://www.joacylannypsi.com.br/" },
    { name: "Thiemi Shimizu Zanluca", slug: "thiemi-zanluca", image: "thiemi", url: "https://www.thiemiterapias.com.br/" },
  ];
  assert.deepEqual(result.featured, ["Ana Paula", "Kleber Moreira", "Ely Oliveira", "Cabanas do Rio", ...newProjects.map(({ name }) => name)]);
  assert.equal(await page.getByRole("button", { name: "Selecionar projeto Kleber Moreira" }).getAttribute("aria-expanded"), "true");
  assert.equal(await page.locator(".project-showcase").getByText("Brava Spa", { exact: true }).count(), 0);
  const cabanas = page.locator(".project-panel").filter({ has: page.getByRole("button", { name: "Selecionar projeto Cabanas do Rio" }) });
  assert.match(await cabanas.locator(".project-panel-backdrop").getAttribute("src"), /desktop-cabanasdorio/);
  assert.equal(await cabanas.locator(".project-panel-backdrop").evaluate((el) => getComputedStyle(el).filter), "none");
  await cabanas.getByRole("button").focus();
  await page.keyboard.press("Enter");
  assert.equal(await cabanas.getByRole("button").getAttribute("aria-expanded"), "true");
  assert.match(await cabanas.locator(".project-desktop-shot img").getAttribute("src"), /desktop-cabanasdorio/);
  assert.match(await cabanas.locator(".project-mobile-shot img").getAttribute("src"), /mobile-cabanasdorio/);
  const cabanasLink = cabanas.getByRole("link", { name: /Visitar site de Cabanas do Rio/ });
  assert.equal(await cabanasLink.getAttribute("href"), "https://cabanasdorio.com.br/");
  assert.equal(await cabanasLink.getAttribute("target"), "_blank");
  assert.equal(await cabanasLink.getAttribute("rel"), "noopener noreferrer");
  assert.equal(await page.locator(".project-panel-content[inert]").count(), 5);
  for (const { name, slug, image, url } of newProjects) {
    const selector = page.getByRole("button", { name: `Selecionar projeto ${name}` });
    await selector.click();
    assert.equal(await selector.getAttribute("aria-expanded"), "true");
    const panel = page.locator(".project-panel.is-active");
    for (const viewport of ["desktop", "mobile"]) {
      const capture = panel.locator(`.project-${viewport}-shot img`);
      await capture.scrollIntoViewIfNeeded();
      await capture.evaluate((element) => element.decode());
      assert.match(await capture.getAttribute("src"), new RegExp(`${viewport}-${image}`));
    }
    const live = panel.getByRole("link", { name: /Visitar site/ });
    assert.equal(await live.getAttribute("href"), url);
    assert.equal(await live.getAttribute("rel"), "noopener noreferrer");
    assert.equal(await panel.getByRole("link", { name: /Conhecer o projeto/ }).getAttribute("href"), `/projetos/${slug}`);
    await panel.screenshot({ path: `.qa/${slug}-desktop.png`, style: ".site-header{visibility:hidden!important}" });
  }
  result.checks.push("Six featured projects. Verified desktop and mobile captures, live links, and case links.");
  await page.locator("#projetos").screenshot({ path: ".qa/portfolio-desktop.png", style: ".site-header,.skip-link{visibility:hidden!important}" });

  const group = page.locator(".brand-group").first();
  result.brands = await group.locator("img").evaluateAll((images) => images.map((img) => img.alt.replace(/^Logo /, "")));
  assert.deepEqual(result.brands, ["Ana Paula", "Kleber Moreira", "Ely Oliveira", "Brava Spa", "Cabanas do Rio", "Injoy", "Luciana Estruque"]);
  const links = {
    "Ana Paula": "https://www.anadiasreflexoterapia.com.br/",
    "Kleber Moreira": "https://www.psicanalistaklebermoreira.com.br/",
    "Ely Oliveira": "https://www.terapiaely.com.br/",
    "Brava Spa": "https://brava-spa.vercel.app/",
    "Cabanas do Rio": "https://cabanasdorio.com.br/",
  };
  for (const [name, url] of Object.entries(links)) {
    const link = group.getByRole("link", { name: `Visitar site de ${name}`, exact: true });
    assert.equal(await link.getAttribute("href"), url);
    assert.equal(await link.getAttribute("target"), "_blank");
    assert.equal(await link.getAttribute("rel"), "noopener noreferrer");
  }
  assert.equal(await group.locator(".brand-item").count(), 2);
  assert.equal(await page.locator('.brand-group[aria-hidden="true"] a').count(), 0);
  await page.locator(".infinite-slider").scrollIntoViewIfNeeded();
  const brandStyles = await group.locator("img").evaluateAll((images) => images.map((img) => {
    const box = img.getBoundingClientRect();
    return { name: img.alt, filter: getComputedStyle(img).filter, opacity: getComputedStyle(img).opacity, ratio: box.width / box.height, intrinsic: Number(img.getAttribute("width")) / Number(img.getAttribute("height")) };
  }));
  for (const brand of brandStyles) { assert.equal(brand.filter, "none"); assert.equal(brand.opacity, "1"); assert.ok(Math.abs(brand.ratio - brand.intrinsic) < .02, `${brand.name}: proportions`); }
  // Remove keyboard focus from the accordion to observe the uninterrupted loop.
  await page.locator(".project-tab:focus").evaluateAll((buttons) => buttons.forEach((button) => button.blur()));
  const timing = await page.locator(".brand-track").evaluate((el) => ({ duration: el.getAnimations()[0].effect.getTiming().duration, width: el.getBoundingClientRect().width, groupWidth: el.firstElementChild.getBoundingClientRect().width }));
  assert.equal(timing.duration, 56000);
  assert.ok(Math.abs(timing.width - timing.groupWidth * 2) < 1, "Loop groups have identical widths");
  await page.getByRole("button", { name: "Pausar faixa" }).click();
  assert.equal(await page.locator(".brand-track").evaluate((el) => getComputedStyle(el).animationPlayState), "paused");
  await page.getByRole("button", { name: "Retomar faixa" }).click();
  assert.equal(await page.locator(".brand-track").evaluate((el) => getComputedStyle(el).animationPlayState), "running");
  for (const name of Object.keys(links)) {
    const link = group.getByRole("link", { name: `Visitar site de ${name}`, exact: true });
    await link.focus();
    const bounds = await link.boundingBox();
    assert.ok(bounds.x >= -1 && bounds.x + bounds.width <= 1441, `${name}: focused logo visible`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  assert.equal(await page.locator(".brand-track").evaluate((el) => getComputedStyle(el).animationName), "none");
  result.checks.push("Seven original logos; five registered links; two brands without invented URLs; unchanged colors, proportional slots, 56-second loop, pause/resume and keyboard focus.");
  await page.locator(".portfolio-brands").screenshot({ path: ".qa/portfolio-brands.png", style: ".site-header,.skip-link{visibility:hidden!important}" });

  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(await page.locator(".project-showcase").isVisible(), false);
    assert.equal(await page.locator(".project-mobile-card").count(), 6);
    const mobile = page.locator(".project-mobile-card").filter({ has: page.getByRole("heading", { name: "Cabanas do Rio" }) });
    assert.equal(await mobile.locator("h3").textContent(), "Cabanas do Rio");
    const image = mobile.locator(".project-mobile-media img");
    await image.scrollIntoViewIfNeeded();
    assert.match(await image.getAttribute("src"), /mobile-cabanasdorio/);
    const dimensions = await image.boundingBox();
    assert.ok(Math.abs(dimensions.width / dimensions.height - 812 / 1600) < .01);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.equal(await page.locator(".brand-track").evaluate((el) => getComputedStyle(el).animationName), "none");
    for (const { name, slug, image, url } of newProjects) {
      const card = page.locator(".project-mobile-card").filter({ has: page.getByRole("heading", { name }) });
      for (const viewport of ["desktop", "mobile"]) {
        const capture = card.locator(`.project-${viewport}-shot img`);
        await capture.scrollIntoViewIfNeeded();
        await capture.evaluate((element) => element.decode());
        assert.match(await capture.getAttribute("src"), new RegExp(`${viewport}-${image}`));
      }
      assert.equal(await card.getByRole("link", { name: /Visitar site/ }).getAttribute("href"), url);
      if (width === 390) await card.screenshot({ path: `.qa/${slug}-mobile.png`, style: ".site-header{visibility:hidden!important}" });
    }
  }
  result.checks.push("Portrait mobile capture at 320/390/768/1024px; reduced motion and no page overflow.");
  // Observe the requested public URL without submitting a reservation or message.
  const external = await browser.newPage();
  try {
    const response = await external.goto("https://cabanasdorio.com.br/", { waitUntil: "domcontentloaded", timeout: 30000 });
    result.external = { url: external.url(), status: response?.status(), title: await external.title() };
  } catch (error) { result.external = { url: "https://cabanasdorio.com.br/", error: error.message.split("\n")[0] }; }
  await external.close();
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
