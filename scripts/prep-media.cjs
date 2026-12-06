const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const SRC = "C:\\Users\\MSI Bravo 15\\AppData\\Local\\Temp\\opencode\\bahan";
const OUT = path.resolve("public/media");
fs.mkdirSync(OUT, { recursive: true });

const copy = {
  "img_01.png": "art-keyboard.png",
  "img_02.png": "art-shoes.png",
  "img_03.png": "art-window.png",
  "img_04.png": "art-foundation-dark.png",
  "img_05.png": "art-foundation-wide.png",
  "img_06.png": "art-student.png",
  "img_07.png": "art-foundation-close.png",
  "img_08.png": "art-monster-clock.png",
  "img_09.png": "art-clocks.png",
  "img_16.png": "char-player.png",
  "img_17.png": "char-monster.png",
};

const crops = {
  "img_10.jpg": { out: "still-corridor.jpg", region: { left: 0, top: 0, width: 1388, height: 982 } },
  "img_11.jpg": { out: "still-lab.jpg", region: { left: 0, top: 0, width: 1392, height: 972 } },
  "img_12.jpg": { out: "still-library.jpg", region: { left: 0, top: 32, width: 1408, height: 914 } },
  "img_13.jpg": { out: "still-classroom.jpg", region: { left: 0, top: 0, width: 1352, height: 838 } },
  "img_14.jpg": { out: "still-window.jpg", region: { left: 0, top: 0, width: 1386, height: 870 } },
  "img_15.jpg": { out: "still-gym.jpg", region: { left: 0, top: 0, width: 1390, height: 868 } },
};

(async () => {
  for (const [src, out] of Object.entries(copy)) {
    const buf = await sharp(path.join(SRC, src)).toBuffer();
    const meta = await sharp(buf).metadata();
    fs.writeFileSync(path.join(OUT, out), buf);
    console.log(out, meta.width + "x" + meta.height);
  }
  for (const [src, { out, region }] of Object.entries(crops)) {
    const buf = await sharp(path.join(SRC, src)).extract(region).toBuffer();
    const meta = await sharp(buf).metadata();
    fs.writeFileSync(path.join(OUT, out), buf);
    console.log(out, meta.width + "x" + meta.height);
  }
})();
