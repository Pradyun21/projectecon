import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const routes = [
  ["/", "Project Econ", "Decisions without data"],
  ["/our-work", "Public case studies are being prepared", "selection of our work"],
  ["/about", "Economics should be practical", "Bridge the gap between theory and practice"],
  ["/work-with-us", "Begin with the organization", "less than one minute"],
  ["/contact", "Begin with the organization", "less than one minute"],
];

async function render(path) {
  const output = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  return readFile(new URL(`../.next/server/app/${output}`, import.meta.url), "utf8");
}

for (const [path, heading, detail] of routes) {
  test(`prerenders ${path}`, async () => {
    const html = await render(path);
    assert.match(html, new RegExp(heading, "i"));
    assert.match(html, new RegExp(detail, "i"));
    assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
  });
}
