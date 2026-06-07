const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  try {
    await page.goto('https://demoqa.com/register', { timeout: 60000, waitUntil: 'domcontentloaded' });
    console.log('url', page.url());
    const buttons = await page.$$eval('button', (els) => els.map((el) => ({ text: el.innerText, id: el.id, class: el.className, outerHTML: el.outerHTML })));
    console.log('buttons', buttons);
    const links = await page.$$eval('a', (els) => els.map((el) => ({ text: el.innerText, href: el.href, outerHTML: el.outerHTML })));
    console.log('links', links);
    const placeholders = await page.$$eval('input[placeholder]', (els) => els.map((el) => ({ placeholder: el.placeholder, type: el.type, outerHTML: el.outerHTML })));
    console.log('placeholders', placeholders);
  } catch (err) {
    console.error(err);
  } finally {
    await browser.close();
  }
})();