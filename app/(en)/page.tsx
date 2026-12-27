import { ApprovedHomePage } from '@/components/ApprovedHomePage';
import { approvedHome } from '@/lib/home-approved-content';
import type { Metadata } from 'next';
import { BookingForm } from '@/components/BookingForm';
import { SITE } from '@/lib/site';
import { privateOneWayPrice, shuttleOneWayPrice } from '@/lib/prices';


export const metadata: Metadata = {
  title: { absolute: approvedHome['en'].title },
  description: approvedHome['en'].description,
  alternates: { canonical: '/', languages: { en: '/', 'zh-CN': '/zh-cn', es:'/es', 'pt-BR':'/pt-br', ko:'/ko', ja:'/ja', 'x-default': '/' } },
};

export default function HomePage() {
  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service', name: 'Cappadocia Airport Shuttle',
    provider: { '@type': 'TravelAgency', name: SITE.name, url: SITE.domain, sameAs: SITE.social },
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
  const booking = approvedHome['en'].sections[2];
  return <ApprovedHomePage locale="en" serviceSchema={serviceSchema} bookLabel="Book Now" ariaLabel="Quick booking" form={<BookingForm homeHeading={booking.heading} homeIntro={booking.blocks}/>}/>;
}
