import { expect, test } from '@playwright/test';
import { PRICES, formatEuro, privateTotal, shuttleTotal, type AirportPriceKey } from '../lib/prices';
import { pricePageGroupSizes, pricePageVehicle } from '../lib/airport-transfer-prices-en';
import { pricePageComparisonJa, pricePageLeadJa, pricePageComparisonExampleJa, pricePageMixedVitoExampleJa, pricePageAsrComparisonJa, pricePageNavBlocksJa, pricePageOneWayExampleJa, pricePageRoundTripExampleJa } from '../lib/airport-transfer-prices-ja';
import { jaPageBySlug } from '../lib/content-ja';

const origin = 'http://127.0.0.1:3137';
const slugPath = '/airport-transfer-prices';
const path = '/ja' + slugPath;
test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === '/api/booking') return route.fulfill({ json: { test: true } });
    return route.continue();
  });
});

test('Japanese prices: approved tables, FAQ, metadata and links', async ({ page }) => {
  await page.goto(path);
  const data = jaPageBySlug.get('airport-transfer-prices')!;
  await expect(page).toHaveTitle(data.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', data.description);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://cappadociaairportshuttle.com' + path);
  for (const [lang, prefix] of [['en',''],['zh-CN','/zh-cn'],['es','/es'],['pt-BR','/pt-br'],['ko','/ko'],['ja','/ja'],['x-default','']]) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute('href', 'https://cappadociaairportshuttle.com' + prefix + slugPath);
  }
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
  await expect(page.locator('h1')).toHaveText(data.h1);
  await expect(page.locator('article.prose h2').first()).toHaveText('カッパドキア空港送迎の現在の料金');
  const mainRows = page.getByRole('table', { name: 'カッパドキア空港送迎の現在の料金' }).locator('tbody tr');
  await expect(mainRows).toHaveCount(3);
  for (const [i, service] of (['shuttle','vito','sprinter'] as const).entries()) {
    const expected = (['kayseri','nevsehir'] as const).flatMap(airport => [false,true].map(round => formatEuro(service === 'shuttle' ? shuttleTotal(airport, 1, round) : privateTotal(airport, service, round))));
    expect((await mainRows.nth(i).locator('td').allTextContents()).slice(1)).toEqual(expected);
  }
  const groupRows = page.getByRole('table', { name: 'グループ全員の片道合計料金' }).locator('tbody tr');
  await expect(groupRows).toHaveCount(pricePageGroupSizes.length);
  for (const [i, n] of pricePageGroupSizes.entries()) {
    await expect(groupRows.nth(i).locator('th')).toHaveText(`${n}名`);
    for (const [j, airport] of (['kayseri','nevsehir'] as const).entries()) {
      const vehicle = pricePageVehicle(airport, n);
      await expect(groupRows.nth(i).locator('td').nth(j+1)).toHaveText(`${formatEuro(privateTotal(airport, vehicle))}（${vehicle === 'vito' ? 'Vito' : 'Sprinter'}）`);
      await expect(groupRows.nth(i).locator('td').first()).toContainText(formatEuro(shuttleTotal(airport, n)));
    }
  }
  for (const airport of ['kayseri','nevsehir'] as const) for (const sentence of pricePageComparisonJa(airport)) await expect(page.locator('article.prose')).toContainText(sentence);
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
    await expect(page.locator(`article.prose .content-section a[href="/ja/${slug}"]`).first()).toBeVisible();
    expect((await page.request.get('/ja/' + slug)).status()).toBe(200);
  }
  const ctas=page.getByRole('link',{name:'空港送迎を予約する',exact:true}); await expect(ctas).toHaveCount(2); for(const cta of await ctas.all()) await expect(cta).toHaveAttribute('href','#booking');
  await expect(page.getByText('到着便と出発便の両方の便名・日付', {exact:false})).toBeVisible();
  await expect(page.locator('#booking-form')).toBeVisible();
});

test('Japanese prices: actual form totals for all 1–16 passengers and both airports', async ({ page }) => {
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
  await expect(form.locator('input[placeholder*="TK2011"]')).toHaveCount(0);
  await next.click();
  await expect(form.locator('input[placeholder*="TK2011"]')).toBeVisible();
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
  test(`Japanese prices: tables and booking layout at ${width}px`, async ({ page }) => {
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
      await region.evaluate(el=>{el.scrollLeft=0;});
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    await page.screenshot({path:`/tmp/cas-price-ja-${width}.png`,fullPage:true});
  });
}

test('Japanese prices: comparison wording, savings and examples update with central fares', () => {
 const asr=PRICES.kayseri,nav=PRICES.nevsehir;
 const original=[asr.shuttle.oneWayPerPerson,asr.private.vito.oneWayPerVehicle,asr.private.sprinter.oneWayPerVehicle,nav.private.sprinter.oneWayPerVehicle];
 try {
  expect(pricePageNavBlocksJa().map(x=>x.text).join('')).toContain('6名の場合は乗合シャトルとプライベートSprinterの合計料金がともに€90');
  expect(pricePageComparisonExampleJa('kayseri',8)).toContain('グループ全体で€10安くなります。');
  expect(pricePageRoundTripExampleJa()).toContain('€60');
  Object.assign(asr.shuttle,{oneWayPerPerson:20});Object.assign(asr.private.vito,{oneWayPerVehicle:100});
  Object.assign(asr.private.sprinter,{oneWayPerVehicle:120});Object.assign(nav.private.sprinter,{oneWayPerVehicle:105});
  expect(pricePageLeadJa()).toContain('1名あたり片道€20');
  expect(pricePageAsrComparisonJa()).toContain('4名までは乗合シャトル');
  expect(pricePageAsrComparisonJa()).toContain('5名の場合は乗合シャトルとプライベートVitoの合計料金がともに€100');
  expect(pricePageAsrComparisonJa()).toContain('6名の場合は乗合シャトルとプライベートSprinterの合計料金がともに€120');
  expect(pricePageAsrComparisonJa()).toContain('7〜16名ではプライベートSprinter');
  const navText=()=>pricePageNavBlocksJa().map(x=>x.text).join('');
  expect(navText()).not.toContain('6名の場合は乗合シャトルとプライベートSprinterの合計料金がともに');
  expect(navText()).toContain('7名の場合は乗合シャトルとプライベートSprinterの合計料金がともに€105');
  expect(navText()).toContain('8〜16名ではプライベートSprinter');
  expect(pricePageComparisonExampleJa('kayseri',8)).toContain('€160');
  expect(pricePageComparisonExampleJa('kayseri',8)).toContain('€120');
  expect(pricePageComparisonExampleJa('kayseri',8)).toContain('グループ全体で€40安くなります。');
  expect(pricePageMixedVitoExampleJa()).toContain('€180');
  expect(pricePageOneWayExampleJa()).toContain('€20');
  expect(pricePageRoundTripExampleJa()).toContain('カイセリ空港の合計料金は€80、ネヴシェヒル空港の合計料金は€60');
  Object.assign(asr.private.sprinter,{oneWayPerVehicle:160});
  expect(pricePageComparisonExampleJa('kayseri',8)).toContain('グループ全体の合計料金は同じです。');
  Object.assign(asr.private.sprinter,{oneWayPerVehicle:170});
  expect(pricePageComparisonExampleJa('kayseri',8)).toContain('乗合シャトルのほうが€10安くなります。');
  Object.assign(nav.private.sprinter,{oneWayPerVehicle:98});
  expect(navText()).not.toContain('ともに');
  expect(navText()).toContain('6名までは乗合シャトル');
  expect(navText()).toContain('7〜16名ではプライベートSprinter');
  Object.assign(nav.private.sprinter,{oneWayPerVehicle:85});
  expect(navText()).not.toContain('ともに');
  expect(navText()).toContain('6〜16名ではプライベートSprinter');
 } finally {
  Object.assign(asr.shuttle,{oneWayPerPerson:original[0]});Object.assign(asr.private.vito,{oneWayPerVehicle:original[1]});
  Object.assign(asr.private.sprinter,{oneWayPerVehicle:original[2]});Object.assign(nav.private.sprinter,{oneWayPerVehicle:original[3]});
 }
});
