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
    await page.waitForTimeout(60);
  }
  await page.waitForTimeout(400);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(700);
}

(async () => {
  const browser = await chromium.launch();
  const errors = [];

  for (const [name, viewport] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 390, height: 844 }],
    ["tablet", { width: 834, height: 1112 }],
  ]) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`${name}: ${m.text()}`);
    });
    page.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    await settle(page);

    const overflow = await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth,
      win: window.innerWidth,
    }));
    if (overflow.doc > overflow.win + 1) {
      errors.push(`${name}: horizontal overflow ${overflow.doc} > ${overflow.win}`);
    }

    await page.screenshot({ path: `${OUT}/${name}-hero.png` });
    await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true });

    if (name !== "desktop") {
      for (const id of ["cerita", "mekanik", "monster", "ending", "tim", "berkas"]) {
        const el = await page.$(`#${id}`);
        if (el) {
          await page.waitForTimeout(800);
          await el.screenshot({ path: `${OUT}/${name}-section-${id}.png` });
        }
      }
      const closing = await page.$("main > section:last-of-type");
      if (closing) {
        await page.waitForTimeout(350);
        await closing.screenshot({ path: `${OUT}/${name}-closing.png` });
      }
      const footer = await page.$("footer");
      if (footer) {
        await page.waitForTimeout(350);
        await footer.screenshot({ path: `${OUT}/${name}-footer.png` });
      }
    }

    if (name === "desktop") {
      for (const id of ["cerita", "lokasi", "foundation", "mekanik", "monster", "ending", "tim", "berkas"]) {
        const el = await page.$(`#${id}`);
        if (el) {
          await page.waitForTimeout(800);
          await el.screenshot({ path: `${OUT}/section-${id}.png` });
        }
      }
      const closing = await page.$("main > section:last-of-type");
      if (closing) {
        await page.waitForTimeout(350);
        await closing.screenshot({ path: `${OUT}/closing.png` });
      }
      await page.$("footer").then(async (f) => {
        if (!f) return;
        await page.waitForTimeout(350);
        await f.screenshot({ path: `${OUT}/footer.png` });
      });
    }

    const panel = page.locator("[data-skill-panel]");
    await panel.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.getByRole("button", { name: /Aktifkan Core Sight/ }).click();
    await page.waitForTimeout(900);
    await panel.screenshot({ path: `${OUT}/${name}-hud-active.png` });
    await page.waitForTimeout(9600);
    await panel.screenshot({ path: `${OUT}/${name}-hud-cooldown.png` });

    await page.close();
  }

  console.log(errors.length ? errors.join("\n") : "no console errors, no overflow");
  await browser.close();
})();