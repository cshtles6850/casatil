import type { ReactNode } from 'react';
import { formatEuro, privateTotal, shuttleTotal } from '@/lib/prices';
import { pricePageGroupSizes, pricePageVehicle } from '@/lib/airport-transfer-prices-en';

// Same accessible, horizontally scrollable table layout as the English price page.
const cellStyle = { padding: '0.7rem 0.8rem', border: '1px solid var(--line)', textAlign: 'left' as const, verticalAlign: 'top' as const };

function PriceTableZh({ label, headers, rows, minWidth }: { label: string; headers: string[]; rows: ReactNode[][]; minWidth: number }) {
  return <div role="region" aria-label={label} tabIndex={0} style={{ overflowX: 'auto', maxWidth: '100%', marginBottom: '1.25rem' }}>
    <table aria-label={label} style={{ width: '100%', minWidth, borderCollapse: 'collapse', fontSize: '.95rem' }}>
      <thead><tr>{headers.map(header => <th key={header} scope="col" style={{ ...cellStyle, background: 'var(--mist)' }}>{header}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0
        ? <th key={j} scope="row" style={cellStyle}>{cell}</th>
        : <td key={j} style={cellStyle}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export function CurrentAirportPriceTableZh() {
  const services = [
    { label: '拼车班车', capacity: '按人收费', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => shuttleTotal(airport, 1, roundTrip) },
    { label: 'Mercedes Vito 包车', capacity: '最多 5 人，按整车收费', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'vito', roundTrip) },
    { label: 'Mercedes Sprinter 包车', capacity: '最多 16 人，按整车收费', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'sprinter', roundTrip) },
  ];
  return <PriceTableZh label="开塞利与内夫谢希尔机场接送价目表" minWidth={590}
    headers={['接送方式', '载客人数及计价方式', '开塞利单程', '开塞利往返', '内夫谢希尔单程', '内夫谢希尔往返']}
    rows={services.map(({ label, capacity, fare }) => [label, capacity, formatEuro(fare('kayseri', false)), formatEuro(fare('kayseri', true)), formatEuro(fare('nevsehir', false)), formatEuro(fare('nevsehir', true))])} />;
}

export function AirportGroupPriceTableZh() {
  return <PriceTableZh label="不同人数对应的单程接送总价" minWidth={460}
    headers={['乘客人数', '拼车总价（ASR 或 NAV）', '开塞利私人包车', '内夫谢希尔私人包车']}
    rows={pricePageGroupSizes.map(passengers => {
      const asr = shuttleTotal('kayseri', passengers), nav = shuttleTotal('nevsehir', passengers);
      const privateFare = (airport: 'kayseri' | 'nevsehir') => {
        const vehicle = pricePageVehicle(airport, passengers);
        return `${formatEuro(privateTotal(airport, vehicle))} – ${vehicle === 'vito' ? 'Vito' : 'Sprinter'}`;
      };
      return [`${passengers} 人`, asr === nav ? formatEuro(asr) : <>ASR {formatEuro(asr)}<br />NAV {formatEuro(nav)}</>, privateFare('kayseri'), privateFare('nevsehir')];
    })} />;
}
