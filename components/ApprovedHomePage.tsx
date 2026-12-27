import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { RichText } from './RichText';
import { MobileBookingCta } from './MobileBookingCta';
import { approvedHome, type HomeContent } from '@/lib/home-approved-content';
import { formatEuro, shuttleOneWayPrice, privateOneWayPrice } from '@/lib/prices';
import { resolvePriceTokens } from '@/lib/price-content';
import { towns } from '@/lib/site';
import { mobileShuttlePriceLabel, type HomeHeroLocale } from '@/lib/home-hero-pricing';

const stripBold = (s:string) => s.replace(/^\*\*|\*\*$/g,'');
const text = (s:string) => <RichText text={resolvePriceTokens(s)}/>;

function PriceTable({data}:{data:HomeContent}) {
  const services=['shuttle','vito','sprinter'] as const;
  return <div className="airport-comparison-tables"><div className="table-scroll" role="region" aria-label={data.sections[0].heading} tabIndex={0}>
    <table aria-label={data.sections[0].heading} style={{minWidth:460}}><thead><tr>{data.prices.headers.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{data.prices.rows.map(([name,capacity],i)=><tr key={name}><th scope="row">{name}</th><td>{capacity}</td>{(['kayseri','nevsehir'] as const).map(a=><td key={a}>{formatEuro(services[i]==='shuttle'?shuttleOneWayPrice(a):privateOneWayPrice(a,services[i] as 'vito'|'sprinter'))}</td>)}</tr>)}</tbody></table>
  </div></div>;
}

function RouteTable({data}:{data:HomeContent}) {
  return <div className="airport-comparison-tables home-route-table"><div className="table-scroll" role="region" aria-label={data.sections[4].heading} tabIndex={0}>
    <table aria-label={data.sections[4].heading}><thead><tr>{data.routes.headers.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{data.routes.rows.map(({town,key,links})=><tr key={key}><th scope="row">{town}</th>{(['Kayseri','Nevsehir'] as const).map((a,i)=><td key={a}>
        {towns[key][`distance${a}`]} · {towns[key][`time${a}`].replace('min',data.routes.minuteUnit)} — <Link href={links[i][0][1]}>{links[i][0][0]}</Link> · <Link href={links[i][1][1]}>{links[i][1][0]}</Link>
      </td>)}</tr>)}</tbody></table>
  </div></div>;
}

function Blocks({blocks,data}:{blocks:string[];data:HomeContent}) {
  const out:ReactNode[]=[];
  for(let i=0;i<blocks.length;i++){
    const line=blocks[i];
    if(line==='@price')out.push(<PriceTable key={i} data={data}/>);
    else if(line==='@routes')out.push(<RouteTable key={i} data={data}/>);
    else if(line.startsWith('### '))out.push(<h3 key={i}>{line.slice(4)}</h3>);
    else if(line.startsWith('- ')){
      const start=i,items:ReactNode[]=[];
      while(i<blocks.length&&blocks[i].startsWith('- ')){items.push(<li key={i}>{text(blocks[i].slice(2))}</li>);i++;}
      i--;out.push(<ul key={start}>{items}</ul>);
    }else out.push(<p key={i}>{text(line)}</p>);
  }
  return <>{out}</>;
}

export function ApprovedHomePage({locale,form,serviceSchema,bookLabel,ariaLabel}:{locale:HomeHeroLocale;form:ReactNode;serviceSchema:object;bookLabel:string;ariaLabel:string}) {
  const data=approvedHome[locale],h=data.hero;
  const faqSchema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:data.faq.map(({q,a})=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))};
  return <main className="has-booking-cta approved-home" lang={locale}>
    <JsonLd data={serviceSchema}/><JsonLd data={faqSchema}/>
    <section className="home-hero"><div className="container hero-grid">
      <div className="hero-visual" aria-label={data.h1}><Image src="/cappadocia-airport-shuttle-vito-sprinter.webp" alt={`${data.h1} Mercedes Vito / Sprinter`} width={1200} height={675} priority fetchPriority="high" quality={60} sizes="(max-width: 560px) calc(100vw - 22px), (max-width: 708px) calc(100vw - 28px), (max-width: 820px) 680px, (max-width: 1216px) 48vw, 590px"/></div>
      <div className="hero-copy"><h1>{data.h1}</h1><p className="lead">{text(h[0])}</p><p>{text(h[1])}</p>
        <div className="hero-price-highlight" style={{marginTop:0}}><span className="hero-price-label">{stripBold(h[2])}</span><ul style={{paddingLeft:'1.2em',margin:'0.25em 0',fontSize:'.8em'}}>{h.slice(3,5).map(line=><li key={line}>{text(line.slice(2))}</li>)}</ul></div>
        <p>{text(h[5])}</p><p>{text(h[6])}</p>
        <div className="hero-actions"><a className="btn btn-primary" href="#booking">{stripBold(h[7])}</a></div><div className="trust-row"><strong>{stripBold(h[8])}</strong></div>
      </div>
    </div></section>
    <section className="section booking-section" id="booking"><div className="container home-booking-grid approved-home-booking-grid">
      <aside className="home-booking-info" style={{minWidth:0}}>
        <section className="prose"><h2>{data.sections[0].heading}</h2><Blocks blocks={data.sections[0].blocks} data={data}/></section>
        <div className="summary-box home-summary"><h2>{data.sections[1].heading}</h2><Blocks blocks={data.sections[1].blocks} data={data}/></div>
      </aside>
      {form}
    </div></section>
    {data.sections.slice(3).map((s,i)=><section className={i===0?'section section-muted':'section'} key={s.heading}><div className="container prose"><h2>{s.heading}</h2><Blocks blocks={s.blocks} data={data}/></div></section>)}
    <section className="section section-muted"><div className="container"><div className="section-head"><h2>{data.faqHeading}</h2></div><div className="faq faq-wide">{data.faq.map(({q,a})=><details key={q}><summary><h3 style={{display:'inline',font:'inherit',margin:0}}>{q}</h3></summary><p style={{whiteSpace:'pre-line'}}>{a}</p></details>)}</div></div></section>
    <section className="section"><div className="container"><a className="btn btn-primary" href="#booking">{data.footer[0]}</a><p>{data.footer[1]}</p><p className="small-copy">{text(data.footer[2])}</p></div></section>
    <MobileBookingCta priceLabel={mobileShuttlePriceLabel(locale)} bookLabel={bookLabel} ariaLabel={ariaLabel}/>
  </main>;
}
