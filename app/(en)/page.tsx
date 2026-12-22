import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BookingForm } from '@/components/BookingForm';
import { BookingInfoChecklist } from '@/components/BookingInfoChecklist';
import { JsonLd } from '@/components/JsonLd';
import { MobileBookingCta } from '@/components/MobileBookingCta';
import { SITE, towns } from '@/lib/site';
import { formatEuro, privateOneWayPrice, shuttleOneWayPrice } from '@/lib/prices';
import { homeHeroPricing, mobileShuttlePriceLabel } from '@/lib/home-hero-pricing';


export const metadata: Metadata = {
  title: { absolute: 'Cappadocia Airport Shuttle | Kayseri & Nevsehir Airports' },
  description: 'Cappadocia Airport Shuttle from Kayseri Airport (ASR) and Nevsehir Airport (NAV) to Goreme, Urgup, Uchisar, Avanos, Ortahisar and Cavusin. Shared shuttle and private Vito/Sprinter transfers with WhatsApp booking.',
  alternates: { canonical: '/', languages: { en: '/', 'zh-CN': '/zh-cn', es:'/es', 'pt-BR':'/pt-br', ko:'/ko', ja:'/ja', 'x-default': '/' } },
};

const townKeys = Object.keys(towns) as (keyof typeof towns)[];

const homeFaq = [
  ['How much is Cappadocia Airport Shuttle?', `Kayseri Airport (ASR) shared shuttle is ${formatEuro(shuttleOneWayPrice('kayseri'))} per person one way; Nevsehir Airport (NAV) is ${formatEuro(shuttleOneWayPrice('nevsehir'))} per person one way. Round trip is always double the selected airport's one-way fare.`],
  ['Which Cappadocia towns are covered by the shared shuttle?', 'Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar are within the shared-shuttle service area.'],
  ['Can I book both airport arrival and hotel-to-airport return?', 'Yes. Select Round Trip and enter both arrival and departure flight information.'],
  ['How much is a private Vito?', `Kayseri Airport Vito is ${formatEuro(privateOneWayPrice('kayseri','vito'))} per vehicle one way; Nevsehir Airport Vito is ${formatEuro(privateOneWayPrice('nevsehir','vito'))} per vehicle one way. The Vito is for up to 5 passengers.`],
  ['How much is a private Sprinter?', `Kayseri Airport Sprinter is ${formatEuro(privateOneWayPrice('kayseri','sprinter'))} per vehicle one way; Nevsehir Airport Sprinter is ${formatEuro(privateOneWayPrice('nevsehir','sprinter'))} per vehicle one way. The Sprinter is for up to 16 passengers.`],
  ['How do I pay for the transfer?', 'Payment is cash to the driver. Prices are shown in EUR; USD or TRY cash payment can be arranged using the current exchange rate at the time of payment.'],
  ['Will the driver meet me at the airport?', 'Meeting details are confirmed on WhatsApp after the booking request, using the name on your reservation for the airport meeting sign.'],
  ['What happens if my flight is delayed?', 'Send updated flight information on WhatsApp as early as possible, since a shared shuttle can involve several passengers and a schedule change needs to be reconfirmed.'],
  ['Can a shuttle reach every cave hotel door?', 'Not always. Some historic lanes are too narrow or unsuitable for a large vehicle, so a nearby safe stopping point may be confirmed for the specific hotel.'],
] as const;

export default function HomePage() {
  const heroPricing = homeHeroPricing('en');
  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service', name: 'Cappadocia Airport Shuttle',
    provider: { '@type': 'TravelAgency', name: SITE.name, url: SITE.domain },
    areaServed: [
      { '@type': 'Airport', name: 'Kayseri Airport', iataCode: 'ASR' },
      { '@type': 'Airport', name: 'Nevsehir Kapadokya Airport', alternateName: 'Nevsehir Airport', iataCode: 'NAV' },
      ...(['Goreme', 'Urgup', 'Uchisar', 'Avanos', 'Ortahisar', 'Cavusin'].map((name) => ({ '@type': 'Place', name }))),
    ],
    serviceType: ['Airport shuttle', 'Private airport transfer'],
    offers: [
      { '@type': 'Offer', price: String(shuttleOneWayPrice('kayseri')), priceCurrency: 'EUR', description: 'Kayseri shared airport shuttle per person, one way' },
      { '@type': 'Offer', price: String(shuttleOneWayPrice('nevsehir')), priceCurrency: 'EUR', description: 'Nevsehir shared airport shuttle per person, one way' },
      { '@type': 'Offer', price: String(privateOneWayPrice('kayseri','vito')), priceCurrency: 'EUR', description: 'Kayseri private Vito per vehicle, one way' },
      { '@type': 'Offer', price: String(privateOneWayPrice('kayseri','sprinter')), priceCurrency: 'EUR', description: 'Kayseri private Sprinter per vehicle, one way' },
      { '@type': 'Offer', price: String(privateOneWayPrice('nevsehir','vito')), priceCurrency: 'EUR', description: 'Nevsehir private Vito per vehicle, one way' },
      { '@type': 'Offer', price: String(privateOneWayPrice('nevsehir','sprinter')), priceCurrency: 'EUR', description: 'Nevsehir private Sprinter per vehicle, one way' },
    ],
  };
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: homeFaq.map(([q,a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

  return <main className="has-booking-cta">
    <JsonLd data={serviceSchema} /><JsonLd data={faqSchema} />

    <section className="home-hero"><div className="container hero-grid">
      <div className="hero-visual" aria-label="Cappadocia airport shuttle vehicles">
        <Image src="/cappadocia-airport-shuttle-vito-sprinter.webp" alt="Cappadocia Airport Shuttle Mercedes Vito and Sprinter vehicles" width={1200} height={675} priority fetchPriority="high" quality={60} sizes="(max-width: 560px) calc(100vw - 22px), (max-width: 708px) calc(100vw - 28px), (max-width: 820px) 680px, (max-width: 1216px) 48vw, 590px" />
      </div>
      <div className="hero-copy">
        <span className="eyebrow">Kayseri ASR · Nevsehir NAV</span>
        <h1>Cappadocia Airport Shuttle</h1>
        <div className="hero-price-highlight"><span className="hero-price-label">{heroPricing.sharedLabel}</span><span className="hero-price-grid"><span className="hero-price-airport hero-price-nav">{heroPricing.navLine}</span><span className="hero-price-airport hero-price-asr">{heroPricing.asrLine}</span><span className="hero-price-unit">{heroPricing.unit}</span></span><span className="hero-private-note">{heroPricing.private}</span></div>
        <p className="lead"><strong>Cappadocia Airport Shuttle</strong> connects Kayseri Airport (ASR) and Nevsehir Airport (NAV) with hotels in Goreme, Urgup, Uchisar, Avanos, Ortahisar and Cavusin. Your driver meets you at the terminal exit with a name sign, follows your flight, and takes you to your hotel: about 75 km / 60–75 min from Kayseri to Goreme, 40 km / 35–45 min from Nevsehir.</p>
        <div className="hero-actions"><a className="btn btn-primary" href="#booking">Book airport shuttle</a><Link className="btn btn-secondary" href="/cappadocia-shared-shuttle-vs-private-transfer">Shuttle vs private</Link></div>
        <div className="trust-row"><span>ASR {formatEuro(shuttleOneWayPrice('kayseri'))} / person / way · NAV {formatEuro(shuttleOneWayPrice('nevsehir'))} / person / way</span><span>Airport meet & hotel transfer</span><span>Cash to driver</span></div>
      </div>
    </div></section>

    <section className="section booking-section" id="booking"><div className="container home-booking-grid">
      <aside className="home-booking-info">
        <div className="kicker">Clear prices</div><h2>Choose shuttle or private</h2>
        <div className="summary-box home-summary">
          <div className="summary-line"><span>Kayseri shared shuttle</span><strong>{formatEuro(shuttleOneWayPrice('kayseri'))} / person / way</strong></div>
          <div className="summary-line"><span>Nevsehir shared shuttle</span><strong>{formatEuro(shuttleOneWayPrice('nevsehir'))} / person / way</strong></div>
          <div className="summary-line"><span>Kayseri Vito · max 5</span><strong>{formatEuro(privateOneWayPrice('kayseri','vito'))} / vehicle / way</strong></div>
          <div className="summary-line"><span>Kayseri Sprinter · max 16</span><strong>{formatEuro(privateOneWayPrice('kayseri','sprinter'))} / vehicle / way</strong></div>
          <div className="summary-line"><span>Nevsehir Vito · max 5</span><strong>{formatEuro(privateOneWayPrice('nevsehir','vito'))} / vehicle / way</strong></div>
          <div className="summary-line"><span>Nevsehir Sprinter · max 16</span><strong>{formatEuro(privateOneWayPrice('nevsehir','sprinter'))} / vehicle / way</strong></div>
        </div>
        <p className="small-copy">Round trip is exactly double. Private prices are per vehicle. Passenger names are required for every reservation.</p>
        <BookingInfoChecklist className="home-booking-checklist" />
      </aside>
      <BookingForm />
    </div></section>

    <section className="section section-muted"><div className="container">
      <div className="section-head"><div className="kicker">Why book with us</div><h2>How the airport shuttle works</h2><p>Vehicles are insured and driven by experienced local drivers on the Kayseri, Nevsehir and Cappadocia hotel routes.</p></div>
      <div className="cards trust-cards">
        <div className="card"><h3>Airport meet & greet</h3><p>Arrival meeting details are confirmed on WhatsApp using the name on your reservation.</p></div>
        <div className="card"><h3>Hotel pickup & drop-off</h3><p>Supported shared-shuttle areas are Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar.</p></div>
        <div className="card"><h3>Shared or private, your choice</h3><p>The shared shuttle vehicle depends on the day's passenger count; for a dedicated ride, choose a private Vito or Sprinter when booking.</p></div>
        <div className="card"><h3>WhatsApp confirmation</h3><p>Flight, meeting, pickup and reservation details are checked and confirmed for the specific booking.</p></div>
      </div>
    </div></section>

    <section className="section"><div className="container airport-comparison-tables">
      <div className="section-head"><div className="kicker">Distances & times</div><h2>Cappadocia airport transfer distances and driving times</h2><p>Approximate road distance and typical driving time from each airport to the Cappadocia towns we serve. Nevsehir Airport (NAV) is closer by road to most towns; Kayseri Airport (ASR) often has more flight options.</p></div>
      <div className="table-scroll"><table>
        <thead><tr><th scope="col">Hotel town</th><th scope="col">From Kayseri Airport (ASR)</th><th scope="col">From Nevsehir Airport (NAV)</th></tr></thead>
        <tbody>{townKeys.map((key) => <tr key={key}><th scope="row">{towns[key].name}</th><td>{towns[key].distanceKayseri} · {towns[key].timeKayseri}</td><td>{towns[key].distanceNevsehir} · {towns[key].timeNevsehir}</td></tr>)}</tbody>
      </table></div>
      <p className="small-copy">Shared shuttle {shuttleOneWayPrice('kayseri') === shuttleOneWayPrice('nevsehir') ? `${formatEuro(shuttleOneWayPrice('kayseri'))} per person one way from either airport` : `${formatEuro(shuttleOneWayPrice('kayseri'))} (ASR) or ${formatEuro(shuttleOneWayPrice('nevsehir'))} (NAV) per person one way`}, with hotel drop-off. Driving times depend on traffic, weather and the number of hotel stops on a shared run.</p>
    </div></section>

    <section className="section"><div className="container">
      <div className="section-head"><div className="kicker">Airport hubs</div><h2>Choose the airport before the route</h2><p>Shared-shuttle fares are set separately for Kayseri and Nevsehir airports. Compare the road distance, flight schedule and airport-specific private vehicle price as well.</p></div>
      <div className="cards">
        <Link href="/kayseri-airport-shuttle" className="card card-link"><h3>Kayseri Airport Shuttle (ASR)</h3><p>Service for Goreme, Urgup, Uchisar, Avanos, Ortahisar and Cavusin. Vito {formatEuro(privateOneWayPrice('kayseri','vito'))} / vehicle / way · Sprinter {formatEuro(privateOneWayPrice('kayseri','sprinter'))} / vehicle / way.</p></Link>
        <Link href="/nevsehir-airport-shuttle" className="card card-link"><h3>Nevsehir Airport Shuttle (NAV)</h3><p>Shorter road access to many central towns. Vito {formatEuro(privateOneWayPrice('nevsehir','vito'))} / vehicle / way · Sprinter {formatEuro(privateOneWayPrice('nevsehir','sprinter'))} / vehicle / way.</p></Link>
        <Link href="/kayseri-or-nevsehir-airport-for-cappadocia" className="card card-link"><h3>Kayseri or Nevsehir?</h3><p>Compare airport distance, flight convenience and transfer cost before choosing.</p></Link>
      </div>
    </div></section>

    <section className="section"><div className="container">
      <div className="section-head"><div className="kicker">Airport → hotel</div><h2>All Cappadocia arrival routes</h2><p>Each route shows the airport-specific distance, typical road time, hotel-access details and booking information for that journey.</p></div>
      <div className="route-groups">
        <div><h3>Kayseri Airport (ASR)</h3><div className="route-link-grid">{townKeys.map((key) => <Link key={key} href={`/kayseri-airport-to-${key}-shuttle`}><strong>Kayseri Airport → {towns[key].name}</strong><span>{towns[key].distanceKayseri} · {towns[key].timeKayseri}</span><span>{formatEuro(shuttleOneWayPrice('kayseri'))} / person / way · shared shuttle · cash to driver</span></Link>)}</div></div>
        <div><h3>Nevsehir Airport (NAV)</h3><div className="route-link-grid">{townKeys.map((key) => <Link key={key} href={`/nevsehir-airport-to-${key}-shuttle`}><strong>Nevsehir Airport → {towns[key].name}</strong><span>{towns[key].distanceNevsehir} · {towns[key].timeNevsehir}</span><span>{formatEuro(shuttleOneWayPrice('nevsehir'))} / person / way · shared shuttle · cash to driver</span></Link>)}</div></div>
      </div>
    </div></section>

    <section className="section section-muted"><div className="container">
      <div className="section-head"><div className="kicker">Hotel → airport</div><h2>Return shuttle routes for the flight home</h2><p>Return shuttle planning includes pickup timing, hotel access, flight changes and the airport-arrival margin needed before departure.</p></div>
      <div className="route-groups">
        <div><h3>To Kayseri Airport (ASR)</h3><div className="route-link-grid">{townKeys.map((key) => <Link key={key} href={`/${key}-to-kayseri-airport-shuttle`}><strong>{towns[key].name} → Kayseri Airport</strong><span>{towns[key].distanceKayseri} · {towns[key].timeKayseri}</span><span>{formatEuro(shuttleOneWayPrice('kayseri'))} / person / way · shared shuttle · cash to driver</span></Link>)}</div></div>
        <div><h3>To Nevsehir Airport (NAV)</h3><div className="route-link-grid">{townKeys.map((key) => <Link key={key} href={`/${key}-to-nevsehir-airport-shuttle`}><strong>{towns[key].name} → Nevsehir Airport</strong><span>{towns[key].distanceNevsehir} · {towns[key].timeNevsehir}</span><span>{formatEuro(shuttleOneWayPrice('nevsehir'))} / person / way · shared shuttle · cash to driver</span></Link>)}</div></div>
      </div>
    </div></section>

    <section className="section"><div className="container content-grid homepage-content-grid">
      <article className="prose">
        <section className="content-section"><div className="kicker">Shared airport shuttle</div><h2>Why shared airport shuttle is the value option</h2><p>A shared <Link href="/cappadocia-shuttle-transfer">Cappadocia shuttle transfer</Link> gives solo travelers, couples and small groups a pre-booked connection between the airport and hotel without paying for an entire private vehicle. Because it is shared, the run can include other booked passengers and hotel stops.</p><p>If your group wants a dedicated vehicle, compare the <Link href="/private-airport-transfer-cappadocia">private airport transfer</Link>. Vito carries up to 5 passengers and Sprinter up to 16, with airport-specific fixed prices.</p></section>
        <section className="content-section"><h2>Hotel access matters in Cappadocia</h2><p>Goreme, Uchisar, Urgup, Ortahisar and Cavusin include historic cave or stone accommodation where the road to reception may be narrow or steep. Avanos is more spread out around the river. That is why the booking form asks for the full hotel name rather than only the town.</p><p>For cave accommodation details, use the <Link href="/cappadocia-cave-hotel-airport-transfer">Cappadocia cave hotel airport transfer guide</Link>. For a specific journey, choose the matching airport and hotel town for the relevant pickup and drop-off details.</p></section>
        <section className="content-section"><h2>Coming from Istanbul?</h2><p>Most travelers fly from IST or SAW to ASR or NAV rather than taking an airport shuttle all the way from Istanbul. The <Link href="/istanbul-to-cappadocia">Istanbul to Cappadocia guide</Link> explains how the flight and final airport shuttle fit together.</p></section>
      </article>
      <aside className="summary-box guide-box"><h3>Useful planning guides</h3><Link href="/cappadocia-airport">Cappadocia Airport: NAV & ASR</Link><Link href="/nearest-airport-to-cappadocia">Nearest Airport to Cappadocia</Link><Link href="/cappadocia-shared-shuttle-vs-private-transfer">Shuttle vs Private Transfer</Link><Link href="/airport-transfer-prices">Airport Transfer Prices</Link><Link href="/cappadocia-cave-hotel-airport-transfer">Cave Hotel Transfer Guide</Link><Link href="/cappadocia-to-istanbul">Cappadocia to Istanbul</Link></aside>
    </div></section>

    <section className="section section-muted"><div className="container"><div className="section-head"><div className="kicker">FAQ</div><h2>Cappadocia airport shuttle questions</h2></div><div className="faq faq-wide">{homeFaq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    <MobileBookingCta priceLabel={mobileShuttlePriceLabel('en')} bookLabel="Book Now" ariaLabel="Quick booking" />
  </main>;
}
