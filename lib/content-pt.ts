import { pricePageLeadPt, pricePageComparisonPt, pricePageComparisonExamplePt, pricePageNavBlocksPt, pricePageMixedVitoExamplePt } from './airport-transfer-prices-pt';
import { towns } from './site';
import { resolvePriceTokensDeep } from './price-content';
import { shuttleOneWayPrice, privateOneWayPrice } from './prices';

export type PtContentBlock = { kind: 'paragraph' | 'subheading'; text: string };
export type PtContentSection = { heading: string; paragraphs: string[]; bullets?: string[]; blocks?: PtContentBlock[] };
export type PtFaqItem = { q: string; a: string };
export type PtSeoPage = { slug: string; title: string; description: string; twitterTitle?: string; twitterDescription?: string; eyebrow: string; h1: string; lead: string; introParagraphs?: string[]; sections: PtContentSection[]; faq: PtFaqItem[]; related: string[]; relatedDescriptions?: Record<string,string>; route?: { airport: 'kayseri' | 'nevsehir'; town: keyof typeof towns; direction: 'arrival' | 'return' }; };

export const townNamesPt: Record<keyof typeof towns, string> = {
  "goreme": "Goreme",
  "urgup": "Urgup",
  "uchisar": "Uchisar",
  "avanos": "Avanos",
  "ortahisar": "Ortahisar",
  "cavusin": "Cavusin"
};


function buildAsrGroupComparisonPtBr(): PtContentBlock[] {
  const shared = shuttleOneWayPrice('kayseri');
  const sprinter = privateOneWayPrice('kayseri', 'sprinter');
  const neutral = 'Compare o preço total do grupo, e não apenas o valor por passageiro, antes de escolher o serviço.';
  if (!Number.isFinite(shared) || !Number.isFinite(sprinter) || shared <= 0 || sprinter <= 0) {
    return [{ kind: 'paragraph', text: neutral }];
  }

  // Compare integer cents so equality does not become an accidental savings claim.
  const s = Math.round(shared * 100);
  const p = Math.round(sprinter * 100);
  if (!Number.isSafeInteger(s) || !Number.isSafeInteger(p) || s <= 0 || p <= 0 ||
      Math.abs(shared - s / 100) > 0.000001 || Math.abs(sprinter - p / 100) > 0.000001) {
    return [{ kind: 'paragraph', text: neutral }];
  }

  const equalCount = p % s === 0 ? p / s : null;
  const cheaperFrom = Math.floor(p / s) + 1;
  const equalityInRange = equalCount !== null && equalCount >= 1 && equalCount <= 16;
  const cheaperInRange = cheaperFrom >= 1 && cheaperFrom <= 16 && cheaperFrom * s > p;
  const sentences = [
    ...(equalityInRange ? [`Para ${equalCount} passageiros, o Sprinter privativo custa o mesmo que o shuttle compartilhado.`] : []),
    ...(cheaperInRange ? [`A partir de ${cheaperFrom} passageiros, o Sprinter privativo custa menos do que o total de ${cheaperFrom} passagens do shuttle compartilhado.`] : []),
  ];

  return [
    ...(sentences.length ? [{ kind: 'paragraph' as const, text: `**${sentences.join(' ')}**` }] : []),
    { kind: 'paragraph', text: cheaperInRange
      ? 'Dependendo da quantidade de passageiros e das tarifas vigentes, reservar um Sprinter privativo pode custar menos do que comprar assentos individuais no shuttle compartilhado.'
      : 'Os valores devem ser comparados conforme a quantidade de passageiros e as tarifas vigentes.' },
    { kind: 'paragraph', text: neutral },
  ];
}
const asrGroupComparisonPtBrBlocks = buildAsrGroupComparisonPtBr();

const rawPtPages: PtSeoPage[] = [
  {
    "slug": "cappadocia-shuttle-transfer",
    "title": "Transfer Compartilhado na Capadócia | Kayseri e Nevşehir",
    "description": "Reserve seu transfer compartilhado na Capadócia pelos aeroportos de Kayseri (ASR) e Nevşehir (NAV). Veja como funcionam a busca no aeroporto, os atrasos de voo e a confirmação pelo WhatsApp.",
    "eyebrow": "Transfer compartilhado do aeroporto",
    "h1": "Shuttle Compartilhado na Capadócia",
    "lead": "Viaje entre os aeroportos de Kayseri (ASR) e Nevşehir (NAV) e sua hospedagem na Capadócia com um transfer compartilhado reservado com antecedência.",
    "introParagraphs": [
      "Nosso serviço conecta os dois aeroportos às principais regiões de hospedagem da Capadócia: Göreme, Ürgüp, Uçhisar, Avanos, Çavuşin e Ortahisar. Você pode reservar o transfer do aeroporto para o hotel, o trajeto de volta ao aeroporto ou a ida e volta.",
      "O transfer compartilhado é cobrado por passageiro e pode ser uma opção prática para quem viaja sozinho, em casal ou em um grupo pequeno. O veículo também pode transportar outros passageiros com reservas confirmadas e fazer paradas em diferentes hotéis.",
      "Selecione o aeroporto, o sentido da viagem e o número de passageiros no formulário para consultar o valor correspondente e enviar sua solicitação de reserva."
    ],
    "sections": [
      {
        "heading": "Como funciona o transfer compartilhado?",
        "paragraphs": [
          "O shuttle compartilhado é um serviço de transporte reservado com antecedência para viagens entre os aeroportos e as áreas de hospedagem atendidas na Capadócia.",
          "Diferentemente de um transfer privativo, o veículo não fica exclusivo para a sua reserva. Dependendo dos passageiros confirmados para o serviço, pode ser necessário aguardar outras chegadas ou fazer paradas para embarque e desembarque em diferentes hotéis.",
          "Organizamos o transfer com base nas informações do voo, dos passageiros e da hospedagem. A duração total pode variar conforme o aeroporto, a localização do hotel, as condições da estrada e as paradas previstas.",
          "Por isso, o shuttle compartilhado não funciona como um carro exclusivo que sai em um horário escolhido individualmente por cada passageiro.",
          "Se você procura uma opção de transporte reservada com antecedência e não se importa em dividir o veículo com outras pessoas, o transfer compartilhado pode atender bem à sua viagem."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "O shuttle compartilhado é um serviço de transporte reservado com antecedência para viagens entre os aeroportos e as áreas de hospedagem atendidas na Capadócia."
          },
          {
            "kind": "paragraph",
            "text": "Diferentemente de um transfer privativo, o veículo não fica exclusivo para a sua reserva. Dependendo dos passageiros confirmados para o serviço, pode ser necessário aguardar outras chegadas ou fazer paradas para embarque e desembarque em diferentes hotéis."
          },
          {
            "kind": "paragraph",
            "text": "Organizamos o transfer com base nas informações do voo, dos passageiros e da hospedagem. A duração total pode variar conforme o aeroporto, a localização do hotel, as condições da estrada e as paradas previstas."
          },
          {
            "kind": "paragraph",
            "text": "Por isso, o shuttle compartilhado não funciona como um carro exclusivo que sai em um horário escolhido individualmente por cada passageiro."
          },
          {
            "kind": "paragraph",
            "text": "Se você procura uma opção de transporte reservada com antecedência e não se importa em dividir o veículo com outras pessoas, o transfer compartilhado pode atender bem à sua viagem."
          }
        ]
      },
      {
        "heading": "Transfer dos aeroportos de Kayseri e Nevşehir",
        "paragraphs": [
          "Antes de reservar, confira o código do aeroporto que aparece na sua passagem. Kayseri (ASR) e Nevşehir (NAV) são aeroportos diferentes, e seu transfer precisa corresponder ao local de chegada ou partida do seu voo.",
          "O Aeroporto de Kayseri atende passageiros que seguem para Göreme, Ürgüp, Uçhisar, Avanos, Çavuşin e Ortahisar.",
          "Você pode solicitar o transfer compartilhado do aeroporto para uma hospedagem dentro da área atendida ou reservar o trajeto de volta ao aeroporto.",
          "Para consultar informações específicas da rota, distâncias por estrada, tempos aproximados e orientações de reserva, acesse nossa página de [[shuttle do Aeroporto de Kayseri|kayseri-airport-shuttle]].",
          "O Aeroporto de Nevşehir Kapadokya também oferece transfer compartilhado para as principais regiões de hospedagem da Capadócia.",
          "Para algumas localidades centrais, a viagem por estrada a partir de NAV pode ser mais curta do que a partir de Kayseri. No entanto, a escolha do aeroporto no formulário deve sempre corresponder à sua passagem aérea.",
          "Confira as rotas e os tempos aproximados na página de [[shuttle do Aeroporto de Nevşehir|nevsehir-airport-shuttle]].",
          "O serviço compartilhado regular atende hospedagens nas seguintes localidades:",
          "• Göreme",
          "• Ürgüp",
          "• Uçhisar",
          "• Avanos",
          "• Çavuşin",
          "• Ortahisar",
          "Informe o nome completo do hotel ao fazer sua reserva. Mesmo que a hospedagem esteja em uma dessas localidades, o ponto exato de embarque ou desembarque depende das condições de acesso para o veículo.",
          "Para verificar a distância e a duração aproximada de um trajeto específico, consulte a página correspondente ao seu aeroporto e à região do hotel."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Antes de reservar, confira o código do aeroporto que aparece na sua passagem. Kayseri (ASR) e Nevşehir (NAV) são aeroportos diferentes, e seu transfer precisa corresponder ao local de chegada ou partida do seu voo."
          },
          {
            "kind": "subheading",
            "text": "Aeroporto de Kayseri (ASR)"
          },
          {
            "kind": "paragraph",
            "text": "O Aeroporto de Kayseri atende passageiros que seguem para Göreme, Ürgüp, Uçhisar, Avanos, Çavuşin e Ortahisar."
          },
          {
            "kind": "paragraph",
            "text": "Você pode solicitar o transfer compartilhado do aeroporto para uma hospedagem dentro da área atendida ou reservar o trajeto de volta ao aeroporto."
          },
          {
            "kind": "paragraph",
            "text": "Para consultar informações específicas da rota, distâncias por estrada, tempos aproximados e orientações de reserva, acesse nossa página de [[shuttle do Aeroporto de Kayseri|kayseri-airport-shuttle]]."
          },
          {
            "kind": "subheading",
            "text": "Aeroporto de Nevşehir (NAV)"
          },
          {
            "kind": "paragraph",
            "text": "O Aeroporto de Nevşehir Kapadokya também oferece transfer compartilhado para as principais regiões de hospedagem da Capadócia."
          },
          {
            "kind": "paragraph",
            "text": "Para algumas localidades centrais, a viagem por estrada a partir de NAV pode ser mais curta do que a partir de Kayseri. No entanto, a escolha do aeroporto no formulário deve sempre corresponder à sua passagem aérea."
          },
          {
            "kind": "paragraph",
            "text": "Confira as rotas e os tempos aproximados na página de [[shuttle do Aeroporto de Nevşehir|nevsehir-airport-shuttle]]."
          },
          {
            "kind": "subheading",
            "text": "Quais regiões são atendidas?"
          },
          {
            "kind": "paragraph",
            "text": "O serviço compartilhado regular atende hospedagens nas seguintes localidades:"
          },
          {
            "kind": "paragraph",
            "text": "• Göreme"
          },
          {
            "kind": "paragraph",
            "text": "• Ürgüp"
          },
          {
            "kind": "paragraph",
            "text": "• Uçhisar"
          },
          {
            "kind": "paragraph",
            "text": "• Avanos"
          },
          {
            "kind": "paragraph",
            "text": "• Çavuşin"
          },
          {
            "kind": "paragraph",
            "text": "• Ortahisar"
          },
          {
            "kind": "paragraph",
            "text": "Informe o nome completo do hotel ao fazer sua reserva. Mesmo que a hospedagem esteja em uma dessas localidades, o ponto exato de embarque ou desembarque depende das condições de acesso para o veículo."
          },
          {
            "kind": "paragraph",
            "text": "Para verificar a distância e a duração aproximada de um trajeto específico, consulte a página correspondente ao seu aeroporto e à região do hotel."
          }
        ]
      },
      {
        "heading": "Recepção no aeroporto e atrasos de voo",
        "paragraphs": [
          "Depois de desembarcar no Aeroporto de Kayseri ou de Nevşehir, retire sua bagagem e siga até a saída do terminal.",
          "Um motorista ou representante estará na saída com uma placa contendo o nome do passageiro informado na reserva.",
          "Confira também as informações recebidas na confirmação pelo WhatsApp. Se tiver dificuldade para encontrar a pessoa responsável pela recepção, consulte as orientações enviadas e entre em contato pelo WhatsApp.",
          "Após o encontro, o transporte seguirá conforme a organização do serviço compartilhado. Dependendo das reservas confirmadas, pode haver outros passageiros e paradas em hotéis ao longo do percurso.",
          "Acompanhamos o seu voo de chegada e ajustamos a organização da busca no aeroporto de acordo com o horário atualizado de aterrissagem.",
          "**Não cobramos taxa adicional de espera por atraso do voo de chegada.**",
          "Como o serviço é compartilhado, o tempo de espera e a saída do veículo também podem depender das demais reservas confirmadas.",
          "Se a companhia aérea alterar o número do seu voo, transferir você para outro voo ou cancelar o voo original, envie os novos dados pelo WhatsApp assim que possível.",
          "Será necessário verificar a disponibilidade para o novo voo e confirmar os detalhes do transfer novamente. Uma mudança de voo não garante automaticamente a mesma reserva para outra chegada.",
          "A regra de espera por atraso descrita aqui se aplica à recepção no aeroporto. A busca no hotel para o voo de partida segue uma organização diferente."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Onde encontrar o motorista na chegada?"
          },
          {
            "kind": "paragraph",
            "text": "Depois de desembarcar no Aeroporto de Kayseri ou de Nevşehir, retire sua bagagem e siga até a saída do terminal."
          },
          {
            "kind": "paragraph",
            "text": "Um motorista ou representante estará na saída com uma placa contendo o nome do passageiro informado na reserva."
          },
          {
            "kind": "paragraph",
            "text": "Confira também as informações recebidas na confirmação pelo WhatsApp. Se tiver dificuldade para encontrar a pessoa responsável pela recepção, consulte as orientações enviadas e entre em contato pelo WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Após o encontro, o transporte seguirá conforme a organização do serviço compartilhado. Dependendo das reservas confirmadas, pode haver outros passageiros e paradas em hotéis ao longo do percurso."
          },
          {
            "kind": "subheading",
            "text": "E se o voo de chegada atrasar?"
          },
          {
            "kind": "paragraph",
            "text": "Acompanhamos o seu voo de chegada e ajustamos a organização da busca no aeroporto de acordo com o horário atualizado de aterrissagem."
          },
          {
            "kind": "paragraph",
            "text": "**Não cobramos taxa adicional de espera por atraso do voo de chegada.**"
          },
          {
            "kind": "paragraph",
            "text": "Como o serviço é compartilhado, o tempo de espera e a saída do veículo também podem depender das demais reservas confirmadas."
          },
          {
            "kind": "paragraph",
            "text": "Se a companhia aérea alterar o número do seu voo, transferir você para outro voo ou cancelar o voo original, envie os novos dados pelo WhatsApp assim que possível."
          },
          {
            "kind": "paragraph",
            "text": "Será necessário verificar a disponibilidade para o novo voo e confirmar os detalhes do transfer novamente. Uma mudança de voo não garante automaticamente a mesma reserva para outra chegada."
          },
          {
            "kind": "paragraph",
            "text": "A regra de espera por atraso descrita aqui se aplica à recepção no aeroporto. A busca no hotel para o voo de partida segue uma organização diferente."
          }
        ]
      },
      {
        "heading": "Transfer de volta do hotel ao aeroporto",
        "paragraphs": [
          "Além da chegada, você também pode reservar o trajeto da sua hospedagem na Capadócia até o Aeroporto de Kayseri (ASR) ou de Nevşehir (NAV).",
          "No formulário, escolha a opção correspondente à sua viagem:",
          "• **Aeroporto → Hotel:** transfer de chegada à Capadócia.",
          "• **Hotel → Aeroporto:** transfer de saída para pegar seu voo.",
          "• **Ida e volta:** reserva dos dois trajetos.",
          "Para o transfer de volta ao aeroporto, definimos o horário de busca com base nos dados do seu voo de partida e na organização do shuttle compartilhado.",
          "**O horário de busca será informado separadamente.** Um horário solicitado por você não significa que ele já esteja confirmado.",
          "O veículo pode passar por outros hotéis para buscar passageiros com reservas confirmadas antes de seguir ao aeroporto.",
          "Ao reservar, informe corretamente a data, o número do voo de partida e o nome completo da hospedagem.",
          "Se você preferir um veículo exclusivo, sem paradas relacionadas a outros passageiros, considere nosso [[transfer privativo|private-airport-transfer-cappadocia]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Além da chegada, você também pode reservar o trajeto da sua hospedagem na Capadócia até o Aeroporto de Kayseri (ASR) ou de Nevşehir (NAV)."
          },
          {
            "kind": "paragraph",
            "text": "No formulário, escolha a opção correspondente à sua viagem:"
          },
          {
            "kind": "paragraph",
            "text": "• **Aeroporto → Hotel:** transfer de chegada à Capadócia."
          },
          {
            "kind": "paragraph",
            "text": "• **Hotel → Aeroporto:** transfer de saída para pegar seu voo."
          },
          {
            "kind": "paragraph",
            "text": "• **Ida e volta:** reserva dos dois trajetos."
          },
          {
            "kind": "subheading",
            "text": "Como é definido o horário de busca no hotel?"
          },
          {
            "kind": "paragraph",
            "text": "Para o transfer de volta ao aeroporto, definimos o horário de busca com base nos dados do seu voo de partida e na organização do shuttle compartilhado."
          },
          {
            "kind": "paragraph",
            "text": "**O horário de busca será informado separadamente.** Um horário solicitado por você não significa que ele já esteja confirmado."
          },
          {
            "kind": "paragraph",
            "text": "O veículo pode passar por outros hotéis para buscar passageiros com reservas confirmadas antes de seguir ao aeroporto."
          },
          {
            "kind": "paragraph",
            "text": "Ao reservar, informe corretamente a data, o número do voo de partida e o nome completo da hospedagem."
          },
          {
            "kind": "paragraph",
            "text": "Se você preferir um veículo exclusivo, sem paradas relacionadas a outros passageiros, considere nosso [[transfer privativo|private-airport-transfer-cappadocia]]."
          }
        ]
      },
      {
        "heading": "Transfer compartilhado ou privativo?",
        "paragraphs": [
          "Os dois serviços permitem reservar transporte entre os aeroportos e as áreas de hospedagem atendidas, mas funcionam de maneiras diferentes.",
          "O transfer compartilhado pode ser uma boa opção se você:",
          "• Viaja sozinho, em casal ou em um grupo pequeno.",
          "• Prefere pagar por passageiro em vez de reservar um veículo inteiro.",
          "• Não se importa em dividir o transporte com outras pessoas.",
          "• Aceita possíveis períodos de espera e paradas adicionais em hotéis.",
          "O transfer privativo pode ser mais adequado se você:",
          "• Prefere um veículo reservado exclusivamente para o seu grupo.",
          "• Viaja em família ou com mais pessoas.",
          "• Quer um trajeto mais direto, sem paradas para passageiros de outras reservas.",
          "• Precisa conversar sobre condições específicas de busca relacionadas ao seu voo.",
          "Entre as opções de veículos privativos estão o Mercedes Vito, com capacidade para até 5 passageiros, e o Mercedes Sprinter, com capacidade para até 16 passageiros.",
          "**O transfer compartilhado é cobrado por pessoa, enquanto o privativo é cobrado por veículo.**",
          "Para decidir, compare a quantidade de passageiros, o valor total apresentado na reserva e o tipo de viagem que você prefere.",
          "[[Comparar transfer compartilhado e privativo|cappadocia-shared-shuttle-vs-private-transfer]]"
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Os dois serviços permitem reservar transporte entre os aeroportos e as áreas de hospedagem atendidas, mas funcionam de maneiras diferentes."
          },
          {
            "kind": "subheading",
            "text": "Quando escolher o transfer compartilhado?"
          },
          {
            "kind": "paragraph",
            "text": "O transfer compartilhado pode ser uma boa opção se você:"
          },
          {
            "kind": "paragraph",
            "text": "• Viaja sozinho, em casal ou em um grupo pequeno."
          },
          {
            "kind": "paragraph",
            "text": "• Prefere pagar por passageiro em vez de reservar um veículo inteiro."
          },
          {
            "kind": "paragraph",
            "text": "• Não se importa em dividir o transporte com outras pessoas."
          },
          {
            "kind": "paragraph",
            "text": "• Aceita possíveis períodos de espera e paradas adicionais em hotéis."
          },
          {
            "kind": "subheading",
            "text": "Quando escolher o transfer privativo?"
          },
          {
            "kind": "paragraph",
            "text": "O transfer privativo pode ser mais adequado se você:"
          },
          {
            "kind": "paragraph",
            "text": "• Prefere um veículo reservado exclusivamente para o seu grupo."
          },
          {
            "kind": "paragraph",
            "text": "• Viaja em família ou com mais pessoas."
          },
          {
            "kind": "paragraph",
            "text": "• Quer um trajeto mais direto, sem paradas para passageiros de outras reservas."
          },
          {
            "kind": "paragraph",
            "text": "• Precisa conversar sobre condições específicas de busca relacionadas ao seu voo."
          },
          {
            "kind": "paragraph",
            "text": "Entre as opções de veículos privativos estão o Mercedes Vito, com capacidade para até 5 passageiros, e o Mercedes Sprinter, com capacidade para até 16 passageiros."
          },
          {
            "kind": "paragraph",
            "text": "**O transfer compartilhado é cobrado por pessoa, enquanto o privativo é cobrado por veículo.**"
          },
          {
            "kind": "paragraph",
            "text": "Para decidir, compare a quantidade de passageiros, o valor total apresentado na reserva e o tipo de viagem que você prefere."
          },
          {
            "kind": "paragraph",
            "text": "[[Comparar transfer compartilhado e privativo|cappadocia-shared-shuttle-vs-private-transfer]]"
          }
        ]
      },
      {
        "heading": "Acesso aos hotéis e pontos de encontro",
        "paragraphs": [
          "A Capadócia tem muitos hotéis em cavernas, hospedagens em encostas e ruas históricas onde veículos de transfer nem sempre conseguem chegar diretamente à entrada.",
          "Quando o acesso permite, a busca ou o desembarque pode ser feito no próprio hotel. Se o veículo não puder entrar na rua, poderá ser combinado um ponto próximo e adequado para embarque ou desembarque.",
          "Informe o nome completo da hospedagem ao reservar, para que a localização correta possa ser verificada.",
          "**Escreva o nome do hotel com letras latinas, como aparece na reserva da hospedagem. Evite informar apenas o endereço.**",
          "Se você estiver hospedado em um Airbnb ou apartamento particular, siga as orientações do formulário e indique um hotel próximo que possa servir como ponto de encontro. Não realizamos busca ou desembarque diretamente em endereços particulares de Airbnb."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A Capadócia tem muitos hotéis em cavernas, hospedagens em encostas e ruas históricas onde veículos de transfer nem sempre conseguem chegar diretamente à entrada."
          },
          {
            "kind": "paragraph",
            "text": "Quando o acesso permite, a busca ou o desembarque pode ser feito no próprio hotel. Se o veículo não puder entrar na rua, poderá ser combinado um ponto próximo e adequado para embarque ou desembarque."
          },
          {
            "kind": "paragraph",
            "text": "Informe o nome completo da hospedagem ao reservar, para que a localização correta possa ser verificada."
          },
          {
            "kind": "paragraph",
            "text": "**Escreva o nome do hotel com letras latinas, como aparece na reserva da hospedagem. Evite informar apenas o endereço.**"
          },
          {
            "kind": "paragraph",
            "text": "Se você estiver hospedado em um Airbnb ou apartamento particular, siga as orientações do formulário e indique um hotel próximo que possa servir como ponto de encontro. Não realizamos busca ou desembarque diretamente em endereços particulares de Airbnb."
          }
        ]
      },
      {
        "heading": "Como reservar e confirmar seu transfer",
        "paragraphs": [
          "Para solicitar um transfer compartilhado na Capadócia:",
          "1. Selecione o serviço de shuttle compartilhado e escolha o Aeroporto de Kayseri (ASR) ou o de Nevşehir (NAV).",
          "2. Indique se precisa de transfer do aeroporto para o hotel, do hotel para o aeroporto ou de ida e volta.",
          "3. Informe a data da viagem, o número do voo, os dados dos passageiros e o nome completo da hospedagem.",
          "4. Confira o valor total apresentado no formulário e envie sua solicitação.",
          "5. Aguarde a conferência dos dados e receba a confirmação da reserva e as orientações de transfer pelo WhatsApp.",
          "**Importante:** O envio do formulário é apenas uma solicitação de reserva. O serviço não fica confirmado automaticamente. Sua reserva só é confirmada depois que nossa equipe analisa os dados e você recebe a mensagem de confirmação pelo WhatsApp.",
          "Certifique-se de informar um número de WhatsApp correto e ativo para receber as orientações da viagem.",
          "O pagamento é feito **em dinheiro ao motorista**. Aceitamos:",
          "• Euro (EUR)",
          "• Dólar americano (USD)",
          "• Lira turca (TRY)",
          "• Libra esterlina (GBP)",
          "Não aceitamos cartões de crédito ou débito nem pagamentos online.",
          "No shuttle compartilhado, o valor é calculado por passageiro. No transfer privativo, o preço é por veículo. O formulário apresenta o total correspondente ao serviço e ao trajeto selecionados.",
          "Para consultar e comparar os valores atuais, acesse nossa página de [[preços de transfer do aeroporto|airport-transfer-prices]].",
          "Selecione o aeroporto, o sentido da viagem, a quantidade de passageiros e a hospedagem no formulário.",
          "Você pode solicitar um transfer só de ida ou incluir o trajeto de volta. Confira o valor total e os dados do voo antes de enviar a solicitação."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Para solicitar um transfer compartilhado na Capadócia:"
          },
          {
            "kind": "paragraph",
            "text": "1. Selecione o serviço de shuttle compartilhado e escolha o Aeroporto de Kayseri (ASR) ou o de Nevşehir (NAV)."
          },
          {
            "kind": "paragraph",
            "text": "2. Indique se precisa de transfer do aeroporto para o hotel, do hotel para o aeroporto ou de ida e volta."
          },
          {
            "kind": "paragraph",
            "text": "3. Informe a data da viagem, o número do voo, os dados dos passageiros e o nome completo da hospedagem."
          },
          {
            "kind": "paragraph",
            "text": "4. Confira o valor total apresentado no formulário e envie sua solicitação."
          },
          {
            "kind": "paragraph",
            "text": "5. Aguarde a conferência dos dados e receba a confirmação da reserva e as orientações de transfer pelo WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "**Importante:** O envio do formulário é apenas uma solicitação de reserva. O serviço não fica confirmado automaticamente. Sua reserva só é confirmada depois que nossa equipe analisa os dados e você recebe a mensagem de confirmação pelo WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Certifique-se de informar um número de WhatsApp correto e ativo para receber as orientações da viagem."
          },
          {
            "kind": "subheading",
            "text": "Como funciona o pagamento?"
          },
          {
            "kind": "paragraph",
            "text": "O pagamento é feito **em dinheiro ao motorista**. Aceitamos:"
          },
          {
            "kind": "paragraph",
            "text": "• Euro (EUR)"
          },
          {
            "kind": "paragraph",
            "text": "• Dólar americano (USD)"
          },
          {
            "kind": "paragraph",
            "text": "• Lira turca (TRY)"
          },
          {
            "kind": "paragraph",
            "text": "• Libra esterlina (GBP)"
          },
          {
            "kind": "paragraph",
            "text": "Não aceitamos cartões de crédito ou débito nem pagamentos online."
          },
          {
            "kind": "paragraph",
            "text": "No shuttle compartilhado, o valor é calculado por passageiro. No transfer privativo, o preço é por veículo. O formulário apresenta o total correspondente ao serviço e ao trajeto selecionados."
          },
          {
            "kind": "paragraph",
            "text": "Para consultar e comparar os valores atuais, acesse nossa página de [[preços de transfer do aeroporto|airport-transfer-prices]]."
          },
          {
            "kind": "paragraph",
            "text": "Selecione o aeroporto, o sentido da viagem, a quantidade de passageiros e a hospedagem no formulário."
          },
          {
            "kind": "paragraph",
            "text": "Você pode solicitar um transfer só de ida ou incluir o trajeto de volta. Confira o valor total e os dados do voo antes de enviar a solicitação."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto custa o transfer compartilhado na Capadócia?",
        "a": "O valor é calculado por passageiro e por trecho. Consulte os preços atuais para os aeroportos de Kayseri e Nevşehir no formulário de reserva ou na página de preços. Se você reservar ida e volta, o total incluirá os dois trajetos."
      },
      {
        "q": "O que acontece se meu voo de chegada atrasar?",
        "a": "Acompanhamos o voo informado e ajustamos a organização da recepção conforme o novo horário de chegada. Não cobramos taxa extra de espera por atraso do voo de chegada. Se você for transferido para outro voo, envie os novos dados pelo WhatsApp para verificarmos e confirmarmos a disponibilidade."
      },
      {
        "q": "Onde encontro o motorista no aeroporto?",
        "a": "Depois de retirar a bagagem, siga até a saída do terminal. Um motorista ou representante estará com uma placa contendo o nome do passageiro informado na reserva. Confira também as orientações recebidas pelo WhatsApp."
      },
      {
        "q": "Minha reserva fica confirmada quando envio o formulário?",
        "a": "Não. O formulário serve para enviar uma solicitação. A reserva só fica confirmada quando nossa equipe confere os dados e envia a mensagem de confirmação pelo WhatsApp."
      },
      {
        "q": "Posso escolher o horário de busca no hotel para voltar ao aeroporto?",
        "a": "O horário de busca para um transfer compartilhado de saída é definido de acordo com o seu voo e com a organização do serviço. Ele será informado separadamente. Um horário solicitado por você não é automaticamente garantido."
      }
    ],
    "related": [
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-to-nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "private-airport-transfer-cappadocia",
      "airport-transfer-prices"
    ],
    "relatedDescriptions": {
      "kayseri-airport-shuttle": "Rotas de Kayseri, duração aproximada e reserva",
      "nevsehir-airport-shuttle": "Rotas de Nevşehir e informações do transfer",
      "cappadocia-to-kayseri-airport-shuttle": "Transfer do hotel ao Aeroporto de Kayseri",
      "cappadocia-to-nevsehir-airport-shuttle": "Transfer do hotel ao Aeroporto de Nevşehir",
      "cappadocia-shared-shuttle-vs-private-transfer": "Compare transfer compartilhado e privativo",
      "private-airport-transfer-cappadocia": "Veículos, capacidade e reserva",
      "airport-transfer-prices": "Consulte os preços atuais"
    },
    "twitterTitle": "Transfer Compartilhado na Capadócia | Kayseri e Nevşehir",
    "twitterDescription": "Reserve seu transfer compartilhado na Capadócia pelos aeroportos de Kayseri (ASR) e Nevşehir (NAV). Veja como funcionam a busca no aeroporto, os atrasos de voo e a confirmação pelo WhatsApp."
  },
  {
    "slug": "cappadocia-airport-transfer",
    "title": "Transfer do Aeroporto para a Capadócia | Kayseri e Nevsehir",
    "description": "Transfer entre os aeroportos de Kayseri (ASR) ou Nevsehir (NAV) e hotéis na Capadócia. Compare shuttle compartilhado e transfer privativo e saiba como reservar.",
    "eyebrow": "Transfer entre aeroportos e hotéis",
    "h1": "Transfer do Aeroporto para a Capadócia",
    "lead": "Organize seu transfer entre os aeroportos de Kayseri (ASR) ou Nevsehir (NAV) e sua hospedagem na Capadócia. Você pode escolher um shuttle compartilhado ou um transfer privativo, reservar a chegada ao hotel, a volta ao aeroporto ou os dois trajetos. Confira as opções de serviço e encontre a rota correspondente à cidade onde vai ficar.",
    "sections": [
      {
        "heading": "Escolha primeiro o aeroporto",
        "paragraphs": [
          "A Capadócia é atendida por dois aeroportos principais: **Aeroporto de Kayseri (ASR)** e **Aeroporto de Nevsehir Kapadokya (NAV)**.",
          "Ambos oferecem acesso às principais regiões de hospedagem, como Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar.",
          "O aeroporto de Nevsehir fica mais perto, por estrada, de muitas localidades da região central da Capadócia. Já Kayseri pode ter opções de voo mais convenientes para seu roteiro.",
          "**Antes de solicitar o transfer, confira o código do aeroporto na passagem aérea.** ASR e NAV são aeroportos diferentes. A reserva deve corresponder ao aeroporto em que seu voo realmente chega ou de onde parte.",
          "Se já comprou a passagem, consulte as páginas de [[shuttle do Aeroporto de Kayseri|kayseri-airport-shuttle]] e [[shuttle do Aeroporto de Nevsehir|nevsehir-airport-shuttle]] para conhecer as opções de cada aeroporto.",
          "Se ainda está escolhendo os voos, veja os guias [[Qual é o aeroporto mais próximo da Capadócia?|nearest-airport-to-cappadocia]] e [[Kayseri ou Nevsehir: qual aeroporto escolher?|kayseri-or-nevsehir-airport-for-cappadocia]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A Capadócia é atendida por dois aeroportos principais: **Aeroporto de Kayseri (ASR)** e **Aeroporto de Nevsehir Kapadokya (NAV)**."
          },
          {
            "kind": "paragraph",
            "text": "Ambos oferecem acesso às principais regiões de hospedagem, como Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar."
          },
          {
            "kind": "paragraph",
            "text": "O aeroporto de Nevsehir fica mais perto, por estrada, de muitas localidades da região central da Capadócia. Já Kayseri pode ter opções de voo mais convenientes para seu roteiro."
          },
          {
            "kind": "paragraph",
            "text": "**Antes de solicitar o transfer, confira o código do aeroporto na passagem aérea.** ASR e NAV são aeroportos diferentes. A reserva deve corresponder ao aeroporto em que seu voo realmente chega ou de onde parte."
          },
          {
            "kind": "paragraph",
            "text": "Se já comprou a passagem, consulte as páginas de [[shuttle do Aeroporto de Kayseri|kayseri-airport-shuttle]] e [[shuttle do Aeroporto de Nevsehir|nevsehir-airport-shuttle]] para conhecer as opções de cada aeroporto."
          },
          {
            "kind": "paragraph",
            "text": "Se ainda está escolhendo os voos, veja os guias [[Qual é o aeroporto mais próximo da Capadócia?|nearest-airport-to-cappadocia]] e [[Kayseri ou Nevsehir: qual aeroporto escolher?|kayseri-or-nevsehir-airport-for-cappadocia]]."
          }
        ]
      },
      {
        "heading": "Shuttle compartilhado ou transfer privativo",
        "paragraphs": [
          "Você pode reservar duas modalidades de transfer, dependendo da quantidade de passageiros, do orçamento e da forma como prefere viajar.",
          "O **shuttle compartilhado** é reservado com antecedência e cobrado por pessoa e por trecho.",
          "É uma alternativa para quem viaja sozinho, em casal ou em grupos pequenos e não se importa em dividir o veículo com outros passageiros que também tenham reservas confirmadas.",
          "Conforme as reservas do dia, pode ser necessário aguardar outros passageiros que estejam chegando ao aeroporto. Durante o percurso, o veículo também pode fazer paradas em diferentes hotéis.",
          "Por isso, o tempo total da viagem pode ser maior do que o tempo de deslocamento direto entre o aeroporto e a hospedagem.",
          "Para entender melhor como funcionam os embarques de outros passageiros, as possíveis esperas e as paradas em hotéis, consulte nossa página sobre o [[shuttle compartilhado na Capadócia|cappadocia-shuttle-transfer]].",
          "No **transfer privativo**, o veículo é reservado exclusivamente para os passageiros da sua reserva.",
          "Não são realizadas paradas adicionais para buscar ou deixar passageiros de outras reservas. É uma alternativa que vale a pena comparar para famílias, grupos e pessoas que preferem um trajeto mais direto.",
          "As opções de veículo incluem:",
          "**Mercedes Vito:** até 5 passageiros · **Mercedes Sprinter:** até 16 passageiros",
          "Diferentemente do shuttle compartilhado, o transfer privativo é cobrado por veículo, e não por pessoa. O valor aplicável depende do aeroporto e do veículo escolhido.",
          "Você pode consultar nossa comparação entre [[shuttle compartilhado e transfer privativo|cappadocia-shared-shuttle-vs-private-transfer]] ou conhecer os detalhes do [[transfer privativo na Capadócia|private-airport-transfer-cappadocia]].",
          "Se você viaja sozinho ou em casal, compare o total das passagens do shuttle com o valor do veículo privativo.",
          "Para grupos de três a cinco pessoas, pode valer a pena comparar o preço de um Vito com o custo total dos assentos no shuttle.",
          "Em grupos maiores, um Sprinter pode oferecer um custo por pessoa competitivo, mantendo todos no mesmo veículo, desde que a capacidade seja respeitada.",
          "**Um veículo privativo maior não é necessariamente a opção mais econômica para todos os grupos.** A comparação depende do número de passageiros, do aeroporto e dos valores apresentados para cada serviço.",
          "Confira o preço total correspondente no formulário antes de enviar sua solicitação."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Você pode reservar duas modalidades de transfer, dependendo da quantidade de passageiros, do orçamento e da forma como prefere viajar."
          },
          {
            "kind": "subheading",
            "text": "Shuttle compartilhado"
          },
          {
            "kind": "paragraph",
            "text": "O **shuttle compartilhado** é reservado com antecedência e cobrado por pessoa e por trecho."
          },
          {
            "kind": "paragraph",
            "text": "É uma alternativa para quem viaja sozinho, em casal ou em grupos pequenos e não se importa em dividir o veículo com outros passageiros que também tenham reservas confirmadas."
          },
          {
            "kind": "paragraph",
            "text": "Conforme as reservas do dia, pode ser necessário aguardar outros passageiros que estejam chegando ao aeroporto. Durante o percurso, o veículo também pode fazer paradas em diferentes hotéis."
          },
          {
            "kind": "paragraph",
            "text": "Por isso, o tempo total da viagem pode ser maior do que o tempo de deslocamento direto entre o aeroporto e a hospedagem."
          },
          {
            "kind": "paragraph",
            "text": "Para entender melhor como funcionam os embarques de outros passageiros, as possíveis esperas e as paradas em hotéis, consulte nossa página sobre o [[shuttle compartilhado na Capadócia|cappadocia-shuttle-transfer]]."
          },
          {
            "kind": "subheading",
            "text": "Transfer privativo"
          },
          {
            "kind": "paragraph",
            "text": "No **transfer privativo**, o veículo é reservado exclusivamente para os passageiros da sua reserva."
          },
          {
            "kind": "paragraph",
            "text": "Não são realizadas paradas adicionais para buscar ou deixar passageiros de outras reservas. É uma alternativa que vale a pena comparar para famílias, grupos e pessoas que preferem um trajeto mais direto."
          },
          {
            "kind": "paragraph",
            "text": "As opções de veículo incluem:"
          },
          {
            "kind": "paragraph",
            "text": "**Mercedes Vito:** até 5 passageiros · **Mercedes Sprinter:** até 16 passageiros"
          },
          {
            "kind": "paragraph",
            "text": "Diferentemente do shuttle compartilhado, o transfer privativo é cobrado por veículo, e não por pessoa. O valor aplicável depende do aeroporto e do veículo escolhido."
          },
          {
            "kind": "paragraph",
            "text": "Você pode consultar nossa comparação entre [[shuttle compartilhado e transfer privativo|cappadocia-shared-shuttle-vs-private-transfer]] ou conhecer os detalhes do [[transfer privativo na Capadócia|private-airport-transfer-cappadocia]]."
          },
          {
            "kind": "subheading",
            "text": "Qual opção vale mais a pena?"
          },
          {
            "kind": "paragraph",
            "text": "Se você viaja sozinho ou em casal, compare o total das passagens do shuttle com o valor do veículo privativo."
          },
          {
            "kind": "paragraph",
            "text": "Para grupos de três a cinco pessoas, pode valer a pena comparar o preço de um Vito com o custo total dos assentos no shuttle."
          },
          {
            "kind": "paragraph",
            "text": "Em grupos maiores, um Sprinter pode oferecer um custo por pessoa competitivo, mantendo todos no mesmo veículo, desde que a capacidade seja respeitada."
          },
          {
            "kind": "paragraph",
            "text": "**Um veículo privativo maior não é necessariamente a opção mais econômica para todos os grupos.** A comparação depende do número de passageiros, do aeroporto e dos valores apresentados para cada serviço."
          },
          {
            "kind": "paragraph",
            "text": "Confira o preço total correspondente no formulário antes de enviar sua solicitação."
          }
        ]
      },
      {
        "heading": "Chegada ao aeroporto, atrasos de voo e transfer de volta",
        "paragraphs": [
          "Para organizar a recepção no aeroporto, informe o número correto do seu voo de chegada ao solicitar o transfer.",
          "Acompanhamos as informações do voo e usamos o horário atualizado de chegada para organizar a recepção.",
          "Depois de desembarcar, conclua os procedimentos de chegada necessários, retire suas bagagens e siga até a **saída do terminal**.",
          "Um motorista ou representante estará na saída com uma placa mostrando o nome do passageiro informado na reserva.",
          "Tenha em mãos a confirmação recebida pelo WhatsApp. Se tiver dificuldade para encontrar o responsável pela recepção, confira as orientações da mensagem e entre em contato pelo WhatsApp.",
          "Se o voo de chegada atrasar, ajustamos a organização da recepção de acordo com o novo horário previsto de chegada.",
          "**Não cobramos taxa adicional de espera por atraso do voo de chegada.**",
          "No caso do shuttle compartilhado, a saída do veículo também pode depender de outros passageiros com reservas confirmadas.",
          "Se a companhia aérea alterar o número do voo, transferir você para outro voo ou cancelar o voo original, envie os novos dados pelo WhatsApp assim que possível.",
          "Será necessário verificar novamente a disponibilidade e a organização do transfer para o novo voo. A mudança para outro voo não significa que a nova recepção esteja automaticamente confirmada.",
          "Você também pode reservar o transfer do seu hotel na Capadócia para o aeroporto de Kayseri ou Nevsehir.",
          "No shuttle compartilhado, o horário de busca no hotel é definido considerando seu voo de partida e o planejamento das buscas dos demais passageiros confirmados.",
          "**O horário de busca no hotel será informado separadamente.** Um horário solicitado pelo passageiro não é automaticamente garantido.",
          "O shuttle pode passar por outros hotéis para buscar passageiros antes de seguir para o aeroporto. No transfer privativo, não há paradas para passageiros de reservas diferentes.",
          "Para planejar o retorno, consulte [[Capadócia para o Aeroporto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] ou [[Capadócia para o Aeroporto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]].",
          "A disponibilidade para chegadas tarde da noite ou partidas de madrugada precisa ser verificada com base nos dados do voo. Não considere que exista um shuttle compartilhado com saída fixa em todos os horários."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Onde encontrar o motorista ao chegar?"
          },
          {
            "kind": "paragraph",
            "text": "Para organizar a recepção no aeroporto, informe o número correto do seu voo de chegada ao solicitar o transfer."
          },
          {
            "kind": "paragraph",
            "text": "Acompanhamos as informações do voo e usamos o horário atualizado de chegada para organizar a recepção."
          },
          {
            "kind": "paragraph",
            "text": "Depois de desembarcar, conclua os procedimentos de chegada necessários, retire suas bagagens e siga até a **saída do terminal**."
          },
          {
            "kind": "paragraph",
            "text": "Um motorista ou representante estará na saída com uma placa mostrando o nome do passageiro informado na reserva."
          },
          {
            "kind": "paragraph",
            "text": "Tenha em mãos a confirmação recebida pelo WhatsApp. Se tiver dificuldade para encontrar o responsável pela recepção, confira as orientações da mensagem e entre em contato pelo WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "O que acontece se o voo de chegada atrasar?"
          },
          {
            "kind": "paragraph",
            "text": "Se o voo de chegada atrasar, ajustamos a organização da recepção de acordo com o novo horário previsto de chegada."
          },
          {
            "kind": "paragraph",
            "text": "**Não cobramos taxa adicional de espera por atraso do voo de chegada.**"
          },
          {
            "kind": "paragraph",
            "text": "No caso do shuttle compartilhado, a saída do veículo também pode depender de outros passageiros com reservas confirmadas."
          },
          {
            "kind": "paragraph",
            "text": "Se a companhia aérea alterar o número do voo, transferir você para outro voo ou cancelar o voo original, envie os novos dados pelo WhatsApp assim que possível."
          },
          {
            "kind": "paragraph",
            "text": "Será necessário verificar novamente a disponibilidade e a organização do transfer para o novo voo. A mudança para outro voo não significa que a nova recepção esteja automaticamente confirmada."
          },
          {
            "kind": "subheading",
            "text": "Como funciona a volta do hotel ao aeroporto?"
          },
          {
            "kind": "paragraph",
            "text": "Você também pode reservar o transfer do seu hotel na Capadócia para o aeroporto de Kayseri ou Nevsehir."
          },
          {
            "kind": "paragraph",
            "text": "No shuttle compartilhado, o horário de busca no hotel é definido considerando seu voo de partida e o planejamento das buscas dos demais passageiros confirmados."
          },
          {
            "kind": "paragraph",
            "text": "**O horário de busca no hotel será informado separadamente.** Um horário solicitado pelo passageiro não é automaticamente garantido."
          },
          {
            "kind": "paragraph",
            "text": "O shuttle pode passar por outros hotéis para buscar passageiros antes de seguir para o aeroporto. No transfer privativo, não há paradas para passageiros de reservas diferentes."
          },
          {
            "kind": "paragraph",
            "text": "Para planejar o retorno, consulte [[Capadócia para o Aeroporto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] ou [[Capadócia para o Aeroporto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]]."
          },
          {
            "kind": "paragraph",
            "text": "A disponibilidade para chegadas tarde da noite ou partidas de madrugada precisa ser verificada com base nos dados do voo. Não considere que exista um shuttle compartilhado com saída fixa em todos os horários."
          }
        ]
      },
      {
        "heading": "Dados da reserva, acesso ao hotel e confirmação",
        "paragraphs": [
          "Para solicitar seu transfer, selecione no formulário o aeroporto, a modalidade do serviço, a direção do trajeto e a quantidade de passageiros.",
          "Informe os nomes dos passageiros, a data da viagem, o número correto do voo, o nome completo da hospedagem e um contato de WhatsApp ativo.",
          "O serviço atende hotéis localizados nas principais regiões de hospedagem da Capadócia dentro da área de cobertura.",
          "Alguns hotéis-caverna e propriedades em vilarejos históricos ficam em ruas estreitas, onde nem sempre é possível entrar com o veículo de transfer.",
          "Quando o acesso permite, a busca ou o desembarque pode ocorrer diretamente no hotel. Caso o veículo não consiga chegar à entrada, poderá ser combinado um ponto próximo e adequado para a busca ou o desembarque.",
          "Informe o **nome completo do hotel, como aparece na sua reserva**, em vez de preencher apenas o endereço.",
          "Se você estiver hospedado em um Airbnb ou apartamento particular, siga as orientações do formulário para indicar um hotel próximo e adequado como ponto de encontro. Não realizamos buscas nem desembarques diretamente em endereços particulares de Airbnb ou apartamentos.",
          "Para saber mais sobre as condições de acesso às hospedagens em ruas históricas, consulte o guia de [[transfer para hotéis-caverna na Capadócia|cappadocia-cave-hotel-airport-transfer]].",
          "**Enviar o formulário significa fazer uma solicitação de reserva, não receber uma confirmação automática.**",
          "Nossa equipe verifica os dados da viagem e a disponibilidade do serviço.",
          "O transfer fica confirmado somente quando você recebe a mensagem de confirmação da reserva pelo WhatsApp.",
          "Confira se o número de WhatsApp informado está correto e se você consegue receber mensagens sobre o transfer.",
          "O pagamento é feito **em dinheiro ao motorista**.",
          "Aceitamos dinheiro em:",
          "Liras turcas (TRY) · Dólares americanos (USD) · Euros (EUR) · Libras esterlinas (GBP)",
          "Não aceitamos cartões de crédito, cartões de débito nem pagamentos online.",
          "O shuttle compartilhado é cobrado por passageiro, enquanto o transfer privativo é cobrado por veículo.",
          "Consulte o valor total do serviço e trajeto escolhidos no formulário ou na nossa página de [[preços de transfer para os aeroportos|airport-transfer-prices]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Para solicitar seu transfer, selecione no formulário o aeroporto, a modalidade do serviço, a direção do trajeto e a quantidade de passageiros."
          },
          {
            "kind": "paragraph",
            "text": "Informe os nomes dos passageiros, a data da viagem, o número correto do voo, o nome completo da hospedagem e um contato de WhatsApp ativo."
          },
          {
            "kind": "subheading",
            "text": "Busca e desembarque na hospedagem"
          },
          {
            "kind": "paragraph",
            "text": "O serviço atende hotéis localizados nas principais regiões de hospedagem da Capadócia dentro da área de cobertura."
          },
          {
            "kind": "paragraph",
            "text": "Alguns hotéis-caverna e propriedades em vilarejos históricos ficam em ruas estreitas, onde nem sempre é possível entrar com o veículo de transfer."
          },
          {
            "kind": "paragraph",
            "text": "Quando o acesso permite, a busca ou o desembarque pode ocorrer diretamente no hotel. Caso o veículo não consiga chegar à entrada, poderá ser combinado um ponto próximo e adequado para a busca ou o desembarque."
          },
          {
            "kind": "paragraph",
            "text": "Informe o **nome completo do hotel, como aparece na sua reserva**, em vez de preencher apenas o endereço."
          },
          {
            "kind": "paragraph",
            "text": "Se você estiver hospedado em um Airbnb ou apartamento particular, siga as orientações do formulário para indicar um hotel próximo e adequado como ponto de encontro. Não realizamos buscas nem desembarques diretamente em endereços particulares de Airbnb ou apartamentos."
          },
          {
            "kind": "paragraph",
            "text": "Para saber mais sobre as condições de acesso às hospedagens em ruas históricas, consulte o guia de [[transfer para hotéis-caverna na Capadócia|cappadocia-cave-hotel-airport-transfer]]."
          },
          {
            "kind": "subheading",
            "text": "Quando a reserva está confirmada?"
          },
          {
            "kind": "paragraph",
            "text": "**Enviar o formulário significa fazer uma solicitação de reserva, não receber uma confirmação automática.**"
          },
          {
            "kind": "paragraph",
            "text": "Nossa equipe verifica os dados da viagem e a disponibilidade do serviço."
          },
          {
            "kind": "paragraph",
            "text": "O transfer fica confirmado somente quando você recebe a mensagem de confirmação da reserva pelo WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Confira se o número de WhatsApp informado está correto e se você consegue receber mensagens sobre o transfer."
          },
          {
            "kind": "subheading",
            "text": "Formas de pagamento e moedas aceitas"
          },
          {
            "kind": "paragraph",
            "text": "O pagamento é feito **em dinheiro ao motorista**."
          },
          {
            "kind": "paragraph",
            "text": "Aceitamos dinheiro em:"
          },
          {
            "kind": "paragraph",
            "text": "Liras turcas (TRY) · Dólares americanos (USD) · Euros (EUR) · Libras esterlinas (GBP)"
          },
          {
            "kind": "paragraph",
            "text": "Não aceitamos cartões de crédito, cartões de débito nem pagamentos online."
          },
          {
            "kind": "paragraph",
            "text": "O shuttle compartilhado é cobrado por passageiro, enquanto o transfer privativo é cobrado por veículo."
          },
          {
            "kind": "paragraph",
            "text": "Consulte o valor total do serviço e trajeto escolhidos no formulário ou na nossa página de [[preços de transfer para os aeroportos|airport-transfer-prices]]."
          }
        ]
      },
      {
        "heading": "Chegar por um aeroporto e sair pelo outro",
        "paragraphs": [
          "É possível chegar à Capadócia por um aeroporto e sair pelo outro.",
          "Por exemplo, você pode desembarcar em Nevsehir (NAV), ficar hospedado em Goreme e pegar o voo de volta em Kayseri (ASR). O trajeto inverso também pode ser solicitado.",
          "No entanto, usar dois aeroportos diferentes não equivale a reservar uma ida e volta convencional pelo mesmo aeroporto.",
          "**Cada trecho precisa ser verificado separadamente, considerando o aeroporto, o voo, a modalidade de transfer e o preço correspondente.**",
          "Se sua chegada e sua saída forem por aeroportos diferentes, envie pelo WhatsApp as datas, os números dos dois voos e os dados da hospedagem para que cada transfer seja analisado e confirmado.",
          "Não considere que o preço de ida e volta de um único aeroporto cubra automaticamente um itinerário que combine ASR e NAV.",
          "Isso é especialmente importante para viagens com chegada tarde da noite ou voo de retorno muito cedo, pois a disponibilidade do shuttle compartilhado precisa ser verificada para cada trecho."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "É possível chegar à Capadócia por um aeroporto e sair pelo outro."
          },
          {
            "kind": "paragraph",
            "text": "Por exemplo, você pode desembarcar em Nevsehir (NAV), ficar hospedado em Goreme e pegar o voo de volta em Kayseri (ASR). O trajeto inverso também pode ser solicitado."
          },
          {
            "kind": "paragraph",
            "text": "No entanto, usar dois aeroportos diferentes não equivale a reservar uma ida e volta convencional pelo mesmo aeroporto."
          },
          {
            "kind": "paragraph",
            "text": "**Cada trecho precisa ser verificado separadamente, considerando o aeroporto, o voo, a modalidade de transfer e o preço correspondente.**"
          },
          {
            "kind": "paragraph",
            "text": "Se sua chegada e sua saída forem por aeroportos diferentes, envie pelo WhatsApp as datas, os números dos dois voos e os dados da hospedagem para que cada transfer seja analisado e confirmado."
          },
          {
            "kind": "paragraph",
            "text": "Não considere que o preço de ida e volta de um único aeroporto cubra automaticamente um itinerário que combine ASR e NAV."
          },
          {
            "kind": "paragraph",
            "text": "Isso é especialmente importante para viagens com chegada tarde da noite ou voo de retorno muito cedo, pois a disponibilidade do shuttle compartilhado precisa ser verificada para cada trecho."
          }
        ]
      },
      {
        "heading": "Número de passageiros e opções de veículo",
        "paragraphs": [
          "A quantidade de pessoas influencia a escolha do veículo e o custo total do transfer.",
          "O **Mercedes Vito** acomoda até 5 passageiros, enquanto o **Mercedes Sprinter** acomoda até 16.",
          "Como o transfer privativo é cobrado por veículo, o custo por pessoa pode se tornar competitivo quando um grupo maior divide o valor da mesma reserva.",
          "Por exemplo, seis pessoas não podem viajar juntas em um único Vito, pois a capacidade máxima é de cinco passageiros. Nesse caso, é possível comparar o preço de um Sprinter com o custo total de seis assentos no shuttle compartilhado.",
          "Isso não significa que o transfer privativo seja sempre mais barato. Compare os valores reais conforme o aeroporto e o número de viajantes.",
          "A capacidade máxima de passageiros também não garante espaço para qualquer quantidade ou combinação de bagagens volumosas. Se você estiver levando itens grandes ou bagagens fora do comum, informe isso ao solicitar o transfer para que as possibilidades sejam verificadas."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A quantidade de pessoas influencia a escolha do veículo e o custo total do transfer."
          },
          {
            "kind": "paragraph",
            "text": "O **Mercedes Vito** acomoda até 5 passageiros, enquanto o **Mercedes Sprinter** acomoda até 16."
          },
          {
            "kind": "paragraph",
            "text": "Como o transfer privativo é cobrado por veículo, o custo por pessoa pode se tornar competitivo quando um grupo maior divide o valor da mesma reserva."
          },
          {
            "kind": "paragraph",
            "text": "Por exemplo, seis pessoas não podem viajar juntas em um único Vito, pois a capacidade máxima é de cinco passageiros. Nesse caso, é possível comparar o preço de um Sprinter com o custo total de seis assentos no shuttle compartilhado."
          },
          {
            "kind": "paragraph",
            "text": "Isso não significa que o transfer privativo seja sempre mais barato. Compare os valores reais conforme o aeroporto e o número de viajantes."
          },
          {
            "kind": "paragraph",
            "text": "A capacidade máxima de passageiros também não garante espaço para qualquer quantidade ou combinação de bagagens volumosas. Se você estiver levando itens grandes ou bagagens fora do comum, informe isso ao solicitar o transfer para que as possibilidades sejam verificadas."
          }
        ]
      },
      {
        "heading": "Veja as rotas por cidade",
        "paragraphs": [
          "Já sabe em qual cidade fica sua hospedagem? Escolha a rota correspondente ao aeroporto para consultar informações sobre o percurso por estrada e como solicitar o transfer.",
          "Esses links correspondem às rotas dos aeroportos para as principais regiões de hospedagem.",
          "Se você vai sair do hotel em direção ao aeroporto, selecione a direção correspondente no formulário ou consulte a página específica de retorno.",
          "O ponto exato de busca ou desembarque dependerá da localização da hospedagem e das condições de acesso do veículo."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Já sabe em qual cidade fica sua hospedagem? Escolha a rota correspondente ao aeroporto para consultar informações sobre o percurso por estrada e como solicitar o transfer."
          },
          {
            "kind": "paragraph",
            "text": "Esses links correspondem às rotas dos aeroportos para as principais regiões de hospedagem."
          },
          {
            "kind": "paragraph",
            "text": "Se você vai sair do hotel em direção ao aeroporto, selecione a direção correspondente no formulário ou consulte a página específica de retorno."
          },
          {
            "kind": "paragraph",
            "text": "O ponto exato de busca ou desembarque dependerá da localização da hospedagem e das condições de acesso do veículo."
          }
        ],
        "bullets": [
          "**Goreme** — [[de Kayseri|kayseri-airport-to-goreme-shuttle]] · [[de Nevsehir|nevsehir-airport-to-goreme-shuttle]]",
          "**Urgup** — [[de Kayseri|kayseri-airport-to-urgup-shuttle]] · [[de Nevsehir|nevsehir-airport-to-urgup-shuttle]]",
          "**Uchisar** — [[de Kayseri|kayseri-airport-to-uchisar-shuttle]] · [[de Nevsehir|nevsehir-airport-to-uchisar-shuttle]]",
          "**Avanos** — [[de Kayseri|kayseri-airport-to-avanos-shuttle]] · [[de Nevsehir|nevsehir-airport-to-avanos-shuttle]]",
          "**Cavusin** — [[de Kayseri|kayseri-airport-to-cavusin-shuttle]] · [[de Nevsehir|nevsehir-airport-to-cavusin-shuttle]]",
          "**Ortahisar** — [[de Kayseri|kayseri-airport-to-ortahisar-shuttle]] · [[de Nevsehir|nevsehir-airport-to-ortahisar-shuttle]]"
        ]
      }
    ],
    "faq": [
      {
        "q": "Qual aeroporto devo escolher: Kayseri ou Nevsehir?",
        "a": "Escolha o aeroporto que aparece na sua passagem aérea. Kayseri (ASR) e Nevsehir (NAV) são aeroportos diferentes. Nevsehir fica mais perto por estrada de muitas regiões centrais, mas Kayseri pode oferecer horários de voo mais convenientes para seu roteiro."
      },
      {
        "q": "O que acontece se meu voo de chegada atrasar?",
        "a": "Acompanhamos o voo de chegada informado e ajustamos a recepção conforme o horário atualizado. Não há taxa adicional de espera por atraso do voo de chegada. Se você for transferido para outro voo, envie os novos dados pelo WhatsApp para que a disponibilidade seja verificada novamente."
      },
      {
        "q": "Onde encontro o motorista no aeroporto?",
        "a": "Depois de retirar suas bagagens, siga até a saída do terminal. Um motorista ou representante estará lá com uma placa mostrando o nome do passageiro informado na reserva. Confira também as orientações recebidas pelo WhatsApp."
      },
      {
        "q": "Como é definido o horário de busca no hotel?",
        "a": "Para a volta ao aeroporto em shuttle compartilhado, o horário é definido com base no voo de partida e na organização das buscas dos demais passageiros. O horário será informado separadamente. Um horário solicitado por você não fica automaticamente confirmado."
      },
      {
        "q": "Quando minha reserva está confirmada?",
        "a": "O envio do formulário é apenas uma solicitação. A reserva fica confirmada quando nossa equipe verifica os dados e você recebe a mensagem de confirmação pelo WhatsApp."
      },
      {
        "q": "Posso pagar com cartão? Quais moedas são aceitas?",
        "a": "Não aceitamos cartões de crédito ou débito nem pagamentos online. O pagamento é feito em dinheiro ao motorista, em liras turcas (TRY), dólares americanos (USD), euros (EUR) ou libras esterlinas (GBP)."
      }
    ],
    "related": [
      "cappadocia-airport",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "airport-transfer-prices"
    ],
    "relatedDescriptions": {
      "cappadocia-airport": "Guia para escolher o aeroporto e planejar sua chegada à Capadócia.",
      "kayseri-airport-shuttle": "Rotas de Kayseri, duração aproximada e como reservar.",
      "nevsehir-airport-shuttle": "Rotas de Nevsehir e opções de transfer.",
      "airport-transfer-prices": "Confira os preços atuais conforme aeroporto e modalidade."
    },
    "twitterTitle": "Transfer do Aeroporto para a Capadócia | Kayseri e Nevsehir",
    "twitterDescription": "Transfer entre os aeroportos de Kayseri (ASR) ou Nevsehir (NAV) e hotéis na Capadócia. Compare shuttle compartilhado e transfer privativo e saiba como reservar."
  },
  {
    "slug": "private-airport-transfer-cappadocia",
    "title": "Transfer privativo na Capadócia | Vito e Sprinter",
    "description": "Reserve transfer privativo entre os aeroportos de Kayseri (ASR) ou Nevşehir (NAV) e a Capadócia. Mercedes Vito para até 5 pessoas ou Sprinter para até 16.",
    "eyebrow": "Veículo privativo exclusivo",
    "h1": "Transfer privativo de aeroporto na Capadócia",
    "lead": "Reserve um transfer privativo entre o Aeroporto de Kayseri (ASR) ou o Aeroporto de Nevşehir (NAV) e sua hospedagem na Capadócia. Você pode viajar em um Mercedes Vito para até 5 passageiros ou em um Mercedes Sprinter para grupos de até 16 pessoas. O veículo fica reservado exclusivamente para o seu grupo, sem compartilhar a viagem com passageiros de outras reservas. Organize a chegada do aeroporto, o retorno da hospedagem ao aeroporto ou os dois trajetos. O transfer privativo é cobrado por veículo, não por pessoa. O preço varia conforme o aeroporto, o tipo de veículo e o trajeto escolhido. Confira o valor total atualizado no formulário de reserva.",
    "sections": [
      {
        "heading": "Mercedes Vito: até 5 passageiros",
        "paragraphs": [
          "O **Mercedes Vito** é a opção de menor capacidade entre nossos veículos privativos, com limite de 5 passageiros.",
          "É uma alternativa para casais, famílias e pequenos grupos que preferem viajar juntos em um veículo reservado somente para sua própria reserva.",
          "Durante o percurso, não é necessário buscar passageiros de outras reservas nem fazer paradas em outros hotéis para deixá-los.",
          "Você pode solicitar um Vito para chegar à Capadócia pelo Aeroporto de Kayseri ou Nevşehir, sair da sua hospedagem em direção ao aeroporto ou organizar um transfer de ida e volta.",
          "O valor é calculado por veículo e depende do aeroporto escolhido. A capacidade máxima de cinco passageiros não significa que qualquer combinação de pessoas e malas grandes caberá no veículo. Se o grupo levar muita bagagem, informe isso na solicitação."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "O **Mercedes Vito** é a opção de menor capacidade entre nossos veículos privativos, com limite de 5 passageiros."
          },
          {
            "kind": "paragraph",
            "text": "É uma alternativa para casais, famílias e pequenos grupos que preferem viajar juntos em um veículo reservado somente para sua própria reserva."
          },
          {
            "kind": "paragraph",
            "text": "Durante o percurso, não é necessário buscar passageiros de outras reservas nem fazer paradas em outros hotéis para deixá-los."
          },
          {
            "kind": "paragraph",
            "text": "Você pode solicitar um Vito para chegar à Capadócia pelo Aeroporto de Kayseri ou Nevşehir, sair da sua hospedagem em direção ao aeroporto ou organizar um transfer de ida e volta."
          },
          {
            "kind": "paragraph",
            "text": "O valor é calculado por veículo e depende do aeroporto escolhido. A capacidade máxima de cinco passageiros não significa que qualquer combinação de pessoas e malas grandes caberá no veículo. Se o grupo levar muita bagagem, informe isso na solicitação."
          }
        ]
      },
      {
        "heading": "Mercedes Sprinter: até 16 passageiros",
        "paragraphs": [
          "O **Mercedes Sprinter** é a alternativa de maior capacidade, adequada para grupos de até 16 passageiros.",
          "Vale a pena considerá-lo quando o grupo ultrapassa o limite do Vito ou quando todos preferem viajar juntos em um veículo exclusivo.",
          "Por exemplo, seis pessoas já ultrapassam a capacidade máxima de cinco passageiros do Vito. Nesse caso, é possível comparar o preço de um Sprinter privativo com o custo total de seis lugares em um shuttle compartilhado.",
          "O Sprinter é cobrado por veículo, e não por passageiro. O valor depende do aeroporto escolhido, Kayseri (ASR) ou Nevşehir (NAV), e do trajeto solicitado.",
          "**Um veículo maior nem sempre será a opção mais econômica para todos os grupos.** Antes de decidir, compare os valores totais atualizados das opções disponíveis.",
          "Se o grupo levar malas muito grandes, equipamentos esportivos ou outros volumes fora do comum, descreva a bagagem ao fazer a solicitação. Assim, será possível verificar se o veículo é adequado."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "O **Mercedes Sprinter** é a alternativa de maior capacidade, adequada para grupos de até 16 passageiros."
          },
          {
            "kind": "paragraph",
            "text": "Vale a pena considerá-lo quando o grupo ultrapassa o limite do Vito ou quando todos preferem viajar juntos em um veículo exclusivo."
          },
          {
            "kind": "paragraph",
            "text": "Por exemplo, seis pessoas já ultrapassam a capacidade máxima de cinco passageiros do Vito. Nesse caso, é possível comparar o preço de um Sprinter privativo com o custo total de seis lugares em um shuttle compartilhado."
          },
          {
            "kind": "paragraph",
            "text": "O Sprinter é cobrado por veículo, e não por passageiro. O valor depende do aeroporto escolhido, Kayseri (ASR) ou Nevşehir (NAV), e do trajeto solicitado."
          },
          {
            "kind": "paragraph",
            "text": "**Um veículo maior nem sempre será a opção mais econômica para todos os grupos.** Antes de decidir, compare os valores totais atualizados das opções disponíveis."
          },
          {
            "kind": "paragraph",
            "text": "Se o grupo levar malas muito grandes, equipamentos esportivos ou outros volumes fora do comum, descreva a bagagem ao fazer a solicitação. Assim, será possível verificar se o veículo é adequado."
          }
        ]
      },
      {
        "heading": "Como funciona a recepção do transfer privativo no aeroporto",
        "paragraphs": [
          "O transfer privativo de chegada é organizado com base nos dados do voo e na reserva confirmada.",
          "Ao solicitar o transfer, selecione o aeroporto de chegada correto, o tipo de veículo, o número de passageiros e a região da hospedagem.",
          "Informe os nomes dos passageiros, a data de chegada, o número exato do voo, o nome completo da hospedagem e um número de WhatsApp ativo.",
          "**O envio do formulário gera uma solicitação de reserva, não uma confirmação automática.** Nossa equipe verifica os dados e a disponibilidade do serviço. O transfer fica confirmado somente quando você recebe a mensagem de confirmação da reserva pelo WhatsApp.",
          "Acompanhamos as informações do voo de chegada informado na reserva para organizar a busca conforme o horário atualizado de pouso.",
          "Depois de desembarcar, conclua os procedimentos de chegada necessários, retire sua bagagem e siga até a **saída do terminal**.",
          "O motorista ou um representante estará esperando nesse local com uma placa mostrando o nome do passageiro informado na reserva.",
          "Mantenha a confirmação recebida pelo WhatsApp à mão. Se tiver dificuldade para encontrar o ponto de encontro ou o responsável pela recepção, confira as instruções da confirmação e entre em contato conosco pelo WhatsApp.",
          "Depois de encontrar o motorista, seu grupo seguirá no veículo privativo até a hospedagem confirmada ou o ponto de desembarque combinado.",
          "Não são feitas paradas adicionais para deixar passageiros de outras reservas em hotéis diferentes.",
          "Quando houver acesso adequado pela rua, o veículo poderá chegar diretamente ao hotel. Em alguns bairros históricos e regiões com hotéis-caverna, pode ser necessário utilizar um ponto próximo onde seja possível parar com segurança."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "O transfer privativo de chegada é organizado com base nos dados do voo e na reserva confirmada."
          },
          {
            "kind": "subheading",
            "text": "Antes da viagem"
          },
          {
            "kind": "paragraph",
            "text": "Ao solicitar o transfer, selecione o aeroporto de chegada correto, o tipo de veículo, o número de passageiros e a região da hospedagem."
          },
          {
            "kind": "paragraph",
            "text": "Informe os nomes dos passageiros, a data de chegada, o número exato do voo, o nome completo da hospedagem e um número de WhatsApp ativo."
          },
          {
            "kind": "paragraph",
            "text": "**O envio do formulário gera uma solicitação de reserva, não uma confirmação automática.** Nossa equipe verifica os dados e a disponibilidade do serviço. O transfer fica confirmado somente quando você recebe a mensagem de confirmação da reserva pelo WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "Onde encontrar o motorista no aeroporto"
          },
          {
            "kind": "paragraph",
            "text": "Acompanhamos as informações do voo de chegada informado na reserva para organizar a busca conforme o horário atualizado de pouso."
          },
          {
            "kind": "paragraph",
            "text": "Depois de desembarcar, conclua os procedimentos de chegada necessários, retire sua bagagem e siga até a **saída do terminal**."
          },
          {
            "kind": "paragraph",
            "text": "O motorista ou um representante estará esperando nesse local com uma placa mostrando o nome do passageiro informado na reserva."
          },
          {
            "kind": "paragraph",
            "text": "Mantenha a confirmação recebida pelo WhatsApp à mão. Se tiver dificuldade para encontrar o ponto de encontro ou o responsável pela recepção, confira as instruções da confirmação e entre em contato conosco pelo WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "Do aeroporto até sua hospedagem"
          },
          {
            "kind": "paragraph",
            "text": "Depois de encontrar o motorista, seu grupo seguirá no veículo privativo até a hospedagem confirmada ou o ponto de desembarque combinado."
          },
          {
            "kind": "paragraph",
            "text": "Não são feitas paradas adicionais para deixar passageiros de outras reservas em hotéis diferentes."
          },
          {
            "kind": "paragraph",
            "text": "Quando houver acesso adequado pela rua, o veículo poderá chegar diretamente ao hotel. Em alguns bairros históricos e regiões com hotéis-caverna, pode ser necessário utilizar um ponto próximo onde seja possível parar com segurança."
          }
        ]
      },
      {
        "heading": "Atrasos e alterações de voo",
        "paragraphs": [
          "Acompanhamos o voo de chegada informado na reserva e ajustamos a organização da busca de acordo com o horário atualizado.",
          "**Não cobramos taxa adicional de espera por atraso do voo de chegada.**",
          "Como o veículo fica reservado para o seu grupo, o trajeto não depende da busca de passageiros de outras reservas.",
          "Se a companhia aérea transferir você para outro voo, alterar o número do voo ou cancelar o voo original, envie as novas informações pelo WhatsApp assim que possível.",
          "O novo voo pode ter outro horário de chegada ou até mesmo pousar em um aeroporto diferente. Nesse caso, será necessário revisar a organização do transfer e verificar a disponibilidade para as novas informações.",
          "A mudança para outro voo não garante automaticamente a manutenção das condições da reserva original."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Se o voo de chegada atrasar"
          },
          {
            "kind": "paragraph",
            "text": "Acompanhamos o voo de chegada informado na reserva e ajustamos a organização da busca de acordo com o horário atualizado."
          },
          {
            "kind": "paragraph",
            "text": "**Não cobramos taxa adicional de espera por atraso do voo de chegada.**"
          },
          {
            "kind": "paragraph",
            "text": "Como o veículo fica reservado para o seu grupo, o trajeto não depende da busca de passageiros de outras reservas."
          },
          {
            "kind": "subheading",
            "text": "Se houver alteração no número do voo"
          },
          {
            "kind": "paragraph",
            "text": "Se a companhia aérea transferir você para outro voo, alterar o número do voo ou cancelar o voo original, envie as novas informações pelo WhatsApp assim que possível."
          },
          {
            "kind": "paragraph",
            "text": "O novo voo pode ter outro horário de chegada ou até mesmo pousar em um aeroporto diferente. Nesse caso, será necessário revisar a organização do transfer e verificar a disponibilidade para as novas informações."
          },
          {
            "kind": "paragraph",
            "text": "A mudança para outro voo não garante automaticamente a manutenção das condições da reserva original."
          }
        ]
      },
      {
        "heading": "Busca no hotel, hotéis-caverna e endereços de Airbnb",
        "paragraphs": [
          "Você também pode reservar um transfer privativo da sua hospedagem na Capadócia para o Aeroporto de Kayseri ou Nevşehir.",
          "A organização da busca considera os dados do voo de saída, a localização da hospedagem e as informações da reserva confirmada.",
          "**O horário de busca combinado será informado separadamente.** Um horário solicitado pelo passageiro só deve ser considerado confirmado depois de aceito.",
          "Ao contrário de um shuttle compartilhado, o veículo privativo não precisa passar por outros hotéis para buscar passageiros de reservas diferentes.",
          "Para informações específicas sobre os trajetos de retorno, consulte nossos guias de [[transfer da Capadócia para o Aeroporto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] e [[transfer da Capadócia para o Aeroporto de Nevşehir|cappadocia-to-nevsehir-airport-shuttle]].",
          "Muitos hotéis-caverna da Capadócia ficam em bairros históricos com ruas estreitas ou íngremes.",
          "Mesmo em um transfer privativo, algumas dessas ruas podem não permitir a entrada ou a parada segura do veículo.",
          "Se for possível chegar e parar com segurança junto ao hotel, a busca ou o desembarque poderá acontecer ali. Caso contrário, poderá ser necessário combinar um ponto próximo e acessível.",
          "Informe o nome completo da sua hospedagem, não apenas o endereço da rua. Para saber mais, consulte nosso guia de [[transfer para hotéis-caverna na Capadócia|cappadocia-cave-hotel-airport-transfer]].",
          "Não realizamos busca ou desembarque diretamente em endereços particulares de Airbnb ou apartamentos privados.",
          "Se você estiver hospedado em um desses imóveis, siga as orientações do formulário de reserva e escolha um hotel próximo e adequado como ponto de encontro ou desembarque.",
          "O local escolhido precisa permitir o acesso do veículo e ser confirmado durante a organização do transfer."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Transfer da hospedagem para o aeroporto"
          },
          {
            "kind": "paragraph",
            "text": "Você também pode reservar um transfer privativo da sua hospedagem na Capadócia para o Aeroporto de Kayseri ou Nevşehir."
          },
          {
            "kind": "paragraph",
            "text": "A organização da busca considera os dados do voo de saída, a localização da hospedagem e as informações da reserva confirmada."
          },
          {
            "kind": "paragraph",
            "text": "**O horário de busca combinado será informado separadamente.** Um horário solicitado pelo passageiro só deve ser considerado confirmado depois de aceito."
          },
          {
            "kind": "paragraph",
            "text": "Ao contrário de um shuttle compartilhado, o veículo privativo não precisa passar por outros hotéis para buscar passageiros de reservas diferentes."
          },
          {
            "kind": "paragraph",
            "text": "Para informações específicas sobre os trajetos de retorno, consulte nossos guias de [[transfer da Capadócia para o Aeroporto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] e [[transfer da Capadócia para o Aeroporto de Nevşehir|cappadocia-to-nevsehir-airport-shuttle]]."
          },
          {
            "kind": "subheading",
            "text": "Hotéis-caverna e ruas estreitas"
          },
          {
            "kind": "paragraph",
            "text": "Muitos hotéis-caverna da Capadócia ficam em bairros históricos com ruas estreitas ou íngremes."
          },
          {
            "kind": "paragraph",
            "text": "Mesmo em um transfer privativo, algumas dessas ruas podem não permitir a entrada ou a parada segura do veículo."
          },
          {
            "kind": "paragraph",
            "text": "Se for possível chegar e parar com segurança junto ao hotel, a busca ou o desembarque poderá acontecer ali. Caso contrário, poderá ser necessário combinar um ponto próximo e acessível."
          },
          {
            "kind": "paragraph",
            "text": "Informe o nome completo da sua hospedagem, não apenas o endereço da rua. Para saber mais, consulte nosso guia de [[transfer para hotéis-caverna na Capadócia|cappadocia-cave-hotel-airport-transfer]]."
          },
          {
            "kind": "subheading",
            "text": "Airbnb e apartamentos particulares"
          },
          {
            "kind": "paragraph",
            "text": "Não realizamos busca ou desembarque diretamente em endereços particulares de Airbnb ou apartamentos privados."
          },
          {
            "kind": "paragraph",
            "text": "Se você estiver hospedado em um desses imóveis, siga as orientações do formulário de reserva e escolha um hotel próximo e adequado como ponto de encontro ou desembarque."
          },
          {
            "kind": "paragraph",
            "text": "O local escolhido precisa permitir o acesso do veículo e ser confirmado durante a organização do transfer."
          }
        ]
      },
      {
        "heading": "Quando vale a pena escolher um transfer privativo em vez de um shuttle",
        "paragraphs": [
          "O transfer privativo pode ser uma boa alternativa para famílias, grupos de amigos ou passageiros que preferem viajar em um veículo reservado exclusivamente para sua própria reserva.",
          "Também permite evitar paradas em outros hotéis para buscar ou deixar pessoas de reservas diferentes.",
          "Vale a pena comparar essa opção em chegadas noturnas ou saídas para voos muito cedo. No entanto, a disponibilidade do serviço precisa ser confirmada para a data e o voo específicos.",
          "O [[shuttle compartilhado na Capadócia|cappadocia-shuttle-transfer]] funciona de outra maneira: o valor é cobrado por passageiro, e outras pessoas com reservas confirmadas podem viajar no mesmo veículo. A espera por passageiros que chegam ao aeroporto e as paradas em diferentes hotéis podem fazer parte do percurso.",
          "Para uma ou duas pessoas, o shuttle compartilhado pode sair mais barato. Para famílias ou grupos maiores, compare o custo total dos lugares no shuttle com o preço de um veículo privativo.",
          "Se ainda estiver em dúvida, veja nossa [[comparação entre shuttle compartilhado e transfer privativo|cappadocia-shared-shuttle-vs-private-transfer]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "O transfer privativo pode ser uma boa alternativa para famílias, grupos de amigos ou passageiros que preferem viajar em um veículo reservado exclusivamente para sua própria reserva."
          },
          {
            "kind": "paragraph",
            "text": "Também permite evitar paradas em outros hotéis para buscar ou deixar pessoas de reservas diferentes."
          },
          {
            "kind": "paragraph",
            "text": "Vale a pena comparar essa opção em chegadas noturnas ou saídas para voos muito cedo. No entanto, a disponibilidade do serviço precisa ser confirmada para a data e o voo específicos."
          },
          {
            "kind": "paragraph",
            "text": "O [[shuttle compartilhado na Capadócia|cappadocia-shuttle-transfer]] funciona de outra maneira: o valor é cobrado por passageiro, e outras pessoas com reservas confirmadas podem viajar no mesmo veículo. A espera por passageiros que chegam ao aeroporto e as paradas em diferentes hotéis podem fazer parte do percurso."
          },
          {
            "kind": "paragraph",
            "text": "Para uma ou duas pessoas, o shuttle compartilhado pode sair mais barato. Para famílias ou grupos maiores, compare o custo total dos lugares no shuttle com o preço de um veículo privativo."
          },
          {
            "kind": "paragraph",
            "text": "Se ainda estiver em dúvida, veja nossa [[comparação entre shuttle compartilhado e transfer privativo|cappadocia-shared-shuttle-vs-private-transfer]]."
          }
        ]
      },
      {
        "heading": "Número de passageiros, bagagem e acesso do veículo",
        "paragraphs": [
          "Antes de escolher um veículo privativo, considere três fatores: quantas pessoas vão viajar, a quantidade de bagagem e as condições de acesso à hospedagem.",
          "O Mercedes Vito transporta até 5 passageiros, enquanto o Mercedes Sprinter tem capacidade para até 16. Esses números representam os limites de passageiros, mas não garantem espaço para todas as combinações possíveis de pessoas e malas volumosas.",
          "Se você estiver viajando com malas muito grandes, equipamentos esportivos ou outros itens fora do comum, informe os detalhes na solicitação. Assim, a adequação do veículo poderá ser analisada antes da confirmação.",
          "A busca e o desembarque na hospedagem também dependem das condições da via e da possibilidade de acesso seguro.",
          "Um veículo exclusivo significa que seu grupo não dividirá o transfer com passageiros de outras reservas. Isso não significa que o motorista poderá acessar qualquer entrada de hotel ou endereço particular."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Antes de escolher um veículo privativo, considere três fatores: quantas pessoas vão viajar, a quantidade de bagagem e as condições de acesso à hospedagem."
          },
          {
            "kind": "paragraph",
            "text": "O Mercedes Vito transporta até 5 passageiros, enquanto o Mercedes Sprinter tem capacidade para até 16. Esses números representam os limites de passageiros, mas não garantem espaço para todas as combinações possíveis de pessoas e malas volumosas."
          },
          {
            "kind": "paragraph",
            "text": "Se você estiver viajando com malas muito grandes, equipamentos esportivos ou outros itens fora do comum, informe os detalhes na solicitação. Assim, a adequação do veículo poderá ser analisada antes da confirmação."
          },
          {
            "kind": "paragraph",
            "text": "A busca e o desembarque na hospedagem também dependem das condições da via e da possibilidade de acesso seguro."
          },
          {
            "kind": "paragraph",
            "text": "Um veículo exclusivo significa que seu grupo não dividirá o transfer com passageiros de outras reservas. Isso não significa que o motorista poderá acessar qualquer entrada de hotel ou endereço particular."
          }
        ]
      },
      {
        "heading": "Pagamento e confirmação da reserva pelo WhatsApp",
        "paragraphs": [
          "Ao enviar o formulário, você faz uma solicitação de reserva. **O envio não confirma automaticamente o transfer.**",
          "Nossa equipe verifica os dados do voo, da hospedagem, dos passageiros e a disponibilidade do serviço.",
          "A reserva fica confirmada quando você recebe a mensagem de confirmação correspondente pelo WhatsApp.",
          "Por isso, informe um número de WhatsApp correto e ativo e confira os dados recebidos antes da viagem.",
          "O pagamento é realizado **em dinheiro ao motorista**.",
          "Aceitamos as seguintes moedas em espécie:",
          "**Lira turca (TRY) · Dólar americano (USD) · Euro (EUR) · Libra esterlina (GBP)**",
          "Não aceitamos cartões de crédito, cartões de débito nem pagamentos online.",
          "O transfer privativo é cobrado por veículo. O valor total depende do aeroporto, do tipo de veículo e do trajeto selecionados no formulário de reserva.",
          "Para consultar as tarifas, acesse nossa página de [[preços de transfer para os aeroportos|airport-transfer-prices]]."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Quando a reserva fica confirmada?"
          },
          {
            "kind": "paragraph",
            "text": "Ao enviar o formulário, você faz uma solicitação de reserva. **O envio não confirma automaticamente o transfer.**"
          },
          {
            "kind": "paragraph",
            "text": "Nossa equipe verifica os dados do voo, da hospedagem, dos passageiros e a disponibilidade do serviço."
          },
          {
            "kind": "paragraph",
            "text": "A reserva fica confirmada quando você recebe a mensagem de confirmação correspondente pelo WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Por isso, informe um número de WhatsApp correto e ativo e confira os dados recebidos antes da viagem."
          },
          {
            "kind": "subheading",
            "text": "Como é feito o pagamento?"
          },
          {
            "kind": "paragraph",
            "text": "O pagamento é realizado **em dinheiro ao motorista**."
          },
          {
            "kind": "paragraph",
            "text": "Aceitamos as seguintes moedas em espécie:"
          },
          {
            "kind": "paragraph",
            "text": "**Lira turca (TRY) · Dólar americano (USD) · Euro (EUR) · Libra esterlina (GBP)**"
          },
          {
            "kind": "paragraph",
            "text": "Não aceitamos cartões de crédito, cartões de débito nem pagamentos online."
          },
          {
            "kind": "paragraph",
            "text": "O transfer privativo é cobrado por veículo. O valor total depende do aeroporto, do tipo de veículo e do trajeto selecionados no formulário de reserva."
          },
          {
            "kind": "paragraph",
            "text": "Para consultar as tarifas, acesse nossa página de [[preços de transfer para os aeroportos|airport-transfer-prices]]."
          }
        ]
      },
      {
        "heading": "Transfers privativos de ida e volta",
        "paragraphs": [
          "Você pode solicitar um transfer privativo nos dois sentidos:",
          "**Do aeroporto para a hospedagem:** busca no Aeroporto de Kayseri (ASR) ou Nevşehir (NAV) e deslocamento até a hospedagem confirmada ou o ponto de desembarque combinado. · **Da hospedagem para o aeroporto:** busca no hotel confirmado ou no ponto de encontro combinado, com destino ao aeroporto selecionado. · **Ida e volta:** organização da chegada e do retorno ao aeroporto para o mesmo grupo de passageiros.",
          "Atualmente, o sistema de reservas calcula uma ida e volta padrão utilizando o mesmo aeroporto como dois trechos, com base na tarifa correspondente ao veículo escolhido.",
          "Se você chegar pelo Aeroporto de Nevşehir e sair pelo Aeroporto de Kayseri, ou vice-versa, **cada trecho precisará ser analisado e calculado conforme seu respectivo aeroporto**.",
          "Nesse caso, envie pelo WhatsApp os números dos dois voos, as datas da viagem e os dados da hospedagem, para que os trajetos sejam verificados e confirmados separadamente.",
          "A disponibilidade para chegadas durante a noite ou saídas de madrugada precisa ser confirmada conforme a data e os dados reais do voo. Reservar um veículo exclusivo não significa que todos os horários estejam automaticamente disponíveis.",
          "Para entender melhor as opções dos dois aeroportos, consulte nosso guia de [[transfer entre os aeroportos e a Capadócia|cappadocia-airport-transfer]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Você pode solicitar um transfer privativo nos dois sentidos:"
          },
          {
            "kind": "paragraph",
            "text": "**Do aeroporto para a hospedagem:** busca no Aeroporto de Kayseri (ASR) ou Nevşehir (NAV) e deslocamento até a hospedagem confirmada ou o ponto de desembarque combinado. · **Da hospedagem para o aeroporto:** busca no hotel confirmado ou no ponto de encontro combinado, com destino ao aeroporto selecionado. · **Ida e volta:** organização da chegada e do retorno ao aeroporto para o mesmo grupo de passageiros."
          },
          {
            "kind": "paragraph",
            "text": "Atualmente, o sistema de reservas calcula uma ida e volta padrão utilizando o mesmo aeroporto como dois trechos, com base na tarifa correspondente ao veículo escolhido."
          },
          {
            "kind": "paragraph",
            "text": "Se você chegar pelo Aeroporto de Nevşehir e sair pelo Aeroporto de Kayseri, ou vice-versa, **cada trecho precisará ser analisado e calculado conforme seu respectivo aeroporto**."
          },
          {
            "kind": "paragraph",
            "text": "Nesse caso, envie pelo WhatsApp os números dos dois voos, as datas da viagem e os dados da hospedagem, para que os trajetos sejam verificados e confirmados separadamente."
          },
          {
            "kind": "paragraph",
            "text": "A disponibilidade para chegadas durante a noite ou saídas de madrugada precisa ser confirmada conforme a data e os dados reais do voo. Reservar um veículo exclusivo não significa que todos os horários estejam automaticamente disponíveis."
          },
          {
            "kind": "paragraph",
            "text": "Para entender melhor as opções dos dois aeroportos, consulte nosso guia de [[transfer entre os aeroportos e a Capadócia|cappadocia-airport-transfer]]."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Como é calculado o preço do transfer privativo?",
        "a": "O transfer privativo é cobrado por veículo, não por passageiro. O valor depende do aeroporto, Kayseri (ASR) ou Nevşehir (NAV), do veículo escolhido, Mercedes Vito ou Sprinter, e da opção de apenas um trecho ou ida e volta. Confira o valor total atualizado no formulário de reserva."
      },
      {
        "q": "Onde encontro o motorista no aeroporto?",
        "a": "Depois de retirar sua bagagem, siga até a saída do terminal. O motorista ou um representante estará esperando com uma placa mostrando o nome do passageiro informado na reserva. Mantenha sua confirmação do WhatsApp à mão."
      },
      {
        "q": "O que acontece se meu voo de chegada atrasar?",
        "a": "Acompanhamos o voo informado e ajustamos a organização da busca conforme o horário atualizado. Não cobramos taxa adicional de espera por atraso do voo de chegada. Se você for transferido para outro voo, envie os novos dados para verificarmos a disponibilidade novamente."
      },
      {
        "q": "Quando minha reserva de transfer privativo fica confirmada?",
        "a": "O envio do formulário gera uma solicitação de reserva. O transfer fica confirmado somente depois que os dados e a disponibilidade forem verificados e você receber a mensagem de confirmação pelo WhatsApp."
      },
      {
        "q": "Como é definido o horário de busca no hotel para o voo de saída?",
        "a": "O horário é organizado com base no voo de saída e nos dados da hospedagem confirmada. O horário combinado será informado separadamente. Não é possível considerar automaticamente garantido um horário solicitado pelo passageiro."
      },
      {
        "q": "O veículo privativo consegue chegar a qualquer hotel ou Airbnb?",
        "a": "Não. O veículo pode buscar ou deixar passageiros em hotéis com acesso adequado, mas algumas ruas históricas exigem um ponto próximo e seguro. Não realizamos busca ou desembarque diretamente em endereços particulares de Airbnb ou apartamentos privados."
      },
      {
        "q": "Como posso pagar pelo transfer privativo?",
        "a": "O pagamento é feito em dinheiro ao motorista. Aceitamos liras turcas (TRY), dólares americanos (USD), euros (EUR) e libras esterlinas (GBP). Não aceitamos cartões de crédito, cartões de débito nem pagamentos online."
      }
    ],
    "related": [
      "airport-transfer-prices",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Transfer privativo na Capadócia | Vito e Sprinter",
    "twitterDescription": "Transfer privativo entre Kayseri (ASR), Nevşehir (NAV) e a Capadócia. Mercedes Vito para até 5 passageiros ou Sprinter para até 16. Reserva pelo WhatsApp."
  },
  {
    "slug": "airport-transfer-prices",
    "title": "Preços de transfer na Capadócia | Shuttle, Vito e Sprinter",
    "description": "Confira os preços de transfer na Capadócia pelos aeroportos de Kayseri e Nevşehir. Compare shuttle compartilhado, Vito e Sprinter, só ida ou ida e volta.",
    "twitterTitle": "Preços de transfer na Capadócia | Shuttle, Vito e Sprinter",
    "twitterDescription": "Confira os preços de transfer na Capadócia pelos aeroportos de Kayseri e Nevşehir. Compare shuttle compartilhado, Vito e Sprinter, só ida ou ida e volta.",
    "eyebrow": "Tarifas claras",
    "h1": "Preços de transfer de aeroporto na Capadócia",
    "lead": pricePageLeadPt(),
    "sections": [
      {
        "heading": "Tabela de preços de transfer em Kayseri e Nevşehir",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "O valor do transfer depende do aeroporto escolhido, da modalidade de transporte, do número de passageiros e dos trechos da viagem."
          },
          {
            "kind": "paragraph",
            "text": "No shuttle compartilhado, você paga por passageiro. No transfer privativo, o valor corresponde ao veículo inteiro, respeitando sua capacidade máxima."
          },
          {
            "kind": "paragraph",
            "text": "Os valores de ida e volta apresentados na tabela se aplicam quando os dois trechos utilizam o mesmo aeroporto. O transfer do hotel para o aeroporto segue a mesma tarifa por trecho do transfer de chegada."
          }
        ]
      },
      {
        "heading": "Transfer compartilhado ou privativo: qual compensa mais para o seu grupo?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Para saber quanto você realmente vai gastar com transporte, compare o valor total para todos os passageiros, e não apenas o preço individual."
          },
          {
            "kind": "paragraph",
            "text": "O shuttle compartilhado costuma ser a opção mais econômica para quem viaja sozinho, em casal ou em pequenos grupos. Porém, em viagens com mais pessoas, dividir o custo de um Sprinter privativo pode sair mais barato do que reservar assentos individuais no shuttle."
          },
          {
            "kind": "paragraph",
            "text": "Confira alguns exemplos de valores totais para um único trecho:"
          },
          {
            "kind": "subheading",
            "text": "Chegando pelo Aeroporto de Kayseri (ASR)"
          },
          {
            "kind": "paragraph",
            "text": pricePageComparisonPt('kayseri').join(' ')
          },
          {
            "kind": "paragraph",
            "text": pricePageComparisonExamplePt('kayseri',8)
          },
          {
            "kind": "subheading",
            "text": "Chegando pelo Aeroporto de Nevşehir (NAV)"
          },
          ...pricePageNavBlocksPt(),
          {
            "kind": "subheading",
            "text": "O que considerar além do preço?"
          },
          {
            "kind": "paragraph",
            "text": "O shuttle compartilhado pode transportar outros passageiros com reservas confirmadas, aguardar outras chegadas ao aeroporto e fazer paradas em diferentes hotéis."
          },
          {
            "kind": "paragraph",
            "text": "No transfer privativo, o Vito ou Sprinter fica reservado exclusivamente para o seu grupo, sem paradas adicionais para embarcar ou desembarcar passageiros de outras reservas."
          },
          {
            "kind": "paragraph",
            "text": "Caso esteja viajando com malas especialmente grandes ou outros volumes fora do padrão, informe isso na solicitação de reserva para que seja possível verificar se o veículo é adequado."
          },
          {
            "kind": "paragraph",
            "text": "Mesmo viajando em um grupo maior, você não precisa obrigatoriamente escolher um transfer privativo. A decisão depende das suas preferências e do seu orçamento."
          },
          {
            "kind": "paragraph",
            "text": "Veja também nossa [[comparação entre shuttle compartilhado e transfer privativo na Capadócia|cappadocia-shared-shuttle-vs-private-transfer]]."
          }
        ]
      },
      {
        "heading": "Transfer só de ida, ida e volta ou com aeroportos diferentes",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Transfer de um único trecho"
          },
          {
            "kind": "paragraph",
            "text": "A tarifa de um trecho vale tanto para a chegada do aeroporto até sua hospedagem na Capadócia quanto para a saída do hotel em direção ao Aeroporto de Kayseri ou Nevşehir."
          },
          {
            "kind": "subheading",
            "text": "Ida e volta pelo mesmo aeroporto"
          },
          {
            "kind": "paragraph",
            "text": "Quando você utiliza o mesmo aeroporto e a mesma modalidade de transfer nos dois trajetos, o valor de ida e volta corresponde exatamente ao dobro da tarifa de um trecho."
          },
          {
            "kind": "paragraph",
            "text": "Não há desconto adicional para reservas de ida e volta."
          },
          {
            "kind": "subheading",
            "text": "Posso chegar por Nevşehir e voltar por Kayseri?"
          },
          {
            "kind": "paragraph",
            "text": "Sim. Você não precisa utilizar o mesmo aeroporto para chegar e sair da Capadócia."
          },
          {
            "kind": "paragraph",
            "text": "Caso seu voo de chegada seja por Nevşehir e o voo de volta saia de Kayseri, ou vice-versa, cada transfer será calculado conforme o aeroporto e a modalidade de serviço correspondente."
          },
          {
            "kind": "paragraph",
            "text": pricePageMixedVitoExamplePt()
          },
          {
            "kind": "paragraph",
            "text": "O valor padrão de ida e volta apresentado no formulário de reserva considera a utilização do mesmo aeroporto."
          },
          {
            "kind": "paragraph",
            "text": "Para viagens com aeroportos diferentes, envie pelo WhatsApp os números dos dois voos, as datas da viagem e os dados da hospedagem. Cada trecho precisa ser verificado e confirmado separadamente."
          },
          {
            "kind": "paragraph",
            "text": "Saiba mais na página de [[transfer de aeroporto na Capadócia|cappadocia-airport-transfer]]."
          }
        ]
      },
      {
        "heading": "Em quais regiões da Capadócia esses preços são válidos?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "As tarifas publicadas se aplicam às hospedagens atendidas nas seguintes localidades:"
          },
          {
            "kind": "paragraph",
            "text": "• Göreme"
          },
          {
            "kind": "paragraph",
            "text": "• Ürgüp"
          },
          {
            "kind": "paragraph",
            "text": "• Uçhisar"
          },
          {
            "kind": "paragraph",
            "text": "• Avanos"
          },
          {
            "kind": "paragraph",
            "text": "• Ortahisar"
          },
          {
            "kind": "paragraph",
            "text": "• Çavuşin"
          },
          {
            "kind": "paragraph",
            "text": "Dentro dessas seis localidades, o valor correspondente ao aeroporto escolhido não varia conforme a cidade onde você está hospedado."
          },
          {
            "kind": "paragraph",
            "text": "Sempre que houver acesso adequado para o veículo, o embarque e o desembarque acontecem no hotel. Em ruas estreitas ou locais onde não seja possível chegar à entrada da hospedagem, será definido um ponto próximo e adequado."
          },
          {
            "kind": "paragraph",
            "text": "Se você estiver hospedado em um Airbnb ou apartamento particular, utilize um hotel próximo apropriado como ponto de embarque e desembarque, seguindo as orientações do formulário. Não realizamos embarques ou desembarques diretamente em endereços particulares de Airbnb ou apartamentos."
          },
          {
            "kind": "paragraph",
            "text": "Solicitações fora da área regular de atendimento precisam ser avaliadas separadamente pelo WhatsApp."
          }
        ]
      },
      {
        "heading": "Pagamento, cancelamento e atrasos de voo",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Como funciona o pagamento do transfer?"
          },
          {
            "kind": "paragraph",
            "text": "Todos os preços são apresentados em euros. O pagamento é realizado exclusivamente em dinheiro ao motorista."
          },
          {
            "kind": "paragraph",
            "text": "Aceitamos as seguintes moedas:"
          },
          {
            "kind": "paragraph",
            "text": "• Euro (EUR)."
          },
          {
            "kind": "paragraph",
            "text": "• Dólar americano (USD)."
          },
          {
            "kind": "paragraph",
            "text": "• Lira turca (TRY)."
          },
          {
            "kind": "paragraph",
            "text": "• Libra esterlina (GBP)."
          },
          {
            "kind": "paragraph",
            "text": "Para pagamentos em outras moedas, é utilizada a cotação aplicável no momento do pagamento."
          },
          {
            "kind": "paragraph",
            "text": "Você não precisa fazer nenhum pagamento antecipado nem deixar um depósito para reservar. Não aceitamos cartões de crédito, cartões de débito ou pagamentos online."
          },
          {
            "kind": "subheading",
            "text": "Cancelamento gratuito"
          },
          {
            "kind": "paragraph",
            "text": "Se seus planos de viagem mudarem, você pode cancelar a reserva do transfer sem custo."
          },
          {
            "kind": "paragraph",
            "text": "Sempre que possível, pedimos que avise com pelo menos 24 horas de antecedência."
          },
          {
            "kind": "paragraph",
            "text": "Como não exigimos pagamento antecipado, não há valor pré-pago a ser reembolsado."
          },
          {
            "kind": "subheading",
            "text": "O que acontece se meu voo atrasar ou mudar?"
          },
          {
            "kind": "paragraph",
            "text": "Acompanhamos o voo de chegada confirmado na sua reserva. Se esse mesmo voo atrasar, ajustamos a recepção no aeroporto ao novo horário de chegada, sem cobrança adicional pelo tempo de espera."
          },
          {
            "kind": "paragraph",
            "text": "Se o número do voo mudar, você for transferido para outro voo ou o voo original for cancelado, envie as novas informações pelo WhatsApp para que possamos verificar novamente a disponibilidade do transfer."
          },
          {
            "kind": "paragraph",
            "text": "Para o trajeto de volta ao aeroporto, o horário de busca no hotel é definido com base no seu voo de partida e na organização do serviço. Você receberá essa informação antes da sua saída."
          }
        ]
      },
      {
        "heading": "Como reservar seu transfer na Capadócia",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "No formulário de reserva, selecione o aeroporto, o tipo de viagem, a modalidade de transfer e a quantidade de passageiros para conferir o valor total correspondente."
          },
          {
            "kind": "paragraph",
            "text": "Tenha em mãos:"
          },
          {
            "kind": "paragraph",
            "text": "• Nome completo de todos os passageiros."
          },
          {
            "kind": "paragraph",
            "text": "• Data do transfer e número do voo."
          },
          {
            "kind": "paragraph",
            "text": "• Nome completo do hotel ou da hospedagem."
          },
          {
            "kind": "paragraph",
            "text": "• Número de WhatsApp ativo."
          },
          {
            "kind": "paragraph",
            "text": "O envio do formulário gera uma solicitação de reserva, e não uma confirmação automática."
          },
          {
            "kind": "paragraph",
            "text": "A reserva é confirmada somente depois que nossa equipe verifica os dados da viagem e você recebe a mensagem de confirmação pelo WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Na chegada ao aeroporto, retire sua bagagem e siga até a saída do terminal. Um motorista ou representante estará no local com uma placa contendo o nome do passageiro informado na reserva."
          },
          {
            "kind": "paragraph",
            "text": "Conheça também nossas páginas de [[transfer compartilhado na Capadócia|cappadocia-shuttle-transfer]] e [[transfer privativo na Capadócia|private-airport-transfer-cappadocia]]."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "O preço do transfer privativo é por pessoa ou por veículo?",
        "a": "Os valores do Mercedes Vito e do Mercedes Sprinter correspondem ao veículo inteiro, desde que o grupo esteja dentro da capacidade máxima de passageiros. O shuttle compartilhado é cobrado por pessoa."
      },
      {
        "q": "Posso reservar um Vito para seis passageiros?",
        "a": "Não. O Mercedes Vito comporta até cinco passageiros. Grupos de seis ou mais pessoas podem solicitar um Sprinter privativo, com capacidade para até dezesseis passageiros, ou escolher o shuttle compartilhado."
      },
      {
        "q": "Grupos grandes também podem reservar o shuttle compartilhado?",
        "a": "Sim. É possível solicitar reservas de shuttle compartilhado para grupos de até dezesseis passageiros. Embora um veículo privativo possa oferecer um valor total menor para grupos grandes, você pode escolher a modalidade que preferir."
      },
      {
        "q": "Existe transfer para chegadas de madrugada ou voos bem cedo?",
        "a": "Nossos serviços de transfer funcionam durante todo o ano. A organização é feita conforme os dados do seu voo, e a disponibilidade precisa ser confirmada para o horário específico de chegada ou partida. Você pode solicitar um transfer compartilhado ou privativo."
      },
      {
        "q": "Preciso pagar uma taxa extra se meu voo de chegada atrasar?",
        "a": "Não cobramos taxa adicional de espera quando o mesmo voo de chegada confirmado na reserva sofre atraso. Se você for transferido para outro voo ou o número do voo mudar, envie os novos dados pelo WhatsApp para verificarmos novamente a disponibilidade."
      },
      {
        "q": "Qual data devo informar se meu voo chegar depois da meia-noite?",
        "a": "Informe a data local de chegada que aparece na sua passagem aérea. Por exemplo, se você embarcar na segunda-feira à noite e chegar na terça-feira de madrugada, selecione a terça-feira como data de chegada."
      },
      {
        "q": "Posso chegar pelo Aeroporto de Nevşehir e voltar pelo Aeroporto de Kayseri?",
        "a": "Sim. O valor de cada transfer será calculado conforme seu respectivo aeroporto e serviço. Envie os dados dos dois voos pelo WhatsApp para confirmar a disponibilidade e o valor total."
      },
      {
        "q": "Posso cancelar minha reserva gratuitamente?",
        "a": "Sim. O cancelamento é gratuito. Sempre que possível, avise com pelo menos 24 horas de antecedência. Como não há pagamento antecipado, não existe valor pré-pago a ser devolvido."
      }
    ],
    "related": [
      "private-airport-transfer-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ]
  },
  {
    "slug": "kayseri-airport-shuttle",
    "title": "Shuttle do Aeroporto de Kayseri para a Capadócia | Hotéis e Aeroporto",
    "description": "Shuttle do Aeroporto de Kayseri (ASR) para hotéis em Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar. Compartilhado ou privativo; pagamento ao motorista.",
    "eyebrow": "Shuttle a partir de ASR",
    "h1": "Shuttle do Aeroporto de Kayseri para a Capadócia",
    "lead": "Reserve o shuttle compartilhado de {{PRICE:kayseri:shuttle}} por pessoa e por trecho do Aeroporto Kayseri Erkilet para as hospedagens atendidas na Capadócia, com as instruções de encontro organizadas conforme o seu voo e confirmadas pelo WhatsApp.",
    "sections": [
      {
        "heading": "Shuttle de Kayseri: a rota rodoviária mais longa para a Capadócia",
        "paragraphs": [
          "ASR fica mais distante das principais cidades hoteleiras do que NAV, por isso faz sentido avaliar o trajeto com base no destino real do hotel, e não em um único tempo genérico para “Capadócia”. Goreme fica a cerca de 75 km / 60–75 minutos por estrada, e as cidades atendidas costumam ficar aproximadamente entre 70 e 80 km do aeroporto antes de eventuais paradas compartilhadas em hotéis."
        ]
      },
      {
        "heading": "A tarifa compartilhada continua sendo {{PRICE:kayseri:shuttle}} por pessoa e por trecho a partir de ASR",
        "paragraphs": [
          "O shuttle compartilhado de Kayseri custa **{{PRICE:kayseri:shuttle}} por pessoa e por trecho** e **{{PRICE:kayseri:shuttle:roundTrip}} por pessoa ida e volta**. A tarifa continua em {{PRICE:kayseri:shuttle}} por pessoa e por trecho mesmo com ASR mais distante. Quem preferir um veículo exclusivo pode escolher Vito por {{PRICE:kayseri:vito}} ou Sprinter por {{PRICE:kayseri:sprinter}} por trecho e por veículo."
        ]
      },
      {
        "heading": "O que ter em mãos ao desembarcar em ASR",
        "paragraphs": [
          "Na reserva, informe o número do voo e o nome completo do hotel. Depois de retirar a bagagem, siga as instruções de encontro enviadas pelo WhatsApp. Os nomes dos passageiros são necessários em todas as reservas. O nome completo do hotel ajuda a identificar a rota correta depois do encontro no aeroporto, seja a hospedagem em Goreme, Urgup, Uchisar, Avanos, Ortahisar ou Cavusin."
        ]
      },
      {
        "heading": "O tempo a partir de ASR depende da cidade do hotel",
        "paragraphs": [
          "O tempo de viagem muda conforme a cidade da hospedagem. Use a distância rodoviária e as informações de acesso específicas do seu hotel, em vez de tratar todos os trajetos como se fossem Kayseri–Goreme."
        ]
      },
      {
        "heading": "A volta para ASR tem um plano de embarque próprio",
        "paragraphs": [
          "A tarifa compartilhada de {{PRICE:kayseri:shuttle}} por pessoa e por trecho também vale dos hotéis atendidos para o Aeroporto de Kayseri. A volta não é simplesmente o horário da chegada ao contrário: use os dados do voo de saída e as informações de [[Capadócia para o Aeroporto de Kayseri|cappadocia-to-kayseri-airport-shuttle]], ajustando o embarque à cidade real do seu hotel."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto custa o shuttle do Aeroporto de Kayseri para a Capadócia?",
        "a": "{{PRICE:kayseri:shuttle}} por pessoa e por trecho; ida e volta custa {{PRICE:kayseri:shuttle:roundTrip}} por pessoa."
      },
      {
        "q": "Quanto tempo leva de ASR até Goreme por estrada?",
        "a": "Cerca de 75 km / 60–75 minutos antes de eventuais paradas compartilhadas em hotéis."
      },
      {
        "q": "Quais são os preços privativos a partir de Kayseri?",
        "a": "Vito {{PRICE:kayseri:vito}} e Sprinter {{PRICE:kayseri:sprinter}} por trecho e por veículo."
      },
      {
        "q": "Quais cidades hoteleiras são atendidas a partir de ASR?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar."
      },
      {
        "q": "Posso reservar ao mesmo tempo o shuttle de volta para ASR?",
        "a": "Sim. Escolha Ida e volta e informe o voo de saída como um trecho separado."
      }
    ],
    "related": [
      "cappadocia-airport-transfer",
      "cappadocia-to-kayseri-airport-shuttle",
      "kayseri-airport-to-goreme-shuttle",
      "kayseri-airport-to-urgup-shuttle",
      "kayseri-airport-to-uchisar-shuttle",
      "kayseri-airport-to-avanos-shuttle",
      "kayseri-airport-to-ortahisar-shuttle",
      "kayseri-airport-to-cavusin-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Kayseri para a Capadócia",
    "twitterDescription": "Shuttle do Aeroporto de Kayseri (ASR) para hotéis em Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar. Compartilhado ou privativo; pagamento ao motorista."
  },
  {
    "slug": "nevsehir-airport-shuttle",
    "title": "Shuttle do Aeroporto de Nevsehir para a Capadócia | Aeroporto e hotel",
    "description": "Shuttle do Aeroporto de Nevsehir (NAV) para hotéis em Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar. Compartilhado ou privativo; pagamento ao motorista.",
    "eyebrow": "Shuttle a partir de NAV",
    "h1": "Shuttle do Aeroporto de Nevsehir para a Capadócia",
    "lead": "Reserve o shuttle compartilhado de {{PRICE:nevsehir:shuttle}} por pessoa e por trecho do Aeroporto Nevsehir Kapadokya para as hospedagens atendidas na Capadócia, com instruções de encontro baseadas no voo e confirmadas pelo WhatsApp.",
    "sections": [
      {
        "heading": "Nevsehir: a porta de entrada rodoviária mais curta para muitas áreas centrais",
        "paragraphs": [
          "NAV fica mais perto, por estrada, de Goreme, Uchisar e várias outras áreas hoteleiras centrais. Uchisar está a cerca de 35 km / 30–40 minutos e Goreme a cerca de 40 km / 35–45 minutos antes de possíveis paradas compartilhadas; Urgup, Avanos, Ortahisar e Cavusin têm tempos de rota próprios."
        ]
      },
      {
        "heading": "O shuttle compartilhado de NAV custa {{PRICE:nevsehir:shuttle}} por pessoa e por trecho",
        "paragraphs": [
          "O shuttle compartilhado do Aeroporto de Nevsehir custa **{{PRICE:nevsehir:shuttle}} por pessoa e por trecho** e **{{PRICE:nevsehir:shuttle:roundTrip}} por pessoa ida e volta**. As tarifas privativas são específicas de cada aeroporto: em NAV, Vito custa {{PRICE:nevsehir:vito}} e Sprinter {{PRICE:nevsehir:sprinter}} por trecho e por veículo. Se os dois aeroportos forem viáveis para o seu voo, compare também os valores atuais de ASR."
        ]
      },
      {
        "heading": "O que ter em mãos depois de pousar em NAV",
        "paragraphs": [
          "O serviço funciona com reserva antecipada, e não como um ônibus público de horário fixo; passageiros com hotéis compatíveis podem viajar no mesmo shuttle. Ao reservar, informe número do voo, nome completo do hotel, dados dos passageiros e contato de WhatsApp. Depois de retirar a bagagem, siga a instrução de encontro confirmada para o aeroporto. Mesmo em uma rota mais curta, são o número do voo e o nome completo da hospedagem que vinculam o viajante ao shuttle correto."
        ]
      },
      {
        "heading": "A cidade do hotel ainda define a rota",
        "paragraphs": [
          "O fato de NAV estar perto da região central não significa que todos os hotéis da Capadócia sigam o mesmo trajeto. Uchisar fica especialmente perto, Avanos e Urgup estão mais afastadas, e as ruas de hotéis-caverna de Goreme ou as estradas de Ortahisar e Cavusin podem mudar o acesso final. Use os tempos e as informações de acesso da cidade real do seu hotel, e não uma estimativa genérica de NAV para a Capadócia."
        ]
      },
      {
        "heading": "A volta para NAV depende da cidade do hotel",
        "paragraphs": [
          "A tarifa compartilhada de volta ao Aeroporto de Nevsehir é {{PRICE:nevsehir:shuttle}} por pessoa e por trecho. Use o voo real de saída e a rota correspondente na página [[Capadócia para o Aeroporto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]], para que um embarque em Goreme não seja planejado da mesma forma que em Uchisar, Avanos ou outra área hoteleira."
        ]
      },
      {
        "heading": "Nevsehir Kapadokya Airport e NAV se referem ao mesmo aeroporto",
        "paragraphs": [
          "Em pesquisas e documentos de viagem, você pode encontrar **Nevsehir Kapadokya Airport**, **Kapadokya Airport** ou **NAV Airport**. Para este serviço, todos esses nomes indicam o mesmo aeroporto que atende Nevsehir e a Capadócia. Na reserva, selecione NAV e informe o número real do voo."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto custa o shuttle do Aeroporto de Nevsehir para a Capadócia?",
        "a": "{{PRICE:nevsehir:shuttle}} por pessoa e por trecho; ida e volta custa {{PRICE:nevsehir:shuttle:roundTrip}} por pessoa."
      },
      {
        "q": "NAV é o aeroporto mais próximo de Goreme e Uchisar?",
        "a": "Sim. Em geral, NAV fica mais perto por estrada dessas áreas centrais do que ASR."
      },
      {
        "q": "Quais são os preços de transfer privativo em Nevsehir?",
        "a": "Vito {{PRICE:nevsehir:vito}} e Sprinter {{PRICE:nevsehir:sprinter}} por trecho e por veículo."
      },
      {
        "q": "O shuttle de NAV funciona como um ônibus público com horário fixo?",
        "a": "Não. É um serviço compartilhado do aeroporto ao hotel, com reserva antecipada e organizado de acordo com passageiros e voos confirmados."
      },
      {
        "q": "O shuttle de NAV também pode me buscar no hotel para o voo de saída?",
        "a": "Sim. Reserve Hotel → Aeroporto ou Ida e volta e siga o horário de embarque confirmado."
      }
    ],
    "related": [
      "cappadocia-airport-transfer",
      "cappadocia-to-nevsehir-airport-shuttle",
      "nevsehir-airport-to-goreme-shuttle",
      "nevsehir-airport-to-urgup-shuttle",
      "nevsehir-airport-to-uchisar-shuttle",
      "nevsehir-airport-to-avanos-shuttle",
      "nevsehir-airport-to-ortahisar-shuttle",
      "nevsehir-airport-to-cavusin-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Nevsehir para a Capadócia",
    "twitterDescription": "Shuttle do Aeroporto de Nevsehir (NAV) para hotéis em Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar. Compartilhado ou privativo; pagamento ao motorista."
  },
  {
    "slug": "cappadocia-to-kayseri-airport-shuttle",
    "title": "Shuttle da Capadócia para o Aeroporto de Kayseri | Embarque no hotel",
    "description": "Shuttle de hotéis em Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar para o Aeroporto de Kayseri (ASR), com embarque compartilhado ou privativo.",
    "eyebrow": "Capadócia → ASR",
    "h1": "Shuttle da Capadócia para o Aeroporto de Kayseri",
    "lead": "Reserve o shuttle de {{PRICE:kayseri:shuttle}} por pessoa e por trecho dos hotéis atendidos na Capadócia para o Aeroporto Kayseri Erkilet, com ponto e horário de embarque confirmados a partir do seu voo de saída.",
    "sections": [
      {
        "heading": "O planejamento da saída para ASR começa antes do que a distância no mapa sugere",
        "paragraphs": [
          "Para a maioria dos hotéis da região central, o Aeroporto de Kayseri é a saída rodoviária mais longa. O horário confirmado de embarque no hotel considera o voo real de saída, a cidade, outros embarques compartilhados e a margem necessária no aeroporto — não basta simplesmente inverter o tempo da viagem de chegada."
        ]
      },
      {
        "heading": "Seis cidades de hotéis, seis pontos de partida diferentes para a estrada de Kayseri",
        "paragraphs": [
          "O acesso ao hotel muda conforme a cidade e a propriedade, especialmente em hotéis-caverna, ruas estreitas de vilas e endereços mais difíceis de alcançar. O ponto de embarque confirmado deve corresponder à hospedagem real, e não a um local genérico da cidade."
        ]
      },
      {
        "heading": "Esteja pronto antes do início da janela de embarque para ASR",
        "paragraphs": [
          "Como a estrada até Kayseri é mais longa, esteja com a bagagem pronta e no ponto confirmado antes do início da janela de embarque. Não calcule a saída apenas pelo tempo direto de estrada; embarques em outros hotéis e a margem de chegada ao aeroporto já fazem parte do horário confirmado."
        ]
      },
      {
        "heading": "Transfer privativo para Kayseri em uma saída exclusiva",
        "paragraphs": [
          "Um Vito [[privativo|private-airport-transfer-cappadocia]] custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e um Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. O serviço privativo elimina embarques em hotéis de outros passageiros, mas o veículo ainda precisa de um ponto seguro e acessível na propriedade."
        ]
      },
      {
        "heading": "Uma última conferência antes da viagem mais longa do hotel até ASR",
        "paragraphs": [
          "Antes do embarque para Kayseri, finalize o checkout, deixe a bagagem pronta e confirme o número do voo e o ponto de encontro. Um veículo compartilhado pode buscar outro hotel atendido antes de seguir pela estrada mais longa até o aeroporto, por isso trate o horário confirmado como o início da janela de embarque, e não como uma estimativa flexível."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto custa o shuttle da Capadócia para o Aeroporto de Kayseri?",
        "a": "{{PRICE:kayseri:shuttle}} por pessoa e por trecho."
      },
      {
        "q": "Por que não devo calcular o embarque para ASR apenas pelo tempo direto de estrada?",
        "a": "A estrada mais longa até o aeroporto, o acesso ao hotel e outros embarques compartilhados precisam estar incluídos no horário confirmado."
      },
      {
        "q": "Quais cidades podem usar o shuttle compartilhado para ASR?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar."
      },
      {
        "q": "Posso reservar um veículo privativo para o Aeroporto de Kayseri?",
        "a": "Sim. Vito {{PRICE:kayseri:vito}} ou Sprinter {{PRICE:kayseri:sprinter}} por trecho e por veículo."
      }
    ],
    "related": [
      "kayseri-airport-shuttle",
      "goreme-to-kayseri-airport-shuttle",
      "urgup-to-kayseri-airport-shuttle",
      "uchisar-to-kayseri-airport-shuttle",
      "avanos-to-kayseri-airport-shuttle",
      "ortahisar-to-kayseri-airport-shuttle",
      "cavusin-to-kayseri-airport-shuttle",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle da Capadócia para o Aeroporto de Kayseri | Embarque no hotel",
    "twitterDescription": "Shuttle de hotéis em Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar para o Aeroporto de Kayseri (ASR), com embarque compartilhado ou privativo."
  },
  {
    "slug": "cappadocia-to-nevsehir-airport-shuttle",
    "title": "Shuttle da Capadócia para o Aeroporto de Nevsehir | Embarque no hotel",
    "description": "Shuttle de hotéis em Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar para o Aeroporto de Nevsehir (NAV), com embarque compartilhado ou privativo.",
    "eyebrow": "Capadócia → NAV",
    "h1": "Shuttle da Capadócia para o Aeroporto de Nevsehir",
    "lead": "Reserve o shuttle de {{PRICE:nevsehir:shuttle}} por pessoa e por trecho dos hotéis atendidos na Capadócia para o Aeroporto Nevsehir Kapadokya, com ponto e horário de embarque confirmados a partir do seu voo de saída.",
    "sections": [
      {
        "heading": "NAV é mais perto, mas o horário de embarque no hotel continua vindo do voo",
        "paragraphs": [
          "O Aeroporto de Nevsehir tem uma distância rodoviária menor a partir de muitas cidades centrais da Capadócia, mas isso não é motivo para inventar um horário mais tarde. O embarque compartilhado é confirmado com base no voo real de saída, na localização do hotel e no planejamento dos passageiros daquele dia."
        ]
      },
      {
        "heading": "A rota curta para NAV muda conforme a cidade do hotel",
        "paragraphs": [
          "Uchisar fica especialmente perto de NAV e Goreme também é relativamente próxima, enquanto Urgup, Avanos, Ortahisar e Cavusin usam estradas locais diferentes. O horário de embarque e o ponto de encontro acessível devem corresponder à cidade real do hotel, e não a uma estimativa ampla de “Capadócia para Nevsehir”."
        ]
      },
      {
        "heading": "Esteja pronto antes do início da janela de embarque para NAV",
        "paragraphs": [
          "NAV é mais próximo de muitas cidades centrais, mas o horário confirmado ainda considera o acesso ao hotel, outros embarques compartilhados e a margem necessária antes do voo. Deixe a bagagem pronta e esteja no ponto confirmado antes do início da janela de embarque."
        ]
      },
      {
        "heading": "Transfer privativo para Nevsehir é a alternativa direta",
        "paragraphs": [
          "Um Vito [[privativo|private-airport-transfer-cappadocia]] custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e um Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. O serviço evita embarques em hotéis de outros passageiros, embora o ponto final de encontro ainda dependa do acesso seguro do veículo."
        ]
      },
      {
        "heading": "A distância menor de NAV não significa um embarque mais tarde",
        "paragraphs": [
          "Antes do embarque para Nevsehir, deixe a bagagem pronta e confirme o número do voo e o ponto de encontro. O aeroporto é mais perto de muitas cidades, mas um shuttle compartilhado ainda pode buscar outro hotel; portanto, trate o horário confirmado como o início da janela de embarque, e não como uma sugestão aproximada."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto custa o shuttle da Capadócia para o Aeroporto de Nevsehir?",
        "a": "{{PRICE:nevsehir:shuttle}} por pessoa e por trecho."
      },
      {
        "q": "Posso sair mais tarde só porque NAV é mais perto?",
        "a": "Não altere o horário por conta própria. Use o horário confirmado com base no seu voo, hotel e embarque compartilhado."
      },
      {
        "q": "Quais cidades podem usar o shuttle compartilhado para NAV?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar."
      },
      {
        "q": "Posso reservar um veículo privativo para o Aeroporto de Nevsehir?",
        "a": "Sim. Vito {{PRICE:nevsehir:vito}} ou Sprinter {{PRICE:nevsehir:sprinter}} por trecho e por veículo."
      }
    ],
    "related": [
      "nevsehir-airport-shuttle",
      "goreme-to-nevsehir-airport-shuttle",
      "urgup-to-nevsehir-airport-shuttle",
      "uchisar-to-nevsehir-airport-shuttle",
      "avanos-to-nevsehir-airport-shuttle",
      "ortahisar-to-nevsehir-airport-shuttle",
      "cavusin-to-nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle da Capadócia para o Aeroporto de Nevsehir | Embarque no hotel",
    "twitterDescription": "Shuttle de hotéis em Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar para o Aeroporto de Nevsehir (NAV), com embarque compartilhado ou privativo."
  },
  {
    "slug": "goreme-airport-transfer",
    "title": "Transfer do Aeroporto para Goreme | Shuttle ASR e NAV",
    "description": "Transfer para Goreme saindo dos aeroportos de Kayseri e Nevsehir. Compare shuttle compartilhado, Vito/Sprinter privativo, acesso ao hotel, tempos de rota e retorno.",
    "eyebrow": "Guia de transfer para Goreme",
    "h1": "Transfer do Aeroporto para Goreme",
    "lead": "Compare os aeroportos de Kayseri e Nevsehir para uma estadia em Goreme e depois use a rota de shuttle correspondente ao seu voo.",
    "sections": [
      {
        "heading": "O planejamento do transfer em Goreme começa pelas ruas dos hotéis-caverna",
        "paragraphs": [
          "Goreme é uma das principais bases de hospedagem na Capadócia, com muitos hotéis-caverna concentrados no pequeno centro da cidade. Essa praticidade também cria um detalhe importante para o transfer: nem toda entrada de hotel fica em uma rua larga, por isso o nome completo da propriedade é mais útil do que escrever apenas “Goreme” na reserva.",
          "Muitos hotéis de Goreme têm nomes parecidos. Enviar o nome exato da reserva ajuda a diferenciar propriedades que usam palavras como “cave”, “suite”, “house” ou “stone”. Isso é especialmente útil quando uma pousada tem mais de uma entrada ou quando a recepção fica em uma rua diferente do ponto marcado no mapa."
        ]
      },
      {
        "heading": "Hotéis-caverna, ruas em encostas e pontos de desembarque acessíveis",
        "paragraphs": [
          "O acesso aos hotéis de Goreme muda de uma rua para outra. Propriedades próximas à rodoviária e à parte baixa do centro costumam ser mais fáceis de alcançar, enquanto hotéis-caverna nas encostas podem ficar em vias íngremes, estreitas ou de mão única. Se um veículo maior não puder esperar na porta, o shuttle pode usar o ponto seguro mais próximo. O [[acesso com Vito privativo|private-airport-transfer-cappadocia]] pode ser mais fácil em algumas ruas, mas o ponto exato é sempre confirmado a partir da localização real da propriedade, e não prometido antecipadamente."
        ]
      },
      {
        "heading": "ASR ou NAV: qual aeroporto funciona melhor para Goreme?",
        "paragraphs": [
          "Do Aeroporto de Kayseri (ASR) até Goreme são aproximadamente **75 km** / **60–75 min**. Do Aeroporto de Nevsehir (NAV), aproximadamente **40 km** / **35–45 min**. NAV costuma ser mais curto por estrada, mas os horários de voo podem tornar ASR a melhor escolha para a viagem como um todo. Compare [[Kayseri ou Nevsehir|kayseri-or-nevsehir-airport-for-cappadocia]] se os dois voos forem viáveis."
        ]
      },
      {
        "heading": "Hotéis e nomes de hospedagem em Goreme que vale identificar corretamente",
        "paragraphs": [
          "Os nomes conhecidos abaixo aparecem apenas para facilitar o planejamento do transfer; não se trata de um ranking de hotéis. Se a sua hospedagem não estiver na lista, o serviço ainda pode ser solicitado desde que fique dentro da área atendida de Goreme."
        ],
        "bullets": [
          "Divan Cave House",
          "Aydinli Cave Hotel",
          "Aren Cave Hotel and Art Gallery",
          "Arinna Cappadocia",
          "The Owl Cave House",
          "Chelebi Cave House",
          "Sultan Cave Suites",
          "Carus Cappadocia",
          "Cappadocia Caves Hotel",
          "A la Mode Cappadocia Hotel",
          "Cappadocia Cave Suites - Boutique Hotel",
          "Artemis Cave Suites",
          "Kelebek Cave Hotel",
          "Henna Hotel",
          "Goreme Cave Lodge",
          "Zara Cave Hotel",
          "Cappadocia Cave Lodge",
          "Vineyard Cave Hotel",
          "Aza Cave Hotel",
          "Luvi Cave Hotel",
          "Imperial Cave Suites & Spa",
          "Royal Stone Houses - Goreme",
          "Goreme Inn Hotel",
          "Cappa Cave Hotel",
          "Cappadocia Cave Land Hotel",
          "Fairyland Cave Hotel",
          "Anatolian Houses Cave Hotel & Spa",
          "Tulip Cave Suites",
          "Arch Palace",
          "Adelya Cave Hotel",
          "Mithra Cave Hotel",
          "Koza Cave Hotel",
          "Traveller's Cave Hotel",
          "Osmanli Cappadocia Hotel",
          "Local Cave House Hotel",
          "Harman Cave Hotel",
          "Historical Goreme House",
          "Roma Cave Suite Hotel",
          "Naraca Cave House",
          "Zeus Cave Suites",
          "Stone House Cave Hotel",
          "Cappadocia Elite Stone House",
          "Garden Suites Hotel Cappadocia",
          "Doors Of Cappadocia",
          "Paradise Cappadocia Hotel"
        ]
      },
      {
        "heading": "Planejando o embarque no hotel em Goreme para o voo de volta",
        "paragraphs": [
          "No dia da saída, volte ao ponto de embarque confirmado com a bagagem pronta antes do início da janela de embarque. O movimento das estradas ao nascer do sol, o clima de inverno e a ordem dos embarques nos hotéis podem afetar o horário, por isso siga o horário confirmado em vez de calcular a saída apenas pela distância no mapa.",
          "Para ASR, use [[Goreme para o Aeroporto de Kayseri|goreme-to-kayseri-airport-shuttle]]; para NAV, use [[Goreme para o Aeroporto de Nevsehir|goreme-to-nevsehir-airport-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto custa o shuttle para Goreme saindo de Kayseri e Nevsehir?",
        "a": "O shuttle compartilhado custa atualmente {{PRICE:kayseri:shuttle}} por pessoa e por trecho saindo de ASR e {{PRICE:nevsehir:shuttle}} por pessoa e por trecho saindo de NAV. Confira a tarifa do aeroporto do seu bilhete junto com a distância por estrada dessa rota."
      },
      {
        "q": "Posso reservar a chegada ao aeroporto e a volta do hotel em Goreme de uma vez?",
        "a": "Sim. Escolha Ida e volta e informe os dois números de voo e as duas datas para que a chegada e a saída sejam planejadas separadamente."
      },
      {
        "q": "Preciso escolher ASR ou NAV antes de enviar a reserva para Goreme?",
        "a": "Sim. Selecione o aeroporto indicado na passagem aérea, pois preço privativo, distância, encontro e rota de volta dependem dele."
      },
      {
        "q": "O shuttle chega à porta de todos os hotéis-caverna em Goreme?",
        "a": "Nem sempre. Algumas ruas nas encostas são estreitas demais ou inadequadas para um veículo maior, então o ponto seguro mais próximo pode ser confirmado pelo WhatsApp."
      },
      {
        "q": "O movimento dos balões interfere no embarque em Goreme?",
        "a": "Pode interferir perto do nascer do sol. O movimento das estradas e os embarques em hotéis são motivos para seguir o horário confirmado em vez de calcular apenas pela distância do mapa."
      },
      {
        "q": "Devo informar o nome do hotel ou apenas Goreme?",
        "a": "Informe o nome completo do hotel ou da hospedagem. Goreme tem muitas propriedades-caverna com nomes parecidos, e a identificação exata é importante para planejar a rota."
      }
    ],
    "related": [
      "kayseri-airport-to-goreme-shuttle",
      "nevsehir-airport-to-goreme-shuttle",
      "goreme-to-kayseri-airport-shuttle",
      "goreme-to-nevsehir-airport-shuttle",
      "cappadocia-airport",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Transfer do Aeroporto para Goreme | Shuttle ASR e NAV",
    "twitterDescription": "Transfer para Goreme saindo dos aeroportos de Kayseri e Nevsehir. Compare shuttle compartilhado, Vito/Sprinter privativo, acesso ao hotel, tempos de rota e retorno."
  },
  {
    "slug": "kayseri-airport-to-goreme-shuttle",
    "title": "Shuttle do Aeroporto de Kayseri para Goreme | Compartilhado e Privativo",
    "description": "Aeroporto de Kayseri (ASR) para Goreme: shuttle compartilhado ou Vito/Sprinter privativo, 75 km, 60–75 min, desembarque no hotel e reserva.",
    "eyebrow": "ASR → Goreme · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Kayseri para Goreme",
    "lead": "Viaje do Aeroporto de Kayseri (ASR) para Goreme em shuttle compartilhado por {{PRICE:kayseri:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 75 km, com tempo típico de 60–75 minutos. As ruas dos hotéis-caverna de Goreme podem influenciar o ponto de desembarque acessível, por isso o nome completo da hospedagem é importante.",
    "route": {
      "airport": "kayseri",
      "town": "goreme",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "O que os 75 km desde ASR significam antes de chegar a Goreme",
        "paragraphs": [
          "Kayseri é o mais distante dos dois aeroportos normalmente usados para chegar a Goreme. A referência rodoviária publicada é de cerca de **75 km / 60–75 minutos**. Depois de retirar a bagagem, a principal variável é como o acesso final ao hotel se encaixa nesse trajeto mais longo desde ASR. Para uma visão geral do aeroporto, consulte [[Shuttle do Aeroporto de Kayseri|kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Os últimos minutos podem ser mais lentos do que a estrada principal",
        "paragraphs": [
          "Goreme fica mais compacta e íngreme nas ruas onde se concentram muitos hotéis-caverna. Mesmo quando o trajeto principal foi tranquilo, o acesso final ainda pode levar algum tempo. Informe o nome da propriedade exatamente como aparece na sua reserva para que a equipe identifique a rua correta ou o ponto de desembarque acessível.",
          "Se o seu voo chegar tarde, o melhor primeiro plano costuma ser simples: fazer o check-in e manter o restante do dia flexível. O trajeto desde ASR já representa uma parte considerável da viagem."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      },
      {
        "heading": "Se NAV ainda for uma opção, compare o voo real — não apenas a distância",
        "paragraphs": [
          "O Aeroporto de Nevsehir fica mais perto de Goreme por estrada, mas um voo melhor para ASR ainda pode resultar na viagem total mais simples. Compare [[Shuttle do Aeroporto de Nevsehir para Goreme|nevsehir-airport-to-goreme-shuttle]] se ainda não comprou a passagem. Para ver as duas opções de aeroporto juntas, consulte [[Transfer do Aeroporto para Goreme|goreme-airport-transfer]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "O Aeroporto de Kayseri fica longe demais para usar shuttle até Goreme?",
        "a": "Não. ASR é uma das portas de entrada habituais para a Capadócia; Goreme fica a cerca de 75 km, com estimativa rodoviária típica de 60–75 minutos antes de possíveis variações por paradas compartilhadas."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "goreme-to-kayseri-airport-shuttle",
      "goreme-airport-transfer",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Kayseri para Goreme | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Kayseri (ASR) para Goreme: shuttle compartilhado ou Vito/Sprinter privativo, 75 km, 60–75 min, desembarque no hotel e reserva."
  },
  {
    "slug": "kayseri-airport-to-urgup-shuttle",
    "title": "Shuttle do Aeroporto de Kayseri para Urgup | Compartilhado e Privativo",
    "description": "Aeroporto de Kayseri (ASR) para Urgup: shuttle compartilhado ou Vito/Sprinter privativo, 70 km, 60–75 min, desembarque no hotel e reserva.",
    "eyebrow": "ASR → Urgup · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Kayseri para Urgup",
    "lead": "Viaje do Aeroporto de Kayseri (ASR) para Urgup em shuttle compartilhado por {{PRICE:kayseri:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 70 km, com tempo típico de 60–75 minutos. O centro de Urgup costuma ter acesso simples, enquanto algumas propriedades de pedra e hotéis-caverna nas encostas podem exigir uma abordagem final diferente.",
    "route": {
      "airport": "kayseri",
      "town": "urgup",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Aeroporto de Kayseri para Urgup: cerca de 70 km / 60–75 minutos",
        "paragraphs": [
          "Urgup fica no lado leste da região central da Capadócia. A referência rodoviária habitual desde o Aeroporto de Kayseri é de cerca de 70 km / 60–75 minutos. Se sua hospedagem fica em Urgup, selecione Urgup na reserva para que o acesso final ao hotel seja planejado corretamente."
        ]
      },
      {
        "heading": "O centro de Urgup e os hotéis de pedra nas encostas exigem abordagens diferentes",
        "paragraphs": [
          "Grande parte de Urgup é acessível por ruas urbanas normais, mas algumas propriedades históricas de pedra e hotéis-caverna ficam em ladeiras ou vias menores. O acesso final depende da localização real da hospedagem; não existe um único ponto de desembarque para todos os hotéis de Urgup. Informe o nome da propriedade exatamente como aparece na reserva para que a equipe planeje a abordagem correta."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes. Se preferir NAV em vez de ASR, compare [[Shuttle do Aeroporto de Nevsehir para Urgup|nevsehir-airport-to-urgup-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "O shuttle do Aeroporto de Kayseri vai diretamente à hospedagem em Urgup?",
        "a": "O serviço atende hospedagens confirmadas dentro da área atendida de Urgup, sujeito ao acesso real do veículo à propriedade."
      },
      {
        "q": "Quanto tempo leva do Aeroporto de Kayseri até Urgup?",
        "a": "A estimativa rodoviária usual é de cerca de 70 km / 60–75 minutos antes de qualquer variação causada por paradas compartilhadas."
      }
    ],
    "related": [
      "urgup-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Kayseri para Urgup | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Kayseri (ASR) para Urgup: shuttle compartilhado ou Vito/Sprinter privativo, 70 km, 60–75 min, desembarque no hotel e reserva."
  },
  {
    "slug": "kayseri-airport-to-uchisar-shuttle",
    "title": "Shuttle do Aeroporto de Kayseri para Uchisar | Compartilhado e Privativo",
    "description": "Aeroporto de Kayseri (ASR) para Uchisar: shuttle compartilhado ou Vito/Sprinter privativo, 80 km, 70–85 min, desembarque no hotel e reserva.",
    "eyebrow": "ASR → Uchisar · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Kayseri para Uchisar",
    "lead": "Viaje do Aeroporto de Kayseri (ASR) para Uchisar em shuttle compartilhado por {{PRICE:kayseri:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 80 km, com tempo típico de 70–85 minutos. As ruas de Uchisar nas encostas podem ser íngremes ou estreitas, por isso o acesso final ao hotel depende da propriedade exata e do acesso disponível para o veículo.",
    "route": {
      "airport": "kayseri",
      "town": "uchisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Aeroporto de Kayseri para Uchisar: cerca de 80 km / 70–85 minutos",
        "paragraphs": [
          "Uchisar fica em uma área mais elevada do que várias localidades vizinhas, e muitos hotéis se distribuem por ruas inclinadas. A referência rodoviária habitual desde o Aeroporto de Kayseri é de cerca de 80 km / 70–85 minutos. Se sua hospedagem fica em Uchisar, selecione Uchisar na reserva para que o acesso final seja planejado corretamente."
        ]
      },
      {
        "heading": "Por que a parte final do transfer em Uchisar pode levar mais tempo",
        "paragraphs": [
          "Muitas ruas de Uchisar sobem de forma acentuada em direção à parte alta da vila, e vários hotéis de pedra e hotéis-caverna ficam em vias estreitas onde um veículo maior nem sempre consegue chegar diretamente. O acesso final depende da localização real da hospedagem; não há um único ponto de desembarque para todos os hotéis de Uchisar. Informe o nome exato da propriedade para que a equipe planeje a abordagem correta ou o ponto acessível mais próximo."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes. Se preferir NAV em vez de ASR, compare [[Shuttle do Aeroporto de Nevsehir para Uchisar|nevsehir-airport-to-uchisar-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "O shuttle do Aeroporto de Kayseri vai diretamente à hospedagem em Uchisar?",
        "a": "O serviço atende hospedagens confirmadas dentro da área atendida de Uchisar, sujeito ao acesso real do veículo à propriedade."
      },
      {
        "q": "Quanto tempo leva do Aeroporto de Kayseri até Uchisar?",
        "a": "A estimativa rodoviária usual é de cerca de 80 km / 70–85 minutos antes de qualquer variação causada por paradas compartilhadas."
      }
    ],
    "related": [
      "uchisar-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Kayseri para Uchisar | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Kayseri (ASR) para Uchisar: shuttle compartilhado ou Vito/Sprinter privativo, 80 km, 70–85 min, desembarque no hotel e reserva."
  },
  {
    "slug": "kayseri-airport-to-avanos-shuttle",
    "title": "Shuttle do Aeroporto de Kayseri para Avanos | Compartilhado e Privativo",
    "description": "Aeroporto de Kayseri (ASR) para Avanos: shuttle compartilhado ou Vito/Sprinter privativo, 70 km, 60–75 min, desembarque no hotel e reserva.",
    "eyebrow": "ASR → Avanos · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Kayseri para Avanos",
    "lead": "Viaje do Aeroporto de Kayseri (ASR) para Avanos em shuttle compartilhado por {{PRICE:kayseri:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 70 km, com tempo típico de 60–75 minutos. As hospedagens de Avanos ficam espalhadas por uma área maior ao redor do rio, por isso o nome completo do hotel é importante para identificar o ponto final correto.",
    "route": {
      "airport": "kayseri",
      "town": "avanos",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Avanos fica às margens do rio, cerca de 70 km / 60–75 minutos de ASR",
        "paragraphs": [
          "Avanos se estende ao longo do rio e tem um traçado de ruas mais plano e aberto do que várias localidades próximas construídas em encostas. A referência rodoviária habitual desde o Aeroporto de Kayseri é de cerca de 70 km / 60–75 minutos. Se sua hospedagem fica em Avanos, selecione Avanos na reserva para que o acesso final seja planejado corretamente."
        ]
      },
      {
        "heading": "Avanos é mais espalhada do que as localidades hoteleiras nas encostas",
        "paragraphs": [
          "As hospedagens de Avanos se distribuem por uma área mais ampla e por ruas dos dois lados do rio, em vez de se concentrarem em um único centro compacto. O nome completo da hospedagem ajuda a equipe a identificar o ponto final correto, em vez de planejar apenas a partir de uma localização genérica em “Avanos”."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes. Se preferir NAV em vez de ASR, compare [[Shuttle do Aeroporto de Nevsehir para Avanos|nevsehir-airport-to-avanos-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "O shuttle do Aeroporto de Kayseri vai diretamente à hospedagem em Avanos?",
        "a": "Sim, para hospedagens confirmadas dentro da área atendida de Avanos, sujeito ao acesso disponível para o veículo até a propriedade."
      },
      {
        "q": "Quanto tempo leva do Aeroporto de Kayseri até Avanos?",
        "a": "A estimativa rodoviária usual é de cerca de 70 km / 60–75 minutos antes de qualquer variação causada por paradas compartilhadas."
      }
    ],
    "related": [
      "avanos-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Kayseri para Avanos | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Kayseri (ASR) para Avanos: shuttle compartilhado ou Vito/Sprinter privativo, 70 km, 60–75 min, desembarque no hotel e reserva."
  },
  {
    "slug": "kayseri-airport-to-ortahisar-shuttle",
    "title": "Shuttle do Aeroporto de Kayseri para Ortahisar | Compartilhado e Privativo",
    "description": "Aeroporto de Kayseri (ASR) para Ortahisar: shuttle compartilhado ou Vito/Sprinter privativo, 75 km, 60–75 min, desembarque no hotel e reserva.",
    "eyebrow": "ASR → Ortahisar · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Kayseri para Ortahisar",
    "lead": "Viaje do Aeroporto de Kayseri (ASR) para Ortahisar em shuttle compartilhado por {{PRICE:kayseri:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 75 km, com tempo típico de 60–75 minutos. Algumas ruas de hospedagens ficam estreitas perto do centro da vila, por isso o acesso final é definido pela propriedade exata, e não apenas pelo nome Ortahisar.",
    "route": {
      "airport": "kayseri",
      "town": "ortahisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Ortahisar tem ruas compactas, cerca de 75 km / 60–75 minutos de ASR",
        "paragraphs": [
          "Ortahisar é compacta, e algumas ruas onde ficam hospedagens se estreitam perto do centro da vila. A referência rodoviária habitual desde o Aeroporto de Kayseri é de cerca de 75 km / 60–75 minutos. Se sua hospedagem fica em Ortahisar, selecione Ortahisar na reserva para que o acesso final seja planejado corretamente."
        ]
      },
      {
        "heading": "Mesmo uma vila pequena exige o nome exato da propriedade",
        "paragraphs": [
          "Ser uma vila menor não significa que todos os endereços sejam simples de alcançar: algumas pousadas ficam em vias estreitas onde um veículo maior pode precisar parar antes da porta. O nome completo da hospedagem ajuda a equipe a identificar o ponto final correto e, quando necessário, o ponto de desembarque acessível mais próximo."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes. Se preferir NAV em vez de ASR, compare [[Shuttle do Aeroporto de Nevsehir para Ortahisar|nevsehir-airport-to-ortahisar-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "O shuttle do Aeroporto de Kayseri vai diretamente à hospedagem em Ortahisar?",
        "a": "Sim, para hospedagens confirmadas dentro da área atendida de Ortahisar, sujeito ao acesso disponível para o veículo até a propriedade."
      },
      {
        "q": "Quanto tempo leva do Aeroporto de Kayseri até Ortahisar?",
        "a": "A estimativa rodoviária usual é de cerca de 75 km / 60–75 minutos antes de qualquer variação causada por paradas compartilhadas."
      }
    ],
    "related": [
      "ortahisar-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Kayseri para Ortahisar | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Kayseri (ASR) para Ortahisar: shuttle compartilhado ou Vito/Sprinter privativo, 75 km, 60–75 min, desembarque no hotel e reserva."
  },
  {
    "slug": "kayseri-airport-to-cavusin-shuttle",
    "title": "Shuttle do Aeroporto de Kayseri para Cavusin | Compartilhado e Privativo",
    "description": "Aeroporto de Kayseri (ASR) para Cavusin: shuttle compartilhado ou Vito/Sprinter privativo, 75 km, 65–80 min, desembarque no hotel e reserva.",
    "eyebrow": "ASR → Cavusin · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Kayseri para Cavusin",
    "lead": "Viaje do Aeroporto de Kayseri (ASR) para Cavusin em shuttle compartilhado por {{PRICE:kayseri:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 75 km, com tempo típico de 65–80 minutos. Em Cavusin há hospedagens junto à estrada principal e outras nas ruas antigas da encosta, por isso o ponto de parada acessível depende do hotel exato.",
    "route": {
      "airport": "kayseri",
      "town": "cavusin",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Cavusin tem áreas de hospedagem antigas e novas, a cerca de 75 km / 65–80 minutos de ASR",
        "paragraphs": [
          "Cavusin reúne pousadas nas antigas ruas da encosta e hospedagens mais novas ao longo da estrada principal, por isso a abordagem final pode variar bastante de uma propriedade para outra. A referência rodoviária habitual desde o Aeroporto de Kayseri é de cerca de 75 km / 65–80 minutos. Se sua hospedagem fica em Cavusin, selecione Cavusin na reserva para que o acesso final seja planejado corretamente."
        ]
      },
      {
        "heading": "Por que o nome exato da propriedade em Cavusin é importante",
        "paragraphs": [
          "As hospedagens em Cavusin se distribuem entre ruas antigas na encosta e áreas mais novas junto à estrada. Uma localização genérica em “Cavusin” não é suficiente para o acesso final; o nome completo da hospedagem ajuda a equipe a identificar a parte correta da vila e o ponto de parada acessível."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes. Se preferir NAV em vez de ASR, compare [[Shuttle do Aeroporto de Nevsehir para Cavusin|nevsehir-airport-to-cavusin-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "O shuttle do Aeroporto de Kayseri atende hotéis em Cavusin?",
        "a": "O shuttle atende hospedagens confirmadas em Cavusin, mas o ponto exato de desembarque depende do acesso disponível para o veículo até a propriedade."
      },
      {
        "q": "Quanto tempo leva do Aeroporto de Kayseri até Cavusin?",
        "a": "A estimativa rodoviária usual é de cerca de 75 km / 65–80 minutos antes de qualquer variação causada por paradas compartilhadas."
      }
    ],
    "related": [
      "cavusin-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Kayseri para Cavusin | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Kayseri (ASR) para Cavusin: shuttle compartilhado ou Vito/Sprinter privativo, 75 km, 65–80 min, desembarque no hotel e reserva."
  },
  {
    "slug": "nevsehir-airport-to-goreme-shuttle",
    "title": "Shuttle do Aeroporto de Nevsehir para Goreme | Compartilhado e Privativo",
    "description": "Aeroporto de Nevsehir (NAV) para Goreme: shuttle compartilhado ou Vito/Sprinter privativo, 40 km, 35–45 min, desembarque no hotel e reserva.",
    "eyebrow": "NAV → Goreme · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Nevsehir para Goreme",
    "lead": "Viaje do Aeroporto de Nevsehir (NAV) para Goreme em shuttle compartilhado por {{PRICE:nevsehir:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 40 km, com tempo típico de 35–45 minutos. As ruas dos hotéis-caverna de Goreme podem influenciar o ponto de desembarque acessível, por isso o nome completo da hospedagem é importante.",
    "route": {
      "airport": "nevsehir",
      "town": "goreme",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "NAV é a opção rodoviária mais curta para Goreme",
        "paragraphs": [
          "A referência rodoviária habitual do Aeroporto de Nevsehir até Goreme é de cerca de 40 km / 35–45 minutos. Esse trajeto mais curto pode tornar o trecho entre aeroporto e hotel mais simples depois da chegada. Isso não significa, porém, que a entrada de todo hotel-caverna seja um ponto fácil à beira da estrada."
        ]
      },
      {
        "heading": "A estrada mais curta desde o aeroporto não elimina o acesso final ao hotel",
        "paragraphs": [
          "NAV fica mais perto de Goreme por estrada, mas os últimos minutos ainda dependem da hospedagem real. Hotéis-caverna em encostas podem exigir uma aproximação mais lenta ou um ponto de parada acessível nas proximidades, por isso o nome completo da hospedagem continua importante mesmo nesta rota mais curta.",
          "Para comparar os dois aeroportos, consulte [[Transfer do Aeroporto para Goreme|goreme-airport-transfer]]. Se ASR tiver o melhor voo, [[Shuttle do Aeroporto de Kayseri para Goreme|kayseri-airport-to-goreme-shuttle]] continua sendo uma alternativa prática."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Nevsehir é o aeroporto mais próximo de Goreme?",
        "a": "Sim. NAV fica a cerca de 40 km de Goreme, em comparação com aproximadamente 75 km desde ASR."
      },
      {
        "q": "A rota mais curta desde NAV garante desembarque na porta do hotel?",
        "a": "Não. O acesso pelas ruas dos hotéis-caverna é uma questão local separada da distância até o aeroporto."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "goreme-to-nevsehir-airport-shuttle",
      "goreme-airport-transfer",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Nevsehir para Goreme | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Nevsehir (NAV) para Goreme: shuttle compartilhado ou Vito/Sprinter privativo, 40 km, 35–45 min, desembarque no hotel e reserva."
  },
  {
    "slug": "nevsehir-airport-to-urgup-shuttle",
    "title": "Shuttle do Aeroporto de Nevsehir para Urgup | Compartilhado e Privativo",
    "description": "Aeroporto de Nevsehir (NAV) para Urgup: shuttle compartilhado ou Vito/Sprinter privativo, 50 km, 45–60 min, desembarque no hotel e reserva.",
    "eyebrow": "NAV → Urgup · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Nevsehir para Urgup",
    "lead": "Viaje do Aeroporto de Nevsehir (NAV) para Urgup em shuttle compartilhado por {{PRICE:nevsehir:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 50 km, com tempo típico de 45–60 minutos. O centro de Urgup costuma ter acesso simples, enquanto algumas propriedades de pedra e hotéis-caverna nas encostas podem exigir uma abordagem final diferente.",
    "route": {
      "airport": "nevsehir",
      "town": "urgup",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "NAV encurta o trajeto regional, mas Urgup fica mais a leste do que Goreme ou Uchisar",
        "paragraphs": [
          "Do Aeroporto de Nevsehir até Urgup são cerca de **50 km / 45–60 minutos**. A rota atravessa a região central da Capadócia até uma cidade com ruas mais abertas e hospedagens mais espalhadas do que em uma vila compacta."
        ]
      },
      {
        "heading": "Shuttle para economizar, veículo privativo para um trajeto exclusivo",
        "paragraphs": [
          "Para uma ou duas pessoas, a opção compartilhada mantém o custo baixo. Um Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e um Sprinter privativo {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes ou compare os tipos de serviço em [[Shuttle Compartilhado vs Transfer privativo|cappadocia-shared-shuttle-vs-private-transfer]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto tempo leva do Aeroporto de Nevsehir até Urgup?",
        "a": "A estimativa rodoviária usual é de cerca de 50 km / 45–60 minutos antes de qualquer variação causada por paradas compartilhadas."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "urgup-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-urgup-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Nevsehir para Urgup | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Nevsehir (NAV) para Urgup: shuttle compartilhado ou Vito/Sprinter privativo, 50 km, 45–60 min, desembarque no hotel e reserva."
  },
  {
    "slug": "nevsehir-airport-to-uchisar-shuttle",
    "title": "Shuttle do Aeroporto de Nevsehir para Uchisar | Compartilhado e Privativo",
    "description": "Aeroporto de Nevsehir (NAV) para Uchisar: shuttle compartilhado ou Vito/Sprinter privativo, 35 km, 30–40 min, desembarque no hotel e reserva.",
    "eyebrow": "NAV → Uchisar · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Nevsehir para Uchisar",
    "lead": "Viaje do Aeroporto de Nevsehir (NAV) para Uchisar em shuttle compartilhado por {{PRICE:nevsehir:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 35 km, com tempo típico de 30–40 minutos. As ruas de Uchisar nas encostas podem ser íngremes ou estreitas, por isso o acesso final ao hotel depende da propriedade exata e do acesso disponível para o veículo.",
    "route": {
      "airport": "nevsehir",
      "town": "uchisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Aeroporto de Nevsehir para Uchisar: cerca de 35 km / 30–40 minutos",
        "paragraphs": [
          "O aeroporto e a cidade ficam a cerca de 35 km de distância, com estimativa rodoviária habitual de 30–40 minutos. Mesmo nesta rota mais curta, o acesso final aos hotéis nas encostas pode acrescentar tempo, dependendo da localização da propriedade e das condições de acesso."
        ]
      },
      {
        "heading": "Mesmo uma rota curta exige o nome completo da hospedagem",
        "paragraphs": [
          "As ruas de Uchisar ficam mais estreitas e íngremes em direção à parte alta da vila, por isso a curta distância até o aeroporto não elimina a necessidade de planejar com cuidado o acesso final ao hotel. O nome completo da hospedagem ajuda a equipe a definir o ponto final correto ou o ponto de desembarque acessível mais próximo.",
          "Chegando por ASR? Veja [[Shuttle do Aeroporto de Kayseri para Uchisar|kayseri-airport-to-uchisar-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto tempo leva do Aeroporto de Nevsehir até Uchisar por estrada?",
        "a": "A estimativa rodoviária usual é de cerca de 35 km / 30–40 minutos, antes de qualquer tempo extra por paradas compartilhadas ou pelo acesso final ao hotel."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "uchisar-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-uchisar-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Nevsehir para Uchisar | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Nevsehir (NAV) para Uchisar: shuttle compartilhado ou Vito/Sprinter privativo, 35 km, 30–40 min, desembarque no hotel e reserva."
  },
  {
    "slug": "nevsehir-airport-to-avanos-shuttle",
    "title": "Shuttle do Aeroporto de Nevsehir para Avanos | Compartilhado e Privativo",
    "description": "Aeroporto de Nevsehir (NAV) para Avanos: shuttle compartilhado ou Vito/Sprinter privativo, 38 km, 35–50 min, desembarque no hotel e reserva.",
    "eyebrow": "NAV → Avanos · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Nevsehir para Avanos",
    "lead": "Viaje do Aeroporto de Nevsehir (NAV) para Avanos em shuttle compartilhado por {{PRICE:nevsehir:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 38 km, com tempo típico de 35–50 minutos. As hospedagens de Avanos ficam espalhadas por uma área maior ao redor do rio, por isso o nome completo do hotel é importante para identificar o ponto final correto.",
    "route": {
      "airport": "nevsehir",
      "town": "avanos",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Aeroporto de Nevsehir para Avanos: cerca de 38 km / 35–50 minutos",
        "paragraphs": [
          "A estimativa rodoviária habitual do Aeroporto de Nevsehir até Avanos é de cerca de 38 km / 35–50 minutos. As hospedagens ficam espalhadas por diferentes partes da cidade, por isso o nome completo da propriedade ajuda a equipe a identificar o ponto final correto em vez de depender apenas de uma localização genérica em “Avanos”."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Avanos fica perto do Aeroporto de Nevsehir?",
        "a": "A estimativa rodoviária habitual é de cerca de 38 km / 35–50 minutos."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "avanos-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-avanos-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Nevsehir para Avanos | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Nevsehir (NAV) para Avanos: shuttle compartilhado ou Vito/Sprinter privativo, 38 km, 35–50 min, desembarque no hotel e reserva."
  },
  {
    "slug": "nevsehir-airport-to-ortahisar-shuttle",
    "title": "Shuttle do Aeroporto de Nevsehir para Ortahisar | Compartilhado e Privativo",
    "description": "Aeroporto de Nevsehir (NAV) para Ortahisar: shuttle compartilhado ou Vito/Sprinter privativo, 45 km, 40–50 min, desembarque no hotel e reserva.",
    "eyebrow": "NAV → Ortahisar · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Nevsehir para Ortahisar",
    "lead": "Viaje do Aeroporto de Nevsehir (NAV) para Ortahisar em shuttle compartilhado por {{PRICE:nevsehir:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 45 km, com tempo típico de 40–50 minutos. Algumas ruas de hospedagens ficam estreitas perto do centro da vila, por isso o acesso final é confirmado a partir da propriedade exata, e não apenas do nome Ortahisar.",
    "route": {
      "airport": "nevsehir",
      "town": "ortahisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Aeroporto de Nevsehir para Ortahisar: cerca de 45 km / 40–50 minutos",
        "paragraphs": [
          "A estimativa rodoviária habitual do Aeroporto de Nevsehir até Ortahisar é de cerca de 45 km / 40–50 minutos. Os últimos minutos dentro da vila podem variar conforme a rua da hospedagem e o acesso disponível para o veículo."
        ]
      },
      {
        "heading": "Por que o nome completo da hospedagem é importante em Ortahisar",
        "paragraphs": [
          "Ortahisar é compacta, e algumas ruas onde ficam hospedagens se estreitam perto do centro da vila. O nome completo da propriedade ajuda a equipe a identificar o ponto de parada correto, pois apenas “Ortahisar” não é preciso o suficiente para planejar o acesso ao hotel.",
          "Vai sair depois por NAV? Veja [[Shuttle de Ortahisar para o Aeroporto de Nevsehir|ortahisar-to-nevsehir-airport-shuttle]] para a viagem de volta."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Ortahisar faz parte da rota do shuttle compartilhado saindo de NAV?",
        "a": "Sim. Há shuttle compartilhado do Aeroporto de Nevsehir (NAV) para hospedagens em Ortahisar."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "ortahisar-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-ortahisar-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Nevsehir para Ortahisar | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Nevsehir (NAV) para Ortahisar: shuttle compartilhado ou Vito/Sprinter privativo, 45 km, 40–50 min, desembarque no hotel e reserva."
  },
  {
    "slug": "nevsehir-airport-to-cavusin-shuttle",
    "title": "Shuttle do Aeroporto de Nevsehir para Cavusin | Compartilhado e Privativo",
    "description": "Aeroporto de Nevsehir (NAV) para Cavusin: shuttle compartilhado ou Vito/Sprinter privativo, 42 km, 40–55 min, desembarque no hotel e reserva.",
    "eyebrow": "NAV → Cavusin · shuttle do aeroporto",
    "h1": "Shuttle do Aeroporto de Nevsehir para Cavusin",
    "lead": "Viaje do Aeroporto de Nevsehir (NAV) para Cavusin em shuttle compartilhado por {{PRICE:nevsehir:shuttle}} por pessoa e por trecho, ou escolha um Vito ou Sprinter privativo. A distância rodoviária usual é de cerca de 42 km, com tempo típico de 40–55 minutos. Em Cavusin há hospedagens junto à estrada principal e outras nas ruas antigas da encosta, por isso o ponto de parada acessível depende do hotel exato.",
    "route": {
      "airport": "nevsehir",
      "town": "cavusin",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Aeroporto de Nevsehir para Cavusin: cerca de 42 km / 40–55 minutos",
        "paragraphs": [
          "A estimativa rodoviária habitual do Aeroporto de Nevsehir até Cavusin é de cerca de 42 km / 40–55 minutos. As hospedagens podem ficar na estrada principal da vila, perto do núcleo antigo ou mais próximas dos acessos ao vale, por isso o nome completo da propriedade é importante para planejar o ponto final correto."
        ]
      },
      {
        "heading": "O trânsito no início da manhã pode afetar a aproximação final",
        "paragraphs": [
          "O movimento matinal nas áreas próximas aos vales e aos locais de decolagem dos balões pode afetar a parte final da rota até Cavusin, mesmo que a distância total desde NAV seja relativamente curta."
        ]
      },
      {
        "heading": "ASR continua sendo uma alternativa quando o voo é melhor",
        "paragraphs": [
          "A opção mais longa é [[Shuttle do Aeroporto de Kayseri para Cavusin|kayseri-airport-to-cavusin-shuttle]]. Compare a tarifa atual de shuttle de cada aeroporto, a conveniência do voo e a distância por estrada antes de decidir."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Cavusin é um destino de shuttle separado de Goreme?",
        "a": "Sim. Cavusin e Goreme são áreas diferentes de embarque e desembarque, por isso o nome completo da hospedagem é necessário para identificar a parada correta."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "cavusin-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-cavusin-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle do Aeroporto de Nevsehir para Cavusin | Compartilhado e Privativo",
    "twitterDescription": "Aeroporto de Nevsehir (NAV) para Cavusin: shuttle compartilhado ou Vito/Sprinter privativo, 42 km, 40–55 min, desembarque no hotel e reserva."
  },
  {
    "slug": "goreme-to-kayseri-airport-shuttle",
    "title": "Shuttle de Goreme para o Aeroporto de Kayseri | Embarque no hotel",
    "description": "Goreme para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 75 km, 60–75 min e embarque no hotel.",
    "eyebrow": "Goreme → ASR · shuttle para o aeroporto",
    "h1": "Shuttle de Goreme para o Aeroporto de Kayseri",
    "lead": "O embarque no hotel em Goreme com destino ao Aeroporto de Kayseri (ASR) está disponível por shuttle compartilhado a {{PRICE:kayseri:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 75 km, com tempo típico de 60–75 minutos. As ruas íngremes e dos hotéis-caverna de Goreme podem acrescentar tempo ao embarque antes de o veículo alcançar a estrada principal. Siga o horário de embarque confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "kayseri",
      "town": "goreme",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "ASR exige uma margem real de saída desde Goreme",
        "paragraphs": [
          "De Goreme ao Aeroporto de Kayseri são cerca de 75 km / 60–75 minutos por estrada. O horário de embarque confirmado também considera outros embarques em hotéis e a margem necessária para chegar ao aeroporto, por isso pode ser mais cedo do que a duração da estrada, isoladamente, sugere."
        ]
      },
      {
        "heading": "Por que o horário de embarque em Goreme pode variar",
        "paragraphs": [
          "Os embarques compartilhados em hotéis de Goreme podem acrescentar tempo antes de o veículo chegar à estrada principal, especialmente quando vários estão programados. Siga o horário confirmado enviado para sua reserva em vez de calcular a saída apenas pelo tempo de viagem. Nas manhãs de balões, o trânsito local também pode aumentar antes de o veículo alcançar a estrada aberta.",
          "Vai voar por NAV? Veja [[Shuttle de Goreme para o Aeroporto de Nevsehir|goreme-to-nevsehir-airport-shuttle]]. Para comparar os dois aeroportos, consulte [[Transfer do Aeroporto para Goreme|goreme-airport-transfer]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Por que o embarque em Goreme pode ser mais cedo do que os 60–75 minutos de estrada sugerem?",
        "a": "Uma saída compartilhada pode incluir tempo para embarques em hotéis, além da margem necessária no aeroporto antes do voo."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "kayseri-airport-to-goreme-shuttle",
      "goreme-airport-transfer",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Goreme para o Aeroporto de Kayseri | Embarque no hotel",
    "twitterDescription": "Goreme para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 75 km, 60–75 min e embarque no hotel."
  },
  {
    "slug": "urgup-to-kayseri-airport-shuttle",
    "title": "Shuttle de Urgup para o Aeroporto de Kayseri | Embarque no hotel",
    "description": "Urgup para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 70 km, 60–75 min e embarque no hotel.",
    "eyebrow": "Urgup → ASR · shuttle para o aeroporto",
    "h1": "Shuttle de Urgup para o Aeroporto de Kayseri",
    "lead": "O embarque no hotel em Urgup com destino ao Aeroporto de Kayseri (ASR) está disponível por shuttle compartilhado a {{PRICE:kayseri:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 70 km, com tempo típico de 60–75 minutos. As hospedagens de Urgup se distribuem entre ruas centrais e áreas nas encostas, por isso o ponto de embarque confirmado é importante antes de começar o trajeto ao aeroporto. Siga o horário confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "kayseri",
      "town": "urgup",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Por que o ponto de embarque em Urgup é importante",
        "paragraphs": [
          "As hospedagens de Urgup se distribuem entre ruas centrais e áreas nas encostas, por isso o próprio embarque no hotel pode acrescentar tempo antes de o veículo chegar à estrada principal. Esteja pronto no ponto confirmado, sem presumir que o veículo conseguirá entrar em todas as vias antigas da cidade."
        ]
      },
      {
        "heading": "Urgup para o Aeroporto de Kayseri: cerca de 70 km / 60–75 minutos",
        "paragraphs": [
          "A estimativa rodoviária é de cerca de 70 km / 60–75 minutos. Siga o horário de embarque confirmado em vez de calcular por conta própria a hora de saída apenas com base na distância.",
          "Para o sentido de chegada, use [[Shuttle do Aeroporto de Kayseri para Urgup|kayseri-airport-to-urgup-shuttle]]. Vai voar por NAV? Veja [[Shuttle de Urgup para o Aeroporto de Nevsehir|urgup-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "O centro de Urgup e as propriedades nas encostas têm acessos de embarque diferentes",
        "paragraphs": [
          "Hotéis centrais costumam ter acesso mais simples para veículos. Propriedades em encostas e hotéis de pedra podem exigir alguns minutos extras para o veículo alcançar o ponto de embarque confirmado, por isso deixe a bagagem pronta com antecedência em saídas de manhã cedo."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "O shuttle compartilhado pode me buscar em um hotel-caverna de Urgup para ir a ASR?",
        "a": "Sim, sujeito ao ponto de acesso do veículo confirmado para essa hospedagem."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "kayseri-airport-to-urgup-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Urgup para o Aeroporto de Kayseri | Embarque no hotel",
    "twitterDescription": "Urgup para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 70 km, 60–75 min e embarque no hotel."
  },
  {
    "slug": "uchisar-to-kayseri-airport-shuttle",
    "title": "Shuttle de Uchisar para o Aeroporto de Kayseri | Embarque no hotel",
    "description": "Uchisar para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 80 km, 70–85 min e embarque no hotel.",
    "eyebrow": "Uchisar → ASR · shuttle para o aeroporto",
    "h1": "Shuttle de Uchisar para o Aeroporto de Kayseri",
    "lead": "O embarque no hotel em Uchisar com destino ao Aeroporto de Kayseri (ASR) está disponível por shuttle compartilhado a {{PRICE:kayseri:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 80 km, com tempo típico de 70–85 minutos. As ruas íngremes da parte alta de Uchisar podem exigir um ponto de embarque acessível em vez de acesso direto a todas as portas de hotéis. Siga o horário confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "kayseri",
      "town": "uchisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Uchisar para o Aeroporto de Kayseri: cerca de 80 km / 70–85 minutos",
        "paragraphs": [
          "A estimativa rodoviária habitual de Uchisar ao Aeroporto de Kayseri é de cerca de 80 km / 70–85 minutos. Como a viagem é relativamente longa, seguir o horário de embarque confirmado é importante para a saída ao aeroporto."
        ]
      },
      {
        "heading": "Por que o ponto de embarque em Uchisar é importante",
        "paragraphs": [
          "As ruas de Uchisar ficam mais estreitas e íngremes em direção à parte alta da vila, por isso o veículo pode precisar usar um ponto alternativo em vez de chegar diretamente a todas as portas. Esteja pronto no ponto confirmado antes de começar a janela de embarque, pois o trajeto mais longo até ASR deixa menos margem para recuperar um atraso na saída.",
          "Vai voar por NAV? Veja [[Shuttle de Uchisar para o Aeroporto de Nevsehir|uchisar-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto tempo leva de Uchisar ao Aeroporto de Kayseri por estrada?",
        "a": "A estimativa rodoviária habitual é de cerca de 80 km / 70–85 minutos."
      },
      {
        "q": "E se meu hotel ficar em uma rua íngreme de Uchisar?",
        "a": "Siga o ponto de embarque confirmado e esteja lá com sua bagagem antes do início da janela de embarque."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "kayseri-airport-to-uchisar-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Uchisar para o Aeroporto de Kayseri | Embarque no hotel",
    "twitterDescription": "Uchisar para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 80 km, 70–85 min e embarque no hotel."
  },
  {
    "slug": "avanos-to-kayseri-airport-shuttle",
    "title": "Shuttle de Avanos para o Aeroporto de Kayseri | Embarque no hotel",
    "description": "Avanos para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 70 km, 60–75 min e embarque no hotel.",
    "eyebrow": "Avanos → ASR · shuttle para o aeroporto",
    "h1": "Shuttle de Avanos para o Aeroporto de Kayseri",
    "lead": "O embarque no hotel em Avanos com destino ao Aeroporto de Kayseri (ASR) está disponível por shuttle compartilhado a {{PRICE:kayseri:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 70 km, com tempo típico de 60–75 minutos. As hospedagens de Avanos ficam espalhadas por diferentes partes da cidade, por isso o nome completo do hotel ajuda a confirmar o ponto correto de embarque. Siga o horário confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "kayseri",
      "town": "avanos",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Avanos para o Aeroporto de Kayseri: cerca de 70 km / 60–75 minutos",
        "paragraphs": [
          "A estimativa de 60–75 minutos cobre apenas o trajeto rodoviário. Em uma saída compartilhada, siga o horário de embarque confirmado enviado para sua reserva, pois os embarques em hotéis e a margem de chegada ao aeroporto são considerados separadamente do tempo de estrada.",
          "As hospedagens de Avanos se distribuem por diferentes partes da cidade, por isso o nome completo da propriedade ajuda a equipe a confirmar o ponto correto de embarque, em vez de depender de uma localização genérica em “Avanos”.",
          "Vai voar por NAV? Veja [[Shuttle de Avanos para o Aeroporto de Nevsehir|avanos-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Onde o shuttle vai me buscar em Avanos para ir ao Aeroporto de Kayseri?",
        "a": "O embarque é organizado na hospedagem confirmada ou no ponto acessível mais próximo, conforme o acesso do veículo."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "kayseri-airport-to-avanos-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Avanos para o Aeroporto de Kayseri | Embarque no hotel",
    "twitterDescription": "Avanos para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 70 km, 60–75 min e embarque no hotel."
  },
  {
    "slug": "ortahisar-to-kayseri-airport-shuttle",
    "title": "Shuttle de Ortahisar para o Aeroporto de Kayseri | Embarque no hotel",
    "description": "Ortahisar para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 75 km, 60–75 min e embarque no hotel.",
    "eyebrow": "Ortahisar → ASR · shuttle para o aeroporto",
    "h1": "Shuttle de Ortahisar para o Aeroporto de Kayseri",
    "lead": "O embarque no hotel em Ortahisar com destino ao Aeroporto de Kayseri (ASR) está disponível por shuttle compartilhado a {{PRICE:kayseri:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 75 km, com tempo típico de 60–75 minutos. As ruas estreitas da parte antiga da vila podem influenciar os primeiros minutos do embarque, por isso o ponto de encontro confirmado é importante. Siga o horário de embarque confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "kayseri",
      "town": "ortahisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Ortahisar para o Aeroporto de Kayseri: cerca de 75 km / 60–75 minutos",
        "paragraphs": [
          "A estimativa rodoviária cobre apenas o trajeto; o horário real de embarque também depende de outros embarques compartilhados em hotéis e da margem de chegada ao aeroporto. O acesso pela parte antiga da vila pode influenciar os primeiros minutos, por isso o ponto confirmado para sua hospedagem é a referência importante para começar a viagem, e não apenas a distância por estrada."
        ]
      },
      {
        "heading": "Por que o horário de embarque em Ortahisar é importante",
        "paragraphs": [
          "Um veículo compartilhado pode fazer outros embarques em hotéis antes de deixar Ortahisar, e as ruas estreitas da vila podem influenciar o tempo necessário para chegar ao ponto confirmado. Deixe a bagagem pronta antes do início da janela de embarque para que o veículo siga até o Aeroporto de Kayseri sem atrasos desnecessários.",
          "Vai voar por NAV? Veja [[Shuttle de Ortahisar para o Aeroporto de Nevsehir|ortahisar-to-nevsehir-airport-shuttle]]. Para o sentido de chegada, consulte [[Shuttle do Aeroporto de Kayseri para Ortahisar|kayseri-airport-to-ortahisar-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Por que devo estar pronto com antecedência para um embarque Ortahisar–ASR?",
        "a": "Uma saída compartilhada pode incluir outros embarques em hotéis, por isso siga o horário confirmado enviado para sua reserva."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:kayseri:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "kayseri-airport-to-ortahisar-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Ortahisar para o Aeroporto de Kayseri | Embarque no hotel",
    "twitterDescription": "Ortahisar para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 75 km, 60–75 min e embarque no hotel."
  },
  {
    "slug": "cavusin-to-kayseri-airport-shuttle",
    "title": "Shuttle de Cavusin para o Aeroporto de Kayseri | Embarque no hotel",
    "description": "Cavusin para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 75 km, 65–80 min e embarque no hotel.",
    "eyebrow": "Cavusin → ASR · shuttle para o aeroporto",
    "h1": "Shuttle de Cavusin para o Aeroporto de Kayseri",
    "lead": "Vai sair da Capadócia pelo Aeroporto de Kayseri Erkilet (ASR)? Se você está hospedado em Cavusin (Çavuşin), pode reservar um shuttle compartilhado ou um transfer privativo com embarque no hotel. Não é necessário ir primeiro até Göreme para pegar o transporte ao aeroporto.",
    "introParagraphs": [
      "O trajeto tem aproximadamente 75 km e costuma levar de 65 a 80 minutos por estrada. O horário de embarque será organizado considerando os dados do seu voo, as possíveis paradas do shuttle compartilhado e o tempo necessário para chegar ao aeroporto."
    ],
    "route": {
      "airport": "kayseri",
      "town": "cavusin",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Como funciona o horário de embarque para o Aeroporto de Kayseri?",
        "paragraphs": [
          "O horário de embarque em Cavusin é organizado de acordo com os dados do seu voo de partida e a programação do transfer. O shuttle compartilhado não funciona com horários fixos iguais para todos os passageiros e pode passar por outros hotéis antes de seguir para o Aeroporto de Kayseri.",
          "O trajeto por estrada costuma levar entre 65 e 80 minutos, mas esse tempo representa apenas a viagem de carro, não o horário em que você será buscado no hotel. A organização também considera as demais paradas e o tempo necessário para chegar ao aeroporto antes do voo.",
          "Informaremos seu horário de embarque separadamente, depois de organizar o serviço. Siga sempre as instruções confirmadas e não calcule por conta própria o horário de saída usando apenas a duração estimada do trajeto.",
          "Se a sua companhia aérea oferecer check-in online, recomendamos realizá-lo com antecedência para facilitar os procedimentos antes do embarque no aeroporto. O check-in online é uma recomendação, não uma exigência do nosso transfer.",
          "Se o voo sair de madrugada ou nas primeiras horas da manhã, deixe as malas prontas e siga as instruções de embarque recebidas."
        ]
      },
      {
        "heading": "Onde acontece o embarque nos hotéis de Cavusin?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Em Cavusin, buscamos os passageiros diretamente no hotel quando o veículo consegue acessar a entrada com segurança. As hospedagens ficam entre Göreme e Avanos, na estrada principal, no centro histórico e perto dos vales."
          },
          {
            "kind": "subheading",
            "text": "Hotéis próximos à estrada entre Göreme e Avanos"
          },
          {
            "kind": "paragraph",
            "text": "As hospedagens próximas à estrada principal geralmente oferecem acesso mais simples para os veículos do que aquelas situadas nas partes mais altas do vilarejo."
          },
          {
            "kind": "paragraph",
            "text": "Nesses hotéis, o embarque costuma ocorrer diretamente na entrada acessível."
          },
          {
            "kind": "subheading",
            "text": "Hotéis-caverna no centro histórico de Cavusin"
          },
          {
            "kind": "paragraph",
            "text": "A parte antiga de Cavusin, nas proximidades da Igreja de São João Batista, reúne hospedagens em encostas e construções históricas."
          },
          {
            "kind": "paragraph",
            "text": "Algumas ruas são estreitas ou não permitem que o veículo de transfer chegue com segurança até a porta do hotel."
          },
          {
            "kind": "paragraph",
            "text": "Somente quando o veículo não puder chegar com segurança à entrada do hotel, indicaremos com antecedência um ponto próximo e adequado para o embarque."
          },
          {
            "kind": "paragraph",
            "text": "Antes de sair da hospedagem, confira o local e o horário de embarque confirmados, especialmente se o seu voo partir nas primeiras horas da manhã."
          },
          {
            "kind": "subheading",
            "text": "Hospedagens perto do Vale das Rosas e do Vale Vermelho"
          },
          {
            "kind": "paragraph",
            "text": "Algumas propriedades ficam nas áreas de acesso ao Vale das Rosas (Rose Valley / Güllüdere) e ao Vale Vermelho (Red Valley / Kızılçukur), fora do trecho principal da vila."
          },
          {
            "kind": "paragraph",
            "text": "Para hospedagens próximas aos vales, informe o nome completo do hotel para que possamos verificar o acesso."
          }
        ]
      },
      {
        "heading": "Shuttle compartilhado ou transfer privativo: qual escolher?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Para ir de Cavusin ao Aeroporto de Kayseri, você pode optar pelo shuttle compartilhado ou reservar um veículo exclusivo."
          },
          {
            "kind": "paragraph",
            "text": "A escolha depende do número de passageiros, da quantidade de bagagem e da sua preferência por viajar com outras pessoas ou apenas com seu grupo."
          },
          {
            "kind": "subheading",
            "text": "Shuttle compartilhado para o aeroporto"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:shuttle}} por pessoa, por trecho**"
          },
          {
            "kind": "paragraph",
            "text": "É uma alternativa para quem viaja sozinho, em casal ou em grupos pequenos."
          },
          {
            "kind": "paragraph",
            "text": "O veículo pode passar por outros hotéis para buscar passageiros com reservas confirmadas antes de seguir para o Aeroporto de Kayseri."
          },
          {
            "kind": "paragraph",
            "text": "O horário de embarque é organizado conforme os voos e a operação do serviço, sem uma tabela fixa de saídas a cada hora."
          },
          {
            "kind": "subheading",
            "text": "Transfer privativo em Mercedes Vito"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:vito}} por veículo, por trecho**"
          },
          {
            "kind": "paragraph",
            "text": "O Mercedes Vito transporta até 5 passageiros. O veículo é reservado exclusivamente para sua reserva, sem paradas em outros hotéis para buscar pessoas de reservas independentes."
          },
          {
            "kind": "paragraph",
            "text": "É uma opção para casais, famílias ou pequenos grupos que preferem viajar juntos, sem compartilhar o veículo com outros passageiros."
          },
          {
            "kind": "subheading",
            "text": "Transfer privativo em Mercedes Sprinter"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:sprinter}} por veículo, por trecho**"
          },
          {
            "kind": "paragraph",
            "text": "O Mercedes Sprinter atende grupos de até 16 passageiros, com cobrança por veículo."
          },
          {
            "kind": "paragraph",
            "text": "Pode ser uma alternativa interessante para famílias maiores e grupos que desejam sair de Cavusin no mesmo transporte."
          },
          {
            "kind": "paragraph",
            "text": "A capacidade de passageiros não significa espaço ilimitado para malas grandes. Caso seu grupo tenha muitas bagagens ou equipamentos volumosos, informe isso ao solicitar a reserva."
          },
          {
            "kind": "subheading",
            "text": "Vai viajar em grupo? Compare o valor total"
          },
          {
            "kind": "paragraph",
            "text": "Compare o total do shuttle (tarifa por pessoa × número de passageiros) com a tarifa por veículo do Sprinter."
          },
          {
            "kind": "paragraph",
            "text": "O Sprinter leva até 16 passageiros; a quantidade e o tamanho das bagagens também devem ser considerados."
          },
          {
            "kind": "paragraph",
            "text": "Para conhecer as opções de veículos exclusivos, consulte nosso [[transfer privativo na Capadócia|private-airport-transfer-cappadocia]]."
          }
        ]
      },
      {
        "heading": "Alterações de voo, bagagens e pagamento",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Se a companhia aérea alterar o horário de partida ou o número do seu voo, envie os dados atualizados pelo WhatsApp assim que possível. A equipe verificará a programação do transfer e informará se será necessário ajustar o horário de embarque."
          },
          {
            "kind": "paragraph",
            "text": "Para solicitar o serviço, informe os nomes dos passageiros, a data da viagem, o número do voo de saída, o nome completo do hotel e um contato de WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Se estiver viajando com várias malas grandes, equipamentos esportivos ou outros volumes especiais, avise antecipadamente para que a opção de transporte seja avaliada."
          },
          {
            "kind": "paragraph",
            "text": "Você pode solicitar somente a ida ao aeroporto ou selecionar ida e volta no formulário. Os dois sentidos da viagem são organizados conforme os respectivos voos."
          },
          {
            "kind": "paragraph",
            "text": "**Pagamento:** o valor é pago em dinheiro diretamente ao motorista. Aceitamos liras turcas (TRY), dólares americanos (USD), euros (EUR) ou libras esterlinas (GBP). Não aceitamos cartões de crédito ou débito, Apple Pay, Google Pay nem pagamentos online."
          },
          {
            "kind": "subheading",
            "text": "Reserva antecipada, disponibilidade e confirmação pelo WhatsApp"
          },
          {
            "kind": "paragraph",
            "text": "Recomendamos reservar seu transfer de Cavusin para o Aeroporto de Kayseri com a maior antecedência possível, especialmente se você pretende utilizar o shuttle compartilhado."
          },
          {
            "kind": "paragraph",
            "text": "As solicitações de última hora podem ser mais difíceis de atender, pois precisamos verificar a disponibilidade de vagas e organizar os horários de embarque nos hotéis. Por isso, reservar com antecedência ajuda a evitar dificuldades na organização do seu transporte."
          },
          {
            "kind": "paragraph",
            "text": "Você pode entrar em contato diretamente pelo WhatsApp ou enviar uma solicitação pelo formulário do nosso site. Verificaremos a disponibilidade e organizaremos sua reserva de acordo com os dados do voo."
          },
          {
            "kind": "paragraph",
            "text": "**O envio de uma solicitação não significa que a reserva já esteja confirmada. Seu transfer estará confirmado somente depois que você receber nossa mensagem de confirmação pelo WhatsApp.**"
          },
          {
            "kind": "paragraph",
            "text": "Informe um número de WhatsApp ativo e acompanhe nossas mensagens para receber a confirmação da reserva e os detalhes do embarque."
          }
        ]
      },
      {
        "heading": "Seu voo sai do Aeroporto de Nevsehir?",
        "paragraphs": [
          "O Aeroporto de Kayseri Erkilet (ASR) e o Aeroporto de Nevsehir Kapadokya (NAV) são aeroportos diferentes que atendem à região da Capadócia.",
          "Antes de reservar, confira o código do aeroporto indicado na passagem aérea.",
          "Se seu voo sair de NAV, consulte a página do [[shuttle de Cavusin para o Aeroporto de Nevsehir|cavusin-to-nevsehir-airport-shuttle]] e escolha o aeroporto correto no formulário."
        ]
      }
    ],
    "faq": [
      {
        "q": "A que horas vou ser buscado no hotel?",
        "a": "No shuttle compartilhado, normalmente buscamos você no hotel cerca de 3 horas antes do seu voo. Esse horário pode variar de acordo com o seu voo e o trajeto do shuttle. Enviamos o horário exato de embarque pelo WhatsApp antes do transfer. No transfer privativo, você escolhe o horário de embarque."
      },
      {
        "q": "Vou ter tempo suficiente no aeroporto?",
        "a": "No nosso shuttle compartilhado, a chegada ao aeroporto normalmente é planejada para cerca de 75–90 minutos antes do seu voo. Os aeroportos de Kayseri e Nevsehir são menores que o Aeroporto de Istambul, e os procedimentos costumam levar menos tempo. Transportamos mais de 400 passageiros todos os dias e, até hoje, não recebemos nenhum relato de passageiros que tenham perdido o voo por causa do nosso serviço de transfer. Recomendamos fazer o check-in online para agilizar os procedimentos."
      },
      {
        "q": "Posso ir mais cedo para o aeroporto?",
        "a": "Claro. Basta nos escrever pelo WhatsApp. Se tivermos um shuttle mais cedo com lugares disponíveis, podemos incluir você nele. Se quiser sair no horário que você escolher, pode reservar um transfer privativo."
      },
      {
        "q": "Como faço o check-in online?",
        "a": "Você pode fazer o check-in online no site ou no aplicativo da companhia aérea em que comprou a passagem. Recomendamos concluir antes de ser buscado no hotel."
      },
      {
        "q": "Preciso estar pronto antes do horário de embarque?",
        "a": "Sim. Pedimos que esteja pronto no saguão do hotel cerca de 10 minutos antes do horário de embarque informado."
      },
      {
        "q": "O que faço se o shuttle atrasar?",
        "a": "Basta nos escrever pelo WhatsApp. Vamos verificar a situação do seu shuttle e manter você informado."
      },
      {
        "q": "Posso cancelar meu transfer?",
        "a": "O cancelamento é gratuito. Se possível, avise com pelo menos 24 horas de antecedência. Não há pagamento antecipado, portanto não há reembolso a processar."
      },
      {
        "q": "Quanto custa o transfer de Cavusin para o Aeroporto de Kayseri?",
        "a": "O shuttle compartilhado custa {{PRICE:kayseri:shuttle}} por pessoa e por trecho. O transfer privativo em Mercedes Vito custa {{PRICE:kayseri:vito}} por veículo, para até 5 passageiros. O Mercedes Sprinter custa {{PRICE:kayseri:sprinter}} por veículo, para até 16 passageiros."
      },
      {
        "q": "O shuttle busca passageiros em hotéis-caverna na parte antiga de Cavusin?",
        "a": "O embarque pode ser organizado para hotéis dessa região, desde que o veículo consiga chegar e parar com segurança. Quando o acesso direto à entrada não for possível, será informado um ponto próximo e adequado para o embarque."
      },
      {
        "q": "O que acontece se o horário do meu voo mudar?",
        "a": "Envie o novo horário ou número do voo pelo WhatsApp assim que receber a alteração. A equipe verificará a programação e informará se o embarque precisará ser ajustado. A mudança não deve ser considerada automaticamente confirmada."
      },
      {
        "q": "O transfer privativo faz paradas para buscar outros passageiros?",
        "a": "Não. O veículo privativo é reservado para o seu grupo e não busca passageiros de outras reservas. O local de embarque, porém, continua sujeito às condições de acesso da hospedagem."
      },
      {
        "q": "Posso reservar ida e volta entre Cavusin e o Aeroporto de Kayseri?",
        "a": "Sim. O formulário permite selecionar ida e volta. Informe os dados dos voos correspondentes para que cada trecho seja organizado corretamente. Os horários de embarque serão comunicados conforme a programação de cada serviço. Para o trecho de chegada, veja também o [[shuttle do Aeroporto de Kayseri para Cavusin|kayseri-airport-to-cavusin-shuttle]]."
      }
    ],
    "related": [
      "kayseri-airport-to-cavusin-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Cavusin para o Aeroporto de Kayseri | Embarque no hotel",
    "twitterDescription": "Cavusin para o Aeroporto de Kayseri (ASR): shuttle compartilhado ou transfer privativo Vito/Sprinter, 75 km, 65–80 min e embarque no hotel."
  },
  {
    "slug": "goreme-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Goreme para o Aeroporto de Nevsehir | Embarque no hotel",
    "description": "Goreme para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 40 km, 35–45 min e embarque no hotel.",
    "eyebrow": "Goreme → NAV · shuttle para o aeroporto",
    "h1": "Shuttle de Goreme para o Aeroporto de Nevsehir",
    "lead": "O embarque no hotel em Goreme com destino ao Aeroporto de Nevsehir (NAV) está disponível por shuttle compartilhado a {{PRICE:nevsehir:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 40 km, com tempo típico de 35–45 minutos. As ruas íngremes e dos hotéis-caverna de Goreme podem acrescentar tempo local ao embarque antes de o veículo chegar à estrada principal. Siga o horário de embarque confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "nevsehir",
      "town": "goreme",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Goreme para o Aeroporto de Nevsehir: cerca de 40 km / 35–45 minutos",
        "paragraphs": [
          "O trajeto rodoviário é relativamente curto, mas o horário de embarque confirmado também considera outros embarques em hotéis e a margem necessária para chegar ao aeroporto."
        ]
      },
      {
        "heading": "O embarque em hotel-caverna pode acrescentar tempo antes de sair de Goreme",
        "paragraphs": [
          "A estrada de Goreme até NAV é curta, mas uma hospedagem em caverna ou em uma encosta ainda pode acrescentar tempo local antes de o veículo deixar Goreme. Em uma saída cedo, mantenha a bagagem pronta e esteja no ponto confirmado no horário, mesmo que o trajeto até NAV seja relativamente curto.",
          "Para voos por Kayseri, use [[Shuttle de Goreme para o Aeroporto de Kayseri|goreme-to-kayseri-airport-shuttle]]. Para comparar os dois aeroportos, consulte [[Transfer do Aeroporto para Goreme|goreme-airport-transfer]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Qual é a distância de Goreme até o Aeroporto de Nevsehir?",
        "a": "A estimativa rodoviária habitual é de cerca de 40 km / 35–45 minutos. O trânsito e outros embarques confirmados podem alterar o tempo total."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-goreme-shuttle",
      "goreme-airport-transfer",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Goreme para o Aeroporto de Nevsehir | Embarque no hotel",
    "twitterDescription": "Goreme para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 40 km, 35–45 min e embarque no hotel."
  },
  {
    "slug": "urgup-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Urgup para o Aeroporto de Nevsehir | Embarque no hotel",
    "description": "Urgup para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 50 km, 45–60 min e embarque no hotel.",
    "eyebrow": "Urgup → NAV · shuttle para o aeroporto",
    "h1": "Shuttle de Urgup para o Aeroporto de Nevsehir",
    "lead": "O embarque no hotel em Urgup com destino ao Aeroporto de Nevsehir (NAV) está disponível por shuttle compartilhado a {{PRICE:nevsehir:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 50 km, com tempo típico de 45–60 minutos. As hospedagens de Urgup se distribuem entre ruas centrais e áreas nas encostas, por isso o ponto de embarque confirmado é importante antes de começar o trajeto ao aeroporto. Siga o horário confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "nevsehir",
      "town": "urgup",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Urgup para o Aeroporto de Nevsehir: cerca de 50 km / 45–60 minutos",
        "paragraphs": [
          "A estimativa rodoviária cobre apenas o trajeto; o horário real de embarque também depende de outros embarques compartilhados em hotéis e da margem de chegada ao aeroporto."
        ]
      },
      {
        "heading": "Por que o ponto de embarque confirmado é importante em Urgup",
        "paragraphs": [
          "Algumas hospedagens na parte antiga de Urgup podem exigir um ponto de embarque alternativo, dependendo do acesso do veículo. Siga o ponto confirmado para sua reserva em vez de depender apenas da estimativa rodoviária.",
          "Vai voar por Kayseri? Veja [[Shuttle de Urgup para o Aeroporto de Kayseri|urgup-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto tempo leva de Urgup ao Aeroporto de Nevsehir por estrada?",
        "a": "A estimativa rodoviária habitual é de cerca de 50 km / 45–60 minutos."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-urgup-shuttle",
      "kayseri-airport-to-urgup-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Urgup para o Aeroporto de Nevsehir | Embarque no hotel",
    "twitterDescription": "Urgup para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 50 km, 45–60 min e embarque no hotel."
  },
  {
    "slug": "uchisar-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Uchisar para o Aeroporto de Nevsehir | Embarque no hotel",
    "description": "Uchisar para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 35 km, 30–40 min e embarque no hotel.",
    "eyebrow": "Uchisar → NAV · shuttle para o aeroporto",
    "h1": "Shuttle de Uchisar para o Aeroporto de Nevsehir",
    "lead": "O embarque no hotel em Uchisar com destino ao Aeroporto de Nevsehir (NAV) está disponível por shuttle compartilhado a {{PRICE:nevsehir:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 35 km, com tempo típico de 30–40 minutos. As ruas íngremes da parte alta de Uchisar podem exigir um ponto de embarque acessível em vez de acesso direto a todas as portas de hotéis. Siga o horário de embarque confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "nevsehir",
      "town": "uchisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Uchisar para o Aeroporto de Nevsehir: cerca de 35 km / 30–40 minutos",
        "paragraphs": [
          "A estimativa rodoviária é de cerca de 35 km / 30–40 minutos, mas o horário confirmado de embarque também considera outros embarques em hotéis e a margem de chegada ao aeroporto."
        ]
      },
      {
        "heading": "Mesmo uma distância curta exige um ponto de embarque confirmado",
        "paragraphs": [
          "As ruas de Uchisar ficam mais estreitas e íngremes em direção à parte alta da vila, por isso a curta distância até o aeroporto não elimina a necessidade de um ponto de embarque específico e confirmado, em vez de uma localização genérica em “Uchisar”.",
          "Vai voar por ASR? Veja [[Shuttle de Uchisar para o Aeroporto de Kayseri|uchisar-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Os 30–40 minutos são suficientes para eu calcular sozinho o horário de saída do hotel?",
        "a": "Não. Os 30–40 minutos são apenas a estimativa rodoviária. Siga o horário confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto."
      },
      {
        "q": "Por que vocês precisam do número do meu voo de saída do Aeroporto de Nevsehir?",
        "a": "Ele ajuda a equipe a confirmar seu voo de partida e a planejar o horário de embarque da sua reserva."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-uchisar-shuttle",
      "kayseri-airport-to-uchisar-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Uchisar para o Aeroporto de Nevsehir | Embarque no hotel",
    "twitterDescription": "Uchisar para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 35 km, 30–40 min e embarque no hotel."
  },
  {
    "slug": "avanos-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Avanos para o Aeroporto de Nevsehir | Embarque no hotel",
    "description": "Avanos para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 38 km, 35–50 min e embarque no hotel.",
    "eyebrow": "Avanos → NAV · shuttle para o aeroporto",
    "h1": "Shuttle de Avanos para o Aeroporto de Nevsehir",
    "lead": "O embarque no hotel em Avanos com destino ao Aeroporto de Nevsehir (NAV) está disponível por shuttle compartilhado a {{PRICE:nevsehir:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 38 km, com tempo típico de 35–50 minutos. As hospedagens de Avanos ficam espalhadas por diferentes partes da cidade, por isso o nome completo do hotel ajuda a confirmar o ponto correto de embarque. Siga o horário confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "nevsehir",
      "town": "avanos",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Avanos para o Aeroporto de Nevsehir: cerca de 38 km / 35–50 minutos",
        "paragraphs": [
          "A estimativa rodoviária cobre apenas o trajeto; o horário real de embarque também depende de outros embarques compartilhados em hotéis e da margem de chegada ao aeroporto. As hospedagens de Avanos ficam espalhadas por diferentes partes da cidade, por isso o nome completo da propriedade ajuda a equipe a confirmar o ponto correto de embarque em vez de depender de uma localização genérica em “Avanos”.",
          "Vai voar por ASR? Veja [[Shuttle de Avanos para o Aeroporto de Kayseri|avanos-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Quanto tempo leva de Avanos ao Aeroporto de Nevsehir por estrada?",
        "a": "A estimativa rodoviária habitual é de cerca de 38 km / 35–50 minutos."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-avanos-shuttle",
      "kayseri-airport-to-avanos-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Avanos para o Aeroporto de Nevsehir | Embarque no hotel",
    "twitterDescription": "Avanos para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 38 km, 35–50 min e embarque no hotel."
  },
  {
    "slug": "ortahisar-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Ortahisar para o Aeroporto de Nevsehir | Embarque no hotel",
    "description": "Ortahisar para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 45 km, 40–50 min e embarque no hotel.",
    "eyebrow": "Ortahisar → NAV · shuttle para o aeroporto",
    "h1": "Shuttle de Ortahisar para o Aeroporto de Nevsehir",
    "lead": "O embarque no hotel em Ortahisar com destino ao Aeroporto de Nevsehir (NAV) está disponível por shuttle compartilhado a {{PRICE:nevsehir:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 45 km, com tempo típico de 40–50 minutos. As ruas estreitas da parte antiga da vila podem influenciar os primeiros minutos do embarque, por isso o ponto de encontro confirmado é importante. Siga o horário de embarque confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "nevsehir",
      "town": "ortahisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Ortahisar para o Aeroporto de Nevsehir: cerca de 45 km / 40–50 minutos",
        "paragraphs": [
          "A estimativa rodoviária cobre apenas o trajeto; o horário real de embarque também depende de outros embarques compartilhados em hotéis e da margem de chegada ao aeroporto. O acesso pela parte antiga da vila pode influenciar os primeiros minutos, por isso o ponto confirmado para sua hospedagem é o que realmente importa ao planejar a saída."
        ]
      },
      {
        "heading": "Mesmo uma viagem curta até NAV exige um embarque confirmado em Ortahisar",
        "paragraphs": [
          "O trajeto até o Aeroporto de Nevsehir é relativamente curto, mas as ruas estreitas da vila ainda podem influenciar onde o shuttle compartilhado consegue encontrar você. Use o ponto confirmado para sua hospedagem e esteja pronto antes da janela de embarque, em vez de planejar a saída apenas com base nos 40–50 minutos de estrada.",
          "Vai voar por ASR? Veja [[Shuttle de Ortahisar para o Aeroporto de Kayseri|ortahisar-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Onde o shuttle vai me buscar em Ortahisar para ir ao Aeroporto de Nevsehir?",
        "a": "O embarque é organizado na hospedagem confirmada ou no ponto acessível mais próximo, conforme o acesso do veículo."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-ortahisar-shuttle",
      "kayseri-airport-to-ortahisar-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Ortahisar para o Aeroporto de Nevsehir | Embarque no hotel",
    "twitterDescription": "Ortahisar para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 45 km, 40–50 min e embarque no hotel."
  },
  {
    "slug": "cavusin-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Cavusin para o Aeroporto de Nevsehir | Embarque no hotel",
    "description": "Cavusin para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 42 km, 40–55 min e embarque no hotel.",
    "eyebrow": "Cavusin → NAV · shuttle para o aeroporto",
    "h1": "Shuttle de Cavusin para o Aeroporto de Nevsehir",
    "lead": "O embarque no hotel em Cavusin com destino ao Aeroporto de Nevsehir (NAV) está disponível por shuttle compartilhado a {{PRICE:nevsehir:shuttle}} por pessoa e por trecho ou por Vito/Sprinter privativo. A distância rodoviária usual é de cerca de 42 km, com tempo típico de 40–55 minutos. As hospedagens de Cavusin podem ficar perto da estrada principal, da vila antiga ou de áreas próximas aos vales, por isso o ponto de embarque confirmado é importante. Siga o horário confirmado, que também considera outros embarques compartilhados e a margem de chegada ao aeroporto.",
    "route": {
      "airport": "nevsehir",
      "town": "cavusin",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Cavusin para o Aeroporto de Nevsehir: cerca de 42 km / 40–55 minutos",
        "paragraphs": [
          "A estimativa rodoviária é de cerca de 42 km / 40–55 minutos, mas o horário confirmado de embarque também considera outros embarques compartilhados em hotéis e a margem de chegada ao aeroporto."
        ]
      },
      {
        "heading": "Um ponto de embarque claro importa mais do que a curta distância",
        "paragraphs": [
          "As hospedagens de Cavusin podem se distribuir entre a estrada da vila e áreas próximas aos vales. Um ponto de embarque claro e confirmado ajuda a evitar atrasos causados por encontros no lugar errado. O acesso do veículo a todas as entradas não é garantido, por isso siga o ponto confirmado ou o ponto acessível mais próximo.",
          "Vai voar por ASR? Veja [[Shuttle de Cavusin para o Aeroporto de Kayseri|cavusin-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Transfer privativo nesta rota",
        "paragraphs": [
          "Prefere um veículo exclusivo? O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16. Veja [[Transfer privativo do Aeroporto|private-airport-transfer-cappadocia]] para todos os detalhes."
        ]
      }
    ],
    "faq": [
      {
        "q": "A atividade dos balões no início da manhã afeta saídas de Cavusin para NAV?",
        "a": "Em algumas manhãs ela pode deixar as ruas locais mais movimentadas, por isso esteja pronto no ponto de embarque confirmado."
      },
      {
        "q": "Onde o shuttle vai me buscar em Cavusin para ir ao Aeroporto de Nevsehir?",
        "a": "O embarque é organizado na hospedagem confirmada ou no ponto acessível mais próximo, conforme o acesso do veículo."
      },
      {
        "q": "Posso reservar um veículo privativo nesta rota em vez do shuttle compartilhado?",
        "a": "Sim. O Vito privativo custa {{PRICE:nevsehir:vito}} por veículo e trecho para até 5 passageiros, e o Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16, ambos por veículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-cavusin-shuttle",
      "kayseri-airport-to-cavusin-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Cavusin para o Aeroporto de Nevsehir | Embarque no hotel",
    "twitterDescription": "Cavusin para o Aeroporto de Nevsehir (NAV): shuttle compartilhado ou transfer privativo Vito/Sprinter, 42 km, 40–55 min e embarque no hotel."
  },
  {
    "slug": "cappadocia-airport",
    "title": "Guia dos Aeroportos da Capadócia | NAV, ASR e Shuttle",
    "description": "Guia dos aeroportos da Capadócia: Nevsehir Kapadokya (NAV), Kayseri (ASR), transfer para Goreme, shuttle compartilhado e opções privativas.",
    "eyebrow": "Guia de aeroportos",
    "h1": "Aeroportos da Capadócia: NAV, ASR e Transfer para Hotéis",
    "lead": "A expressão “Aeroporto da Capadócia” pode se referir ao Aeroporto Nevsehir Kapadokya (NAV), enquanto o Aeroporto de Kayseri (ASR) também é muito usado em viagens à região. Para a reserva, o código que aparece na sua passagem aérea é o que realmente importa.",
    "sections": [
      {
        "heading": "Qual é o Aeroporto da Capadócia?",
        "paragraphs": [
          "O Aeroporto Nevsehir Kapadokya usa o código IATA **NAV** e é o aeroporto cujo nome oficial inclui Kapadokya/Capadócia. No planejamento de viagem, porém, “aeroporto da Capadócia” também é usado de forma ampla para as duas principais portas de entrada da região: NAV e o Aeroporto de Kayseri **ASR**. Por isso, na reserva do transfer para o hotel, use o código que aparece na passagem, e não apenas a palavra Capadócia.",
          "Se ainda estiver escolhendo o voo, compare [[Aeroporto mais próximo da Capadócia|nearest-airport-to-cappadocia]] e [[Kayseri ou Nevsehir para a Capadócia|kayseri-or-nevsehir-airport-for-cappadocia]] antes de comprar a passagem. Se a viagem começar com um voo doméstico a partir de Istambul, [[de Istambul para a Capadócia|istanbul-to-cappadocia]] explica como o voo se liga ao transfer após o desembarque."
        ]
      },
      {
        "heading": "Aeroporto Nevsehir Kapadokya (NAV)",
        "paragraphs": [
          "NAV normalmente oferece o trajeto rodoviário mais curto para a região central da Capadócia. As estimativas publicadas incluem Goreme em cerca de **40 km / 35–45 minutos**, Uchisar 35 km / 30–40 minutos, Avanos 38 km / 35–50 minutos, Cavusin 42 km / 40–55 minutos, Ortahisar 45 km / 40–50 minutos e Urgup 50 km / 45–60 minutos, antes de possíveis paradas compartilhadas.",
          "O [[shuttle do Aeroporto de Nevsehir|nevsehir-airport-shuttle]] custa **{{PRICE:nevsehir:shuttle}} por pessoa e por trecho**. No privativo, a tarifa de ida é Vito {{PRICE:nevsehir:vito}} para até 5 passageiros ou Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho para até 16."
        ]
      },
      {
        "heading": "Aeroporto de Kayseri (ASR)",
        "paragraphs": [
          "ASR fica mais distante por estrada, mas é muito usado para a Capadócia porque horários e disponibilidade de voos podem tornar a viagem total mais conveniente. Goreme fica a cerca de **75 km / 60–75 minutos**, e as outras cidades atendidas costumam ficar na faixa de 70–80 km antes de paradas compartilhadas.",
          "O [[shuttle do Aeroporto de Kayseri|kayseri-airport-shuttle]] custa **{{PRICE:kayseri:shuttle}} por pessoa e por trecho**. No privativo, a tarifa por veículo e trecho é Vito {{PRICE:kayseri:vito}} ou Sprinter {{PRICE:kayseri:sprinter}}. Compare a tarifa atual de ASR junto com horário do voo e distância por estrada."
        ]
      },
      {
        "heading": "Aeroporto da Capadócia para Goreme: primeiro identifique NAV ou ASR",
        "paragraphs": [
          "Goreme pode ser acessada pelos dois aeroportos, então “Aeroporto da Capadócia para Goreme” não é específico o suficiente para uma reserva. Para NAV, use [[Nevsehir para Goreme|nevsehir-airport-to-goreme-shuttle]]; para ASR, [[Kayseri para Goreme|kayseri-airport-to-goreme-shuttle]]. A página [[Transfer do Aeroporto para Goreme|goreme-airport-transfer]] reúne as duas opções, acesso a hotéis-caverna e detalhes do embarque de volta."
        ]
      },
      {
        "heading": "Do aeroporto ao hotel: shuttle ou veículo privativo",
        "paragraphs": [
          "O shuttle compartilhado é a principal opção econômica para Goreme, Urgup, Uchisar, Avanos, Ortahisar e Cavusin. A tarifa atual é de {{PRICE:kayseri:shuttle}} por pessoa e por trecho saindo de ASR e {{PRICE:nevsehir:shuttle}} por pessoa e por trecho saindo de NAV. Como é compartilhado, outros passageiros e paradas em hotéis podem fazer parte do percurso. Quem quiser um veículo exclusivo pode escolher Vito ou Sprinter; as tarifas privativas são por veículo, e não por pessoa. Para uma visão geral dos serviços, veja [[transfer do aeroporto da Capadócia|cappadocia-airport-transfer]]; em [[preços de transfer do aeroporto|airport-transfer-prices]] ficam reunidas as tarifas atuais separadas por aeroporto.",
          "A solicitação de reserva reúne aeroporto, sentido da viagem, dados do voo, hotel, contato de WhatsApp e nomes dos passageiros. O pagamento é feito em dinheiro ao motorista depois da confirmação."
        ]
      },
      {
        "heading": "Voltando da Capadócia para o aeroporto",
        "paragraphs": [
          "Na saída, a pergunta útil deixa de ser “qual é o Aeroporto da Capadócia?” e passa a ser “qual aeroporto aparece no meu voo de saída?”. Use [[Capadócia para o Aeroporto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]] para NAV ou [[Capadócia para o Aeroporto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] para ASR. O horário de embarque é confirmado a partir do voo real e do plano de embarque compartilhado, e não por uma regra fixa de relógio."
        ]
      },
      {
        "heading": "NAV ou ASR: confirme o código na sua passagem",
        "paragraphs": [
          "A expressão “Aeroporto da Capadócia” pode indicar Nevsehir Kapadokya (NAV), enquanto Kayseri (ASR) também é amplamente usado. Para reservar, precisamos do código que aparece na sua passagem. Se ainda não escolheu o voo, consulte [[Aeroporto mais próximo da Capadócia|nearest-airport-to-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Existe mesmo um aeroporto chamado Aeroporto da Capadócia?",
        "a": "Nevsehir Kapadokya (NAV) leva Kapadokya/Capadócia no nome oficial. Kayseri (ASR) também é um dos principais aeroportos usados para a região."
      },
      {
        "q": "Qual é o código do Aeroporto da Capadócia?",
        "a": "Não existe um único código para todos os viajantes. NAV é Nevsehir Kapadokya e ASR é Kayseri."
      },
      {
        "q": "Qual aeroporto da Capadócia fica mais perto de Goreme?",
        "a": "Nevsehir Kapadokya (NAV) fica mais perto de Goreme por estrada."
      },
      {
        "q": "Quanto custa o shuttle saindo de NAV ou ASR?",
        "a": "Saindo de Kayseri (ASR), custa {{PRICE:kayseri:shuttle}} por pessoa e por trecho; de Nevsehir (NAV), {{PRICE:nevsehir:shuttle}} por pessoa e por trecho para as áreas hoteleiras centrais atendidas."
      },
      {
        "q": "O que significa NAV Airport?",
        "a": "NAV é o código IATA do Aeroporto Nevsehir Kapadokya."
      },
      {
        "q": "Posso usar o Aeroporto de Kayseri para ir a Goreme?",
        "a": "Sim. ASR fica mais longe por estrada do que NAV, mas é uma porta de entrada comum para a Capadócia."
      },
      {
        "q": "Goreme tem aeroporto próprio?",
        "a": "Não. Os voos comerciais usam NAV ou ASR."
      },
      {
        "q": "Posso chegar por NAV e sair por ASR?",
        "a": "Sim, mas cada trecho deve ser confirmado separadamente porque a rota e a tarifa privativa são verificadas para o aeroporto correspondente."
      }
    ],
    "related": [
      "nearest-airport-to-cappadocia",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-airport-transfer"
    ],
    "twitterTitle": "Guia dos Aeroportos da Capadócia | NAV, ASR e Shuttle",
    "twitterDescription": "Guia de Nevsehir (NAV) e Kayseri (ASR): códigos, preços do shuttle, opções privativas e cidades atendidas."
  },
  {
    "slug": "nearest-airport-to-cappadocia",
    "title": "Aeroporto Mais Próximo da Capadócia | NAV x ASR",
    "description": "Qual aeroporto fica mais perto da Capadócia? Compare Nevsehir NAV e Kayseri ASR por distância, tempo de transfer e preço do shuttle para Goreme e outras cidades.",
    "eyebrow": "Guia para escolher o aeroporto",
    "h1": "Aeroporto Mais Próximo da Capadócia",
    "lead": "O Aeroporto de Nevsehir geralmente fica mais perto por estrada da região central da Capadócia, mas Kayseri ainda pode ser a melhor opção quando o horário ou a tarifa do voo são mais convenientes.",
    "sections": [
      {
        "heading": "A Capadócia tem duas opções práticas de aeroporto",
        "paragraphs": [
          "Nevsehir Kapadokya (NAV) e Kayseri Erkilet (ASR) são os principais aeroportos usados por quem se hospeda na região central da Capadócia. NAV fica mais perto de Goreme, Uchisar e muitas áreas centrais; ASR exige mais estrada, mas pode ter um voo que se encaixe melhor no roteiro."
        ]
      },
      {
        "heading": "O mais próximo nem sempre é o melhor",
        "paragraphs": [
          "Um transfer mais curto ajuda, mas um horário ruim ou uma conexão cara podem anular essa vantagem. Compare a viagem completa desde a sua origem, e não apenas os quilômetros finais por estrada. O shuttle custa {{PRICE:kayseri:shuttle}} por pessoa e por trecho a partir de ASR e {{PRICE:nevsehir:shuttle}} por pessoa e por trecho a partir de NAV."
        ]
      },
      {
        "heading": "Exemplo: Goreme",
        "paragraphs": [
          "NAV para Goreme tem aproximadamente 40 km / 35–45 minutos. ASR para Goreme tem cerca de 75 km / 60–75 minutos antes de paradas compartilhadas. Para acesso ao hotel e detalhes da chegada, compare [[Nevsehir para Goreme|nevsehir-airport-to-goreme-shuttle]] com [[Kayseri para Goreme|kayseri-airport-to-goreme-shuttle]]."
        ]
      },
      {
        "heading": "Outras cidades podem mudar a comparação",
        "paragraphs": [
          "Uchisar fica especialmente perto de NAV, enquanto Kayseri pode fazer mais sentido em acessos a leste, como Urgup. Compare sempre a cidade onde você realmente vai se hospedar, em vez de tratar toda a Capadócia como se fosse Goreme."
        ]
      },
      {
        "heading": "Aeroporto mais próximo de Uchisar, Goreme e Urgup",
        "paragraphs": [
          "NAV tem uma vantagem clara de distância para Uchisar e Goreme. Urgup fica mais a leste, então a diferença é menor do que em Uchisar. Avanos, Ortahisar e Cavusin têm números próprios de rota. Confira a cidade real do hotel antes de decidir o que “mais próximo” significa para a sua viagem."
        ]
      },
      {
        "heading": "O nome do aeroporto não muda a cobertura de hotéis",
        "paragraphs": [
          "Os shuttles de ASR e NAV atendem as mesmas cidades centrais incluídas. Escolher Kayseri não significa perder acesso a Goreme ou Uchisar; significa apenas uma viagem rodoviária mais longa. Da mesma forma, NAV não garante uma viagem total mais rápida se a conexão aérea for pior."
        ]
      },
      {
        "heading": "Compare shuttle e transfer privativo por aeroporto",
        "paragraphs": [
          "O shuttle custa {{PRICE:nevsehir:shuttle}} por pessoa e por trecho em NAV e {{PRICE:kayseri:shuttle}} por pessoa e por trecho em ASR. No privativo, os valores por veículo e trecho são {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}} em NAV para Vito/Sprinter e {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}} em ASR. Compare os valores atuais do aeroporto escolhido."
        ]
      }
    ],
    "faq": [
      {
        "q": "Qual é o aeroporto mais próximo da Capadócia?",
        "a": "Nevsehir Kapadokya (NAV) geralmente é o principal aeroporto mais próximo da região central; Kayseri (ASR) é a outra grande porta de entrada."
      },
      {
        "q": "O Aeroporto de Kayseri fica longe da Capadócia?",
        "a": "Fica mais distante por estrada do que NAV, mas continua sendo um aeroporto comum e prático para a região."
      },
      {
        "q": "Qual aeroporto fica mais perto de Goreme?",
        "a": "Aeroporto de Nevsehir."
      },
      {
        "q": "O shuttle é mais barato saindo de NAV?",
        "a": "As tarifas atuais são {{PRICE:kayseri:shuttle}} por pessoa e por trecho a partir de Kayseri e {{PRICE:nevsehir:shuttle}} por pessoa e por trecho a partir de Nevsehir."
      },
      {
        "q": "Qual aeroporto fica mais perto de Uchisar?",
        "a": "Nevsehir Kapadokya (NAV) tem uma forte vantagem de distância para Uchisar."
      },
      {
        "q": "Qual aeroporto devo escolher se o voo para Kayseri for muito melhor?",
        "a": "Compare a viagem completa. Um voo melhor para ASR pode compensar o transfer rodoviário mais longo."
      }
    ],
    "related": [
      "cappadocia-airport",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Aeroporto Mais Próximo da Capadócia | NAV x ASR",
    "twitterDescription": "Compare Nevsehir (NAV) e Kayseri (ASR) por distância, tempo de transfer, preço do shuttle e acesso às cidades da Capadócia."
  },
  {
    "slug": "kayseri-or-nevsehir-airport-for-cappadocia",
    "title": "Kayseri ou Nevsehir para a Capadócia? | Comparação ASR x NAV",
    "description": "Kayseri ou Nevsehir para a Capadócia? Compare ASR e NAV por distância até Goreme, horários de voo e preços atuais de shuttle e transfer privativo.",
    "eyebrow": "Comparação de aeroportos",
    "h1": "Kayseri ou Nevsehir: qual aeroporto escolher para a Capadócia?",
    "lead": "Nevsehir costuma ser mais perto por estrada; Kayseri pode ser a melhor viagem quando oferece um voo mais conveniente. O shuttle custa {{PRICE:nevsehir:shuttle}} por pessoa e por trecho em NAV e {{PRICE:kayseri:shuttle}} por pessoa e por trecho em ASR, então compare o itinerário completo e a tarifa atual.",
    "sections": [
      {
        "heading": "A diferença principal é a distância por estrada",
        "paragraphs": [
          "NAV fica mais perto de Goreme, Uchisar e de boa parte da região central. ASR exige uma viagem rodoviária mais longa para essas áreas. A vantagem muda um pouco conforme a cidade do hotel, então compare o destino real, não apenas uma distância genérica para “Capadócia”. Para os detalhes de cada serviço, compare o [[shuttle do Aeroporto de Nevsehir|nevsehir-airport-shuttle]] com o [[shuttle do Aeroporto de Kayseri|kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Horário e preço do voo podem superar a vantagem de NAV",
        "paragraphs": [
          "Um voo direto ou com horário muito melhor para Kayseri pode deixar a viagem total mais simples, mesmo com mais estrada depois do pouso. Se NAV exigir uma conexão ruim, espera longa ou tarifa muito maior, a diferença terrestre pode deixar de ser decisiva. O [[guia de aeroportos da Capadócia|cappadocia-airport]] explica por que os dois códigos aparecem no planejamento da viagem."
        ]
      },
      {
        "heading": "Compare o preço do shuttle nos dois aeroportos",
        "paragraphs": [
          "O shuttle custa **{{PRICE:nevsehir:shuttle}} por pessoa e por trecho em NAV** e **{{PRICE:kayseri:shuttle}} por pessoa e por trecho em ASR**. Compare o aeroporto pelo voo, pela distância e pela tarifa atual, pois cada aeroporto tem seu próprio preço de shuttle."
        ]
      },
      {
        "heading": "Compare os preços do transfer privativo por aeroporto",
        "paragraphs": [
          "Em NAV, Vito custa {{PRICE:nevsehir:vito}} por veículo e trecho e Sprinter {{PRICE:nevsehir:sprinter}} por veículo e trecho. Em ASR, Vito custa {{PRICE:kayseri:vito}} por veículo e trecho e Sprinter {{PRICE:kayseri:sprinter}} por veículo e trecho. Para famílias ou grupos, essa diferença pode pesar mais do que para quem usará o shuttle compartilhado."
        ]
      },
      {
        "heading": "Compare a cidade exata do hotel",
        "paragraphs": [
          "Uchisar tem uma vantagem forte de NAV; Goreme também fica bem mais perto de Nevsehir. Urgup, Avanos, Ortahisar e Cavusin têm distâncias próprias. As tabelas abaixo usam as mesmas cifras publicadas nas rotas específicas do site."
        ]
      },
      {
        "heading": "Chegada e saída podem usar aeroportos diferentes",
        "paragraphs": [
          "Você pode chegar por NAV e sair por ASR, ou o contrário. Nesse caso, trate cada trecho como uma viagem específica para aquele aeroporto, pois a rota, o horário e a tarifa privativa são confirmados para cada aeroporto. Envie os dois voos para confirmação."
        ]
      },
      {
        "heading": "Decisão prática",
        "paragraphs": [
          "Se os voos forem parecidos em preço e horário, NAV normalmente oferece menos estrada para a parte central da Capadócia. Se ASR tiver um voo muito melhor, a viagem rodoviária maior pode valer a pena. Não escolha apenas pelo nome do aeroporto."
        ]
      }
    ],
    "faq": [
      {
        "q": "Qual é melhor para Goreme: Kayseri ou Nevsehir?",
        "a": "NAV é mais perto por estrada, mas ASR pode ser melhor se oferecer um voo claramente mais conveniente."
      },
      {
        "q": "O shuttle custa mais saindo de Kayseri?",
        "a": "Kayseri custa {{PRICE:kayseri:shuttle}} por pessoa e por trecho; Nevsehir custa {{PRICE:nevsehir:shuttle}} por pessoa e por trecho."
      },
      {
        "q": "Como os preços do transfer privativo se comparam entre os dois aeroportos?",
        "a": "Os preços atuais por veículo e por trecho são NAV: Vito {{PRICE:nevsehir:vito}} e Sprinter {{PRICE:nevsehir:sprinter}}; ASR: Vito {{PRICE:kayseri:vito}} e Sprinter {{PRICE:kayseri:sprinter}}."
      },
      {
        "q": "Posso chegar por um aeroporto e sair pelo outro?",
        "a": "Sim. Confirme cada trecho separadamente com o voo e aeroporto corretos."
      },
      {
        "q": "Qual aeroporto é mais perto de Uchisar?",
        "a": "Nevsehir Kapadokya Airport (NAV)."
      }
    ],
    "related": [
      "nearest-airport-to-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Kayseri ou Nevsehir para a Capadócia? | ASR x NAV",
    "twitterDescription": "Kayseri ou Nevsehir para a Capadócia? Compare ASR e NAV por distância até Goreme, horários de voo e preços atuais de shuttle e transfer privativo."
  },
  {
    "slug": "cappadocia-shared-shuttle-vs-private-transfer",
    "title": "Shuttle Compartilhado x Transfer privativo na Capadócia",
    "description": "Compare shuttle compartilhado e transfer privativo na Capadócia: preços atuais, Vito/Sprinter, capacidade, paradas, horários e cobertura.",
    "eyebrow": "Compare as opções",
    "h1": "Shuttle Compartilhado x Transfer privativo na Capadócia",
    "lead": "O shuttle compartilhado tem tarifa por aeroporto: {{PRICE:kayseri:shuttle}} por pessoa e por trecho saindo de ASR e {{PRICE:nevsehir:shuttle}} por pessoa e por trecho saindo de NAV. O transfer privativo cobra por veículo e é indicado para quem quer um carro exclusivo, grupos maiores ou menos paradas alheias à reserva.",
    "sections": [
      {
        "heading": "Como funciona o shuttle compartilhado",
        "paragraphs": [
          "O shuttle reúne passageiros confirmados com voos e hotéis compatíveis. Pode haver outras pessoas e paradas em diferentes hospedagens no mesmo percurso. A tarifa é **{{PRICE:kayseri:shuttle}} por pessoa e por trecho em Kayseri** e **{{PRICE:nevsehir:shuttle}} por pessoa e por trecho em Nevsehir**. Os detalhes de reserva do [[shuttle compartilhado|cappadocia-shuttle-transfer]] estão na página do serviço."
        ]
      },
      {
        "heading": "Como funciona o transfer privativo",
        "paragraphs": [
          "No privativo, o veículo é dedicado à sua reserva. O Vito leva até 5 passageiros e o Sprinter até 16. O preço é por veículo, e não por pessoa: Kayseri {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}} e Nevsehir {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}} para Vito/Sprinter por trecho. Para capacidades e funcionamento do veículo exclusivo, veja [[transfer privativo|private-airport-transfer-cappadocia]]."
        ]
      },
      {
        "heading": "Quando o shuttle faz mais sentido",
        "paragraphs": [
          "Para uma ou duas pessoas, ou pequenos grupos que aceitam compartilhar o veículo, o shuttle costuma ser a opção de melhor custo. A tarifa deve ser conferida para o aeroporto escolhido, pois ASR e NAV são mantidos separadamente. [[Preços de transfer do aeroporto|airport-transfer-prices]] reúne a mesma estrutura de tarifas por aeroporto."
        ]
      },
      {
        "heading": "Quando o privativo pode compensar",
        "paragraphs": [
          "Grupos maiores podem encontrar um custo por pessoa competitivo no Sprinter, especialmente em Nevsehir. O privativo também elimina paradas de outros passageiros e oferece um veículo exclusivo, embora o acesso final ao hotel ainda dependa das condições da rua."
        ]
      },
      {
        "heading": "Cobertura das localidades",
        "paragraphs": [
          "O shuttle compartilhado atende Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar. A reserva deve incluir a cidade e o nome completo da hospedagem para confirmar o ponto correto."
        ]
      },
      {
        "heading": "Acesso a hotéis não muda só porque o veículo é privativo",
        "paragraphs": [
          "Um Vito pode entrar em algumas ruas onde um veículo maior teria mais dificuldade, mas nenhuma categoria garante acesso à porta de toda hospedagem histórica. Em ruas estreitas ou íngremes, usa-se o ponto seguro mais próximo quando necessário."
        ]
      },
      {
        "heading": "Preço total depende do tamanho do grupo",
        "paragraphs": [
          "No shuttle, use a tarifa do aeroporto selecionado — {{PRICE:kayseri:shuttle}} por pessoa e por trecho em ASR ou {{PRICE:nevsehir:shuttle}} por pessoa e por trecho em NAV — e multiplique pelo número de passageiros e pelo número de trechos. No privativo, use o preço do veículo dentro da capacidade escolhida. Em ida e volta, o total é exatamente o dobro."
        ]
      },
      {
        "heading": "Escolha pela viagem real, não apenas pelo rótulo do serviço",
        "paragraphs": [
          "Compare número de passageiros, aeroporto, necessidade de um veículo exclusivo e tolerância a paradas compartilhadas. Depois, confirme voo, hotel e passageiros pelo WhatsApp antes de considerar a reserva concluída."
        ]
      }
    ],
    "faq": [
      {
        "q": "Qual opção é mais barata para uma pessoa?",
        "a": "Normalmente o shuttle compartilhado: {{PRICE:kayseri:shuttle}} por pessoa e por trecho em ASR ou {{PRICE:nevsehir:shuttle}} por pessoa e por trecho em NAV."
      },
      {
        "q": "O transfer privativo é cobrado por pessoa?",
        "a": "Não. Vito e Sprinter são cobrados por veículo dentro da capacidade indicada."
      },
      {
        "q": "Quantas pessoas cabem no Vito e no Sprinter?",
        "a": "Vito até 5 passageiros; Sprinter até 16."
      },
      {
        "q": "O shuttle faz paradas em outros hotéis?",
        "a": "Pode fazer, porque é um serviço compartilhado organizado com outros passageiros confirmados."
      },
      {
        "q": "O privativo chega sempre à porta do hotel?",
        "a": "Não necessariamente. O acesso final depende de a rua permitir uma parada segura do veículo."
      },
      {
        "q": "Qual é a cobertura do shuttle compartilhado?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar."
      }
    ],
    "related": [
      "cappadocia-shuttle-transfer",
      "private-airport-transfer-cappadocia",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle Compartilhado x Transfer privativo na Capadócia",
    "twitterDescription": "Compare shuttle compartilhado e transfer privativo na Capadócia: preços atuais, Vito/Sprinter, capacidade, paradas, horários e cobertura."
  },
  {
    "slug": "cappadocia-cave-hotel-airport-transfer",
    "title": "Transfer para hotéis-caverna na Capadócia | Acesso e embarque",
    "description": "Transfer do aeroporto para hotéis-caverna na Capadócia: informe o nome completo da hospedagem, entenda ruas estreitas e confirme o ponto de embarque acessível ou desembarque.",
    "eyebrow": "Acesso a hotéis-caverna",
    "h1": "Transfer do Aeroporto para hotéis-caverna na Capadócia",
    "lead": "Vai se hospedar em um hotel-caverna na Capadócia? Oferecemos shuttle compartilhado e transfer privativo dos aeroportos de Kayseri (ASR) e Nevsehir (NAV) para hotéis em Goreme, Uchisar, Urgup, Ortahisar, Cavusin e Avanos.",
    "introParagraphs": [
      "Na maioria das hospedagens, o veículo pode realizar o desembarque ou a busca na entrada do hotel. Quando o acesso é limitado, utilizamos um ponto próximo onde seja possível parar com segurança. O serviço é organizado de acordo com o aeroporto, a localização da hospedagem e os dados do seu voo."
    ],
    "sections": [
      {
        "heading": "Como funciona o transfer até um hotel-caverna?",
        "paragraphs": [
          "Os hotéis-caverna fazem parte da paisagem histórica da Capadócia. Alguns foram construídos em encostas ou adaptados a partir de antigas casas de pedra, mas isso não significa que todos tenham acesso difícil.",
          "Muitos estabelecimentos possuem entradas acessíveis a veículos. Outros ficam em ruas inclinadas, estreitas ou com restrições para manobras.",
          "O importante é identificar corretamente a hospedagem antes da viagem. Informe o nome completo que aparece na sua reserva e a localidade onde ficará hospedado. Assim, podemos organizar o ponto de embarque ou desembarque adequado."
        ]
      },
      {
        "heading": "Diferenças de acesso entre as regiões da Capadócia",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Goreme: hotéis em encostas e no centro histórico"
          },
          {
            "kind": "paragraph",
            "text": "Goreme reúne hotéis-caverna próximos ao centro e hospedagens situadas em ruas mais elevadas. A facilidade de acesso depende da localização de cada estabelecimento, e não apenas da distância até o centro."
          },
          {
            "kind": "paragraph",
            "text": "Se você reservou um hotel nessa região, consulte também nosso [[guia de transfer do aeroporto para Goreme|goreme-airport-transfer]]."
          },
          {
            "kind": "subheading",
            "text": "Uchisar: hospedagens próximas ao castelo"
          },
          {
            "kind": "paragraph",
            "text": "Na região histórica de Uchisar, alguns hotéis ficam em ruas inclinadas ou nas proximidades da formação rochosa do castelo. Certas entradas são acessíveis por veículos, enquanto outras exigem atenção ao local de parada."
          },
          {
            "kind": "subheading",
            "text": "Urgup e Ortahisar: casas históricas e ruas antigas"
          },
          {
            "kind": "paragraph",
            "text": "Em Urgup, há hotéis instalados em construções tradicionais, inclusive na região de Esbelli. Ortahisar também possui hospedagens próximas ao núcleo histórico e à sua formação rochosa central."
          },
          {
            "kind": "paragraph",
            "text": "Nessas localidades, o acesso varia conforme a rua e a entrada utilizada pelo hotel."
          },
          {
            "kind": "subheading",
            "text": "Cavusin e Avanos: diferentes tipos de hospedagem"
          },
          {
            "kind": "paragraph",
            "text": "Cavusin possui estabelecimentos próximos à estrada principal e outros na parte antiga do povoado, em áreas elevadas."
          },
          {
            "kind": "paragraph",
            "text": "Em Avanos, há hospedagens junto ao centro urbano e ao rio Kızılırmak, além de propriedades em outras áreas da localidade. A localização exata continua sendo importante para planejar o serviço."
          }
        ]
      },
      {
        "heading": "Chegada à Capadócia e saída para o aeroporto",
        "paragraphs": [
          "Quando seu voo chega a Kayseri ou Nevsehir, o motorista acompanha os dados de chegada informados na reserva.",
          "No aeroporto, o encontro é realizado na saída do terminal, com uma placa com seu nome. Depois de retirar a bagagem, dirija-se ao ponto indicado para encontrar o motorista.",
          "Se o voo informado sofrer um atraso normal, acompanhamos o horário atualizado de chegada, sem cobrança adicional pelo tempo de espera.",
          "Se a companhia aérea alterar o número do voo ou transferir sua reserva para outro voo, envie os novos dados pelo WhatsApp o quanto antes para que possamos revisar o atendimento.",
          "Para o percurso de volta, do hotel ao aeroporto, o horário de busca é organizado de acordo com os dados do voo de saída e informado separadamente."
        ]
      },
      {
        "heading": "Shuttle compartilhado ou transfer privativo?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Shuttle compartilhado"
          },
          {
            "kind": "paragraph",
            "text": "O shuttle compartilhado é uma alternativa econômica para viajantes individuais, casais e pequenos grupos."
          },
          {
            "kind": "paragraph",
            "text": "**Kayseri (ASR): {{PRICE:kayseri:shuttle}} por pessoa e trecho.**"
          },
          {
            "kind": "paragraph",
            "text": "**Nevsehir (NAV): {{PRICE:nevsehir:shuttle}} por pessoa e trecho.**"
          },
          {
            "kind": "paragraph",
            "text": "Durante o percurso, podem ocorrer paradas para outros passageiros em diferentes hotéis."
          },
          {
            "kind": "subheading",
            "text": "Transfer privativo"
          },
          {
            "kind": "paragraph",
            "text": "O transfer privativo é reservado exclusivamente para seu grupo, sem paradas para buscar passageiros de outras reservas."
          },
          {
            "kind": "paragraph",
            "text": "O Mercedes Vito atende até 5 passageiros e o Mercedes Sprinter atende até 16, respeitando as condições de bagagem."
          },
          {
            "kind": "paragraph",
            "text": "Os preços variam conforme o aeroporto e o veículo escolhido. Consulte as tarifas atuais de Vito e Sprinter no resumo de preços desta página ou na página de [[transfer privativo na Capadócia|private-airport-transfer-cappadocia]]."
          },
          {
            "kind": "paragraph",
            "text": "Um veículo menor pode facilitar o acesso em determinadas ruas, mas nenhum tipo de veículo garante entrada em todas as vias históricas."
          }
        ]
      },
      {
        "heading": "Bagagem, reserva e pagamento",
        "paragraphs": [
          "Se você estiver viajando com várias malas grandes, carrinho de bebê ou equipamentos volumosos, informe isso ao reservar. Dependendo do tamanho da bagagem e do grupo, pode ser necessário verificar a opção de transporte mais adequada.",
          "Para solicitar o serviço, tenha em mãos os nomes dos passageiros, o número do voo, a data da viagem, o nome completo do hotel e um contato de WhatsApp.",
          "Você pode reservar apenas a chegada, apenas a saída ou os dois trajetos.",
          "O pagamento é feito em dinheiro diretamente ao motorista. Aceitamos liras turcas (TRY), dólares americanos (USD), euros (EUR) e libras esterlinas (GBP)."
        ]
      }
    ],
    "faq": [
      {
        "q": "É possível reservar um transfer para hotéis-caverna fora de Goreme?",
        "a": "Sim. Atendemos as principais áreas de hospedagem da Capadócia, incluindo Uchisar, Urgup, Ortahisar, Cavusin e Avanos, conforme a disponibilidade e a localização do estabelecimento."
      },
      {
        "q": "Qual aeroporto devo selecionar, Kayseri ou Nevsehir?",
        "a": "Selecione o aeroporto indicado na sua passagem aérea. Kayseri utiliza o código ASR e Nevsehir utiliza NAV. Os dois aeroportos possuem trajetos diferentes até as localidades da Capadócia."
      },
      {
        "q": "O que acontece se meu voo de chegada atrasar?",
        "a": "Acompanhamos o horário atualizado do voo informado na reserva e não cobramos taxa adicional pela espera decorrente de um atraso normal."
      },
      {
        "q": "Um veículo privativo pode chegar mais perto do hotel?",
        "a": "Em algumas ruas, um veículo menor pode oferecer mais facilidade de acesso. Entretanto, o local de parada depende das condições reais da via e da possibilidade de estacionar com segurança."
      },
      {
        "q": "Posso reservar a chegada e a saída do aeroporto na mesma reserva?",
        "a": "Sim. Escolha a opção de ida e volta e informe os dados dos dois voos. Os horários e os pontos de encontro serão organizados para cada trajeto."
      }
    ],
    "related": [
      "goreme-airport-transfer",
      "private-airport-transfer-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "relatedDescriptions": {
      "goreme-airport-transfer": "Planejamento do transfer para hotéis de Goreme e informações sobre os aeroportos ASR e NAV.",
      "private-airport-transfer-cappadocia": "Veículos exclusivos para grupos de até 5 ou 16 passageiros, com tarifas por aeroporto.",
      "kayseri-airport-shuttle": "Opções de transporte do Aeroporto de Kayseri para as localidades atendidas na Capadócia.",
      "nevsehir-airport-shuttle": "Transfer do Aeroporto de Nevsehir para as principais áreas de hospedagem da Capadócia."
    },
    "twitterTitle": "Transfer para hotéis-caverna na Capadócia",
    "twitterDescription": "Embarque e desembarque em hotéis-caverna das áreas atendidas, com nome completo da hospedagem, observações de acesso e pontos confirmados."
  },
  {
    "slug": "istanbul-to-cappadocia",
    "title": "Istambul para a Capadócia | Voo e Shuttle do Aeroporto",
    "description": "Istambul para a Capadócia: voe de IST/SAW para Kayseri ASR ou Nevsehir NAV e continue em um shuttle de aeroporto reservado até o hotel na Capadócia.",
    "eyebrow": "Guia de voo + transfer",
    "h1": "Istambul para a Capadócia: Voo e Transfer do Aeroporto",
    "lead": "Para a maioria dos visitantes, a rota prática é voar de Istambul para Kayseri (ASR) ou Nevsehir (NAV) e depois continuar em um shuttle reservado com antecedência até o hotel.",
    "sections": [
      {
        "heading": "Voe em vez de tratar o trajeto como um transfer rodoviário",
        "paragraphs": [
          "Este serviço não opera um shuttle compartilhado direto por estrada de Istambul para a Capadócia. O normal é voar de Istanbul Airport (IST) ou Sabiha Gokcen (SAW) para ASR ou NAV e continuar de lá em shuttle do aeroporto."
        ]
      },
      {
        "heading": "Escolha ASR ou NAV pensando no itinerário completo",
        "paragraphs": [
          "NAV fica mais perto por estrada de muitos hotéis da Capadócia; ASR pode ter um horário ou uma tarifa de voo que compense o trajeto terrestre mais longo. O shuttle custa {{PRICE:nevsehir:shuttle}} por pessoa e por trecho em NAV e {{PRICE:kayseri:shuttle}} por pessoa e por trecho em ASR, então compare o voo e a tarifa atual."
        ]
      },
      {
        "heading": "Depois de pousar na Capadócia",
        "paragraphs": [
          "Retire a bagagem, siga as instruções de encontro confirmadas pelo WhatsApp e use o nome da reserva para se identificar no aeroporto. A reserva precisa do número correto do voo, hotel, nomes dos passageiros."
        ]
      },
      {
        "heading": "Áreas de desembarque nos hotéis",
        "paragraphs": [
          "O serviço compartilhado atende Goreme, Urgup, Uchisar, Avanos, Cavusin e Ortahisar."
        ]
      },
      {
        "heading": "Organize o transfer a partir do voo, não apenas do aeroporto de Istambul",
        "paragraphs": [
          "Istambul tem dois aeroportos principais, IST e SAW, enquanto na ponta da Capadócia normalmente são usados ASR ou NAV. Para o transfer, o dado importante é o voo que realmente pousa em Kayseri ou Nevsehir. Informe esse número para que a coordenação da chegada corresponda ao pouso correto."
        ]
      },
      {
        "heading": "Reserve tempo para retirar a bagagem antes de encontrar o shuttle",
        "paragraphs": [
          "O shuttle não começa na porta do avião. Depois do pouso, conclua a retirada da bagagem e siga para o ponto de encontro usando as instruções confirmadas pelo WhatsApp. Isso é especialmente útil para quem faz conexão em Istambul e pode estar cansado ou pouco familiarizado com o aeroporto final."
        ]
      },
      {
        "heading": "A volta para Istambul segue o fluxo hotel → aeroporto",
        "paragraphs": [
          "Na viagem de volta, o shuttle busca na área confirmada do hotel e segue para ASR ou NAV, de onde parte o voo doméstico para Istambul. Use o [[guia Capadócia para Istambul|cappadocia-to-istanbul]] e combine o embarque no hotel com o aeroporto de saída e a cidade real da hospedagem."
        ]
      }
    ],
    "faq": [
      {
        "q": "Há shuttle direto de Istambul para a Capadócia?",
        "a": "Não como parte deste serviço compartilhado de aeroporto. Voe para ASR ou NAV e use o shuttle a partir de lá."
      },
      {
        "q": "Quais aeroportos de Istambul têm voos para a Capadócia?",
        "a": "Viajantes costumam usar IST ou SAW para voos a Kayseri ou Nevsehir; consulte os horários atuais das companhias para as suas datas."
      },
      {
        "q": "Qual aeroporto da Capadócia devo escolher?",
        "a": "NAV fica mais perto por estrada; ASR pode ser melhor se o horário do voo for mais conveniente."
      },
      {
        "q": "Quanto custa o shuttle depois do pouso?",
        "a": "Saindo de ASR, custa {{PRICE:kayseri:shuttle}} por pessoa e por trecho; de NAV, {{PRICE:nevsehir:shuttle}} por pessoa e por trecho."
      },
      {
        "q": "Devo reservar o shuttle usando o número do meu voo em Istambul?",
        "a": "Use o número do voo que pousa em Kayseri ou Nevsehir para a chegada à Capadócia."
      },
      {
        "q": "Posso reservar o shuttle de volta para o meu voo a Istambul?",
        "a": "Sim. Use o voo de saída de ASR ou NAV e a direção Hotel → Aeroporto."
      },
      {
        "q": "A retirada de bagagem está incluída no tempo de estrada publicado?",
        "a": "Não. As estimativas rodoviárias começam depois dos procedimentos no aeroporto; a bagagem é retirada antes do início do trajeto de shuttle."
      }
    ],
    "related": [
      "cappadocia-airport",
      "cappadocia-to-istanbul",
      "nearest-airport-to-cappadocia",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Istambul para a Capadócia: Voo e Transfer do Aeroporto",
    "twitterDescription": "Istambul para a Capadócia: voe de IST/SAW para Kayseri ASR ou Nevsehir NAV e continue em um shuttle de aeroporto reservado até o hotel na Capadócia."
  },
  {
    "slug": "cappadocia-to-istanbul",
    "title": "Capadócia para Istambul | Shuttle ao Aeroporto e Voo",
    "description": "Guia Capadócia para Istambul: embarque no hotel para NAV ou ASR, planejamento do voo, contexto de distância e horário de embarque.",
    "eyebrow": "Capadócia → Istambul",
    "h1": "Capadócia para Istambul: Shuttle do Hotel e Voo",
    "lead": "Para a maioria dos viajantes em estadias curtas, a volta prática é um embarque no hotel para Nevsehir (NAV) ou Kayseri (ASR), seguido de voo para Istambul. O shuttle cobre o trecho hotel → aeroporto; a parte até Istambul é aérea.",
    "sections": [
      {
        "heading": "O transfer para o aeroporto é a primeira etapa, não toda a viagem até Istambul",
        "paragraphs": [
          "Este serviço **não** opera um shuttle compartilhado por estrada da Capadócia até Istambul. Reserve o trecho do hotel até o aeroporto na Capadócia e depois use a passagem aérea de NAV ou ASR para Istambul. Assim, um serviço regional de aeroporto fica separado de uma viagem intermunicipal muito mais longa."
        ]
      },
      {
        "heading": "Escolha NAV ou ASR a partir do voo de saída",
        "paragraphs": [
          "NAV costuma ficar mais perto de Goreme, Uchisar e outras cidades centrais. ASR fica mais distante, mas pode oferecer um horário ou tarifa de voo melhores. O shuttle compartilhado do hotel para o aeroporto custa **{{PRICE:nevsehir:shuttle}} por pessoa e por trecho para NAV** e **{{PRICE:kayseri:shuttle}} por pessoa e por trecho para ASR**; as tarifas privativas por veículo e trecho são NAV {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}} e ASR {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}} para Vito/Sprinter.",
          "Se ainda não escolheu o aeroporto de saída, compare [[Aeroporto mais próximo da Capadócia|nearest-airport-to-cappadocia]] e [[Kayseri ou Nevsehir para a Capadócia|kayseri-or-nevsehir-airport-for-cappadocia]] antes de comprar o voo."
        ]
      },
      {
        "heading": "Distância Capadócia–Istambul: não é a distância do shuttle",
        "paragraphs": [
          "De Goreme ao centro de Istambul são aproximadamente **725 km** por estrada, uma viagem muito diferente dos transfers de 35–80 km dentro da Capadócia. O valor exato muda conforme o ponto em Istambul e a cidade de origem. Para a maioria dos visitantes com tempo limitado, voar de NAV ou ASR é a forma prática de separar a longa viagem intermunicipal do curto transfer hotel → aeroporto."
        ]
      },
      {
        "heading": "Embarque no hotel antes do voo para Istambul",
        "paragraphs": [
          "Informe o número do voo de saída, nome completo da hospedagem, dados dos passageiros e contato de WhatsApp. O horário é confirmado com base no voo real e na ordem dos embarques compartilhados. Não calcule a saída apenas pelo tempo direto de estrada, pois o shuttle pode buscar outros hotéis antes de sair da Capadócia. Use [[Capadócia para o Aeroporto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]] ou [[Capadócia para o Aeroporto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] conforme o voo e combine o horário e o ponto de encontro com Goreme, Urgup, Uchisar, Avanos, Ortahisar ou Cavusin, de acordo com a sua hospedagem."
        ]
      },
      {
        "heading": "O horário de embarque no dia da saída muda conforme a cidade",
        "paragraphs": [
          "O horário pode variar entre Goreme, Urgup, Uchisar, Avanos, Ortahisar e Cavusin porque o acesso por estrada e os pontos de parada acessíveis são diferentes. Siga o horário e o ponto confirmados para a reserva em vez de planejar apenas pelo tempo direto de estrada."
        ]
      },
      {
        "heading": "Voo de volta para IST ou SAW",
        "paragraphs": [
          "Istanbul Airport (IST) e Sabiha Gokcen (SAW) são aeroportos diferentes. Depois de escolher o voo da Capadócia, siga o aeroporto indicado na reserva da companhia aérea. A reserva do shuttle se baseia no aeroporto de saída na Capadócia — NAV ou ASR —, e não em chegar a IST ou SAW."
        ]
      },
      {
        "heading": "Não confunda a distância até Istambul com o horário de embarque para o aeroporto",
        "paragraphs": [
          "A longa distância rodoviária até Istambul é útil para decidir entre voar e viajar por terra, mas nunca deve ser usada para calcular o embarque no hotel. O transfer termina em NAV ou ASR, e o horário é confirmado a partir do voo de saída e do plano de embarques compartilhados."
        ]
      }
    ],
    "faq": [
      {
        "q": "Há shuttle direto da Capadócia para Istambul?",
        "a": "Não como parte deste serviço de aeroporto. O fluxo normal é transfer do hotel para NAV ou ASR e depois voo para Istambul."
      },
      {
        "q": "Qual é a distância da Capadócia até Istambul por estrada?",
        "a": "De Goreme ao centro de Istambul são cerca de 725 km; a distância exata muda conforme o ponto de partida e de chegada."
      },
      {
        "q": "Qual aeroporto devo usar para voar da Capadócia para Istambul?",
        "a": "Escolha o voo de NAV ou ASR que melhor se encaixe no seu horário; NAV costuma ficar mais perto por estrada da região central."
      },
      {
        "q": "Quanto custa o shuttle do hotel até o aeroporto?",
        "a": "A partir das cidades hoteleiras atendidas, custa {{PRICE:nevsehir:shuttle}} por pessoa e por trecho para NAV e {{PRICE:kayseri:shuttle}} por pessoa e por trecho para ASR."
      },
      {
        "q": "Posso reservar transfer privativo do hotel para o voo a Istambul?",
        "a": "Sim. Vito e Sprinter estão disponíveis com preços fixos de acordo com o aeroporto."
      },
      {
        "q": "Posso sair por um aeroporto diferente daquele por onde cheguei?",
        "a": "Sim, mas cada trecho deve ser confirmado corretamente porque a rota e o preço privativo são verificados para o aeroporto correspondente."
      },
      {
        "q": "Devo usar o código do aeroporto de Istambul no formulário do shuttle?",
        "a": "Não. Selecione o aeroporto de saída na Capadócia — NAV ou ASR — e informe o número do voo que parte desse aeroporto."
      }
    ],
    "related": [
      "istanbul-to-cappadocia",
      "cappadocia-to-nevsehir-airport-shuttle",
      "nearest-airport-to-cappadocia",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "cappadocia-to-kayseri-airport-shuttle"
    ],
    "twitterTitle": "Capadócia para Istambul: Shuttle do Hotel e Voo",
    "twitterDescription": "Guia Capadócia para Istambul: embarque no hotel para NAV ou ASR, planejamento do voo, contexto de distância e horário de embarque."
  }
];

export const ptPages: PtSeoPage[] = resolvePriceTokensDeep(rawPtPages);

export const ptPageBySlug = new Map(ptPages.map((page) => [page.slug, page]));
export function ptPrettySlug(slug:string){ const page=ptPageBySlug.get(slug); return page?.h1 || slug.split('-').map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' '); }
