import type { ReactNode } from 'react';
import { formatEuro, privateTotal, shuttleOneWayPrice, shuttleTotal } from '@/lib/prices';
import { pricePageGroupSizes, pricePageVehicle } from '@/lib/airport-transfer-prices-en';

const cellStyle = { padding: '0.7rem 0.8rem', border: '1px solid var(--line)', textAlign: 'left' as const, verticalAlign: 'top' as const };

function PriceTable({ label, headers, rows, minWidth }: { label: string; headers: string[]; rows: ReactNode[][]; minWidth: number }) {
  return <div role="region" aria-label={label} tabIndex={0} style={{ overflowX: 'auto', maxWidth: '100%', marginBottom: '1.25rem' }}>
    <table aria-label={label} style={{ width: '100%', minWidth, borderCollapse: 'collapse', fontSize: '.95rem' }}>
      <thead><tr>{headers.map(header => <th key={header} scope="col" style={{ ...cellStyle, background: 'var(--mist)' }}>{header}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0
        ? <th key={j} scope="row" style={cellStyle}>{cell}</th>
        : <td key={j} style={cellStyle}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export function CurrentAirportPriceTableJa() {
  const services = [
    { label: '乗合シャトル', capacity: '1名あたり', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => shuttleTotal(airport, 1, roundTrip) },
    { label: 'プライベート Mercedes Vito', capacity: '最大5名・1台あたり', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'vito', roundTrip) },
    { label: 'プライベート Mercedes Sprinter', capacity: '最大16名・1台あたり', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'sprinter', roundTrip) },
  ];
  return <PriceTable label="カッパドキア空港送迎の現在の料金" minWidth={590}
    headers={['送迎サービス', '定員・料金単位', 'カイセリ（ASR）片道', 'カイセリ（ASR）往復', 'ネヴシェヒル（NAV）片道', 'ネヴシェヒル（NAV）往復']}
    rows={services.map(({ label, capacity, fare }) => [label, capacity, formatEuro(fare('kayseri', false)), formatEuro(fare('kayseri', true)), formatEuro(fare('nevsehir', false)), formatEuro(fare('nevsehir', true))])} />;
}

export function AirportGroupPriceTableJa() {
  return <PriceTable label="グループ全員の片道合計料金" minWidth={460}
    headers={['合計人数（ご本人を含む）', (shuttleOneWayPrice('kayseri')===shuttleOneWayPrice('nevsehir')?'乗合シャトル（ASR・NAV共通）':'乗合シャトル（ASR・NAV別）'), 'カイセリ（ASR）プライベート', 'ネヴシェヒル（NAV）プライベート']}
    rows={pricePageGroupSizes.map(passengers => {
      const asr = shuttleTotal('kayseri', passengers), nav = shuttleTotal('nevsehir', passengers);
      const privateFare = (airport: 'kayseri' | 'nevsehir') => {
        const vehicle = pricePageVehicle(airport, passengers);
        return `${formatEuro(privateTotal(airport, vehicle))}（${vehicle === 'vito' ? 'Vito' : 'Sprinter'}）`;
      };
      return [`${passengers}名`, asr === nav ? formatEuro(asr) : <>ASR {formatEuro(asr)}<br />NAV {formatEuro(nav)}</>, privateFare('kayseri'), privateFare('nevsehir')];
    })} />;
}
