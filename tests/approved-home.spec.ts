import { expect, test } from '@playwright/test';
import { approvedHome } from '../lib/home-approved-content';
import { formatEuro, privateOneWayPrice, shuttleOneWayPrice } from '../lib/prices';
import { towns } from '../lib/site';
import { resolvePriceTokens } from '../lib/price-content';
const locales=[['en',''],['zh-CN','/zh-cn'],['es','/es'],['pt-BR','/pt-br'],['ko','/ko'],['ja','/ja']] as const;
const origin='http://127.0.0.1:3137';
const domain='https://cappadociaairportshuttle.com';
test.beforeEach(async({context})=>{await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.abort())});
for(const [locale,prefix] of locales){
 test(`${locale}: approved homepage metadata, 39 content links, dynamic price/route tables and six FAQs`,async({page})=>{
  const d=approvedHome[locale];
  await page.goto(prefix||'/');
  await expect(page).toHaveTitle(d.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',d.description);
  await expect(page.locator('html')).toHaveAttribute('lang',locale);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',domain+prefix);
  for(const [lang,path] of [...locales,['x-default',''] as const]) await expect(page.locator(`link[hreflang="${lang}"]`)).toHaveAttribute('href',domain+path);
  await expect(page.locator('main h1')).toHaveText(d.h1);
  for(const s of d.sections) await expect(page.locator('main h2').filter({hasText:s.heading})).toHaveCount(1);
  const prices=page.getByRole('table',{name:d.sections[0].heading});
  await expect(prices.locator('tbody tr')).toHaveCount(3);
  for(const [i,service] of (['shuttle','vito','sprinter'] as const).entries()){
   const cells=await prices.locator('tbody tr').nth(i).locator('td').allTextContents();
   expect(cells.slice(1)).toEqual((['kayseri','nevsehir'] as const).map(a=>formatEuro(service==='shuttle'?shuttleOneWayPrice(a):privateOneWayPrice(a,service))));
  }
  const routes=page.getByRole('table',{name:d.sections[4].heading});
  await expect(routes.locator('tbody tr')).toHaveCount(6);
  for(const [i,row] of d.routes.rows.entries()){
   for(const [j,airport] of (['Kayseri','Nevsehir'] as const).entries()){
    const cell=routes.locator('tbody tr').nth(i).locator('td').nth(j);
    await expect(cell).toContainText(towns[row.key][`distance${airport}`]+' · '+towns[row.key][`time${airport}`].replace('min',d.routes.minuteUnit));
    const expected=[`${prefix}/${airport.toLowerCase()}-airport-to-${row.key}-shuttle`,`${prefix}/${row.key}-to-${airport.toLowerCase()}-airport-shuttle`];
    expect(await cell.locator('a').evaluateAll(a=>a.map(x=>x.getAttribute('href')))).toEqual(expected);
   }
  }
  const links=await page.locator('main.approved-home a[href^="/"]:not(#booking-form a)').evaluateAll(a=>a.map(x=>x.getAttribute('href')!));
  expect(links).toHaveLength(39);expect(new Set(links).size).toBe(39);
  for(const link of links){expect(link.startsWith(prefix+'/')).toBeTruthy();expect((await page.request.get(link)).status()).toBe(200);}
  const faq=page.locator('main .faq details');await expect(faq).toHaveCount(6);
  const json=await page.locator('script[type="application/ld+json"]').evaluateAll(elements=>elements.map(x=>JSON.parse(x.textContent||'{}')));
  const schema=json.find(x=>x['@type']==='FAQPage');expect(schema.mainEntity).toHaveLength(6);
  for(const [i,item] of d.faq.entries()){
   await expect(faq.nth(i).locator('summary')).toHaveText(item.q);await expect(faq.nth(i).locator('p')).toHaveText(item.a);
   expect(schema.mainEntity[i]).toMatchObject({name:item.q,acceptedAnswer:{text:item.a}});
  }
  for(const line of d.hero.slice(3,5))await expect(page.locator('.hero-price-highlight')).toContainText(resolvePriceTokens(line.slice(2)));
  await expect(page.locator('main img').first()).toHaveAttribute('src',/vito-sprinter/);
  await expect(page.locator('#booking-form')).toBeVisible();
 });
 test(`${locale}: approved homepage layout at 390 and 1280 pixels`,async({page})=>{
  for(const width of [390,1280]){
   await page.setViewportSize({width,height:900});await page.goto(prefix||'/');
   await expect(page.locator('#booking-form')).toBeVisible();
   if(width===390)await expect(page.locator('.mobile-booking-price')).toBeVisible();
   if(width===1280){
    const form=(await page.locator('#booking-form').boundingBox())!, summary=(await page.locator('.home-booking-info').boundingBox())!;
    expect(Math.abs(form.y-summary.y)).toBeLessThan(8);
    expect(form.x).toBeGreaterThan(summary.x);
   }
   const regions=await page.locator('main .table-scroll').all();expect(regions.length).toBe(2);
   for(const region of regions){const bounds=(await region.boundingBox())!;expect(bounds.x).toBeGreaterThanOrEqual(0);expect(bounds.x+bounds.width).toBeLessThanOrEqual(width+1);await region.evaluate(e=>e.scrollLeft=e.scrollWidth);expect(await region.evaluate(e=>e.scrollLeft+e.clientWidth>=e.scrollWidth-1)).toBeTruthy();await region.evaluate(e=>e.scrollLeft=0);}
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   await page.screenshot({path:`/tmp/cas-home-${locale}-${width}.png`,fullPage:true});
  }
 });
}
