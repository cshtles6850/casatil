'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { SITE } from '@/lib/site';
import { generateBookingId } from '@/lib/booking-id';
import { localePrefix, localeTownNames, localeUi, type NewLocale } from '@/lib/locale-config';
import { WhatsAppIcon } from './WhatsAppIcon';
import { TimeSelect, isValidTime } from './TimeSelect';
import { PassengerCounter } from './PassengerCounter';
import { VehicleCapacityNotice } from './VehicleCapacityNotice';
import { useBookingSelection } from '@/lib/use-booking-selection';
import { NumericDateInput } from './NumericDateInput';
import { getBookingTiming, isAfterBookingDateTime, todayInIstanbul } from '@/lib/booking-time';
import { privateOneWayPrice, privateTotal, shuttleOneWayPrice, shuttleTotal } from '@/lib/prices';
import { sanitizeLatinHotel, sanitizeLatinName } from '@/lib/booking-input';
import { hasExplicitCountryCode } from '@/lib/phone';

type TransferType = 'shuttle' | 'private';
type Journey = 'one-way' | 'round-trip';
type Direction = 'airport-hotel' | 'hotel-airport';
type Airport = 'kayseri' | 'nevsehir';
type Passenger = { fullName: string };
type Town = 'goreme' | 'urgup' | 'uchisar' | 'avanos' | 'ortahisar' | 'cavusin';

const airportLabels: Record<Airport, string> = { kayseri: 'Kayseri Airport (ASR)', nevsehir: 'Nevsehir Airport (NAV)' };
const airportDisplayLabels: Record<NewLocale, Record<Airport,string>> = {
  es:{kayseri:'Aeropuerto de Kayseri (ASR)',nevsehir:'Aeropuerto de Nevsehir (NAV)'},
  'pt-BR':{kayseri:'Aeroporto de Kayseri (ASR)',nevsehir:'Aeroporto de Nevsehir (NAV)'},
  ko:{kayseri:'카이세리 공항 (ASR)',nevsehir:'네브셰히르 공항 (NAV)'},
  ja:{kayseri:'カイセリ空港（ASR）',nevsehir:'ネヴシェヒル空港（NAV）'},
};
const canonicalTownLabels: Record<Town, string> = { goreme:'Goreme', urgup:'Urgup', uchisar:'Uchisar', avanos:'Avanos', ortahisar:'Ortahisar', cavusin:'Cavusin' };

const pickupTimeNotice: Record<NewLocale, string> = {
  es: 'La hora de recogida se organizará según los datos de su vuelo y será confirmada por nosotros.',
  'pt-BR': 'O horário de busca será definido de acordo com os dados do seu voo e confirmado por nós.',
  ko: '픽업 시간은 항공편 정보에 따라 정해지며 별도로 안내해 드립니다.',
  ja: 'お迎え時間はフライト情報に基づいて設定し、当社より改めてご案内します。',
};

const expandMissingWithoutTime: Record<NewLocale, string> = {
  es: 'Selecciona la localidad e introduce la fecha del vuelo y el nombre completo del hotel para continuar.',
  'pt-BR': 'Selecione a cidade e informe a data do voo e o nome completo do hotel para continuar.',
  ko: '계속하려면 지역을 선택하고 항공편 날짜와 숙소 전체 이름을 입력하세요.',
  ja: '続けるには町を選び、便の日付と宿泊施設の正式名称を入力してください。',
};



const airbnbCopy: Record<NewLocale, { title: string; info: string; pickup: string; maps: string; hotelNote: string }> = {
  es: {
    title: '¿Te alojas en un Airbnb? ¿Qué debes hacer?',
    info: 'No ofrecemos recogidas ni traslados directamente en direcciones de Airbnb.',
    pickup: 'Podemos dejarte frente a un hotel cercano a tu alojamiento de Airbnb o recogerte en el mismo lugar.',
    maps: 'Utiliza Google Maps para encontrar el hotel más cercano a tu Airbnb e introduce su nombre completo en el formulario de reserva.',
    hotelNote: 'Escribe solo el nombre completo del hotel, no su dirección. Usa letras latinas.',
  },
  'pt-BR': {
    title: 'Vai ficar em um Airbnb? O que fazer?',
    info: 'Não oferecemos embarque nem desembarque diretamente em endereços de Airbnb.',
    pickup: 'Podemos deixar você em frente a um hotel próximo da sua hospedagem no Airbnb ou buscar você no mesmo local.',
    maps: 'Use o Google Maps para encontrar o hotel mais próximo do seu Airbnb e informe o nome completo desse hotel no formulário de reserva.',
    hotelNote: 'Informe apenas o nome completo do hotel, não o endereço. Use letras latinas.',
  },
  ko: {
    title: 'Airbnb에 숙박하시나요? 이용 방법 안내',
    info: 'Airbnb 주소에서는 직접 승객을 태우거나 내려드리는 서비스를 제공하지 않습니다.',
    pickup: 'Airbnb 숙소 근처 호텔 앞에서 하차하거나 같은 장소에서 픽업해 드릴 수 있습니다.',
    maps: 'Google 지도를 이용해 Airbnb 주소에서 가장 가까운 호텔을 찾은 후 예약 양식에 해당 호텔의 정확한 전체 이름을 입력해 주세요.',
    hotelNote: '주소가 아닌 호텔의 정확한 이름만 라틴 문자로 입력해 주세요.',
  },
  ja: {
    title: 'Airbnbに宿泊しますか？送迎について',
    info: 'Airbnbの住所で直接乗車・降車する送迎サービスは提供していません。',
    pickup: 'Airbnbの宿泊先近くのホテル前までお送りするか、同じ場所からお迎えできます。',
    maps: 'Google マップでAirbnbの住所に最も近いホテルを探し、そのホテルの正式名称を予約フォームに入力してください。',
    hotelNote: '住所ではなくホテルの正式名称だけをラテン文字で入力してください。',
  },
};

const contactCopy: Record<NewLocale, {
  emailLabel: string; fallback: string; contactRequired: string; sendingEmail: string; emailSuccess: string; emailFail: string; genericEmailFail: string;
  submitEmailOnly: string; hotelLatin: string; nameLatin: string; emailLine: string;
  phoneCountryWarning: string; phoneConfirmTitle: string; phoneConfirmText: string; phoneFix: string; phoneContinue: string;
}> = {
  es: {
    emailLabel: 'Correo electrónico (opcional)',
    fallback: 'El número de contacto es obligatorio. Si no usa WhatsApp, deje también su correo electrónico.',
    contactRequired: 'Introduce un número de contacto. Si no usas WhatsApp, añade también tu correo electrónico.',
    sendingEmail: 'Estamos enviando tu solicitud de reserva por correo electrónico.',
    emailSuccess: 'Tu solicitud de reserva se ha enviado correctamente.',
    emailFail: 'No pudimos enviar tu solicitud por correo electrónico. Añade un número de WhatsApp o inténtalo de nuevo.',
    genericEmailFail: 'No pudimos enviar tu solicitud por correo electrónico. Inténtalo de nuevo.',
    submitEmailOnly: 'Enviar solicitud de reserva',
    hotelLatin: 'Escribe el nombre del hotel usando el alfabeto latino.',
    nameLatin: 'Escribe el nombre usando solo letras latinas.',
    emailLine: 'Correo electrónico de contacto',
    phoneCountryWarning: 'Parece que falta el prefijo internacional. Revísalo antes de continuar (por ejemplo, +34, +44, +90).',
    phoneConfirmTitle: 'Comprueba tu número de teléfono',
    phoneConfirmText: 'Parece que este número no incluye el prefijo internacional:',
    phoneFix: 'Corregir número',
    phoneContinue: 'Continuar de todos modos',
  },
  'pt-BR': {
    emailLabel: 'E-mail (opcional)',
    fallback: 'O número de contato é obrigatório. Se você não usa WhatsApp, informe também seu e-mail.',
    contactRequired: 'Informe um número de contato. Se não usa WhatsApp, informe também seu e-mail.',
    sendingEmail: 'Sua solicitação de reserva está sendo enviada por e-mail.',
    emailSuccess: 'Sua solicitação de reserva foi enviada com sucesso.',
    emailFail: 'Não foi possível enviar sua solicitação por e-mail. Informe um número de WhatsApp ou tente novamente.',
    genericEmailFail: 'Não foi possível enviar sua solicitação por e-mail. Tente novamente.',
    submitEmailOnly: 'Enviar solicitação de reserva',
    hotelLatin: 'Digite o nome do hotel usando o alfabeto latino.',
    nameLatin: 'Digite o nome usando apenas letras latinas.',
    emailLine: 'E-mail de contato',
    phoneCountryWarning: 'Parece que está faltando o código do país. Confira antes de continuar (por exemplo, +55, +44, +90).',
    phoneConfirmTitle: 'Confira seu número de telefone',
    phoneConfirmText: 'Este número parece não incluir o código do país:',
    phoneFix: 'Corrigir número',
    phoneContinue: 'Continuar mesmo assim',
  },
  ko: {
    emailLabel: '이메일 (선택 사항)',
    fallback: '연락처 전화번호는 필수입니다. WhatsApp을 사용하지 않으시면 이메일 주소도 남겨 주세요.',
    contactRequired: '연락처 전화번호를 입력해 주세요. WhatsApp을 사용하지 않으시면 이메일 주소도 입력해 주세요.',
    sendingEmail: '예약 요청을 이메일로 전송하고 있습니다.',
    emailSuccess: '예약 요청이 성공적으로 전송되었습니다.',
    emailFail: '이메일로 예약 요청을 보내지 못했습니다. WhatsApp 번호를 입력하거나 다시 시도해 주세요.',
    genericEmailFail: '이메일로 예약 요청을 보내지 못했습니다. 다시 시도해 주세요.',
    submitEmailOnly: '예약 요청 보내기',
    hotelLatin: '호텔 이름은 라틴 문자로 입력해 주세요.',
    nameLatin: '승객 이름은 라틴 문자로만 입력해 주세요.',
    emailLine: '연락 이메일',
    phoneCountryWarning: '전화번호에 국가 코드가 없는 것 같습니다. 계속하기 전에 확인해 주세요 (예: +82, +44, +90).',
    phoneConfirmTitle: '전화번호를 확인해 주세요',
    phoneConfirmText: '입력한 번호에 국가 코드가 없는 것 같습니다:',
    phoneFix: '번호 수정',
    phoneContinue: '그대로 계속',
  },
  ja: {
    emailLabel: 'メールアドレス（任意）',
    fallback: '連絡先電話番号は必須です。WhatsAppをお使いでない場合は、メールアドレスもご入力ください。',
    contactRequired: '連絡先電話番号を入力してください。WhatsAppをお使いでない場合は、メールアドレスも入力してください。',
    sendingEmail: '予約リクエストをメールで送信しています。',
    emailSuccess: '予約リクエストを送信しました。',
    emailFail: 'メールで予約リクエストを送信できませんでした。WhatsApp番号を入力するか、もう一度お試しください。',
    genericEmailFail: 'メールで予約リクエストを送信できませんでした。もう一度お試しください。',
    submitEmailOnly: '予約リクエストを送信',
    hotelLatin: 'ホテル名はラテン文字で入力してください。',
    nameLatin: '乗客名はラテン文字のみで入力してください。',
    emailLine: '連絡先メール',
    phoneCountryWarning: '電話番号に国番号がない可能性があります。続行する前に確認してください（例：+81、+44、+90）。',
    phoneConfirmTitle: '電話番号をご確認ください',
    phoneConfirmText: '入力された番号には国番号がないようです：',
    phoneFix: '番号を修正',
    phoneContinue: 'このまま続行',
  },
};

const bookingTimingCopy: Record<NewLocale, { urgent: string; urgentStrong: string; short: string; shortStrong: string; past: string; pastStrong: string; returnOrder: string; returnOrderStrong: string; sameDayRoundTrip: string; sameDayRoundTripStrong: string }> = {
  es: {
    urgent: 'Esta reserva es para las próximas 8 horas.', urgentStrong: 'Espera nuestra confirmación por WhatsApp y, si necesitas una respuesta urgente, contáctanos por WhatsApp.',
    short: 'Esta reserva es para las próximas 24 horas.', shortStrong: 'Espera nuestra confirmación por WhatsApp antes de considerar confirmado el traslado.',
    past: 'La fecha y hora seleccionadas ya han pasado.', pastStrong: 'Elige una fecha y hora futuras.',
    returnOrder: 'La fecha y hora de regreso deben ser', returnOrderStrong: 'posteriores a las del primer traslado.', sameDayRoundTrip: 'Has seleccionado ida y vuelta el mismo día.', sameDayRoundTripStrong: 'Comprueba de nuevo las fechas de llegada y regreso antes de enviar.',
  },
  'pt-BR': {
    urgent: 'Esta reserva é para as próximas 8 horas.', urgentStrong: 'Aguarde nossa confirmação pelo WhatsApp e, se precisar de uma resposta urgente, fale conosco pelo WhatsApp.',
    short: 'Esta reserva é para as próximas 24 horas.', shortStrong: 'Aguarde nossa confirmação pelo WhatsApp antes de considerar o transfer confirmado.',
    past: 'A data e o horário selecionados já passaram.', pastStrong: 'Escolha uma data e um horário futuros.',
    returnOrder: 'A data e o horário de volta devem ser', returnOrderStrong: 'posteriores aos do primeiro transfer.', sameDayRoundTrip: 'Você selecionou ida e volta no mesmo dia.', sameDayRoundTripStrong: 'Confira novamente as datas de chegada e retorno antes de enviar.',
  },
  ko: {
    urgent: '선택한 시간이 8시간 이내인 긴급 예약입니다.', urgentStrong: 'WhatsApp 확인을 기다려 주시고, 빠른 답변이 필요하면 WhatsApp으로 문의해 주세요.',
    short: '선택한 시간이 24시간 이내인 예약입니다.', shortStrong: 'WhatsApp으로 최종 확인을 받기 전에는 픽업이 확정된 것으로 간주하지 마세요.',
    past: '선택한 날짜와 시간이 이미 지났습니다.', pastStrong: '이후 날짜와 시간을 선택해 주세요.',
    returnOrder: '귀국 날짜와 시간은', returnOrderStrong: '첫 번째 픽업 날짜와 시간보다 이후여야 합니다.', sameDayRoundTrip: '같은 날 왕복을 선택했습니다.', sameDayRoundTripStrong: '제출하기 전에 도착편과 귀국편 날짜를 다시 확인해 주세요.',
  },
  ja: {
    urgent: '選択した時刻まで8時間以内の直前予約です。', urgentStrong: 'WhatsAppでの確認をお待ちください。お急ぎの場合はWhatsAppでお問い合わせください。',
    short: '選択した時刻まで24時間以内のご予約です。', shortStrong: 'WhatsAppで当社から確認が届くまでは、送迎は確定していません。',
    past: '選択した日時はすでに過ぎています。', pastStrong: '未来の日時を選択してください。',
    returnOrder: '復路の日時は、', returnOrderStrong: '最初の送迎日時より後に設定してください。', sameDayRoundTrip: '同日の往復を選択しています。', sameDayRoundTripStrong: '送信前に到着便と復路便の日付をもう一度ご確認ください。',
  },
};

function initialTownKey(value: string): Town | '' {
  const normalized = value.trim().toLowerCase();
  const found = (Object.keys(canonicalTownLabels) as Town[]).find((key) => canonicalTownLabels[key].toLowerCase() === normalized || key === normalized);
  return found || '';
}


export function LocalizedBookingForm({ locale, compact=false, initialAirport='kayseri', initialDirection='airport-hotel', initialTown='', initialTransferType='shuttle', homeHeading, homeIntro }: { locale:NewLocale; compact?:boolean; initialAirport?:Airport; initialDirection?:Direction; initialTown?:string; initialTransferType?:TransferType; homeHeading?:string; homeIntro?:string[] }) {
  const t=localeUi[locale].form; const airbnb=airbnbCopy[locale]; const prefix=localePrefix[locale]; const townLabels=localeTownNames[locale] as Record<Town,string>;
  const {transferType,setTransferType,vehicle,setVehicle,passengers,setPassengers,autoSelectedSprinter}=useBookingSelection(initialTransferType); const [journey,setJourney]=useState<Journey>('one-way'); const [direction,setDirection]=useState<Direction>(initialDirection); const [airport,setAirport]=useState<Airport>(initialAirport);
  const [people,setPeople]=useState<Passenger[]>([{fullName:''}]); const [destination,setDestination]=useState<Town|''>(()=>initialTownKey(initialTown)); const [hotel,setHotel]=useState('');
  const [firstTransferDate,setFirstTransferDate]=useState(''); const [firstTransferTime,setFirstTransferTime]=useState(''); const [arrivalFlight,setArrivalFlight]=useState(''); const [departureFlight,setDepartureFlight]=useState(''); const [returnTransferDate,setReturnTransferDate]=useState(''); const [returnTransferTime,setReturnTransferTime]=useState(''); const [returnFlight,setReturnFlight]=useState('');
  const [whatsapp,setWhatsapp]=useState(''); const [email,setEmail]=useState(''); const [notes,setNotes]=useState(''); const [confirmed,setConfirmed]=useState(false); const [status,setStatus]=useState(''); const formRef=useRef<HTMLFormElement>(null); const phoneCountryConfirmedRef=useRef(false); const [phoneConfirmPending,setPhoneConfirmPending]=useState(false); const submittingRef=useRef(false); const [isSubmitting,setIsSubmitting]=useState(false); const [expanded,setExpanded]=useState(false); const [clockTick,setClockTick]=useState(()=>Date.now());
  const timingCopy=bookingTimingCopy[locale]; const contact=contactCopy[locale]; const today=todayInIstanbul(clockTick); const companyArrangedPickup=transferType==='shuttle'&&journey==='one-way'&&direction==='hotel-airport'; const companyArrangedReturnPickup=transferType==='shuttle'&&journey==='round-trip'; const firstTiming=getBookingTiming(firstTransferDate,firstTransferTime,clockTick); const firstStageReady=Boolean(destination && hotel.trim() && firstTransferDate && (companyArrangedPickup ? firstTransferDate>=today : isValidTime(firstTransferTime) && firstTiming!=='incomplete' && firstTiming!=='past')); const returnDateBeforeFirst=Boolean(journey==='round-trip'&&firstTransferDate&&returnTransferDate&&returnTransferDate<firstTransferDate); const returnOrderInvalid=Boolean(journey==='round-trip'&&returnTransferDate&&(returnDateBeforeFirst||(!companyArrangedReturnPickup&&isValidTime(returnTransferTime)&&!isAfterBookingDateTime(returnTransferDate,returnTransferTime,firstTransferDate,firstTransferTime)))); const sameDayRoundTrip=Boolean(journey==='round-trip'&&firstTransferDate&&returnTransferDate&&firstTransferDate===returnTransferDate); const phoneCountryCodeMissing=Boolean(whatsapp.trim()&&!hasExplicitCountryCode(whatsapp));
  useEffect(()=>{const timer=window.setInterval(()=>setClockTick(Date.now()),60_000);return()=>window.clearInterval(timer)},[]);
  useEffect(()=>setPeople(cur=>Array.from({length:passengers},(_,i)=>cur[i]??{fullName:''})),[passengers]); useEffect(()=>{if(firstTransferDate&&returnTransferDate&&returnTransferDate<firstTransferDate){setReturnTransferDate('');setReturnTransferTime('')}},[firstTransferDate,returnTransferDate]);
  useEffect(()=>{if(expanded&&!firstStageReady)setExpanded(false)},[expanded,firstStageReady]);
  const total=useMemo(()=>{const isRoundTrip=journey==='round-trip'; return transferType==='shuttle'?shuttleTotal(airport,passengers,isRoundTrip):privateTotal(airport,vehicle,isRoundTrip)},[transferType,journey,passengers,airport,vehicle]);
  const isArrivalOnly=journey==='one-way'&&direction==='airport-hotel'; const isDepartureOnly=journey==='one-way'&&direction==='hotel-airport';
  const canonicalDirection=journey==='round-trip'?'Airport ⇄ Hotel':direction==='airport-hotel'?'Airport → Hotel':'Hotel → Airport';
  const visibleDirection=journey==='round-trip'?`${t.airportHotel.split('→')[0].trim()} ⇄ ${t.airportHotel.split('→')[1].trim()}`:direction==='airport-hotel'?t.airportHotel:t.hotelAirport;
  const destinationLabel=journey==='round-trip'?t.hotelTown:direction==='airport-hotel'?t.destination:t.pickupTown;
  const airportDisplay=airportDisplayLabels[locale];
  const capacityLabel=(n:number)=>locale==='es'?`máx. ${n} pasajeros`:locale==='pt-BR'?`máx. ${n} passageiros`:locale==='ko'?`최대 ${n}명`:`最大${n}名`;
  const flightExample=locale==='es'?'p. ej. TK2010':locale==='pt-BR'?'ex.: TK2010':locale==='ko'?'예: TK2010':'例：TK2010';
  const returnFlightExample=locale==='es'?'p. ej. TK2011':locale==='pt-BR'?'ex.: TK2011':locale==='ko'?'예: TK2011':'例：TK2011';
  const privateVehicleLabel=(v:'vito'|'sprinter')=>`${t.privateTransfer} · Mercedes ${v==='vito'?'Vito':'Sprinter'} · ${capacityLabel(v==='vito'?5:16)}`;
  const shuttlePriceLabel=locale==='ko'?`${t.shuttleOption} · 1${localeUi[locale].dynamic.person}/${t.way} €${shuttleOneWayPrice(airport)}`:locale==='ja'?`${t.shuttleOption} · 1${localeUi[locale].dynamic.person}/${t.way} €${shuttleOneWayPrice(airport)}`:`${t.shuttleOption} · €${shuttleOneWayPrice(airport)}/${localeUi[locale].dynamic.person}/${t.way}`;
  const firstDateLabel=journey==='round-trip'||direction==='airport-hotel'?t.arrivalDate:t.departureDate; const firstTimeLabel=journey==='round-trip'||direction==='airport-hotel'?t.arrivalTime:t.departureTime;
  function updatePassenger(index:number,field:keyof Passenger,value:string){setPeople(cur=>cur.map((p,i)=>i===index?{...p,[field]:value}:p))}
  function updateWhatsApp(value:string){setWhatsapp(value);phoneCountryConfirmedRef.current=false;setPhoneConfirmPending(false)}
  function continueWithCurrentPhone(){phoneCountryConfirmedRef.current=true;setPhoneConfirmPending(false);formRef.current?.requestSubmit()}
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); if(submittingRef.current)return; if(!confirmed)return; if(!whatsapp.trim()){setStatus(contact.contactRequired);return;} if(!companyArrangedPickup&&getBookingTiming(firstTransferDate,firstTransferTime)==='past'){setStatus(`${timingCopy.past} ${timingCopy.pastStrong}`);return;} if(journey==='round-trip'&&returnOrderInvalid){setStatus(`${timingCopy.returnOrder} ${timingCopy.returnOrderStrong}`);return;} const form=new FormData(e.currentTarget); if(String(form.get('companyWebsite')||'').trim())return; if(phoneCountryCodeMissing&&!phoneCountryConfirmedRef.current){setPhoneConfirmPending(true);setStatus('');return;}
    submittingRef.current=true; setIsSubmitting(true); const bookingId=generateBookingId(SITE.bookingCode);
    const passengerPayload=people.map((p,i)=>({number:i+1,fullName:p.fullName.trim()}));
    const effectiveFirstTransferTime=companyArrangedPickup?'':firstTransferTime;
    const effectiveReturnTransferTime=companyArrangedReturnPickup?'':returnTransferTime;
    const details={bookingId,transferType,journey,direction:canonicalDirection,airport:airportLabels[airport],vehicle:transferType==='private'?(vehicle==='vito'?'Mercedes Vito (max 5)':'Mercedes Sprinter (max 16)'):'Shared shuttle',passengers:String(passengers),destination:destination?canonicalTownLabels[destination]:'',hotel,firstTransferDate,firstTransferTime:effectiveFirstTransferTime,arrivalFlight,departureFlight,returnTransferDate,returnTransferTime:effectiveReturnTransferTime,returnFlight,whatsapp,email,passengerDetails:passengerPayload,notes,total:`EUR ${total}`,payment:'Cash to the driver',submittedAt:new Date().toISOString(),language:locale};
    const passengerLines=passengerPayload.map(p=>`${t.passenger} ${p.number}: ${p.fullName||'-'}`);
    const lines=[t.bookingRequest,`Booking ID: ${bookingId}`,'',`${t.service}: ${transferType==='shuttle'?t.sharedService:t.privateTransfer}`,`${t.journeyLabel}: ${journey==='round-trip'?t.roundTripLabel:t.oneWayLabel}`,`${t.direction}: ${visibleDirection}`,`${t.airport}: ${airportDisplay[airport]}`,transferType==='private'?`${t.vehicleLine}: ${privateVehicleLabel(vehicle)}`:'',`${t.passengers}: ${passengers}`,`${destinationLabel}: ${destination?townLabels[destination]:'-'}`,`${t.hotel}: ${hotel||'-'}`,`${firstDateLabel}: ${firstTransferDate||'-'}`,!companyArrangedPickup?`${firstTimeLabel}: ${effectiveFirstTransferTime||'-'}`:'',companyArrangedPickup?pickupTimeNotice[locale]:'',isArrivalOnly||journey==='round-trip'?`${t.arrivalFlightLine}: ${arrivalFlight||'-'}`:'',isDepartureOnly?`${t.departureFlightLine}: ${departureFlight||'-'}`:'',journey==='round-trip'?`${t.returnFlightDateLine}: ${returnTransferDate||'-'}`:'',journey==='round-trip'&&!companyArrangedReturnPickup?`${t.returnFlightTimeLine}: ${effectiveReturnTransferTime||'-'}`:'',journey==='round-trip'&&companyArrangedReturnPickup?pickupTimeNotice[locale]:'',journey==='round-trip'?`${t.returnFlightLine}: ${returnFlight||'-'}`:'',`${t.contactWhatsApp}: ${whatsapp||'-'}`,`${contact.emailLine}: ${email||'-'}`,...passengerLines,`${t.estimated}: EUR ${total}`,t.paymentLine,notes?`${t.notesLine}: ${notes}`:''].filter(Boolean);
    if(whatsapp.trim()){window.open(`https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener,noreferrer');setStatus(t.requestReady);}else{setStatus(contact.sendingEmail);}
    void fetch('/api/booking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(details),keepalive:true}).then(async r=>{const result=await r.json().catch(()=>null) as {email?:string}|null;if(result?.email==='sent')setStatus(t.requestEmail); if(!r.ok||result?.email==='send-failed')setStatus(t.requestEmailFail)}).catch(()=>setStatus(t.requestReady)).finally(()=>{submittingRef.current=false;phoneCountryConfirmedRef.current=false;setIsSubmitting(false)});
  }
  return <div id="booking-form" className={`booking-card${compact?' booking-card-compact':''}`}><div className="section-head booking-head"><div className="kicker">{t.kicker}</div><h2>{homeHeading ?? t.heading}</h2>{homeIntro ? homeIntro.map((line,i)=><p key={i} style={{marginBottom:i<homeIntro.length-1?8:0}}>{line}</p>) : <p>{t.intro}</p>}</div>
    <form ref={formRef} onSubmit={submit}><input className="hp-field" tabIndex={-1} autoComplete="off" name="companyWebsite" aria-hidden="true"/><div className="form-grid">
      <div className="field full"><label>{t.transferService}</label><div className="radio-row"><label className="radio-card"><input type="radio" name="serviceType" value="shuttle" checked={transferType==='shuttle'} onChange={()=>setTransferType('shuttle')}/>{shuttlePriceLabel}</label><label className="radio-card"><input type="radio" name="serviceType" value="private" checked={transferType==='private'} onChange={()=>setTransferType('private')}/>{t.privateOption}</label></div></div>
      <div className="field full"><label>{t.journey}</label><div className="radio-row"><label className="radio-card"><input type="radio" name="journey" checked={journey==='one-way'} onChange={()=>setJourney('one-way')}/>{t.oneWay}</label><label className="radio-card"><input type="radio" name="journey" checked={journey==='round-trip'} onChange={()=>setJourney('round-trip')}/>{t.roundTrip}</label></div></div>
      {journey==='one-way'&&<div className="field full"><label>{t.direction}</label><div className="radio-row"><label className="radio-card"><input type="radio" name="direction" checked={direction==='airport-hotel'} onChange={()=>setDirection('airport-hotel')}/>{t.airportHotel}</label><label className="radio-card"><input type="radio" name="direction" checked={direction==='hotel-airport'} onChange={()=>setDirection('hotel-airport')}/>{t.hotelAirport}</label></div></div>}
      <div className="field full"><label htmlFor={`airport-loc-${compact?'c':'f'}`}>{t.airport}</label><select id={`airport-loc-${compact?'c':'f'}`} value={airport} onChange={e=>setAirport(e.target.value as Airport)}><option value="kayseri">{airportDisplay.kayseri}</option><option value="nevsehir">{airportDisplay.nevsehir}</option></select></div>
      <div className="field full"><label htmlFor={`destination-loc-${compact?'c':'f'}`}>{destinationLabel}</label><select id={`destination-loc-${compact?'c':'f'}`} value={destination} onChange={e=>setDestination(e.target.value as Town|'')} required><option value="">{t.selectTown}</option>{(Object.keys(canonicalTownLabels) as Town[]).map(key=><option key={key} value={key}>{townLabels[key]}</option>)}</select></div>
      <div className="field full passenger-hotel-row"><PassengerCounter id={`passengers-loc-${compact?'c':'f'}`} label={t.passengerCount} value={passengers} max={16} onChange={setPassengers}/><div className="field passenger-hotel-field"><label>{t.hotel}</label><input value={hotel} onChange={e=>setHotel(sanitizeLatinHotel(e.target.value))} placeholder={destination?`${t.fullHotelIn} ${townLabels[destination]}`:t.fullHotel} required/><div className="form-note">{airbnb.hotelNote}</div><details className="airbnb-help"><summary>{airbnb.title}</summary><div className="airbnb-help-panel"><p>{airbnb.info}</p><p>{airbnb.pickup}</p><p>{airbnb.maps}</p></div></details></div></div>
      {transferType==='private'&&<div className="field full"><label>{t.privateVehicle}</label><div className="radio-row"><label className="radio-card"><input type="radio" name="vehicle" value="vito" checked={vehicle==='vito'} disabled={passengers>5} onChange={()=>setVehicle('vito')}/>Vito · {capacityLabel(5)} · <strong>€{privateOneWayPrice(airport,'vito')}/{t.way}</strong></label><label className="radio-card"><input type="radio" name="vehicle" value="sprinter" checked={vehicle==='sprinter'} onChange={()=>setVehicle('sprinter')}/>Sprinter · {capacityLabel(16)} · <strong>€{privateOneWayPrice(airport,'sprinter')}/{t.way}</strong></label></div><VehicleCapacityNotice locale={locale} passengers={passengers} autoSelectedSprinter={autoSelectedSprinter} total={total}/></div>}
      <div className={`field${companyArrangedPickup?' full':''}`}><label>{firstDateLabel}</label><NumericDateInput id={`date-loc-${locale}-${compact?'c':'f'}`} name="firstTransferDate" min={today} value={firstTransferDate} onChange={setFirstTransferDate} required ariaLabel={firstDateLabel}/></div>{companyArrangedPickup?<div className="field full"><div className="journey-note" role="note">{pickupTimeNotice[locale]}</div></div>:<TimeSelect idPrefix={`time-loc-${locale}-${compact?'c':'f'}`} label={firstTimeLabel} value={firstTransferTime} onChange={setFirstTransferTime}/>}
      {!companyArrangedPickup&&firstTiming==='past'&&<div className="field full booking-time-error" role="alert">⚠️ <span>{timingCopy.past} <strong>{timingCopy.pastStrong}</strong></span></div>}
      {!companyArrangedPickup&&(firstTiming==='urgent'||firstTiming==='short-notice')&&<div className={`field full short-notice-warning${firstTiming==='urgent'?' urgent':''}`}>⚠️ <span>{firstTiming==='urgent'?timingCopy.urgent:timingCopy.short} <strong>{firstTiming==='urgent'?timingCopy.urgentStrong:timingCopy.shortStrong}</strong></span></div>}
      {!expanded&&<div className="field full"><button className="btn booking-continue" type="button" disabled={!firstStageReady} aria-disabled={!firstStageReady} onClick={()=>{if(firstStageReady)setExpanded(true)}}>{t.continue} · €{total}</button><div className="form-note">{firstStageReady?t.expandReady:companyArrangedPickup?expandMissingWithoutTime[locale]:t.expandMissing}</div></div>}
      {expanded&&<>
        {(isArrivalOnly||journey==='round-trip')&&<div className={`field${journey==='round-trip' ? ' full' : ''}`}><label>{t.arrivalFlight}</label><input value={arrivalFlight} onChange={e=>setArrivalFlight(e.target.value)} placeholder={flightExample} required/></div>}
        {isDepartureOnly&&<div className="field"><label>{t.departureFlight}</label><input value={departureFlight} onChange={e=>setDepartureFlight(e.target.value)} placeholder={returnFlightExample} required/></div>}
        {journey==='round-trip'&&<>{companyArrangedReturnPickup?<><div className="field full"><label>{t.returnDate}</label><NumericDateInput id={`return-date-loc-${locale}-${compact?'c':'f'}`} name="returnTransferDate" min={firstTransferDate||today} value={returnTransferDate} onChange={setReturnTransferDate} required ariaLabel={t.returnDate}/></div><div className="field full"><div className="journey-note" role="note">{pickupTimeNotice[locale]}</div></div></>:<div className="field full return-datetime-row"><div className="field"><label>{t.returnDate}</label><NumericDateInput id={`return-date-loc-${locale}-${compact?'c':'f'}`} name="returnTransferDate" min={firstTransferDate||today} value={returnTransferDate} onChange={setReturnTransferDate} required ariaLabel={t.returnDate}/></div><TimeSelect idPrefix={`return-time-loc-${locale}-${compact?'c':'f'}`} label={t.returnTime} value={returnTransferTime} onChange={setReturnTransferTime}/></div>}{sameDayRoundTrip&&<div className="field full booking-time-error" role="alert">⚠️ <span>{timingCopy.sameDayRoundTrip} <strong>{timingCopy.sameDayRoundTripStrong}</strong></span></div>}{returnOrderInvalid&&<div className="field full booking-time-error" role="alert">⚠️ <span>{timingCopy.returnOrder} <strong>{timingCopy.returnOrderStrong}</strong></span></div>}<div className="field full"><label>{t.returnFlight}</label><input value={returnFlight} onChange={e=>setReturnFlight(e.target.value)} placeholder={returnFlightExample} required/></div></>}
        <div className="field full contact-methods-row"><div className="field"><label>{locale==='es'?'Número de contacto (WhatsApp si está disponible)':locale==='pt-BR'?'Número de contato (WhatsApp se disponível)':locale==='ko'?'연락처 전화번호 (WhatsApp 사용 시 해당 번호)':'連絡先電話番号（WhatsAppがある場合はその番号）'}</label><input id={`localized-whatsapp-${locale}-${compact?'compact':'full'}`} type="tel" value={whatsapp} onChange={e=>updateWhatsApp(e.target.value)} placeholder={t.whatsappPlaceholder} autoComplete="tel" required/></div><div className="field"><label>{contact.emailLabel}</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" autoComplete="email"/></div><div className="form-note contact-fallback-note">{contact.fallback}</div>{phoneCountryCodeMissing&&<div className="short-notice-warning phone-country-warning" role="status">⚠️ <span><strong>{contact.phoneCountryWarning}</strong></span></div>}{phoneConfirmPending&&<div className="phone-country-confirm" role="alert"><div><strong>{contact.phoneConfirmTitle}</strong><span>{contact.phoneConfirmText} <b>{whatsapp}</b></span></div><div className="phone-country-actions"><button type="button" className="btn btn-secondary" onClick={()=>{setPhoneConfirmPending(false);document.getElementById(`localized-whatsapp-${locale}-${compact?'compact':'full'}`)?.focus()}}>{contact.phoneFix}</button><button type="button" className="btn btn-primary" onClick={continueWithCurrentPhone}>{contact.phoneContinue}</button></div></div>}</div>
        <div className="field full passenger-block"><div className="passenger-heading"><div><strong>{t.passengerInfo}</strong><span>{t.passengerInfoNote}</span></div></div>{people.map((person,index)=><div className="passenger-row" key={index}><div className="field"><label>{t.passenger} {index+1} {t.fullName}</label><input value={person.fullName} onChange={e=>updatePassenger(index,'fullName',sanitizeLatinName(e.target.value))} autoComplete={index===0?'name':'off'} placeholder={locale==='es'?'Nombre y apellido (ej.: Juan Perez)':locale==='pt-BR'?'Nome e sobrenome (ex.: Ana Silva)':locale==='ko'?'이름과 성 (예: Minji Kim)':'名と姓（例: Taro Yamada）'} required/><div className="form-note">{contact.nameLatin}</div></div></div>)}</div>
        <div className="field full"><label>{t.notes}</label><textarea rows={compact?2:3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder={t.notesPlaceholder}/></div>
        <div className="field full booking-summary"><div className="booking-summary-head"><strong>{t.summary}</strong><strong className="summary-total">€{total}</strong></div><dl><div><dt>{t.service}</dt><dd>{transferType==='shuttle'?t.sharedService:privateVehicleLabel(vehicle)}</dd></div><div><dt>{t.journeyLabel}</dt><dd>{journey==='round-trip'?t.roundTripLabel:t.oneWayLabel} · {visibleDirection}</dd></div><div><dt>{t.airport}</dt><dd>{airportDisplay[airport]}</dd></div><div><dt>{destinationLabel}</dt><dd>{destination?townLabels[destination]:'—'}</dd></div><div><dt>{t.hotelLabel}</dt><dd>{hotel||'—'}</dd></div><div><dt>{t.passengers}</dt><dd>{passengers}</dd></div>{people.map((person,index)=><div key={index}><dt>{t.passenger} {index+1}</dt><dd>{person.fullName||'—'}</dd></div>)}<div><dt>{t.payment}</dt><dd>{t.cashDriver}</dd></div></dl><p className="form-note">{t.currencyNote}</p></div>
        <label className="confirm-row field full"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)} required/><span>{t.confirmStart} <a className="inline-link" href={`${prefix}/service-contract`} target="_blank" rel="noreferrer">{t.contract}</a>{locale==='ko'||locale==='ja'?'':' '}{t.confirmMiddle} <a className="inline-link" href={`${prefix}/privacy-policy`} target="_blank" rel="noreferrer">{t.privacy}</a>{locale==='ko'?'에 따라 처리됨을 이해합니다.':locale==='ja'?'に従って取り扱われることを理解しています。':'.'}</span></label>
        <div className="field full"><button className="btn btn-whatsapp booking-submit" type="submit" disabled={returnOrderInvalid||isSubmitting} aria-disabled={returnOrderInvalid||isSubmitting} aria-busy={isSubmitting}>{whatsapp.trim()&&<WhatsAppIcon size={20}/>} {whatsapp.trim()?t.submit:contact.submitEmailOnly}</button><div className="form-note">{t.confirmedOnly}</div>{status&&<div className="form-status" aria-live="polite">{status}</div>}</div>
      </>}
    </div></form><div className="booking-agency-trust">{t.operated} <strong>Ekwo Travel &amp; Outdoor Travel Agency</strong> · TURSAB No: 7896</div>
  </div>;
}
