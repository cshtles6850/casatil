import { privateOneWayPrice, shuttleOneWayPrice, shuttleTotal, type AirportPriceKey, type PrivateVehicleKey } from './prices';
import { pricePageVehicle } from './airport-transfer-prices-en';

export const formatEuroEs = (value: number) => `${Number(value.toFixed(2)).toLocaleString('es-ES', { useGrouping: false })} €`;
const numbers = ['cero','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis'];
const word = (n: number) => numbers[n] ?? String(n);
const label = (vehicle: PrivateVehicleKey) => vehicle === 'vito' ? 'Vito' : 'Sprinter';

export function pricePageLeadEs() {
  const asr = shuttleOneWayPrice('kayseri'), nav = shuttleOneWayPrice('nevsehir');
  const shared = asr === nav
    ? `El traslado compartido entre Capadocia y los aeropuertos de Kayseri (ASR) o Nevşehir (NAV) cuesta ${formatEuroEs(asr)} por persona y trayecto.`
    : `El traslado compartido entre Capadocia y Kayseri (ASR) cuesta ${formatEuroEs(asr)} por persona y trayecto, y entre Capadocia y Nevşehir (NAV) cuesta ${formatEuroEs(nav)} por persona y trayecto.`;
  const start = (airport: AirportPriceKey) => formatEuroEs(Math.min(privateOneWayPrice(airport,'vito'), privateOneWayPrice(airport,'sprinter')));
  return `${shared} Los traslados privados tienen un precio desde ${start('nevsehir')} por vehículo en Nevşehir y desde ${start('kayseri')} por vehículo en Kayseri.`;
}

export function pricePageComparisonEs(airport: AirportPriceKey) {
  const groups: { start: number; end: number; outcome: 'shuttle' | 'equal' | PrivateVehicleKey; vehicle: PrivateVehicleKey }[] = [];
  for (let passengers = 1; passengers <= 16; passengers++) {
    const vehicle = pricePageVehicle(airport, passengers);
    const difference = Math.round(shuttleTotal(airport, passengers)*100)-Math.round(privateOneWayPrice(airport, vehicle)*100);
    const outcome = difference < 0 ? 'shuttle' : difference === 0 ? 'equal' : vehicle;
    const previous = groups.at(-1);
    if (previous?.outcome === outcome && (outcome === 'shuttle' || previous.vehicle === vehicle)) previous.end = passengers;
    else groups.push({ start: passengers, end: passengers, outcome, vehicle });
  }
  const visible = airport === 'nevsehir' && groups.length === 3 && groups[0].outcome === 'shuttle' &&
    groups[1].outcome === 'equal' && groups[1].start === groups[1].end && groups[2].outcome === 'sprinter' ? groups.slice(1) : groups;
  return visible.map(({start,end,outcome,vehicle}) => {
    const name=label(vehicle), count=start===end?word(start):`${word(start)} a ${word(end)}`;
    const plural=start===1&&end===1?'persona':'personas';
    const pasajeros=start===1&&end===1?'un pasajero':`${count} pasajeros`;
    if(outcome==='equal') return `Con ${pasajeros}, el shuttle compartido y el ${name} privado tienen el mismo precio total: ${formatEuroEs(privateOneWayPrice(airport,vehicle))}.`;
    if(outcome==='shuttle') return start===1&&end>1 ? `Para grupos de hasta ${word(end)} personas, el shuttle compartido tiene un coste total inferior.` : `Para ${count} ${plural}, el shuttle compartido tiene un coste total inferior.`;
    if(end===16) return airport==='kayseri' ? `A partir de ${start===1?'un pasajero':word(start)+' pasajeros'}, un ${name} privado resulta más económico.` : `A partir de ${word(start)} ${start===1?'persona':'personas'}, reservar un ${name} privado resulta más barato.`;
    return `Para ${count} ${plural}, un ${name} privado resulta más económico.`;
  });
}

export function pricePageComparisonExampleEs(airport: AirportPriceKey, passengers: number) {
  const shared = formatEuroEs(shuttleTotal(airport, passengers)), vehicle = pricePageVehicle(airport, passengers);
  const fare = formatEuroEs(privateOneWayPrice(airport, vehicle)), name=label(vehicle);
  return airport==='kayseri'
    ? `Por ejemplo, ${word(passengers)} viajeros pagarían ${shared} en total por el shuttle, frente a los ${fare} de un vehículo ${name} privado.`
    : `Para un grupo de ${word(passengers)} viajeros, el shuttle costaría ${shared}, mientras que el ${name} tiene una tarifa de ${fare} por vehículo.`;
}

export function pricePageNavBlocksEs() {
  const statements = pricePageComparisonEs('nevsehir');
  const last = statements.pop();
  const first = statements.join(' ');
  return [
    ...(first ? [{kind:'paragraph' as const,text:first}] : []),
    {kind:'paragraph' as const,text:`${last ? last+' ' : ''}${pricePageComparisonExampleEs('nevsehir',12)}`},
  ];
}

export function pricePageMixedVitoExampleEs() {
  const nav=privateOneWayPrice('nevsehir','vito'),asr=privateOneWayPrice('kayseri','vito');
  return `Por ejemplo, un Vito privado desde Nevşehir hasta tu alojamiento en Capadocia cuesta ${formatEuroEs(nav)}. Si después regresas al aeropuerto de Kayseri, el segundo traslado cuesta ${formatEuroEs(asr)}. El importe total de ambos trayectos sería de ${formatEuroEs(nav+asr)}.`;
}
