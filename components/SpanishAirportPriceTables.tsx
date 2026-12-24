import type { ReactNode } from 'react';
import { privateTotal, shuttleTotal } from '@/lib/prices';
import { formatEuroEs } from '@/lib/airport-transfer-prices-es';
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

export function CurrentAirportPriceTableEs() {
  const services = [
    { label: 'Shuttle compartido', capacity: 'Por persona', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => shuttleTotal(airport, 1, roundTrip) },
    { label: 'Mercedes Vito privado', capacity: 'Hasta 5 pasajeros, por vehículo', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'vito', roundTrip) },
    { label: 'Mercedes Sprinter privado', capacity: 'Hasta 16 pasajeros, por vehículo', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'sprinter', roundTrip) },
  ];
  return <PriceTable label="Tarifas de traslado desde Kayseri y Nevşehir" minWidth={590}
    headers={['Servicio', 'Capacidad y tipo de tarifa', 'Kayseri ida', 'Kayseri ida y vuelta', 'Nevşehir ida', 'Nevşehir ida y vuelta']}
    rows={services.map(({ label, capacity, fare }) => [label, capacity, formatEuroEs(fare('kayseri', false)), formatEuroEs(fare('kayseri', true)), formatEuroEs(fare('nevsehir', false)), formatEuroEs(fare('nevsehir', true))])} />;
}

export function AirportGroupPriceTableEs() {
  return <PriceTable label="Coste total de un trayecto para todo el grupo" minWidth={460}
    headers={['Pasajeros', 'Shuttle compartido (ASR o NAV)', 'Privado Kayseri', 'Privado Nevşehir']}
    rows={pricePageGroupSizes.map(passengers => {
      const asr = shuttleTotal('kayseri', passengers), nav = shuttleTotal('nevsehir', passengers);
      const privateFare = (airport: 'kayseri' | 'nevsehir') => {
        const vehicle = pricePageVehicle(airport, passengers);
        return `${formatEuroEs(privateTotal(airport, vehicle))} – ${vehicle === 'vito' ? 'Vito' : 'Sprinter'}`;
      };
      return [passengers, asr === nav ? formatEuroEs(asr) : <>ASR {formatEuroEs(asr)}<br />NAV {formatEuroEs(nav)}</>, privateFare('kayseri'), privateFare('nevsehir')];
    })} />;
}
