import { formatEuro, privateOneWayPrice, shuttleOneWayPrice, shuttleTotal, type AirportPriceKey, type PrivateVehicleKey } from './prices';

export const pricePageGroupSizes = [2, 5, 6, 7, 8, 12, 16] as const;
const numbers = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'];
const groupWord = (n: number) => numbers[n] ?? String(n);

export function pricePageVehicle(airport: AirportPriceKey, passengers: number): PrivateVehicleKey {
  if (passengers > 5) return 'sprinter';
  return privateOneWayPrice(airport, 'vito') <= privateOneWayPrice(airport, 'sprinter') ? 'vito' : 'sprinter';
}

export function pricePageLead() {
  const asr = shuttleOneWayPrice('kayseri'), nav = shuttleOneWayPrice('nevsehir');
  const shared = asr === nav
    ? `Shared airport shuttle transfers between Cappadocia and Kayseri Airport (ASR) or Nevsehir Airport (NAV) cost ${formatEuro(asr)} per person, one way.`
    : `Shared airport shuttle transfers between Cappadocia and Kayseri Airport (ASR) cost ${formatEuro(asr)} per person, one way, and transfers between Cappadocia and Nevsehir Airport (NAV) cost ${formatEuro(nav)} per person, one way.`;
  return `${shared} Private transfers start at ${formatEuro(Math.min(privateOneWayPrice('nevsehir', 'vito'), privateOneWayPrice('nevsehir', 'sprinter')))} per vehicle from Nevsehir Airport and ${formatEuro(Math.min(privateOneWayPrice('kayseri', 'vito'), privateOneWayPrice('kayseri', 'sprinter')))} per vehicle from Kayseri Airport.`;
}

export function pricePageComparison(airport: AirportPriceKey) {
  const groups: { start: number; end: number; outcome: 'shuttle' | 'equal' | PrivateVehicleKey; vehicle: PrivateVehicleKey }[] = [];
  for (let passengers = 1; passengers <= 16; passengers++) {
    const vehicle = pricePageVehicle(airport, passengers);
    const difference = shuttleTotal(airport, passengers) - privateOneWayPrice(airport, vehicle);
    const outcome = difference < 0 ? 'shuttle' : difference === 0 ? 'equal' : vehicle;
    const previous = groups.at(-1);
    if (previous?.outcome === outcome && (outcome === 'shuttle' || previous.vehicle === vehicle)) previous.end = passengers;
    else groups.push({ start: passengers, end: passengers, outcome, vehicle });
  }

  // When the fares tie at the airport-specific crossover, highlight the tie
  // and the cheaper private option as in the approved copy.
  const visible = airport === 'nevsehir' && groups.length === 3 && groups[0].outcome === 'shuttle' &&
    groups[1].outcome === 'equal' && groups[1].start === groups[1].end &&
    groups[2].outcome === 'sprinter' ? groups.slice(1) : groups;
  return visible.map(({ start, end, outcome, vehicle }) => {
    const label = vehicle === 'vito' ? 'Vito' : 'Sprinter';
    const count = start === end ? groupWord(start) : `${groupWord(start)} to ${groupWord(end)}`;
    if (outcome === 'equal') return `For ${count} passenger${start === 1 && end === 1 ? '' : 's'}, shared shuttle and private ${label} both cost ${formatEuro(privateOneWayPrice(airport, vehicle))} in total.`;
    if (outcome === 'shuttle') {
      const range = start === 1 && end > 1 ? `groups of up to ${groupWord(end)} passengers` : start === end && start === 1 ? 'one passenger' : `groups of ${count} passengers`;
      return `For ${range}, shared shuttle offers the lower total fare.`;
    }
    if (end === 16) return `From ${groupWord(start)} passenger${start === 1 ? '' : 's'} onward, a private ${label} becomes more economical.`;
    return `For groups of ${count} passenger${start === 1 && end === 1 ? '' : 's'}, a private ${label} offers the lower total fare.`;
  }).join(' ');
}

export function pricePageComparisonExample(airport: AirportPriceKey, passengers: number) {
  const shared = formatEuro(shuttleTotal(airport, passengers));
  const privateFare = formatEuro(privateOneWayPrice(airport, pricePageVehicle(airport, passengers)));
  const vehicle = pricePageVehicle(airport, passengers) === 'vito' ? 'Vito' : 'Sprinter';
  return airport === 'kayseri'
    ? `For example, ${groupWord(passengers)} travelers would pay ${shared} in total for a shared shuttle or ${privateFare} for a private ${vehicle}.`
    : `For a group of ${groupWord(passengers)} passengers, the shared shuttle costs ${shared}, compared with ${privateFare} for a private ${vehicle}.`;
}

export function pricePageMixedVitoExample() {
  const nav = privateOneWayPrice('nevsehir', 'vito'), asr = privateOneWayPrice('kayseri', 'vito');
  return `For example, a private Vito transfer from Nevsehir Airport to Cappadocia costs ${formatEuro(nav)}, while a return transfer to Kayseri Airport costs ${formatEuro(asr)}. The combined fare for these two journeys is ${formatEuro(nav + asr)}.`;
}
