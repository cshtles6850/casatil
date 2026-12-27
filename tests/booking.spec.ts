import { expect, test, type Locator, type Page } from '@playwright/test';

const locales = [
  ['en', ''], ['zh-CN', '/zh-cn'], ['es', '/es'],
  ['pt-BR', '/pt-br'], ['ko', '/ko'], ['ja', '/ja'],
] as const;
const approvedFormCopy = {
  en: ['Luggage, access note or anything we should know','Submitting the booking form only creates a booking request. Your reservation is confirmed when you receive our confirmation message on WhatsApp.'],
  'zh-CN': ['行李、酒店周边道路或其他需要说明的信息','提交预订表单仅代表提交预订申请。收到我们通过 WhatsApp 发送的确认消息后，预订才正式确认。'],
  es: ['Equipaje, nota de acceso o cualquier información que debamos saber','El envío del formulario solo genera una solicitud de reserva. Tu reserva se confirma cuando recibes nuestro mensaje de confirmación por WhatsApp.'],
  'pt-BR': ['Bagagem, observação de acesso ou qualquer informação importante','O envio do formulário é apenas uma solicitação de reserva. Sua reserva só é confirmada quando você recebe nossa mensagem de confirmação pelo WhatsApp.'],
  ko: ['수하물, 숙소 진입 관련 정보 등 알려주실 사항','예약 양식을 제출하면 예약 요청만 접수됩니다. WhatsApp으로 예약 확정 메시지를 받으셔야 예약이 확정됩니다.'],
  ja: ['荷物、宿への車両アクセスなど、事前に知らせたいこと','予約フォームの送信は予約のリクエストです。当社からの予約確定メッセージがWhatsAppで届いた時点で、ご予約が確定します。'],
} as const;
const origin = 'http://127.0.0.1:3137';
const names = ['Alice Example', 'Bob Example', 'Carol Example', 'David Example',
  'Eve Example', 'Frank Example', 'Grace Example', 'Helen Example'];

function fields(page: Page) {
  const form = page.locator('#booking-form');
  return {
    form,
    service: (value: string) => form.locator(`input[name="serviceType"][value="${value}"]`),
    vehicle: (value: string) => form.locator(`input[name="vehicle"][value="${value}"]`),
    passengers: form.locator('.passenger-counter output'),
    plus: form.locator('.passenger-counter button').last(),
    minus: form.locator('.passenger-counter button').first(),
    airport: form.locator('select').nth(0),
    town: form.locator('select').nth(1),
    roundTrip: form.locator('input[name="journeyType"],input[name="journey"]').nth(1),
    oneWay: form.locator('input[name="journeyType"],input[name="journey"]').nth(0),
    hotel: form.locator('.passenger-hotel-field input'),
    date: form.locator('input[name="firstTransferDate"]'),
    hour: form.locator('select[id$="-hour"]').first(),
    minute: form.locator('select[id$="-minute"]').first(),
    next: form.locator('.booking-continue'),
    name: form.locator('.passenger-row input'),
    phone: form.locator('input[type="tel"]'),
    email: form.locator('input[type="email"]'),
    flight: form.locator('input[placeholder*="TK2010"]'),
    notes: form.locator('textarea'),
    total: form.locator('.summary-total'),
    notice: form.locator('.vehicle-capacity-notice'),
    summary: form.locator('.booking-summary'),
    confirm: form.locator('.confirm-row input'),
    submit: form.locator('.booking-submit'),
  };
}
type Fields = ReturnType<typeof fields>;

async function check(radio: Locator) {
  await radio.check();
  await expect(radio).toBeChecked();
}
async function count(f: Fields, value: number) {
  await expect(f.passengers).toHaveText(/^\d+$/);
  let n = Number(await f.passengers.textContent());
  while (n !== value) {
    const up = n < value;
    await (up ? f.plus : f.minus).click();
    n += up ? 1 : -1;
    await expect(f.passengers).toHaveText(String(n));
  }
}
async function price(f: Fields, amount: number) {
  await expect(f.next).toContainText(new RegExp(`€${amount}(?!\\d)`));
}
async function fillTrip(f: Fields) {
  await f.town.selectOption({ index: 1 });
  await f.hotel.fill('Example Test Hotel');
  const future = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  await f.date.fill(future);
  await f.hour.selectOption('12');
  await f.minute.selectOption('30');
  await expect(f.next).toBeEnabled();
  await f.next.click();
  return future;
}

// An isolated local origin is mandatory. No booking API, WhatsApp, email, or
// analytics request may reach a real service, even if the form is submitted.
test.beforeEach(async ({ page, context }) => {
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === '/api/booking') {
      return route.fulfill({ json: { email: 'sent', test: true } });
    }
    return route.continue();
  });
  await page.addInitScript(() => {
    window.open = (url) => {
      (window as Window & { bookingTestUrl?: string }).bookingTestUrl = String(url);
      return null;
    };
  });
});

for (const [locale, prefix] of locales) {
  test.describe(locale, () => {
    test('capacity, prices and service/vehicle defaults', async ({ page }) => {
      await page.goto(prefix || '/', { waitUntil: 'networkidle' });
      const f = fields(page);
      await expect(f.service('shuttle')).toBeChecked();
      await count(f, 8);
      await price(f, 120);
      await check(f.service('private'));
      await expect(f.passengers).toHaveText('8');
      await expect(f.vehicle('sprinter')).toBeChecked();
      await expect(f.vehicle('vito')).toBeDisabled();
      await expect(f.notice).toContainText('Sprinter');
      await expect(f.notice).toContainText('€110');
      await price(f, 110);
      await f.airport.selectOption('nevsehir');
      await price(f, 90);
      await expect(f.notice).toContainText('€90');
      await check(f.roundTrip);
      await price(f, 180);
      await check(f.oneWay);
      await check(f.service('shuttle'));
      await expect(f.passengers).toHaveText('8');
      await price(f, 120);
      await check(f.roundTrip);
      await price(f, 240);
      await check(f.oneWay);
      await check(f.service('private'));
      await count(f, 5);
      await expect(f.vehicle('sprinter')).toBeChecked();
      await expect(f.vehicle('vito')).toBeEnabled();
      await check(f.vehicle('vito'));
      await price(f, 80);
      await f.airport.selectOption('kayseri');
      await price(f, 90);
      await count(f, 6);
      await expect(f.vehicle('sprinter')).toBeChecked();
      await expect(f.notice).toContainText('€110');
      await price(f, 110);
      await count(f, 4);
      await check(f.vehicle('vito'));
      await check(f.vehicle('sprinter'));
      await count(f, 3);
      await expect(f.vehicle('sprinter')).toBeChecked();
      await check(f.service('shuttle'));
      await check(f.service('private'));
      await expect(f.vehicle('sprinter')).toBeChecked();
      await count(f, 16);
      await expect(f.plus).toBeDisabled();
      await expect(f.vehicle('vito')).toBeDisabled();
      await price(f, 110);
      await page.goto(prefix + '/private-airport-transfer-cappadocia', { waitUntil: 'networkidle' });
      await expect(f.service('private')).toBeChecked();
      await expect(f.vehicle('vito')).toBeChecked();
      await check(f.service('shuttle'));
      await count(f, 2);
      await expect(f.service('shuttle')).toBeChecked();
      await price(f, 30);
      await page.goto(prefix + '/cappadocia-shuttle-transfer', { waitUntil: 'networkidle' });
      await expect(f.service('shuttle')).toBeChecked();
    });

    test('names, contact, summary and mocked WhatsApp/API payload', async ({ page }) => {
      await page.goto(prefix || '/', { waitUntil: 'networkidle' });
      const f = fields(page);
      await count(f, 8);
      const date = await fillTrip(f);
      await f.flight.fill('TK2010');
      await f.phone.fill('+12025550123');
      await f.email.fill('booking-test@example.invalid');
      await expect(f.notes).toHaveAttribute('placeholder',approvedFormCopy[locale][0]);
      await expect(f.form.locator('.form-note').filter({hasText:approvedFormCopy[locale][1]})).toHaveCount(1);
      await f.notes.fill('Automated test only');
      for (let i = 0; i < names.length; i++) await f.name.nth(i).fill(names[i]);
      await check(f.service('private'));
      await expect(f.vehicle('sprinter')).toBeChecked();
      await expect(f.total).toHaveText('€110');
      await check(f.service('shuttle'));
      await expect(f.total).toHaveText('€120');
      await check(f.service('private'));
      await f.airport.selectOption('nevsehir');
      await expect(f.total).toHaveText('€90');
      await expect(f.name).toHaveCount(8);
      for (let i = 0; i < names.length; i++) {
        await expect(f.name.nth(i)).toHaveValue(names[i]);
        await expect(f.summary).toContainText(names[i]);
      }
      await expect(f.summary).toContainText('Sprinter');
      await expect(f.hotel).toHaveValue('Example Test Hotel');
      await expect(f.date).toHaveValue(date);
      await expect(f.hour).toHaveValue('12');
      await expect(f.minute).toHaveValue('30');
      await expect(f.flight).toHaveValue('TK2010');
      await expect(f.phone).toHaveValue('+12025550123');
      await expect(f.email).toHaveValue('booking-test@example.invalid');
      await expect(f.notes).toHaveValue('Automated test only');
      await f.confirm.check();
      const pending = page.waitForRequest(r => r.url() === origin + '/api/booking' && r.method() === 'POST');
      await f.submit.click();
      const payload = (await pending).postDataJSON();
      expect(payload).toMatchObject({
        transferType: 'private', passengers: '8', vehicle: 'Mercedes Sprinter (max 16)',
        total: 'EUR 90', hotel: 'Example Test Hotel', arrivalFlight: 'TK2010',
        firstTransferDate: date, firstTransferTime: '12:30', whatsapp: '+12025550123',
        email: 'booking-test@example.invalid', notes: 'Automated test only',
      });
      expect(payload.passengerDetails.map((p: { fullName: string }) => p.fullName)).toEqual(names);
      const url = await page.evaluate(() => (window as Window & { bookingTestUrl?: string }).bookingTestUrl);
      expect(url).toBeTruthy();
      const message = new URL(url!).searchParams.get('text')!;
      expect(message).toContain('Sprinter');
      expect(message).toContain('EUR 90');
      for (const name of names) expect(message).toContain(name);
      expect(message).toContain('Example Test Hotel');
      expect(message).toContain('TK2010');
      expect(message).toContain('+12025550123');
      const requestStatus = {
        en: 'Please send the WhatsApp message to complete the request.',
        'zh-CN': '请在 WhatsApp 中发送消息完成申请。',
        es: 'Envía el mensaje de WhatsApp para completar la solicitud.',
        'pt-BR': 'Envie a mensagem no WhatsApp para concluir',
        ko: 'WhatsApp 메시지를 보내',
        ja: 'WhatsAppメッセージを送って',
      } as const;
      await expect(f.form.locator('.form-status')).toContainText(requestStatus[locale]);
    });

    for (const width of [360, 390, 414, 1280]) {
      test(`private form is usable at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(prefix + '/private-airport-transfer-cappadocia', { waitUntil: 'networkidle' });
        const f = fields(page);
        await expect(f.service('private')).toBeChecked();
        await count(f, 6);
        await expect(f.vehicle('sprinter')).toBeChecked();
        await fillTrip(f);
        for (const locator of [f.form, f.notice, f.plus, f.minus, f.submit]) {
          await expect(locator).toBeVisible();
          await locator.scrollIntoViewIfNeeded();
          const bounds = (await locator.boundingBox())!;
          expect(bounds.x).toBeGreaterThanOrEqual(-1);
          expect(bounds.x + bounds.width).toBeLessThanOrEqual(width + 1);
        }
        // A trial click checks the submit button isn't obstructed without submitting.
        await f.submit.click({ trial: true });
      });
    }
  });
}
