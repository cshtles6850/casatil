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

export function CurrentAirportPriceTablePt() {
  const services = [
    { label: 'Shuttle compartilhado', capacity: 'Por pessoa', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => shuttleTotal(airport, 1, roundTrip) },
    { label: 'Mercedes Vito privativo', capacity: 'Até 5 passageiros, por veículo', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'vito', roundTrip) },
    { label: 'Mercedes Sprinter privativo', capacity: 'Até 16 passageiros, por veículo', fare: (airport: 'kayseri' | 'nevsehir', roundTrip: boolean) => privateTotal(airport, 'sprinter', roundTrip) },
  ];
  return <PriceTable label="Tabela de preços de transfer em Kayseri e Nevşehir" minWidth={590}
    headers={['Serviço', 'Capacidade e cobrança', 'Kayseri só ida', 'Kayseri ida e volta', 'Nevşehir só ida', 'Nevşehir ida e volta']}
    rows={services.map(({ label, capacity, fare }) => [label, capacity, formatEuro(fare('kayseri', false)), formatEuro(fare('kayseri', true)), formatEuro(fare('nevsehir', false)), formatEuro(fare('nevsehir', true))])} />;
}

export function AirportGroupPriceTablePt() {
  return <PriceTable label="Valores totais para um único trecho" minWidth={460}
    headers={['Passageiros', 'Shuttle compartilhado (ASR ou NAV)', 'Privativo Kayseri', 'Privativo Nevşehir']}
    rows={pricePageGroupSizes.map(passengers => {
      const asr = shuttleTotal('kayseri', passengers), nav = shuttleTotal('nevsehir', passengers);
      const privateFare = (airport: 'kayseri' | 'nevsehir') => {
        const vehicle = pricePageVehicle(airport, passengers);
        return `${formatEuro(privateTotal(airport, vehicle))} – ${vehicle === 'vito' ? 'Vito' : 'Sprinter'}`;
      };
      return [passengers, asr === nav ? formatEuro(asr) : <>ASR {formatEuro(asr)}<br />NAV {formatEuro(nav)}</>, privateFare('kayseri'), privateFare('nevsehir')];
    })} />;
}
