import { formatEuro, privateOneWayPrice, shuttleOneWayPrice, shuttleTotal, type AirportPriceKey, type PrivateVehicleKey } from './prices';
import { pricePageVehicle } from './airport-transfer-prices-en';

const label=(vehicle:PrivateVehicleKey)=>vehicle==='vito'?'Vito':'Sprinter';
const airports=['kayseri','nevsehir'] as const;
const cents=(amount:number)=>Math.round(amount*100);
const savings=(airport:AirportPriceKey,n:number)=>cents(shuttleTotal(airport,n))-cents(privateOneWayPrice(airport,pricePageVehicle(airport,n)));

export function pricePageLeadJa(){
  const asr=shuttleOneWayPrice('kayseri'),nav=shuttleOneWayPrice('nevsehir');
  const shared=asr===nav
    ? `カッパドキアの乗合空港シャトルは、カイセリ空港（ASR）、ネヴシェヒル空港（NAV）ともに1名あたり片道${formatEuro(asr)}です。`
    : `カッパドキアの乗合空港シャトルは、カイセリ空港（ASR）が1名あたり片道${formatEuro(asr)}、ネヴシェヒル空港（NAV）が1名あたり片道${formatEuro(nav)}です。`;
  const start=(airport:AirportPriceKey)=>formatEuro(Math.min(privateOneWayPrice(airport,'vito'),privateOneWayPrice(airport,'sprinter')));
  return `${shared}プライベート送迎は、カイセリ空港では1台${start('kayseri')}から、ネヴシェヒル空港では1台${start('nevsehir')}からご利用いただけます。`;
}

export function pricePageComparisonIntroJa(){
  const smallCheaper=airports.every(airport=>[1,2].every(n=>savings(airport,n)<0));
  const largerPrivateCheaper=airports.some(airport=>Array.from({length:11},(_,i)=>i+6).some(n=>savings(airport,n)>0));
  return smallCheaper&&largerPrivateCheaper
    ? '少人数での旅行では乗合シャトルが経済的ですが、人数が増えるとプライベート送迎のほうが安くなる場合があります。'
    : 'ご利用人数と空港に応じて、乗合シャトルとプライベート送迎の合計料金を比較してください。';
}

export function pricePageComparisonJa(airport:AirportPriceKey){
  const groups:{start:number;end:number;outcome:'shuttle'|'equal'|PrivateVehicleKey;vehicle:PrivateVehicleKey}[]=[];
  for(let n=1;n<=16;n++){
    const vehicle=pricePageVehicle(airport,n),difference=savings(airport,n);
    const outcome=difference<0?'shuttle':difference===0?'equal':vehicle;
    const previous=groups.at(-1);
    if(previous?.outcome===outcome&&(outcome==='shuttle'||previous.vehicle===vehicle))previous.end=n;
    else groups.push({start:n,end:n,outcome,vehicle});
  }
  return groups.map(({start,end,outcome,vehicle})=>{
    const count=start===end?`${start}名`:`${start}〜${end}名`;
    if(outcome==='equal')return `${count}の場合は乗合シャトルとプライベート${label(vehicle)}の合計料金がともに${formatEuro(privateOneWayPrice(airport,vehicle))}になります`;
    if(outcome==='shuttle')return start===1&&end>1?`${end}名までは乗合シャトルのほうが安く`:`${count}では乗合シャトルのほうが安く`;
    return `${count}ではプライベート${label(vehicle)}のほうが安く`;
  });
}

function endComparisonJa(statement:string){
  return statement.endsWith('安く')?statement+'なります。':statement+'。';
}

export function pricePageAsrComparisonJa(){
  const statements=pricePageComparisonJa('kayseri');
  const last=statements.pop()!;
  return '現在の料金では、'+[...statements,endComparisonJa(last)].join('、');
}

export function pricePageNavBlocksJa(){
  const statements=pricePageComparisonJa('nevsehir');
  // Keep the approved grouping: shuttle and crossover tie, then cheaper Sprinter.
  const portions=statements.length===3&&statements[0].includes('までは乗合シャトル')&&statements[1].includes('ともに')&&statements[2].includes('プライベートSprinter')
    ? [statements[0]+'、'+endComparisonJa(statements[1]),endComparisonJa(statements[2])]
    : statements.map(endComparisonJa);
  return [...portions,pricePageComparisonExampleJa('nevsehir',12)].map(text=>({kind:'paragraph' as const,text}));
}

export function pricePageComparisonExampleJa(airport:AirportPriceKey,n:number){
  const vehicle=pricePageVehicle(airport,n);
  const shared=formatEuro(shuttleTotal(airport,n)),fare=formatEuro(privateOneWayPrice(airport,vehicle)),difference=savings(airport,n);
  const base=`例えば${n}名の場合、乗合シャトルの片道合計は${shared}ですが、プライベート${label(vehicle)}は1台${fare}です。`;
  if(airport!=='kayseri')return base;
  const advantage=difference>0?`グループ全体で${formatEuro(difference/100)}安くなります。`
    :difference<0?`グループ全体では乗合シャトルのほうが${formatEuro(-difference/100)}安くなります。`
    :'グループ全体の合計料金は同じです。';
  return base+advantage;
}

export function pricePageOneWayExampleJa(){
  return `例えば、カイセリ空港からホテルへの乗合シャトルも、ホテルからカイセリ空港への乗合シャトルも、1名あたり${formatEuro(shuttleOneWayPrice('kayseri'))}です。`;
}

export function pricePageRoundTripExampleJa(){
  const asr=shuttleTotal('kayseri',2,true),nav=shuttleTotal('nevsehir',2,true);
  return asr===nav
    ? `例えば、乗合シャトルを2名で往復利用する場合、合計料金は${formatEuro(asr)}です。`
    : `例えば、乗合シャトルを2名で往復利用する場合、カイセリ空港の合計料金は${formatEuro(asr)}、ネヴシェヒル空港の合計料金は${formatEuro(nav)}です。`;
}

export function pricePageMixedVitoExampleJa(){
  const nav=privateOneWayPrice('nevsehir','vito'),asr=privateOneWayPrice('kayseri','vito');
  return `例えば、ネヴシェヒル空港からホテルまでプライベートVitoを利用し、帰りはホテルからカイセリ空港へVitoで移動する場合、合計は${formatEuro(nav)}＋${formatEuro(asr)}＝${formatEuro((cents(nav)+cents(asr))/100)}です。`;
}
