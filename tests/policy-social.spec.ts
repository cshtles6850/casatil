import { expect, test, type Page } from '@playwright/test';
import { SITE } from '../lib/site';
import { mobilePrivatePriceLabel, mobileShuttlePriceLabel, type HomeHeroLocale } from '../lib/home-hero-pricing';

const origin = 'http://127.0.0.1:3137';
const locales = [
  ['en', ''], ['zh-CN', '/zh-cn'], ['es', '/es'], ['pt-BR', '/pt-br'], ['ko', '/ko'], ['ja', '/ja'],
] as const;

test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
});

async function schema(page: Page) {
  return page.locator('script[type="application/ld+json"]').evaluateAll(elements =>
    elements.map(el => JSON.parse(el.textContent || '{}')));
}
async function matchingFaq(page: Page, expected: RegExp) {
  const json = (await schema(page)).find(x => x['@type'] === 'FAQPage');
  expect(json).toBeTruthy();
  const answers = json.mainEntity.filter((item: {acceptedAnswer: {text: string}}) => expected.test(item.acceptedAnswer.text));
  expect(answers.length).toBeGreaterThan(0);
  for (const item of answers) {
    const faq = page.locator('main details').filter({ has: page.locator('summary', { hasText: item.name }) });
    await expect(faq).toHaveCount(1);
    await expect(faq.locator('p')).toHaveText(item.acceptedAnswer.text);
  }
}
async function social(page: Page, enabled: boolean) {
  const links = page.locator('footer .footer-social-links a');
  await expect(links).toHaveCount(enabled ? SITE.social.length : 0);
  if (enabled) {
    expect(await links.evaluateAll(items => items.map(a => a.getAttribute('href')))).toEqual(SITE.social);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toHaveAttribute('aria-label', /.+/);
    }
  }
}
for (const [locale, prefix] of locales) {
  test(`${locale}: policy, footer paths, FAQ schema and mobile prices`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(prefix || '/');
    await social(page, true);
    await expect(page.locator('.mobile-booking-price')).toHaveText(mobileShuttlePriceLabel(locale as HomeHeroLocale));
    const json = await schema(page);
    expect(json.find(x => x['@type'] === 'Service')?.provider.sameAs).toEqual(SITE.social);
    await matchingFaq(page, /24|GBP|WhatsApp/);
    expect(json.find(x => x['@type'] === 'FAQPage').mainEntity.length).toBe(11);
    await page.goto(prefix + '/contact-us');
    await social(page, true);
    await page.setViewportSize({ width: 1280, height: 900 });
    await social(page, true);
    await page.goto(prefix + '/airport-transfer-prices');
    await social(page, false);
    await matchingFaq(page, /24/);
    await expect(page.locator('main')).toContainText('GBP');
    await page.goto(prefix + '/service-contract');
    await social(page, false);
    for (const currency of ['TRY', 'USD', 'EUR', 'GBP']) await expect(page.locator('main')).toContainText(currency);
    await expect(page.locator('main')).toContainText('24');
    await page.goto(prefix + '/cavusin-to-kayseri-airport-shuttle');
    await social(page, false);
    await matchingFaq(page, /24|400/);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(prefix + '/private-airport-transfer-cappadocia');
    await social(page, false);
    await expect(page.locator('.mobile-booking-price')).toHaveText(mobilePrivatePriceLabel(locale as HomeHeroLocale));
    await page.goto(prefix + '/cappadocia-shuttle-transfer');
    await social(page, false);
    await expect(page.locator('.mobile-booking-price')).toHaveText(mobileShuttlePriceLabel(locale as HomeHeroLocale));
  });
}
