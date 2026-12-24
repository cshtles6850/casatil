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

export function CurrentAirportPriceTable() {
  const services = [
    { label: 'Shared Shuttle', capacity: 'Per passenger', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => shuttleTotal(airport, 1, roundTrip) },
    { label: 'Private Mercedes Vito', capacity: 'Up to 5 passengers', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'vito', roundTrip) },
    { label: 'Private Mercedes Sprinter', capacity: 'Up to 16 passengers', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'sprinter', roundTrip) },
  ];
  return <PriceTable label="Current airport transfer prices" minWidth={590}
    headers={['Transfer service', 'Passenger capacity', 'Kayseri (ASR) one way', 'Kayseri (ASR) round trip', 'Nevsehir (NAV) one way', 'Nevsehir (NAV) round trip']}
    rows={services.map(({ label, capacity, fare }) => [label, capacity, formatEuro(fare('kayseri', false)), formatEuro(fare('kayseri', true)), formatEuro(fare('nevsehir', false)), formatEuro(fare('nevsehir', true))])} />;
}

export function AirportGroupPriceTable() {
  return <PriceTable label="One-way total transfer costs by group size" minWidth={460}
    headers={['Passengers', 'Shared Shuttle (ASR or NAV)', 'Kayseri Private Transfer', 'Nevsehir Private Transfer']}
    rows={pricePageGroupSizes.map(passengers => {
      const asr = shuttleTotal('kayseri', passengers), nav = shuttleTotal('nevsehir', passengers);
      const privateFare = (airport: 'kayseri' | 'nevsehir') => {
        const vehicle = pricePageVehicle(airport, passengers);
        return `${formatEuro(privateTotal(airport, vehicle))} – ${vehicle === 'vito' ? 'Vito' : 'Sprinter'}`;
      };
      return [passengers, asr === nav ? formatEuro(asr) : <>ASR {formatEuro(asr)}<br />NAV {formatEuro(nav)}</>, privateFare('kayseri'), privateFare('nevsehir')];
    })} />;
}
