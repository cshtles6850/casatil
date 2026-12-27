import { ApprovedHomePage } from '@/components/ApprovedHomePage';
import { approvedHome } from '@/lib/home-approved-content';
import type { Metadata } from 'next';
import { BookingFormZh } from '@/components/BookingFormZh';
import { SITE } from '@/lib/site';
import { privateOneWayPrice, shuttleOneWayPrice } from '@/lib/prices';

export const metadata: Metadata = {
  title: { absolute: approvedHome['zh-CN'].title },
  description: approvedHome['zh-CN'].description,
  alternates: { canonical: '/zh-cn', languages: { en: '/', 'zh-CN': '/zh-cn', es:'/es', 'pt-BR':'/pt-br', ko:'/ko', ja:'/ja', 'x-default': '/' } },
  openGraph: { type: 'website', locale: 'zh_CN', title: approvedHome['zh-CN'].title, description: approvedHome['zh-CN'].description, url: `${SITE.domain}/zh-cn`, images: [{ url: '/cappadocia-airport-shuttle-vito-sprinter.webp', width: 1200, height: 675, alt: '卡帕多奇亚机场接送 Vito 与 Sprinter' }] },
  other: { 'applicable-device': 'pc,mobile' },
};

export default function ChineseHomePage() {
  const serviceSchema = {
    '@context':'https://schema.org','@type':'Service',name:'卡帕多奇亚机场接送',
    provider:{'@type':'TravelAgency',name:SITE.name,url:`${SITE.domain}/zh-cn`,sameAs:SITE.social},
    areaServed:[
      {'@type':'Airport',name:'Kayseri Airport',alternateName:'开塞利机场',iataCode:'ASR'},
      {'@type':'Airport',name:'Nevsehir Kapadokya Airport',alternateName:'内夫谢希尔机场',iataCode:'NAV'},
      ...(['格雷梅','于尔居普','乌奇希萨尔','阿瓦诺斯','奥塔西萨','恰武辛'].map((name)=>({'@type':'Place',name}))),
    ],
    serviceType:['机场拼车','私人机场接送'],
    offers:[
      {'@type':'Offer',price:String(shuttleOneWayPrice('kayseri')),priceCurrency:'EUR',description:'开塞利共享机场班车，每人单程'},
      {'@type':'Offer',price:String(shuttleOneWayPrice('nevsehir')),priceCurrency:'EUR',description:'内夫谢希尔共享机场班车，每人单程'},
      {'@type':'Offer',price:String(privateOneWayPrice('kayseri','vito')),priceCurrency:'EUR',description:'开塞利私人 Vito，每车单程'},
      {'@type':'Offer',price:String(privateOneWayPrice('kayseri','sprinter')),priceCurrency:'EUR',description:'开塞利私人 Sprinter，每车单程'},
      {'@type':'Offer',price:String(privateOneWayPrice('nevsehir','vito')),priceCurrency:'EUR',description:'内夫谢希尔私人 Vito，每车单程'},
      {'@type':'Offer',price:String(privateOneWayPrice('nevsehir','sprinter')),priceCurrency:'EUR',description:'内夫谢希尔私人 Sprinter，每车单程'},
    ],
  };
  const booking = approvedHome['zh-CN'].sections[2];
  return <ApprovedHomePage locale="zh-CN" serviceSchema={serviceSchema} bookLabel="立即预订" ariaLabel="快速预订" form={<BookingFormZh homeHeading={booking.heading} homeIntro={booking.blocks}/>}/>;
}
