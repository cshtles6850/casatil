import { formatEuro } from '@/lib/prices';

const copy = {
  en: { limit: 'Vito accommodates up to 5 passengers.', selected: 'Sprinter was selected automatically because your group exceeds the Vito capacity.', total: 'Current total' },
  'zh-CN': { limit: 'Vito 最多可乘坐 5 人。', selected: '您的同行人数超过 Vito 的载客上限，已自动选择 Sprinter。', total: '当前总价' },
  es: { limit: 'El Vito admite un máximo de 5 pasajeros.', selected: 'Se ha seleccionado el Sprinter automáticamente porque tu grupo supera la capacidad del Vito.', total: 'Precio total actual' },
  'pt-BR': { limit: 'A Vito comporta até 5 passageiros.', selected: 'A Sprinter foi selecionada automaticamente porque seu grupo excede a capacidade da Vito.', total: 'Valor total atual' },
  ko: { limit: 'Vito는 최대 5명까지 탑승할 수 있습니다.', selected: '일행이 Vito의 탑승 정원을 초과하여 Sprinter가 자동으로 선택되었습니다.', total: '현재 총액' },
  ja: { limit: 'Vitoの定員は最大5名です。', selected: 'ご利用人数がVitoの定員を超えたため、Sprinterが自動で選択されました。', total: '現在の合計金額' },
};

export function VehicleCapacityNotice({ locale, passengers, autoSelectedSprinter, total }: {
  locale: keyof typeof copy;
  passengers: number;
  autoSelectedSprinter: boolean;
  total: number;
}) {
  const t = copy[locale];
  if (passengers <= 5) return null;
  return (
    <div className="form-note vehicle-capacity-notice" role="status">
      {t.limit}{autoSelectedSprinter && <> {t.selected} {t.total}: {formatEuro(total)}.</>}
    </div>
  );
}
