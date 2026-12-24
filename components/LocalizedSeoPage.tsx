import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookingInfoChecklist } from '@/components/BookingInfoChecklist';
import { LocalizedBookingForm } from '@/components/LocalizedBookingForm';
import { QuickFacts } from '@/components/QuickFacts';
import { JsonLd } from '@/components/JsonLd';
import { MobileBookingCta } from '@/components/MobileBookingCta';
import { MeetingSteps } from '@/components/MeetingSteps';
import { RichText } from '@/components/RichText';
import { CurrentAirportPriceTableJa, AirportGroupPriceTableJa } from '@/components/JapaneseAirportPriceTables';
import { CurrentAirportPriceTableKo, AirportGroupPriceTableKo } from '@/components/KoreanAirportPriceTables';
import { CurrentAirportPriceTablePt, AirportGroupPriceTablePt } from '@/components/PortugueseAirportPriceTables';
import { CurrentAirportPriceTableEs, AirportGroupPriceTableEs } from '@/components/SpanishAirportPriceTables';
import { airports, SITE, towns } from '@/lib/site';
import { localeHtmlLang, localeOpenGraph, localePrefix, localeTownNames, localeUi, type NewLocale } from '@/lib/locale-config';
import { guideInlineBookingSectionCount, pageHasBookingForm, pageUsesGuideInlineBooking, pageShowsBookingInfoChecklist } from '@/lib/booking-visibility';
import { mobilePrivatePriceLabel, mobileShuttlePriceLabel } from '@/lib/home-hero-pricing';
import { formatEuro, privateOneWayPrice, shuttleOneWayPrice } from '@/lib/prices';

export type LocalizedSeoPageData = {
  slug:string; title:string; description:string; twitterTitle?:string; twitterDescription?:string;
  eyebrow:string; h1:string; lead:string; introParagraphs?:string[];
  sections:{heading:string; paragraphs:string[]; bullets?:string[]; blocks?:{kind:'paragraph'|'subheading';text:string}[]}[];
  faq:{q:string;a:string}[]; related:string[]; relatedDescriptions?:Record<string,string>;
  route?:{airport:'kayseri'|'nevsehir';town:keyof typeof towns;direction:'arrival'|'return'};
};

const WEBPAGE_GUIDE_SLUGS=new Set(['cappadocia-airport','nearest-airport-to-cappadocia','kayseri-or-nevsehir-airport-for-cappadocia','cappadocia-shared-shuttle-vs-private-transfer','istanbul-to-cappadocia','cappadocia-to-istanbul']);
const visibleAirportNames: Record<NewLocale,{kayseri:string;nevsehir:string}> = {
  es:{kayseri:'Kayseri',nevsehir:'Nevsehir'},
  'pt-BR':{kayseri:'Kayseri',nevsehir:'Nevsehir'},
  ko:{kayseri:'카이세리',nevsehir:'네브셰히르'},
  ja:{kayseri:'カイセリ',nevsehir:'ネヴシェヒル'},
};
const localeSeoText={
  es:{home:'Inicio',bookRoute:'Reservar este shuttle',bookService:'Reservar traslado',airportShuttle:'Shuttle aeropuerto',person:'persona',vehicle:'vehículo',sharedOffer:'Shuttle compartido por persona, solo ida',vitoOffer:'Mercedes Vito privado por vehículo, solo ida, hasta 5 pasajeros',sprinterOffer:'Mercedes Sprinter privado por vehículo, solo ida, hasta 16 pasajeros'},
  'pt-BR':{home:'Início',bookRoute:'Reservar este shuttle',bookService:'Reservar transfer',airportShuttle:'Shuttle aeroporto',person:'pessoa',vehicle:'veículo',sharedOffer:'Shuttle compartilhado por pessoa, somente ida',vitoOffer:'Mercedes Vito privativo por veículo, somente ida, até 5 passageiros',sprinterOffer:'Mercedes Sprinter privativo por veículo, somente ida, até 16 passageiros'},
  ko:{home:'홈',bookRoute:'이 셔틀 예약',bookService:'공항 픽업 예약',airportShuttle:'공항 셔틀',person:'인',vehicle:'차량',sharedOffer:'합승 셔틀 1인 편도',vitoOffer:'프라이빗 Mercedes Vito 차량 1대당 편도, 최대 5명',sprinterOffer:'프라이빗 Mercedes Sprinter 차량 1대당 편도, 최대 16명'},
  ja:{home:'ホーム',bookRoute:'このシャトルを予約',bookService:'空港送迎を予約',airportShuttle:'空港シャトル',person:'名',vehicle:'台',sharedOffer:'乗合シャトル 1名・片道',vitoOffer:'プライベートMercedes Vito・1台あたり・片道・最大5名',sprinterOffer:'プライベートMercedes Sprinter・1台あたり・片道・最大16名'},
} as const;

export function localeAlternates(path:string){
  const clean=path==='/'?'':path.startsWith('/')?path:`/${path}`;
  return {en:clean||'/', 'zh-CN':`/zh-cn${clean}`, es:`/es${clean}`, 'pt-BR':`/pt-br${clean}`, ko:`/ko${clean}`, ja:`/ja${clean}`, 'x-default':clean||'/'};
}
function airportSchema(airportKey:keyof typeof airports){const airport=airports[airportKey];return {'@type':'Airport',name:airportKey==='nevsehir'?airport.fullName:airport.name,alternateName:airportKey==='nevsehir'?airport.name:airport.fullName,iataCode:airport.code};}
function serviceAreaServed(page:LocalizedSeoPageData,locale:NewLocale){const names=localeTownNames[locale]; if(page.route)return [airportSchema(page.route.airport),{'@type':'Place',name:names[page.route.town]}]; const townPlaces=(Object.keys(towns) as (keyof typeof towns)[]).map(k=>({'@type':'Place',name:names[k]})); if(page.slug==='goreme-airport-transfer')return[airportSchema('kayseri'),airportSchema('nevsehir'),{'@type':'Place',name:names.goreme}]; if(page.slug.includes('kayseri')&&!page.slug.includes('nevsehir'))return[airportSchema('kayseri'),...townPlaces]; if(page.slug.includes('nevsehir')&&!page.slug.includes('kayseri'))return[airportSchema('nevsehir'),...townPlaces]; return[airportSchema('kayseri'),airportSchema('nevsehir'),...townPlaces];}
function plainRichText(text:string){return text.replace(/\[\[([^\]|]+)\|[^\]]+\]\]/g,'$1').replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\*([^*]+)\*/g,'$1');}
export function localizedMetadata(locale:NewLocale,page:LocalizedSeoPageData):Metadata{const p=localePrefix[locale];return{title:{absolute:page.title},description:page.description,alternates:{canonical:`${p}/${page.slug}`,languages:localeAlternates(`/${page.slug}`)},openGraph:{type:'website',title:page.title,description:page.description,url:`${SITE.domain}${p}/${page.slug}`,locale:localeOpenGraph[locale],images:[{url:'/cappadocia-airport-shuttle-vito-sprinter.webp',width:1200,height:675,alt:'Cappadocia Airport Shuttle Mercedes Vito and Sprinter'}]},twitter:{card:'summary_large_image',title:page.twitterTitle??page.title,description:page.twitterDescription??page.description,images:['/cappadocia-airport-shuttle-vito-sprinter.webp']}};}
function bookingDefaults(page:LocalizedSeoPageData){if(page.route)return{initialAirport:page.route.airport,initialDirection:page.route.direction==='arrival'?'airport-hotel' as const:'hotel-airport' as const,initialTown:String(page.route.town)}; const initialAirport=page.slug.includes('nevsehir')?'nevsehir' as const:'kayseri' as const; const townKey=(Object.keys(towns) as (keyof typeof towns)[]).find(k=>page.slug===`${String(k)}-airport-transfer`);return{initialTransferType:page.slug==='private-airport-transfer-cappadocia'?'private' as const:'shuttle' as const,initialAirport,initialDirection:page.slug.startsWith('cappadocia-to-')?'hotel-airport' as const:'airport-hotel' as const,initialTown:townKey?String(townKey):''};}
function AirportComparisonTables({locale}:{locale:NewLocale}){const t=localeUi[locale].dynamic,n=localeTownNames[locale],a=visibleAirportNames[locale];const rows=(Object.keys(towns) as (keyof typeof towns)[]).map(key=>({key,town:towns[key]}));return <section className="content-section airport-comparison-tables" aria-label={t.compareDistance}><h2>{t.compareDistance}</h2><div className="table-scroll"><table><thead><tr><th>{t.town}</th><th>{a.nevsehir} (NAV)</th><th>{a.kayseri} (ASR)</th></tr></thead><tbody>{rows.map(({key,town})=><tr key={key}><th scope="row">{n[key]}</th><td>{town.distanceNevsehir} / {town.timeNevsehir}</td><td>{town.distanceKayseri} / {town.timeKayseri}</td></tr>)}</tbody></table></div><h2>{t.comparePrices}</h2><div className="table-scroll"><table><thead><tr><th>{t.service}</th><th>{a.nevsehir} (NAV)</th><th>{a.kayseri} (ASR)</th></tr></thead><tbody><tr><th scope="row">{t.shared}</th><td>{formatEuro(shuttleOneWayPrice('nevsehir'))} / {t.person}</td><td>{formatEuro(shuttleOneWayPrice('kayseri'))} / {t.person}</td></tr><tr><th scope="row">{t.privateVito}</th><td>{formatEuro(privateOneWayPrice('nevsehir','vito'))} / {t.vehicle}</td><td>{formatEuro(privateOneWayPrice('kayseri','vito'))} / {t.vehicle}</td></tr><tr><th scope="row">{t.privateSprinter}</th><td>{formatEuro(privateOneWayPrice('nevsehir','sprinter'))} / {t.vehicle}</td><td>{formatEuro(privateOneWayPrice('kayseri','sprinter'))} / {t.vehicle}</td></tr></tbody></table></div></section>}
function RouteSummary({locale,page}:{locale:NewLocale;page:LocalizedSeoPageData}){if(page.route)return null;const t=localeUi[locale].dynamic,a=visibleAirportNames[locale];return <div className="summary-box"><h3>{t.atGlance}</h3><div className="summary-line"><span>{a.kayseri} {t.shuttle}</span><strong>{formatEuro(shuttleOneWayPrice('kayseri'))} / {t.person}</strong></div><div className="summary-line"><span>{a.nevsehir} {t.shuttle}</span><strong>{formatEuro(shuttleOneWayPrice('nevsehir'))} / {t.person}</strong></div><div className="summary-line"><span>{a.kayseri} Vito</span><strong>{formatEuro(privateOneWayPrice('kayseri','vito'))} / {t.vehicle}</strong></div><div className="summary-line"><span>{a.kayseri} Sprinter</span><strong>{formatEuro(privateOneWayPrice('kayseri','sprinter'))} / {t.vehicle}</strong></div><div className="summary-line"><span>{a.nevsehir} Vito</span><strong>{formatEuro(privateOneWayPrice('nevsehir','vito'))} / {t.vehicle}</strong></div><div className="summary-line"><span>{a.nevsehir} Sprinter</span><strong>{formatEuro(privateOneWayPrice('nevsehir','sprinter'))} / {t.vehicle}</strong></div><div className="summary-line"><span>{t.payment}</span><strong>{t.cash}</strong></div></div>}
function RouteQuickFacts({locale,page}:{locale:NewLocale;page:LocalizedSeoPageData}){if(!page.route)return null;const t=towns[page.route.town],q=localeUi[locale].quick;return <QuickFacts ariaLabel={q.aria} items={[{label:q.distance,value:page.route.airport==='kayseri'?t.distanceKayseri:t.distanceNevsehir},{label:q.travelTime,value:page.route.airport==='kayseri'?t.timeKayseri:t.timeNevsehir},{label:q.price,value:`${formatEuro(shuttleOneWayPrice(page.route.airport))} / ${localeUi[locale].dynamic.person}`}]} />}
function RouteAirportMeeting({locale,page}:{locale:NewLocale;page:LocalizedSeoPageData}){if(!page.route||page.route.direction!=='arrival')return null;const t=localeUi[locale].dynamic;return <section className="content-section airport-meeting-section"><h2>{t.meetingHeading}</h2><p>{t.meetingText}</p><MeetingSteps ariaLabel={t.meetingAria} steps={t.meetingSteps.map(([title,description])=>({title,description}))}/></section>}

function renderSharedShuttleListBlocks(blocks: Array<{kind:'paragraph'|'subheading';text:string}>, prefix:string) {
  const output: Array<import('react').ReactNode> = [];
  for (let i=0; i<blocks.length;) {
    const block=blocks[i];
    if (block.kind==='subheading') { output.push(<h3 key={i}>{block.text}</h3>); i++; continue; }
    const unordered=block.text.startsWith('• ');
    const ordered=/^\d+\. /.test(block.text);
    if (unordered || ordered) {
      const start=i;
      const entries: string[]=[];
      while (i<blocks.length && blocks[i].kind==='paragraph' && (unordered ? blocks[i].text.startsWith('• ') : /^\d+\. /.test(blocks[i].text))) {
        entries.push(unordered?blocks[i].text.slice(2):blocks[i].text.replace(/^\d+\. /,''));
        i++;
      }
      const nodes=entries.map((item,j)=><li key={j}><RichText text={item} prefix={prefix}/></li>);
      output.push(unordered?<ul key={start}>{nodes}</ul>:<ol key={start}>{nodes}</ol>);
      continue;
    }
    output.push(<p key={i}><RichText text={block.text} prefix={prefix}/></p>);
    i++;
  }
  return output;
}

function renderSpanishPriceSection(section: LocalizedSeoPageData['sections'][number]) {
  const blocks=section.blocks??[];
  const current=section.heading==='Tarifas de traslado desde Kayseri y Nevşehir';
  const group=section.heading==='¿Qué traslado sale más económico según el número de viajeros?';
  const introCount=current?2:3;
  return <>
    {current||group?<>{renderSharedShuttleListBlocks(blocks.slice(0,introCount),'/es')}{current?<CurrentAirportPriceTableEs/>:<AirportGroupPriceTableEs/>}{renderSharedShuttleListBlocks(blocks.slice(introCount),'/es')}</>:renderSharedShuttleListBlocks(blocks,'/es')}
    {section.heading==='Cómo reservar tu traslado en Capadocia'&&<a className="btn btn-primary" style={{color:'#fff',textDecoration:'none'}} href="#booking">Reserva tu traslado de aeropuerto</a>}
  </>;
}

function renderPortuguesePriceSection(section: LocalizedSeoPageData['sections'][number]) {
  const blocks=section.blocks??[];
  const current=section.heading==='Tabela de preços de transfer em Kayseri e Nevşehir';
  const group=section.heading==='Transfer compartilhado ou privativo: qual compensa mais para o seu grupo?';
  const introCount=current?2:3;
  return <>
    {current||group?<>{renderSharedShuttleListBlocks(blocks.slice(0,introCount),'/pt-br')}{current?<CurrentAirportPriceTablePt/>:<AirportGroupPriceTablePt/>}{renderSharedShuttleListBlocks(blocks.slice(introCount),'/pt-br')}</>:renderSharedShuttleListBlocks(blocks,'/pt-br')}
    {section.heading==='Como reservar seu transfer na Capadócia'&&<a className="btn btn-primary" style={{color:'#fff',textDecoration:'none'}} href="#booking">Reserve seu transfer de aeroporto</a>}
  </>;
}

function renderKoreanPriceSection(section: LocalizedSeoPageData['sections'][number]) {
  const blocks=section.blocks??[];
  const current=section.heading==='카이세리·네브셰히르 공항 이동 요금표';
  const group=section.heading==='몇 명부터 프라이빗 차량이 더 저렴할까요?';
  const introCount=current?2:3;
  return <>
    {current||group?<>{renderSharedShuttleListBlocks(blocks.slice(0,introCount),'/ko')}{current?<CurrentAirportPriceTableKo/>:<AirportGroupPriceTableKo/>}{renderSharedShuttleListBlocks(blocks.slice(introCount),'/ko')}</>:renderSharedShuttleListBlocks(blocks,'/ko')}
    {section.heading==='카파도키아 공항 이동 예약 방법'&&<a className="btn btn-primary" style={{color:'#fff',textDecoration:'none'}} href="#booking">공항 이동 예약하기</a>}
  </>;
}

function renderJapanesePriceSection(section: LocalizedSeoPageData['sections'][number]) {
  const blocks=section.blocks??[];
  const current=section.heading==='カッパドキア空港送迎の現在の料金';
  const group=section.heading==='人数別の料金比較：乗合シャトルとプライベート送迎';
  const introCount=current?0:2;
  return <>
    {current||group?<>{renderSharedShuttleListBlocks(blocks.slice(0,introCount),'/ja')}{current?<CurrentAirportPriceTableJa/>:<AirportGroupPriceTableJa/>}{renderSharedShuttleListBlocks(blocks.slice(introCount),'/ja')}</>:renderSharedShuttleListBlocks(blocks,'/ja')}
    {section.heading==='カッパドキア空港送迎の予約方法'&&<a className="btn btn-primary" style={{color:'#fff',textDecoration:'none'}} href="#booking">空港送迎を予約する</a>}
  </>;
}

export function LocalizedSeoPage({locale,page,pretty}:{locale:NewLocale;page:LocalizedSeoPageData;pretty:(slug:string)=>string}){if(!page)notFound();const p=localePrefix[locale],t=localeUi[locale].dynamic,st=localeSeoText[locale];const faqSchema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:page.faq.map(i=>({'@type':'Question',name:i.q,acceptedAnswer:{'@type':'Answer',text:plainRichText(i.a)}}))};const breadcrumb={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:st.home,item:`${SITE.domain}${p}`},{'@type':'ListItem',position:2,name:page.h1,item:`${SITE.domain}${p}/${page.slug}`}]};const primarySchema=WEBPAGE_GUIDE_SLUGS.has(page.slug)?{'@context':'https://schema.org','@type':'WebPage',name:page.h1,description:page.description,url:`${SITE.domain}${p}/${page.slug}`,inLanguage:localeHtmlLang[locale],isPartOf:{'@type':'WebSite',name:SITE.name,url:SITE.domain},publisher:{'@type':'TravelAgency',name:SITE.name,url:SITE.domain}}:{'@context':'https://schema.org','@type':'Service',name:page.h1,serviceType:page.h1,provider:{'@type':'TravelAgency',name:SITE.name,url:SITE.domain},areaServed:serviceAreaServed(page,locale),offers:page.route?[{'@type':'Offer',price:String(shuttleOneWayPrice(page.route.airport)),priceCurrency:'EUR',description:st.sharedOffer},{'@type':'Offer',price:String(privateOneWayPrice(page.route.airport,'vito')),priceCurrency:'EUR',description:st.vitoOffer},{'@type':'Offer',price:String(privateOneWayPrice(page.route.airport,'sprinter')),priceCurrency:'EUR',description:st.sprinterOffer}]:undefined};const defaults=bookingDefaults(page);const hasBookingForm=pageHasBookingForm(page.slug,Boolean(page.route));const usesGuideInlineBooking=!page.route&&hasBookingForm&&pageUsesGuideInlineBooking(page.slug);const guideCount=usesGuideInlineBooking?guideInlineBookingSectionCount(page.slug):1;const isJaPricePage=locale==='ja'&&page.slug==='airport-transfer-prices';const isKoPricePage=locale==='ko'&&page.slug==='airport-transfer-prices';const isPtPricePage=locale==='pt-BR'&&page.slug==='airport-transfer-prices';const isEsPricePage=locale==='es'&&page.slug==='airport-transfer-prices';const isEsCavusinPage=locale==='es'&&page.slug==='cavusin-to-kayseri-airport-shuttle';const mainClass=[page.route?'route-page':'',hasBookingForm?'has-booking-cta':'',isEsCavusinPage?'es-cavusin-booking-layout':''].filter(Boolean).join(' ')||undefined;
 const renderSections=(sections:typeof page.sections)=><>{sections.map(s=><section className="content-section" key={s.heading}><h2>{s.heading}</h2>{isEsPricePage?renderSpanishPriceSection(s):isPtPricePage?renderPortuguesePriceSection(s):isKoPricePage?renderKoreanPriceSection(s):isJaPricePage?renderJapanesePriceSection(s):s.blocks?((locale==='pt-BR'||locale==='ko'||locale==='ja')&&page.slug==='cappadocia-shuttle-transfer'?renderSharedShuttleListBlocks(s.blocks,p):s.blocks.map((block,i)=>block.kind==='subheading'?<h3 key={i}>{block.text}</h3>:<p key={i}><RichText text={block.text} prefix={p}/></p>)):s.paragraphs.map((x,i)=><p key={i}><RichText text={x} prefix={p}/></p>)}{s.bullets&&<ul className={s.bullets.length>12?'long-list':undefined}>{s.bullets.map(b=><li key={b}><RichText text={b} prefix={p}/></li>)}</ul>}</section>)}</>;
 const related=<section className="content-section related-section"><h2>{t.related}</h2><div className="related-grid">{page.related.slice(0,8).map(r=><Link className="related-card" href={`${p}/${r}`} key={r}><strong>{pretty(r)}</strong><span>{page.relatedDescriptions?.[r]??t.relatedSub}</span></Link>)}</div></section>;
 const faq=<section className="content-section"><h2>{t.faq}</h2><div className="faq">{page.faq.map(i=><details key={i.q}><summary>{(isEsPricePage||isPtPricePage||isKoPricePage||isJaPricePage)?<h3 style={{display:'inline',font:'inherit',margin:0}}>{i.q}</h3>:i.q}</summary><p><RichText text={i.a} prefix={p}/></p></details>)}</div></section>;
 return <main className={mainClass}><JsonLd data={faqSchema}/><JsonLd data={breadcrumb}/><JsonLd data={primarySchema}/><section className="page-hero"><div className="container"><div className="breadcrumb"><Link href={p}>{st.home}</Link><span>›</span><span>{page.h1}</span></div><span className="eyebrow">{page.eyebrow}</span><h1>{page.h1}</h1><p className="lead">{page.lead}</p>{isJaPricePage&&<p className="lead">空港からホテルへのお迎え、ホテルから空港へのお送り、往復送迎に対応しています。ご利用人数と空港に合わせて、以下の料金を比較してください。</p>}{isKoPricePage&&<p className="lead">혼자 여행하거나 가족, 친구들과 함께 카파도키아를 방문하신다면 동행 인원과 이용 공항에 따라 합승 셔틀, Mercedes Vito, Mercedes Sprinter의 총비용을 비교해 보세요.</p>}{isPtPricePage&&<p className="lead">Se você vai viajar sozinho, em casal, com a família ou com um grupo de amigos, confira os valores abaixo para escolher a opção de transporte que faz mais sentido para o seu orçamento.</p>}{isEsPricePage&&<p className="lead">Si viajas solo, en pareja, con tu familia o con un grupo de amigos, puedes comparar las tarifas de shuttle compartido, Mercedes Vito y Mercedes Sprinter para elegir la opción que mejor se adapte a tu presupuesto.</p>}<RouteQuickFacts locale={locale} page={page}/><div className="hero-actions"><a className="btn btn-primary" href={hasBookingForm?'#booking':`${p}/#booking`}>{isJaPricePage?'空港送迎を予約する':isKoPricePage?'공항 픽업 예약하기':page.route?st.bookRoute:st.bookService}</a><Link className="btn btn-secondary" href={p}>{st.airportShuttle}</Link></div><div className="trust-row"><span>WhatsApp</span><span>{localeUi[locale].form.oneWay} / {localeUi[locale].form.roundTrip}</span><span>{t.cash}</span></div></div></section><section className="section page-content-section"><div className={page.route?'container route-page-grid':hasBookingForm?`container content-grid${usesGuideInlineBooking?' guide-booking-grid':''}`:'container guide-content-wrap'}>{usesGuideInlineBooking?<><article className="prose guide-booking-intro">{page.introParagraphs?.map((x,i)=><p key={`intro-${i}`}><RichText text={x} prefix={p}/></p>)}{page.slug==='kayseri-or-nevsehir-airport-for-cappadocia'&&<AirportComparisonTables locale={locale}/>} {renderSections(page.sections.slice(0,guideCount))}</article><aside className="sidebar guide-booking-sidebar" id="booking"><RouteSummary locale={locale} page={page}/><div className="sidebar-booking"><LocalizedBookingForm locale={locale} compact {...defaults}/></div></aside><article className="prose guide-booking-rest">{renderSections(page.sections.slice(guideCount))}{pageShowsBookingInfoChecklist(page.slug,locale)&&<BookingInfoChecklist locale={locale}/>} {related}{faq}</article></>:<><article className={page.route?'prose route-prose':'prose'}>{isEsCavusinPage&&<aside className="es-cavusin-quick-booking-note" aria-label="Ten estos datos a mano para reservar"><p className="es-cavusin-quick-booking-title"><span aria-hidden="true">✓</span> Ten estos datos a mano para reservar</p><ul className="es-cavusin-quick-booking-items"><li><span aria-hidden="true">✓</span>Nombre del pasajero</li><li><span aria-hidden="true">✓</span>Número de vuelo</li><li><span aria-hidden="true">✓</span>Nombre completo del hotel</li><li><span aria-hidden="true">✓</span>Número de WhatsApp</li></ul><p className="es-cavusin-quick-booking-payment"><strong>Pago:</strong> En efectivo al conductor (EUR, USD o TRY). No aceptamos tarjetas de crédito o débito ni pagos digitales.</p></aside>}{locale==='es'&&page.slug==='cappadocia-shuttle-transfer'&&<h2>Conoce nuestro servicio de shuttle compartido en Capadocia</h2>}{locale==='pt-BR'&&page.slug==='cappadocia-shuttle-transfer'&&<h2>Conheça nosso transfer compartilhado na Capadócia</h2>}{locale==='ko'&&page.slug==='cappadocia-shuttle-transfer'&&<h2>카파도키아 합승 공항 셔틀 서비스 안내</h2>}{locale==='ja'&&page.slug==='cappadocia-shuttle-transfer'&&<h2>カッパドキアの乗合空港シャトルについて</h2>}{page.introParagraphs?.map((x,i)=><p key={`intro-${i}`}><RichText text={x} prefix={p}/></p>)}<RouteAirportMeeting locale={locale} page={page}/>{renderSections(page.sections)}{hasBookingForm&&!isEsPricePage&&!isPtPricePage&&!isKoPricePage&&!isJaPricePage&&pageShowsBookingInfoChecklist(page.slug,locale)&&<BookingInfoChecklist locale={locale}/>} {related}{faq}</article>{page.route&&<aside className="sidebar route-booking-sidebar" id="booking"><div className="sidebar-booking"><LocalizedBookingForm locale={locale} compact {...defaults}/></div></aside>}{!page.route&&hasBookingForm&&<aside className="sidebar" id="booking"><RouteSummary locale={locale} page={page}/><div className="sidebar-booking"><LocalizedBookingForm locale={locale} compact {...defaults}/></div></aside>}</>}</div></section>{hasBookingForm&&<MobileBookingCta priceLabel={page.slug === 'private-airport-transfer-cappadocia' ? mobilePrivatePriceLabel(locale) : mobileShuttlePriceLabel(locale,page.route?.airport)} bookLabel={t.bookNow} ariaLabel={t.quickBooking}/>}</main>;
}
