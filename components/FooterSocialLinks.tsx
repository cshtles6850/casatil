'use client';

import { usePathname } from 'next/navigation';
import { socialProfiles, futureLocales } from '@/lib/site';

const prefixes = ['', ...futureLocales.filter(locale => locale.active && locale.code !== 'en').map(locale => '/' + locale.code.toLowerCase())];
const allowedPaths = new Set(prefixes.flatMap(prefix => [prefix || '/', prefix + '/contact-us']));

function SocialIcon({ name }: { name: typeof socialProfiles[number]['name'] }) {
  // Small inline vectors; no external resources or icon library.
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {name === 'YouTube' && <><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 6 3-6 3z" fill="var(--footer-social-cutout, #182c46)"/></>}
    {name === 'Instagram' && <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.2"/></>}
    {name === 'Facebook' && <path d="M14 22v-9h3l.5-4H14V6.5c0-1.1.4-1.5 1.6-1.5H18V1.5c-.7-.1-1.7-.3-3.1-.3-3.2 0-5.4 2-5.4 5.5V9H6v4h3.5v9z"/>}
    {name === 'Pinterest' && <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8 0-1.8.2-2.7l1.4-6s-.4-.8-.4-2c0-1.8 1-3.1 2.4-3.1 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.7-1.1 4.2-.3 1.3.7 2.3 1.9 2.3 2.3 0 3.8-3 3.8-6.1 0-2.4-1.6-4.2-4.5-4.2-3.3 0-5.4 2.5-5.4 5.2 0 1 .3 1.7.8 2.3.2.2.2.3.1.6l-.2.8c-.1.3-.3.4-.6.3-1.5-.6-2.2-2.2-2.2-4 0-3 2.5-6.6 7.5-6.6 4 0 6.6 2.9 6.6 6 0 4.1-2.2 7.2-5.5 7.2-1.1 0-2.1-.6-2.5-1.2l-.7 2.8c-.2.9-.7 1.9-1.1 2.6A10 10 0 1 0 12 2z"/>}
    {name === 'Threads' && <path d="M19 8c-.8-3.9-3.2-5.8-7-5.8-5.2 0-8 3.5-8 9.8s2.8 9.8 8 9.8c4.5 0 7.5-2.3 7.5-6.2 0-3.3-2.7-5.6-6.7-5.6-3.4 0-5.6 1.7-5.6 4.3 0 2.1 1.7 3.5 4 3.5 3.1 0 4.8-2.4 4.8-6.3 0-3-1.4-4.8-4.1-4.8-1.6 0-2.8.7-3.6 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>}
    {name === 'X' && <path d="M3 3h5.4l4.7 6.6L19 3h2l-7 8 7.5 10h-5.4l-5.2-7.2L4.6 21H2.5l7.5-8.6L3 3zm3 1.6 11 14.8h2L8 4.6H6z"/>}
  </svg>;
}

export function FooterSocialLinks() {
  const pathname = usePathname();
  if (!pathname || !allowedPaths.has(pathname)) return null;
  return <div className="footer-social-links">
    {socialProfiles.map(profile => <a key={profile.name} href={profile.url} target="_blank" rel="noopener noreferrer" aria-label={profile.name} title={profile.name}><SocialIcon name={profile.name}/></a>)}
  </div>;
}
