import {readFile, mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
const require = createRequire(new URL('../.wcag/package.json', import.meta.url));
const {chromium} = require('playwright');

const compass = await readFile(new URL('../../../assets/compass.svg', import.meta.url));
await mkdir('package/assets', {recursive:true});
const browser = await chromium.launch({
  executablePath:process.env.WCAG_BROWSER || undefined,
  args:['--mute-audio']
});
try {
  const page = await browser.newPage({viewport:{width:512,height:512}});
  await page.setContent(`<!doctype html><html lang="en"><title>Atlas compass</title><style>
  *{box-sizing:border-box}body{margin:0;padding:27px;background:#102c50}
  div{display:grid;place-items:center;width:458px;height:458px;border:9px solid #c29b54;border-radius:50%;background:#fff7e9}
  img{width:326px;height:365px}
  </style><div><img alt="Compass rose" src="data:image/svg+xml;base64,${compass.toString('base64')}"></div></html>`);
  await page.locator('img').evaluate(image => image.decode());
  await page.screenshot({path:'package/assets/atlas-compass.png'});
} finally {
  await browser.close();
}
