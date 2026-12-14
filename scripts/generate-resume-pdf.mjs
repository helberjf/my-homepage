// Prints the /resume page to public/helber-soares-resume.pdf.
// Run `pnpm run resume:pdf` after changing résumé content. Uses the installed Microsoft Edge
// (set RESUME_BROWSER_CHANNEL=chrome to use Chrome instead).
import { writeFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { build, preview } from "vite";

const output = "public/helber-soares-resume.pdf";

await build({ logLevel: "warn" });
const server = await preview({ preview: { port: 4199, strictPort: true }, logLevel: "warn" });
const browser = await chromium.launch({ channel: process.env.RESUME_BROWSER_CHANNEL ?? "msedge" });

try {
  const page = await browser.newPage();
  await page.goto("http://localhost:4199/resume", { waitUntil: "networkidle" });
  const pdf = await page.pdf({
    format: "A4",
    margin: { top: "9mm", bottom: "9mm", left: "11mm", right: "11mm" },
    printBackground: false
  });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  if (pages !== 1) throw new Error(`The résumé must fit on 1 page, but it has ${pages}. Trim content or print styles.`);
  writeFileSync(output, pdf);
  console.log(`Wrote ${output} (${pages} page, ${Math.round(pdf.length / 1024)} KB)`);
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
