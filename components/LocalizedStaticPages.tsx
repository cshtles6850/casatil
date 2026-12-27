import { ApprovedHomePage } from './ApprovedHomePage';
import { approvedHome } from '@/lib/home-approved-content';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { LocalizedBookingForm } from './LocalizedBookingForm';
import { LocalizedContactForm } from './LocalizedContactForm';
import { RichText } from './RichText';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SITE, towns } from '@/lib/site';
import { localeOpenGraph, localePrefix, localeTownNames, localeUi, type NewLocale } from '@/lib/locale-config';
import { staticLocaleContent } from '@/lib/static-locale-content';
import { privateOneWayPrice, shuttleOneWayPrice } from '@/lib/prices';
import { localeAlternates } from './LocalizedSeoPage';

const townKeys=Object.keys(towns) as (keyof typeof towns)[];
const homeLocaleText={
 es:{kayseri:'Aeropuerto de Kayseri',nevsehir:'Aeropuerto de Nevsehir',max:'máx.'},
 'pt-BR':{kayseri:'Aeroporto de Kayseri',nevsehir:'Aeroporto de Nevsehir',max:'máx.'},
 ko:{kayseri:'카이세리 공항',nevsehir:'네브셰히르 공항',max:'최대'},
 ja:{kayseri:'カイセリ空港',nevsehir:'ネヴシェヒル空港',max:'最大'},
} as const;
export type StaticPageKind='home'|'about'|'contact'|'privacy'|'contract';
export function localizedStaticMetadata(locale:NewLocale,kind:StaticPageKind):Metadata{
 const d=staticLocaleContent[locale],p=localePrefix[locale];
 const data=kind==='home'?approvedHome[locale]:kind==='about'?d.about:kind==='contact'?d.contact:kind==='privacy'?d.privacy:d.contract;
 const path=kind==='home'?'':kind==='about'?'/about-us':kind==='contact'?'/contact-us':kind==='privacy'?'/privacy-policy':'/service-contract';
 return {title:{absolute:data.title},description:data.description,alternates:{canonical:`${p}${path}`,languages:localeAlternates(path||'/')},robots:(kind==='privacy'||kind==='contract')?{index:false,follow:true}:{index:true,follow:true},openGraph:{type:'website',title:data.title,description:data.description,url:`${SITE.domain}${p}${path}`,locale:localeOpenGraph[locale],images:[{url:'/cappadocia-airport-shuttle-vito-sprinter.webp',width:1200,height:675,alt:'Cappadocia Airport Shuttle Mercedes Vito and Sprinter'}]},twitter:{card:'summary_large_image',title:data.title,description:data.description,images:['/cappadocia-airport-shuttle-vito-sprinter.webp']}};
}

export function LocalizedHomePage({locale}:{locale:NewLocale}){
 const d=staticLocaleContent[locale].home,ui=localeUi[locale],names=localeTownNames[locale],lt=homeLocaleText[locale];
 const serviceSchema={'@context':'https://schema.org','@type':'Service',name:'Cappadocia Airport Shuttle',provider:{'@type':'TravelAgency',name:SITE.name,url:SITE.domain,sameAs:SITE.social},areaServed:[{'@type':'Airport',name:'Kayseri Airport',iataCode:'ASR'},{'@type':'Airport',name:'Nevsehir Kapadokya Airport',alternateName:'Nevsehir Airport',iataCode:'NAV'},...townKeys.map(k=>({'@type':'Place',name:names[k]}))],serviceType:[ui.dynamic.shuttle,ui.form.privateTransfer],offers:[
  {'@type':'Offer',price:String(shuttleOneWayPrice('kayseri')),priceCurrency:'EUR',description:`${lt.kayseri} · ${d.labels.shared} · ${d.labels.personWay}`},
  {'@type':'Offer',price:String(shuttleOneWayPrice('nevsehir')),priceCurrency:'EUR',description:`${lt.nevsehir} · ${d.labels.shared} · ${d.labels.personWay}`},
  {'@type':'Offer',price:String(privateOneWayPrice('kayseri','vito')),priceCurrency:'EUR',description:`${lt.kayseri} · ${ui.form.privateTransfer} · Vito · ${ui.dynamic.vehicle} / ${ui.form.way}`},
  {'@type':'Offer',price:String(privateOneWayPrice('kayseri','sprinter')),priceCurrency:'EUR',description:`${lt.kayseri} · ${ui.form.privateTransfer} · Sprinter · ${ui.dynamic.vehicle} / ${ui.form.way}`},
  {'@type':'Offer',price:String(privateOneWayPrice('nevsehir','vito')),priceCurrency:'EUR',description:`${lt.nevsehir} · ${ui.form.privateTransfer} · Vito · ${ui.dynamic.vehicle} / ${ui.form.way}`},
  {'@type':'Offer',price:String(privateOneWayPrice('nevsehir','sprinter')),priceCurrency:'EUR',description:`${lt.nevsehir} · ${ui.form.privateTransfer} · Sprinter · ${ui.dynamic.vehicle} / ${ui.form.way}`}
 ]};
 const booking=approvedHome[locale].sections[2];
 return <ApprovedHomePage locale={locale} serviceSchema={serviceSchema} bookLabel={ui.dynamic.bookNow} ariaLabel={ui.dynamic.quickBooking} form={<LocalizedBookingForm locale={locale} homeHeading={booking.heading} homeIntro={booking.blocks}/>}/>;
}

export function LocalizedAboutPage({locale}:{locale:NewLocale}){const d=staticLocaleContent[locale].about,p=localePrefix[locale];const links=['kayseri-airport-shuttle','nevsehir-airport-shuttle','goreme-airport-transfer','private-airport-transfer-cappadocia','contact-us'];return <main><section className="page-hero"><div className="container"><div className="breadcrumb"><Link href={p}>{d.home}</Link><span>›</span><span>{d.crumb}</span></div><span className="eyebrow">{d.eyebrow}</span><h1>{d.h1}</h1><p className="lead">{d.lead}</p></div></section><section className="section page-content-section"><div className="container content-grid"><article className="prose">{d.sections.map(([h,ps])=><section className="content-section" key={h}><h2>{h}</h2>{ps.map((x,i)=><p key={i}>{x}</p>)}</section>)}</article><aside className="summary-box guide-box"><h3>{d.quick}</h3>{links.map((s,i)=><Link href={`${p}/${s}`} key={s}>{d.quickLinks[i]}</Link>)}</aside></div></section></main>}
export function LocalizedContactPage({locale}:{locale:NewLocale}){const d=staticLocaleContent[locale].contact,p=localePrefix[locale],m=encodeURIComponent(localeUi[locale].directWhatsapp);return <main><section className="page-hero"><div className="container"><div className="breadcrumb"><Link href={p}>{d.home}</Link><span>›</span><span>{d.crumb}</span></div><span className="eyebrow">{d.eyebrow}</span><h1>{d.h1}</h1><p className="lead">{d.lead}</p></div></section><section className="section page-content-section"><div className="container contact-grid"><div className="contact-card"><h2>{d.sendHeading}</h2><p>{d.sendIntro}</p><LocalizedContactForm locale={locale}/></div><aside className="contact-aside"><div className="summary-box"><h3>{d.direct}</h3><div className="contact-method"><span>WhatsApp</span><a href={`https://wa.me/${SITE.whatsappDigits}?text=${m}`} target="_blank" rel="noreferrer"><WhatsAppIcon size={18}/> {SITE.whatsappDisplay}</a></div></div><div className="summary-box"><h3>{d.before}</h3><p className="small-copy">{d.beforeText}</p></div><div className="summary-box"><h3>{d.agency}</h3><p className="small-copy">{SITE.company}<br/>TURSAB No: {SITE.tursab}</p><Link className="inline-link" href={`${p}/about-us`}>{d.about}</Link></div></aside></div></section></main>}
function LegalPage({locale,kind}:{locale:NewLocale;kind:'privacy'|'contract'}){const p=localePrefix[locale],d=kind==='privacy'?staticLocaleContent[locale].privacy:staticLocaleContent[locale].contract;return <main><section className="page-hero"><div className="container"><div className="breadcrumb"><Link href={p}>{d.home}</Link><span>›</span><span>{d.crumb}</span></div><span className="eyebrow">{d.eyebrow}</span><h1>{d.h1}</h1><p className="lead">{d.lead}</p></div></section><section className="section page-content-section"><div className="container privacy-prose prose">{d.sections.map(([h,ps])=><section className="content-section" key={h}><h2>{h}</h2>{ps.map((x,i)=><p key={i}>{x}</p>)}</section>)}<p><Link href={`${p}/contact-us`}>{d.contactLabel}</Link></p></div></section></main>}
export function LocalizedPrivacyPage({locale}:{locale:NewLocale}){return <LegalPage locale={locale} kind="privacy"/>}
export function LocalizedContractPage({locale}:{locale:NewLocale}){return <LegalPage locale={locale} kind="contract"/>}
export function LocalizedNotFoundPage({locale}:{locale:NewLocale}){const d=staticLocaleContent[locale].notFound,p=localePrefix[locale];return <main className="section"><div className="container"><h1>{d.h1}</h1><p className="lead">{d.lead}</p><Link className="btn btn-primary" href={p}>{d.back}</Link></div></main>}
