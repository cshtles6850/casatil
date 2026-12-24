import { formatEuro, privateOneWayPrice, shuttleOneWayPrice, shuttleTotal, type AirportPriceKey, type PrivateVehicleKey } from './prices';
import { pricePageVehicle } from './airport-transfer-prices-en';

const numbers = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis'];
const word = (n: number) => numbers[n] ?? String(n);
const name = (vehicle: PrivateVehicleKey) => vehicle === 'vito' ? 'Vito' : 'Sprinter';

export function pricePageLeadPt() {
  const asr=shuttleOneWayPrice('kayseri'), nav=shuttleOneWayPrice('nevsehir');
  const shared=asr===nav
    ? `O transfer compartilhado entre a Capadócia e os aeroportos de Kayseri (ASR) ou Nevşehir (NAV) custa ${formatEuro(asr)} por pessoa e por trecho.`
    : `O transfer compartilhado entre a Capadócia e Kayseri (ASR) custa ${formatEuro(asr)} por pessoa e por trecho, e entre a Capadócia e Nevşehir (NAV) custa ${formatEuro(nav)} por pessoa e por trecho.`;
  const start=(airport:AirportPriceKey)=>formatEuro(Math.min(privateOneWayPrice(airport,'vito'),privateOneWayPrice(airport,'sprinter')));
  return `${shared} Já o transfer privativo tem tarifas a partir de ${start('nevsehir')} por veículo em Nevşehir e ${start('kayseri')} por veículo em Kayseri.`;
}

export function pricePageComparisonPt(airport:AirportPriceKey) {
  const groups:{start:number;end:number;outcome:'shuttle'|'equal'|PrivateVehicleKey;vehicle:PrivateVehicleKey}[]=[];
  for(let passengers=1;passengers<=16;passengers++){
    const vehicle=pricePageVehicle(airport,passengers);
    const difference=Math.round(shuttleTotal(airport,passengers)*100)-Math.round(privateOneWayPrice(airport,vehicle)*100);
    const outcome=difference<0?'shuttle':difference===0?'equal':vehicle;
    const previous=groups.at(-1);
    if(previous?.outcome===outcome&&(outcome==='shuttle'||previous.vehicle===vehicle))previous.end=passengers;
    else groups.push({start:passengers,end:passengers,outcome,vehicle});
  }
  const visible=airport==='nevsehir'&&groups.length===3&&groups[0].outcome==='shuttle'&&groups[1].outcome==='equal'&&groups[1].start===groups[1].end&&groups[2].outcome==='sprinter'?groups.slice(1):groups;
  return visible.map(({start,end,outcome,vehicle})=>{
    const count=start===end?word(start):`${word(start)} a ${word(end)}`;
    const passengers=start===end&&start===1?'um passageiro':`${count} passageiros`;
    if(outcome==='equal')return `Para ${passengers}, o shuttle compartilhado e o ${name(vehicle)} privativo têm o mesmo valor total: ${formatEuro(privateOneWayPrice(airport,vehicle))}.`;
    if(outcome==='shuttle')return start===1&&end>1?`Para grupos de até ${word(end)} passageiros, o shuttle compartilhado apresenta o menor valor total.`:`Para ${passengers}, o shuttle compartilhado apresenta o menor valor total.`;
    if(end===16){
      const people=start===1?'uma pessoa':`${word(start)} pessoas`;
      return airport==='kayseri'?`A partir de ${people}, o ${name(vehicle)} privativo passa a ser mais econômico.`:`A partir de ${people}, o ${name(vehicle)} privativo sai mais barato.`;
    }
    return `Para ${passengers}, o ${name(vehicle)} privativo apresenta o menor valor total.`;
  });
}

export function pricePageComparisonExamplePt(airport:AirportPriceKey,passengers:number){
  const shared=formatEuro(shuttleTotal(airport,passengers)),vehicle=pricePageVehicle(airport,passengers);
  const fare=formatEuro(privateOneWayPrice(airport,vehicle));
  return airport==='kayseri'
    ? `Um grupo de ${word(passengers)} passageiros, por exemplo, pagaria ${shared} pelo shuttle ou ${fare} por um ${name(vehicle)} reservado exclusivamente para o grupo.`
    : `Se você estiver viajando em um grupo de ${word(passengers)} pessoas, o shuttle custará ${shared} no total, enquanto um ${name(vehicle)} privativo custará ${fare} por veículo.`;
}

export function pricePageNavBlocksPt(){
  const statements=pricePageComparisonPt('nevsehir');
  const last=statements.pop(),first=statements.join(' ');
  return [
    ...(first?[{kind:'paragraph' as const,text:first}]:[]),
    {kind:'paragraph' as const,text:`${last?last+' ':''}${pricePageComparisonExamplePt('nevsehir',12)}`},
  ];
}

export function pricePageMixedVitoExamplePt(){
  const nav=privateOneWayPrice('nevsehir','vito'),asr=privateOneWayPrice('kayseri','vito');
  return `Por exemplo, um Vito privativo de Nevşehir até sua hospedagem custa ${formatEuro(nav)}. O retorno da hospedagem até Kayseri custa ${formatEuro(asr)}. Nesse caso, os dois trechos somam ${formatEuro(nav+asr)}.`;
}
