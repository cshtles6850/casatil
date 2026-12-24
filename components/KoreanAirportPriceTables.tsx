import type { ReactNode } from 'react';
import { formatEuro, privateTotal, shuttleTotal } from '@/lib/prices';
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

export function CurrentAirportPriceTableKo() {
  const services = [
    { label: '합승 셔틀', capacity: '1인 기준', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => shuttleTotal(airport, 1, roundTrip) },
    { label: 'Mercedes Vito 전용 차량', capacity: '최대 5명, 차량 1대 기준', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'vito', roundTrip) },
    { label: 'Mercedes Sprinter 전용 차량', capacity: '최대 16명, 차량 1대 기준', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'sprinter', roundTrip) },
  ];
  return <PriceTable label="카이세리·네브셰히르 공항 이동 요금표" minWidth={590}
    headers={['이동 서비스', '이용 정원 및 요금 기준', '카이세리 편도', '카이세리 왕복', '네브셰히르 편도', '네브셰히르 왕복']}
    rows={services.map(({ label, capacity, fare }) => [label, capacity, formatEuro(fare('kayseri', false)), formatEuro(fare('kayseri', true)), formatEuro(fare('nevsehir', false)), formatEuro(fare('nevsehir', true))])} />;
}

export function AirportGroupPriceTableKo() {
  return <PriceTable label="전체 일행의 편도 이동 비용" minWidth={460}
    headers={['총인원 (본인 포함)', '합승 셔틀 총요금 (ASR 또는 NAV)', '카이세리 프라이빗', '네브셰히르 프라이빗']}
    rows={pricePageGroupSizes.map(passengers => {
      const asr = shuttleTotal('kayseri', passengers), nav = shuttleTotal('nevsehir', passengers);
      const privateFare = (airport: 'kayseri' | 'nevsehir') => {
        const vehicle = pricePageVehicle(airport, passengers);
        return `${formatEuro(privateTotal(airport, vehicle))} – ${vehicle === 'vito' ? 'Vito' : 'Sprinter'}`;
      };
      return [`${passengers}명`, asr === nav ? formatEuro(asr) : <>ASR {formatEuro(asr)}<br />NAV {formatEuro(nav)}</>, privateFare('kayseri'), privateFare('nevsehir')];
    })} />;
}
