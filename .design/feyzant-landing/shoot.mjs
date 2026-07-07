import { chromium } from 'playwright';

const OUT = '.design/feyzant-landing/screenshots';
const URL = 'http://localhost:3000';

const views = [
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-375', width: 375, height: 812 },
];

const browser = await chromium.launch();
for (const v of views) {
  const page = await browser.newPage({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: 2 });
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  // Forzar que la animación de aparición (reveal) termine antes de capturar.
  await page.evaluate(() => document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in')));
  // Scroll completo para disparar la carga lazy de todas las imágenes.
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/review-home-${v.name}.png`, fullPage: true });
  console.log('captured', v.name);
  await page.close();
}
await browser.close();
console.log('done');
