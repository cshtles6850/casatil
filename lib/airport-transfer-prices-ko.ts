import { formatEuro, privateOneWayPrice, shuttleOneWayPrice, shuttleTotal, type AirportPriceKey, type PrivateVehicleKey } from './prices';
import { pricePageVehicle } from './airport-transfer-prices-en';

const label = (vehicle: PrivateVehicleKey) => vehicle === 'vito' ? 'Vito' : 'Sprinter';

export function pricePageLeadKo() {
  const asr = shuttleOneWayPrice('kayseri'), nav = shuttleOneWayPrice('nevsehir');
  const shared = asr === nav
    ? `카파도키아와 카이세리 공항(ASR) 또는 네브셰히르 공항(NAV) 사이를 운행하는 합승 셔틀은 1인 편도 ${formatEuro(asr)}입니다.`
    : `카파도키아와 카이세리 공항(ASR) 사이를 운행하는 합승 셔틀은 1인 편도 ${formatEuro(asr)}이며, 네브셰히르 공항(NAV) 사이를 운행하는 합승 셔틀은 1인 편도 ${formatEuro(nav)}입니다.`;
  const start = (airport: AirportPriceKey) => formatEuro(Math.min(privateOneWayPrice(airport, 'vito'), privateOneWayPrice(airport, 'sprinter')));
  return `${shared} 프라이빗 공항 이동 서비스는 차량 1대 기준으로 네브셰히르 공항 ${start('nevsehir')}부터, 카이세리 공항 ${start('kayseri')}부터 이용할 수 있습니다.`;
}

export function pricePageComparisonKo(airport: AirportPriceKey) {
  const groups: { start: number; end: number; outcome: 'shuttle' | 'equal' | PrivateVehicleKey; vehicle: PrivateVehicleKey }[] = [];
  for (let passengers = 1; passengers <= 16; passengers++) {
    const vehicle = pricePageVehicle(airport, passengers);
    const difference = Math.round(shuttleTotal(airport, passengers) * 100) - Math.round(privateOneWayPrice(airport, vehicle) * 100);
    const outcome = difference < 0 ? 'shuttle' : difference === 0 ? 'equal' : vehicle;
    const previous = groups.at(-1);
    if (previous?.outcome === outcome && (outcome === 'shuttle' || previous.vehicle === vehicle)) previous.end = passengers;
    else groups.push({ start: passengers, end: passengers, outcome, vehicle });
  }
  const visible = airport === 'nevsehir' && groups.length === 3 && groups[0].outcome === 'shuttle' &&
    groups[1].outcome === 'equal' && groups[1].start === groups[1].end && groups[2].outcome === 'sprinter' ? groups.slice(1) : groups;
  return visible.map(({ start, end, outcome, vehicle }) => {
    const count = start === end ? `${start}명` : `${start}~${end}명`;
    const name = label(vehicle);
    if (outcome === 'equal') return `${count}이 함께 이동할 때는 합승 셔틀과 프라이빗 ${name}의 총요금이 모두 ${formatEuro(privateOneWayPrice(airport, vehicle))}입니다.`;
    if (outcome === 'shuttle') return start === 1 && end > 1
      ? `${end}명까지는 합승 셔틀의 총요금이 더 저렴합니다.`
      : `${count}인 경우 합승 셔틀의 총요금이 더 저렴합니다.`;
    if (end === 16) return airport === 'kayseri'
      ? `${start}명부터는 프라이빗 ${name}가 비용 면에서 더 유리합니다.`
      : `${start}명부터는 프라이빗 ${name}가 더 저렴합니다.`;
    return `${count}인 경우 프라이빗 ${name}가 더 저렴합니다.`;
  });
}

export function pricePageComparisonExampleKo(airport: AirportPriceKey, passengers: number) {
  const shared = formatEuro(shuttleTotal(airport, passengers)), vehicle = pricePageVehicle(airport, passengers);
  const fare = formatEuro(privateOneWayPrice(airport, vehicle));
  return airport === 'kayseri'
    ? `예를 들어 ${passengers}명이 함께 여행한다면 합승 셔틀의 편도 총요금은 ${shared}이지만, ${label(vehicle)} 전용 차량 한 대는 ${fare}입니다.`
    : `${passengers}명이 함께 여행한다면 합승 셔틀의 총요금은 ${shared}이고, ${label(vehicle)} 전용 차량은 ${fare}입니다.`;
}

export function pricePageNavBlocksKo() {
  const statements = pricePageComparisonKo('nevsehir');
  const last = statements.pop(), first = statements.join(' ');
  return [
    ...(first ? [{ kind: 'paragraph' as const, text: first }] : []),
    { kind: 'paragraph' as const, text: `${last ? last + ' ' : ''}${pricePageComparisonExampleKo('nevsehir', 12)}` },
  ];
}

export function pricePageMixedVitoExampleKo() {
  const nav = privateOneWayPrice('nevsehir', 'vito'), asr = privateOneWayPrice('kayseri', 'vito');
  return `예를 들어 네브셰히르 공항에서 카파도키아 숙소까지 프라이빗 Vito를 이용하면 ${formatEuro(nav)}이며, 숙소에서 카이세리 공항으로 돌아가는 Vito 요금은 ${formatEuro(asr)}입니다. 두 구간의 총요금은 ${formatEuro(nav + asr)}입니다.`;
}
