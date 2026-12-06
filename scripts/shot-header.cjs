const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const errors = [];

  for (const [name, viewport] of [
    ["desktop", { width: 1440, height: 900 }],
    ["tablet", { width: 834, height: 1112 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    const page = await browser.newPage({ viewport });
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`${name}: ${m.text()}`);
    });
    page.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    await page.waitForTimeout(800);

    await page.screenshot({ path: `shots/header-${name}-top.png` });

    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(800);
    await page.screenshot({ path: `shots/header-${name}-scrolled.png` });

    await page.evaluate(() => {
      document.querySelector("#mekanik")?.scrollIntoView();
    });
    await page.waitForTimeout(800);
    await page.screenshot({ path: `shots/header-${name}-active.png` });

    if (name === "mobile" || name === "tablet") {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(500);
      await page.getByRole("button", { name: /Buka menu/ }).click();
      await page.waitForTimeout(700);
      await page.screenshot({ path: `shots/header-${name}-open.png` });

      await page.getByRole("button", { name: /Tutup menu/ }).click();
      await page.waitForTimeout(500);
      await page.evaluate(() => window.scrollTo(0, 900));
      await page.waitForTimeout(800);
      await page.getByRole("button", { name: /Buka menu/ }).click();
      await page.waitForTimeout(700);
      await page.screenshot({ path: `shots/header-${name}-open-scrolled.png` });
    }

    const overflow = await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth,
      win: window.innerWidth,
    }));
    if (overflow.doc > overflow.win + 1) {
      errors.push(`${name}: horizontal overflow ${overflow.doc} > ${overflow.win}`);
    }

    await page.close();
  }

  console.log(errors.length ? errors.join("\n") : "header: no console errors, no overflow");
  await browser.close();
})();
