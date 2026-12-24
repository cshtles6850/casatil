import { privateOneWayPrice, shuttleOneWayPrice, shuttleTotal, type AirportPriceKey, type PrivateVehicleKey } from './prices';
import { pricePageVehicle } from './airport-transfer-prices-en';

const vehicleLabel = (vehicle: PrivateVehicleKey) => vehicle === 'vito' ? 'Vito' : 'Sprinter';
const amount = (value: number) => String(Number(value.toFixed(2)));

export function pricePageLeadZh() {
  const asr = shuttleOneWayPrice('kayseri'), nav = shuttleOneWayPrice('nevsehir');
  const shared = asr === nav
    ? `从开塞利机场（ASR）或内夫谢希尔机场（NAV）前往卡帕多奇亚，拼车接送的单程价格均为每人 ${amount(asr)} 欧元。`
    : `从开塞利机场（ASR）或内夫谢希尔机场（NAV）前往卡帕多奇亚，拼车接送的单程价格分别为每人 ${amount(asr)} 欧元和 ${amount(nav)} 欧元。`;
  const privateStart = (airport: AirportPriceKey) => amount(Math.min(privateOneWayPrice(airport, 'vito'), privateOneWayPrice(airport, 'sprinter')));
  return `${shared}私人包车按整车收费，内夫谢希尔机场单程 ${privateStart('nevsehir')} 欧元起，开塞利机场单程 ${privateStart('kayseri')} 欧元起。`;
}

export function pricePageComparisonZh(airport: AirportPriceKey) {
  const groups: { start: number; end: number; outcome: 'shuttle' | 'equal' | PrivateVehicleKey; vehicle: PrivateVehicleKey }[] = [];
  for (let passengers = 1; passengers <= 16; passengers++) {
    const vehicle = pricePageVehicle(airport, passengers);
    const difference = Math.round(shuttleTotal(airport, passengers) * 100) - Math.round(privateOneWayPrice(airport, vehicle) * 100);
    const outcome = difference < 0 ? 'shuttle' : difference === 0 ? 'equal' : vehicle;
    const previous = groups.at(-1);
    if (previous?.outcome === outcome && (outcome === 'shuttle' || previous.vehicle === vehicle)) previous.end = passengers;
    else groups.push({ start: passengers, end: passengers, outcome, vehicle });
  }

  // Match the approved NAV presentation when a tie directly precedes the
  // cheaper Sprinter range, while recalculating all ranges from current fares.
  const visible = airport === 'nevsehir' && groups.length === 3 && groups[0].outcome === 'shuttle' &&
    groups[1].outcome === 'equal' && groups[1].start === groups[1].end &&
    groups[2].outcome === 'sprinter' ? groups.slice(1) : groups;

  return visible.map(({ start, end, outcome, vehicle }) => {
    const label = vehicleLabel(vehicle);
    const count = start === end ? String(start) : `${start} 至 ${end}`;
    if (outcome === 'equal') return `${count} 人同行时，拼车与私人 ${label} 的总价均为 ${amount(privateOneWayPrice(airport, vehicle))} 欧元。`;
    if (outcome === 'shuttle') return start === 1 && end > 1
      ? `同行人数不超过 ${end} 人时，拼车的总费用更低。`
      : `${count} 人同行时，拼车的总费用更低。`;
    if (end === 16) return airport === 'kayseri'
      ? `从 ${start} 人开始，私人 ${label} 在价格上更有优势。`
      : `从 ${start} 人开始，私人 ${label} 更划算。`;
    return `${count} 人同行时，私人 ${label} 的总费用更低。`;
  }).join('');
}

export function pricePageComparisonExampleZh(airport: AirportPriceKey, passengers: number) {
  const shared = amount(shuttleTotal(airport, passengers));
  const vehicle = pricePageVehicle(airport, passengers);
  const privateFare = amount(privateOneWayPrice(airport, vehicle));
  return airport === 'kayseri'
    ? `例如，${passengers} 人同行选择拼车需要支付 ${shared} 欧元，而预订一辆私人 ${vehicleLabel(vehicle)} ${shuttleTotal(airport, passengers) > privateOneWayPrice(airport, vehicle) ? '只需支付' : '需要支付'} ${privateFare} 欧元。`
    : `如果是 ${passengers} 人同行，拼车单程总费用为 ${shared} 欧元，而一辆私人 ${vehicleLabel(vehicle)} 的费用为 ${privateFare} 欧元。`;
}

export function pricePageMixedVitoExampleZh() {
  const nav = privateOneWayPrice('nevsehir', 'vito'), asr = privateOneWayPrice('kayseri', 'vito');
  return `例如，从内夫谢希尔机场乘坐私人 Vito 前往卡帕多奇亚的费用为 ${amount(nav)} 欧元，从酒店返回开塞利机场的费用为 ${amount(asr)} 欧元，两段行程合计为 ${amount(nav + asr)} 欧元。`;
}
