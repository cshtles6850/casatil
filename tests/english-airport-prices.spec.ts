import { expect, test } from '@playwright/test';
import { formatEuro, privateTotal, shuttleTotal, type AirportPriceKey } from '../lib/prices';
import { pricePageComparison, pricePageGroupSizes, pricePageVehicle } from '../lib/airport-transfer-prices-en';
import { pageBySlug } from '../lib/content';

const origin = 'http://127.0.0.1:3137';
const path = '/airport-transfer-prices';
test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === '/api/booking') return route.fulfill({ json: { test: true } });
    return route.continue();
  });
});

test('English prices: approved tables, FAQ, metadata and links', async ({ page }) => {
  await page.goto(path);
  const data = pageBySlug.get('airport-transfer-prices')!;
  await expect(page).toHaveTitle(data.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', data.description);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://cappadociaairportshuttle.com' + path);
  for (const [lang, prefix] of [['en',''],['zh-CN','/zh-cn'],['es','/es'],['pt-BR','/pt-br'],['ko','/ko'],['ja','/ja'],['x-default','']]) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute('href', 'https://cappadociaairportshuttle.com' + prefix + path);
  }
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
  await expect(page.locator('h1')).toHaveText(data.h1);
  await expect(page.locator('article.prose h2').first()).toHaveText('Current Airport Transfer Prices');
  const mainRows = page.getByRole('table', { name: 'Current airport transfer prices' }).locator('tbody tr');
  await expect(mainRows).toHaveCount(3);
  for (const [i, service] of (['shuttle','vito','sprinter'] as const).entries()) {
    const expected = (['kayseri','nevsehir'] as const).flatMap(airport => [false,true].map(round => formatEuro(service === 'shuttle' ? shuttleTotal(airport, 1, round) : privateTotal(airport, service, round))));
    expect((await mainRows.nth(i).locator('td').allTextContents()).slice(1)).toEqual(expected);
  }
  const groupRows = page.getByRole('table', { name: 'One-way total transfer costs by group size' }).locator('tbody tr');
  await expect(groupRows).toHaveCount(pricePageGroupSizes.length);
  for (const [i, n] of pricePageGroupSizes.entries()) {
    await expect(groupRows.nth(i).locator('th')).toHaveText(String(n));
    for (const [j, airport] of (['kayseri','nevsehir'] as const).entries()) {
      const vehicle = pricePageVehicle(airport, n);
      await expect(groupRows.nth(i).locator('td').nth(j+1)).toHaveText(`${formatEuro(privateTotal(airport, vehicle))} – ${vehicle === 'vito' ? 'Vito' : 'Sprinter'}`);
      await expect(groupRows.nth(i).locator('td').first()).toContainText(formatEuro(shuttleTotal(airport, n)));
    }
  }
  for (const airport of ['kayseri','nevsehir'] as const) await expect(page.locator('article.prose')).toContainText(pricePageComparison(airport));
  const faq = page.locator('main .faq details');
  await expect(faq).toHaveCount(8);
  const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes => nodes.map(node => JSON.parse(node.textContent || '{}')).find(x => x['@type'] === 'FAQPage'));
  expect(schema.mainEntity).toHaveLength(8);
  for (const [i, item] of data.faq.entries()) {
    await expect(faq.nth(i).locator('summary')).toHaveText(item.q);
    await faq.nth(i).locator('summary').click();
    await expect(faq.nth(i).locator('p')).toHaveText(item.a);
    expect(schema.mainEntity[i]).toMatchObject({ name: item.q, acceptedAnswer: { text: item.a } });
  }
  for (const slug of ['cappadocia-shared-shuttle-vs-private-transfer','cappadocia-airport-transfer','cappadocia-shuttle-transfer','private-airport-transfer-cappadocia']) {
    await expect(page.locator(`article.prose .content-section a[href="/${slug}"]`).first()).toBeVisible();
    expect((await page.request.get('/' + slug)).status()).toBe(200);
  }
  for (const name of ['Book airport transfer','Book your airport transfer']) await expect(page.getByRole('link',{name,exact:true})).toHaveAttribute('href','#booking');
  await expect(page.getByText('For mixed-airport reservations,', {exact:false})).toBeVisible();
  await expect(page.locator('#booking-form')).toBeVisible();
});

test('English prices: actual form totals for all 1–16 passengers and both airports', async ({ page }) => {
  await page.goto(path, { waitUntil: 'networkidle' });
  const form = page.locator('#booking-form');
  const count = form.locator('.passenger-counter output');
  const plus = form.locator('.passenger-counter button').last(), minus = form.locator('.passenger-counter button').first();
  const airport = form.locator('select').first();
  const next = form.locator('.booking-continue');
  const service = (value: string) => form.locator(`input[name="serviceType"][value="${value}"]`);
  const vehicle = (value: string) => form.locator(`input[name="vehicle"][value="${value}"]`);
  const journey = form.locator('input[name="journeyType"],input[name="journey"]');
  const setCount = async (n: number) => {
    let current = Number(await count.textContent());
    while (current !== n) {
      await (current < n ? plus : minus).click();
      current += current < n ? 1 : -1;
      await expect(count).toHaveText(String(current));
    }
  };
  const checkFare = async (value: number) => await expect(next).toContainText(new RegExp(`€${value}(?!\\d)`));
  for (const key of ['kayseri','nevsehir'] as AirportPriceKey[]) {
    await airport.selectOption(key);
    await service('shuttle').check();
    await journey.nth(0).check();
    await setCount(1);
    for (let n = 1; n <= 16; n++) {
      await setCount(n);
      await expect(service('shuttle')).toBeChecked();
      await checkFare(shuttleTotal(key, n));
    }
    await expect(plus).toBeDisabled();
    await journey.nth(1).check();
    await checkFare(shuttleTotal(key, 16, true));
    await journey.nth(0).check();
    await service('private').check();
    await expect(vehicle('sprinter')).toBeChecked();
    await checkFare(privateTotal(key,'sprinter'));
    await setCount(5);
    await expect(vehicle('sprinter')).toBeChecked();
    await vehicle('vito').check();
    await checkFare(privateTotal(key,'vito'));
    await setCount(6);
    await expect(vehicle('sprinter')).toBeChecked();
    await journey.nth(1).check();
    await checkFare(privateTotal(key,'sprinter',true));
    await journey.nth(0).check();
    await setCount(3);
    await vehicle('vito').check();
    await vehicle('sprinter').check();
    await service('shuttle').check();
    await service('private').check();
    await expect(count).toHaveText('3');
    await expect(vehicle('sprinter')).toBeChecked();
  }
  await journey.nth(1).check();
  await form.locator('select').nth(1).selectOption({ index: 1 });
  const hotel = form.locator('.passenger-hotel-field input');
  await hotel.fill('Example Test Hotel');
  const date = new Date(Date.now()+14*86400000).toISOString().slice(0,10);
  await form.locator('input[name="firstTransferDate"]').fill(date);
  await form.locator('select[id$="-hour"]').first().selectOption('12');
  await form.locator('select[id$="-minute"]').first().selectOption('30');
  await expect(form.locator('input[name="returnFlight"]')).toHaveCount(0);
  await next.click();
  await expect(form.locator('input[name="returnFlight"]')).toBeVisible();
  await expect(form.locator('input[name="returnTransferDate"]')).toBeVisible();
  await expect(hotel).toHaveValue('Example Test Hotel');
  await service('shuttle').check();
  await expect(count).toHaveText('3');
  await expect(hotel).toHaveValue('Example Test Hotel');
  await service('private').check();
  await expect(vehicle('sprinter')).toBeChecked();
  await expect(hotel).toHaveValue('Example Test Hotel');
});

for (const width of [390, 1280]) {
  test(`English prices: tables and booking layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path);
    await expect(page.locator('#booking-form')).toBeVisible();
    if (width === 390) {
      await expect(page.locator('.mobile-booking-price')).toBeVisible();
      expect(await page.locator('#booking').evaluate(el=>el.getBoundingClientRect().top)).toBeLessThan(await page.locator('article.prose').evaluate(el=>el.getBoundingClientRect().top));
    }
    for (const region of await page.locator('article.prose [role="region"]').all()) {
      const bounds = (await region.boundingBox())!;
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
      await region.evaluate(el=>{el.scrollLeft=el.scrollWidth;});
      expect(await region.evaluate(el=>el.scrollLeft+el.clientWidth>=el.scrollWidth-1)).toBeTruthy();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    await page.screenshot({path:`/tmp/cas-price-${width}.png`,fullPage:true});
  });
}
