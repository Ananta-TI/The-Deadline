const { chromium } = require("playwright");
const fs = require("fs");

const OUT = "shots";
fs.mkdirSync(OUT, { recursive: true });

async function settle(page) {
  await page.evaluate(() =>
    document.querySelectorAll(".reveal").forEach((el) => el.setAttribute("data-in", "true")),
  );
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(70);
  }
  await page.waitForTimeout(500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
}

(async () => {
  const browser = await chromium.launch();
  const errors = [];

  for (const [name, viewport] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`${name}: ${m.text()}`);
    });
    page.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    await settle(page);
    await page.screenshot({ path: `${OUT}/${name}-hero.png` });
    await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });

    if (name === "desktop") {
      for (const id of ["cerita", "foundation", "mekanik", "monster", "ending", "tim"]) {
        const el = await page.$(`#${id}`);
        if (el) await el.screenshot({ path: `${OUT}/section-${id}.png` });
      }
    }
    await page.close();
  }

  console.log(errors.length ? errors.join("\n") : "no console errors");
  await browser.close();
})();
