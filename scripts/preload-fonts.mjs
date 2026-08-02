import { readFileSync, writeFileSync, readdirSync } from "node:fs";

/**
 * next/font doesn't emit <link rel="preload"> for fonts under output: "export",
 * so the browser only discovers them after the stylesheet parses — worth ~0.4s
 * of LCP. This finds the preload-marked files (next/font names them `-s.p.woff2`)
 * and injects the links itself.
 */
const dir = "out/_next/static";
const css = readdirSync(`${dir}/css`).map((f) => readFileSync(`${dir}/css/${f}`, "utf8")).join("");
const fonts = [...new Set(css.match(/\/_next\/static\/media\/[\w-]+-s\.p\.woff2/g) ?? [])];

if (!fonts.length) throw new Error("preload-fonts: no preloadable fonts found in the built CSS");

const links = fonts
  .map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin="anonymous"/>`)
  .join("");

for (const file of readdirSync("out").filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(`out/${file}`, "utf8");
  writeFileSync(`out/${file}`, html.replace("<head>", `<head>${links}`));
}

console.log(`preload-fonts: injected ${fonts.length} preload link(s)`);
