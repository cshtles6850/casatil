import type { Metadata } from 'next';
import '../globals.css';
import { LocalizedHeader } from '@/components/LocalizedHeader';
import { LocalizedFooter } from '@/components/LocalizedFooter';
import { JsonLd } from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { localeHtmlLang } from '@/lib/locale-config';

export const metadata: Metadata = {metadataBase:new URL(SITE.domain),robots:{index:true,follow:true},other:{'applicable-device':'pc,mobile','seznam-wmt':'d5dsiGtndyURKORyIGWUOiFqdRMbtOGT','Petal-Search-site-verification':'9053f928ae','msvalidate.01':'619F0AD4CCFFFC84ED76F07FCDC156BE'}};
export default function Layout({children}:Readonly<{children:React.ReactNode}>){const org={'@context':'https://schema.org','@type':'TravelAgency',name:SITE.name,url:SITE.domain,telephone:SITE.whatsappDisplay,areaServed:['Goreme','Urgup','Uchisar','Avanos','Ortahisar','Cavusin','Kayseri Airport','Nevsehir Airport'],identifier:`TURSAB ${SITE.tursab}`,parentOrganization:{'@type':'Organization',name:SITE.company}};return <html lang={localeHtmlLang['pt-BR']}><head><script src="https://analytics.ahrefs.com/analytics.js" data-key="JtSCb+u8cD998Q5+cUfyTg" async /></head><body><JsonLd data={org}/><LocalizedHeader locale="pt-BR"/>{children}<LocalizedFooter locale="pt-BR"/></body></html>}
