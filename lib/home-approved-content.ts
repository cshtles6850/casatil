// HOME-6L-FINAL, approved v9.3 homepage copy. Prices and route metrics are resolved at render time.
import type { HomeHeroLocale } from './home-hero-pricing';
import type { towns } from './site';
export type HomeContent = {title:string;description:string;h1:string;hero:string[];sections:{heading:string;blocks:string[]}[];prices:{headers:string[];rows:string[][]};routes:{headers:string[];rows:{town:string;key:keyof typeof towns;links:string[][][]}[];minuteUnit:string};faqHeading:string;faq:{q:string;a:string}[];footer:string[]};
export const approvedHome: Record<HomeHeroLocale, HomeContent> = {
  "en": {
    "title": "Cappadocia Airport Shuttle | Kayseri & Nevsehir Airports",
    "description": "Book Cappadocia airport shuttles between Kayseri (ASR), Nevsehir (NAV) and your hotel. Shared and private transfers, no prepayment and free cancellation.",
    "h1": "Cappadocia Airport Shuttle",
    "hero": [
      "Cappadocia Airport Shuttle connects Kayseri Airport (ASR) and Nevsehir Airport (NAV) with hotels in Goreme, Urgup, Uchisar, Avanos, Ortahisar and Cavusin.",
      "Choose a shared shuttle or a private transfer for your airport arrival, departure or round trip. Both services operate throughout the year.",
      "**Shared shuttle:**",
      "- Kayseri Airport (ASR): {{PRICE:kayseri:shuttle}} per person, one way",
      "- Nevsehir Airport (NAV): {{PRICE:nevsehir:shuttle}} per person, one way",
      "Private Mercedes Vito and Sprinter transfers are also available for travelers who prefer a dedicated vehicle.",
      "After collecting your luggage, walk outside the airport terminal exit door. Your driver will be waiting outside with a name sign.",
      "**Book Your Airport Transfer**",
      "**No prepayment · Free cancellation · Cash payment to the driver**"
    ],
    "sections": [
      {
        "heading": "Shared Shuttle and Private Transfer Prices",
        "blocks": [
          "@price",
          "All prices shown are for one-way transfers.",
          "Shared shuttle fares are charged per passenger, while private transfer fares are charged per vehicle.",
          "When both journeys use the same airport and transfer service, the round-trip price is exactly twice the one-way fare.",
          "For round-trip fares, group price comparisons and journeys involving different airports, see our [[Cappadocia Airport Transfer Prices|/airport-transfer-prices]] page."
        ]
      },
      {
        "heading": "Booking Details to Have Ready",
        "blocks": [
          "Please prepare the following information before making your reservation:",
          "- Full names of all passengers in Latin letters",
          "- Transfer date",
          "- Flight number",
          "- Full hotel or accommodation name in Latin letters",
          "- Active WhatsApp number"
        ]
      },
      {
        "heading": "Book Your Airport Transfer",
        "blocks": [
          "Choose your airport, transfer service, passenger count and whether you need a one-way or round-trip transfer. Review your total price before submitting your reservation request.",
          "Submitting the booking form does not automatically confirm your reservation. Your transfer is confirmed when you receive our booking confirmation message on WhatsApp.",
          "If your arrival and departure flights use different airports, contact us on WhatsApp so we can check and arrange each journey separately."
        ]
      },
      {
        "heading": "How Cappadocia Airport Shuttle Works",
        "blocks": [
          "### 1. Send Your Booking Request",
          "Enter your flight, passenger and accommodation details in the reservation form. Choose a shared shuttle or private vehicle according to your group size and travel preferences.",
          "Your transfer arrangements are planned using the information you provide.",
          "### 2. Receive Your WhatsApp Confirmation",
          "We review your flight details, accommodation, passenger information and transfer availability.",
          "Please check the details in your WhatsApp booking confirmation message before traveling.",
          "### 3. Meet Your Driver Outside the Terminal",
          "After landing at Kayseri or Nevsehir Airport, collect your luggage and walk through the terminal exit door to the outside.",
          "Your driver or airport representative will be waiting outside with a sign displaying the name provided in your reservation.",
          "There is no need to search for your driver inside the terminal.",
          "We monitor your arrival flight and adjust your airport pickup if the same flight is delayed.",
          "### 4. Travel to Your Hotel",
          "Once you meet your driver, you will be directed to your transfer vehicle.",
          "Shared shuttle services may wait for other booked passengers and stop at several hotels. Private transfers use a vehicle reserved exclusively for your group, without stops to collect or drop off passengers from unrelated bookings.",
          "Your transfer will take you to your hotel or the nearest suitable stopping point if direct vehicle access is not possible."
        ]
      },
      {
        "heading": "Cappadocia Airport Shuttle Routes, Distances and Driving Times",
        "blocks": [
          "Cappadocia Airport Shuttle serves the main hotel areas from both Kayseri Airport and Nevsehir Airport.",
          "The table below compares approximate road distances and typical driving times. Select your destination to find detailed airport-to-hotel and hotel-to-airport information.",
          "@routes",
          "These are approximate driving times rather than guaranteed total transfer durations. Traffic, weather, waiting for other passengers and additional hotel stops may affect the overall journey time.",
          "### Kayseri Airport (ASR)",
          "Kayseri Airport provides access to all six Cappadocia hotel areas listed above.",
          "For airport meeting information, transfer arrangements and detailed routes, visit our [[Kayseri Airport Shuttle|/kayseri-airport-shuttle]] page.",
          "### Nevsehir Airport (NAV)",
          "Nevsehir Airport is closer by road to all six towns shown in the table, making it a convenient option when suitable flights are available.",
          "Visit our [[Nevsehir Airport Shuttle|/nevsehir-airport-shuttle]] page for airport pickup information and route details.",
          "If you have already booked your flights, select the airport code shown on your flight ticket.",
          "If you are still planning your trip, our [[Kayseri or Nevsehir Airport comparison|/kayseri-or-nevsehir-airport-for-cappadocia]] can help you evaluate the two airports."
        ]
      },
      {
        "heading": "Shared Shuttle or Private Transfer?",
        "blocks": [
          "Both transfer options connect Kayseri and Nevsehir airports with supported Cappadocia hotels, but the way you travel is different.",
          "### Shared Airport Shuttle",
          "A shared shuttle is generally an economical choice for solo travelers, couples and small groups.",
          "You pay per passenger rather than reserving an entire vehicle. Other passengers with confirmed bookings may travel with you, and the vehicle may stop at several hotels.",
          "Groups of up to 16 passengers can also request a shared shuttle. The vehicle used for the service depends on the day's passenger count and transfer arrangements.",
          "Learn more about how our [[Cappadocia Shuttle Transfer|/cappadocia-shuttle-transfer]] service operates.",
          "### Private Airport Transfer",
          "A private transfer provides a dedicated vehicle for your reservation:",
          "- **Mercedes Vito:** Up to 5 passengers.",
          "- **Mercedes Sprinter:** Up to 16 passengers.",
          "You travel without sharing the vehicle with passengers from other bookings or stopping at unrelated hotels.",
          "Because private transfers are priced per vehicle, a larger group may find that booking a dedicated Sprinter costs less than paying for individual shared shuttle seats.",
          "If you have large suitcases or unusual luggage, please mention this when booking so the vehicle's suitability can be checked.",
          "Explore our [[Private Airport Transfer in Cappadocia|/private-airport-transfer-cappadocia]] service or read the [[Shared Shuttle vs Private Transfer comparison|/cappadocia-shared-shuttle-vs-private-transfer]]."
        ]
      },
      {
        "heading": "Returning from Your Hotel to the Airport",
        "blocks": [
          "You can also arrange your airport transfer for the end of your stay in Cappadocia.",
          "For shared shuttle departures, your hotel pickup time is determined according to your flight details and the transfer schedule. Your pickup time will be communicated via WhatsApp before departure. The shuttle may collect other booked passengers from nearby hotels along the way.",
          "With a private transfer, you can choose your pickup time. Enter your preferred time in the Notes field of the booking form or send it to us on WhatsApp so it can be confirmed as part of your reservation.",
          "For information about your departure airport, visit:",
          "- [[Cappadocia to Kayseri Airport Shuttle|/cappadocia-to-kayseri-airport-shuttle]]",
          "- [[Cappadocia to Nevsehir Airport Shuttle|/cappadocia-to-nevsehir-airport-shuttle]]",
          "Both one-way and round-trip transfers can be arranged."
        ]
      },
      {
        "heading": "Hotel Pickup, Drop-Off and Accessibility",
        "blocks": [
          "Most hotels in the supported Cappadocia areas can be reached directly by transfer vehicles.",
          "Some cave hotels and properties in historic neighborhoods have narrow streets, steep roads or restricted vehicle access. If the vehicle cannot safely reach your hotel entrance, the nearest suitable pickup or drop-off point will be arranged and communicated to you in advance.",
          "If you are staying at an Airbnb or private apartment, direct pickup and drop-off at private addresses are not available. Please select a suitable nearby hotel as your meeting or drop-off location and follow the accommodation instructions in the booking form.",
          "For further information, read our [[Cappadocia Cave Hotel Airport Transfer Guide|/cappadocia-cave-hotel-airport-transfer]].",
          "Requests for accommodation outside the standard service areas must be checked separately through WhatsApp."
        ]
      },
      {
        "heading": "Coming from Istanbul?",
        "blocks": [
          "If you are traveling to Cappadocia through Istanbul Airport (IST) or Sabiha Gokcen Airport (SAW), check whether your onward flight lands at Kayseri Airport (ASR) or Nevsehir Airport (NAV).",
          "Our [[Istanbul to Cappadocia guide|/istanbul-to-cappadocia]] explains how to plan your flight and airport transfer to your Cappadocia hotel.",
          "### Useful Planning Guides",
          "- [[Cappadocia Airport Transfer|/cappadocia-airport-transfer]]",
          "- [[Cappadocia Airports: ASR and NAV|/cappadocia-airport]]",
          "- [[Nearest Airport to Cappadocia|/nearest-airport-to-cappadocia]]",
          "- [[Traveling from Cappadocia to Istanbul|/cappadocia-to-istanbul]]"
        ]
      }
    ],
    "prices": {
      "headers": [
        "Transfer service",
        "Capacity",
        "Kayseri (ASR)",
        "Nevsehir (NAV)"
      ],
      "rows": [
        [
          "Shared Shuttle",
          "Per passenger"
        ],
        [
          "Private Mercedes Vito",
          "Up to 5 passengers"
        ],
        [
          "Private Mercedes Sprinter",
          "Up to 16 passengers"
        ]
      ]
    },
    "routes": {
      "headers": [
        "Hotel town",
        "Kayseri Airport (ASR)",
        "Nevsehir Airport (NAV)"
      ],
      "rows": [
        {
          "town": "Goreme",
          "key": "goreme",
          "links": [
            [
              [
                "Arrival",
                "/kayseri-airport-to-goreme-shuttle"
              ],
              [
                "Return",
                "/goreme-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Arrival",
                "/nevsehir-airport-to-goreme-shuttle"
              ],
              [
                "Return",
                "/goreme-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Urgup",
          "key": "urgup",
          "links": [
            [
              [
                "Arrival",
                "/kayseri-airport-to-urgup-shuttle"
              ],
              [
                "Return",
                "/urgup-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Arrival",
                "/nevsehir-airport-to-urgup-shuttle"
              ],
              [
                "Return",
                "/urgup-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Uchisar",
          "key": "uchisar",
          "links": [
            [
              [
                "Arrival",
                "/kayseri-airport-to-uchisar-shuttle"
              ],
              [
                "Return",
                "/uchisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Arrival",
                "/nevsehir-airport-to-uchisar-shuttle"
              ],
              [
                "Return",
                "/uchisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Avanos",
          "key": "avanos",
          "links": [
            [
              [
                "Arrival",
                "/kayseri-airport-to-avanos-shuttle"
              ],
              [
                "Return",
                "/avanos-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Arrival",
                "/nevsehir-airport-to-avanos-shuttle"
              ],
              [
                "Return",
                "/avanos-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Ortahisar",
          "key": "ortahisar",
          "links": [
            [
              [
                "Arrival",
                "/kayseri-airport-to-ortahisar-shuttle"
              ],
              [
                "Return",
                "/ortahisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Arrival",
                "/nevsehir-airport-to-ortahisar-shuttle"
              ],
              [
                "Return",
                "/ortahisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Cavusin",
          "key": "cavusin",
          "links": [
            [
              [
                "Arrival",
                "/kayseri-airport-to-cavusin-shuttle"
              ],
              [
                "Return",
                "/cavusin-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Arrival",
                "/nevsehir-airport-to-cavusin-shuttle"
              ],
              [
                "Return",
                "/cavusin-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        }
      ],
      "minuteUnit": "min"
    },
    "faqHeading": "Frequently Asked Questions",
    "faq": [
      {
        "q": "Can I book a round trip using different airports?",
        "a": "Yes. You can request a transfer from Nevsehir Airport to your hotel and return to Kayseri Airport, or arrange the opposite itinerary.\n\nThe standard round-trip price applies when both journeys use the same airport and transfer service.\n\nFor different airports, send both flight numbers, travel dates and accommodation details through WhatsApp. Each journey is priced and checked separately according to the selected airport and transfer service."
      },
      {
        "q": "What happens if my arrival flight is delayed?",
        "a": "We monitor your confirmed arrival flight. If the same flight is delayed, we adjust your airport pickup to its updated arrival time without charging an additional waiting fee.\n\nIf your flight number changes, your flight is cancelled or you are moved to another flight, send the new flight details through WhatsApp. Transfer availability must be checked again."
      },
      {
        "q": "Are shuttles available for late-night arrivals and early-morning departures?",
        "a": "Yes. You can request both shared shuttle and private transfers for late-night arrivals or early-morning departures.\n\nOur transfer services operate throughout the year. Arrangements are based on your actual flight details, and availability for your specific journey is checked before your reservation is confirmed."
      },
      {
        "q": "Which arrival date should I select if my flight lands after midnight?",
        "a": "Select the local arrival date shown on your flight ticket.\n\nFor example, if your flight lands at 00:30 on Tuesday morning, enter Tuesday as your arrival date, even if you started your journey on Monday evening."
      },
      {
        "q": "How do I pay, and can I cancel my reservation?",
        "a": "Payment is made only in cash directly to the driver. We accept Turkish lira (TRY), US dollars (USD), euros (EUR) and British pounds (GBP).\n\nPrices are displayed in euros. Payments in other accepted currencies use the applicable exchange rate at the time of payment.\n\nNo prepayment or deposit is required. Card and online payments are not available.\n\nCancellation is free. If your plans change, please let us know at least 24 hours in advance if possible. As no advance payment is collected, no refund process is necessary."
      },
      {
        "q": "What if I cannot find my driver or the driver is late?",
        "a": "If you cannot find your driver, first make sure you have walked outside through the terminal exit door. Drivers wait outside the building with a name sign.\n\nIf you still cannot see the sign with your name, or if your driver is late, contact us through WhatsApp with your booking details.\n\nOur team will check your transfer arrangements, assist you and organize alternative transport if necessary."
      }
    ],
    "footer": [
      "Book Your Cappadocia Airport Shuttle",
      "Choose your airport, transfer service, journey type and passenger count to see your total price, then submit your booking request.",
      "*Operated by Ekwo Travel & Outdoor Travel Agency · TURSAB No: 7896*"
    ]
  },
  "zh-CN": {
    "title": "卡帕多奇亚机场班车｜开塞利与内夫谢希尔机场接送",
    "description": "预订开塞利（ASR）、内夫谢希尔（NAV）机场与卡帕多奇亚酒店之间的共享班车（拼车）或私人接送，支持单程及往返，无需预付款，免费取消。",
    "h1": "卡帕多奇亚机场班车",
    "hero": [
      "Cappadocia Airport Shuttle 提供开塞利机场（ASR）、内夫谢希尔机场（NAV）与格雷梅、于尔居普、乌奇希萨尔、阿瓦诺斯、奥塔西萨及恰武辛酒店之间的接送服务。",
      "无论是抵达时接机、离开时送机，还是预订往返行程，都可以选择共享班车（拼车）或私人接送。两种服务均全年运营。",
      "**共享班车价格：**",
      "- 开塞利机场（ASR）：每人单程 {{PRICE:kayseri:shuttle}}",
      "- 内夫谢希尔机场（NAV）：每人单程 {{PRICE:nevsehir:shuttle}}",
      "如果希望独立用车，还可以选择 Mercedes Vito 或 Sprinter 私人接送。",
      "抵达后领取行李，走出机场航站楼出口大门。司机会在大门外等候，并举着写有预订姓名的接机牌。",
      "**预订机场接送**",
      "**无需预付款 · 免费取消 · 现金支付给司机**"
    ],
    "sections": [
      {
        "heading": "共享班车与私人接送价格",
        "blocks": [
          "@price",
          "以上均为单程价格。共享班车按人数收费，私人接送按整辆车收费。",
          "如果去程和回程使用同一机场及同一种接送服务，往返费用正好是单程费用的两倍。",
          "关于往返价格、不同人数的总费用以及从不同机场进出的行程，请查看[[卡帕多奇亚机场接送价格|/zh-cn/airport-transfer-prices]]。"
        ]
      },
      {
        "heading": "预订前请准备以下信息",
        "blocks": [
          "- 所有乘客的完整姓名（拉丁字母）",
          "- 接送日期",
          "- 航班号",
          "- 酒店或住宿的完整名称（拉丁字母）",
          "- 可正常联系的 WhatsApp 号码"
        ]
      },
      {
        "heading": "预订机场接送",
        "blocks": [
          "请选择机场、接送服务、乘客人数和单程或往返行程，确认总价后提交预订申请。",
          "提交表单并不代表预订已经成功。只有收到我们通过 WhatsApp 发送的预订确认消息，预订才正式确认。",
          "如果抵达和离开的机场不同，请通过 WhatsApp 联系我们，以便分别核实并安排两段行程。"
        ]
      },
      {
        "heading": "卡帕多奇亚机场班车如何运作？",
        "blocks": [
          "### 1. 提交预订申请",
          "在预订表单中填写航班、所有乘客及住宿信息。根据同行人数和出行偏好选择共享班车或私人车辆，接送安排将以您提供的信息为依据。",
          "### 2. 接收 WhatsApp 确认消息",
          "我们会核实航班、住宿、乘客信息以及相应班次或车辆是否有空位。出发前请仔细检查 WhatsApp 预订确认消息中的信息。",
          "### 3. 在航站楼大门外与司机会合",
          "抵达开塞利或内夫谢希尔机场后，领取行李并走出航站楼出口大门。",
          "司机或接机工作人员会在大门外举着写有预订姓名的牌子等候。不必在航站楼内寻找司机。",
          "我们会跟踪您的抵达航班。如果同一航班延误，将根据新的抵达时间调整接机安排。",
          "### 4. 前往酒店",
          "与司机会合后，工作人员将引导您乘坐相应车辆。",
          "共享班车可能需要等待其他已预订的旅客，并在多家酒店停靠。私人接送的车辆只供您预订的同行人员使用，不会为了接送其他订单的乘客而绕行其他酒店。",
          "车辆可以安全抵达酒店时，会直接送您到酒店；否则将安排在最近的合适地点下车。"
        ]
      },
      {
        "heading": "卡帕多奇亚机场班车路线、距离与车程",
        "blocks": [
          "两个机场均可前往下表所列的主要酒店区域。您可以比较公路距离和通常的行车时间，并通过相应链接了解接机或送机路线。",
          "@routes",
          "表中为大致行车时间，并非整个接送过程的保证时长。交通、天气、等待其他乘客以及沿途酒店停靠都可能影响实际总用时。",
          "### 开塞利机场（ASR）",
          "开塞利机场可前往上述六个卡帕多奇亚酒店区域。机场会合、接送安排及详细路线请查看[[开塞利机场班车|/zh-cn/kayseri-airport-shuttle]]。",
          "### 内夫谢希尔机场（NAV）",
          "就公路距离而言，内夫谢希尔机场离表中的六个城镇都更近。如果有合适的航班，出行会较为方便。接机及路线详情请查看[[内夫谢希尔机场班车|/zh-cn/nevsehir-airport-shuttle]]。",
          "已购买机票的旅客，请按照机票上标注的机场代码选择接送机场。如果还没有确定航班，可以参考[[开塞利还是内夫谢希尔机场？|/zh-cn/kayseri-or-nevsehir-airport-for-cappadocia]]比较两个机场。"
        ]
      },
      {
        "heading": "共享班车还是私人接送？",
        "blocks": [
          "两种服务均连接开塞利、内夫谢希尔机场与卡帕多奇亚服务范围内的酒店，但乘车方式不同。",
          "### 共享机场班车",
          "独自旅行、两人出游或小团体通常可以通过拼车节省费用，无需为整辆车付费。",
          "同一辆车可能还有其他已确认的乘客，途中也可能停靠多家酒店。",
          "最多16人的团体也可以申请共享班车，不必一定选择私人接送。实际使用的车型取决于当天的乘客人数和接送安排。",
          "更多信息请查看[[卡帕多奇亚共享机场班车|/zh-cn/cappadocia-shuttle-transfer]]。",
          "### 私人机场接送",
          "私人接送为您的整个预订团体安排专用车辆：",
          "- **Mercedes Vito：** 最多5名乘客。",
          "- **Mercedes Sprinter：** 最多16名乘客。",
          "您无需与其他订单的乘客拼车，也不会为接送他们而停靠其他酒店。",
          "由于私人接送按整车收费，人数较多时，一辆专用 Sprinter 的价格可能比所有乘客分别购买班车座位的总价更低。",
          "如携带大型行李箱或特殊行李，请在预订时告知，以便核实车辆是否合适。",
          "了解[[卡帕多奇亚私人机场接送|/zh-cn/private-airport-transfer-cappadocia]]，或查看[[共享班车与私人接送的比较|/zh-cn/cappadocia-shared-shuttle-vs-private-transfer]]。"
        ]
      },
      {
        "heading": "从卡帕多奇亚酒店返回机场",
        "blocks": [
          "离开卡帕多奇亚时，您也可以提前预订送机服务，选择单程或往返接送。",
          "共享班车的酒店接车时间将根据您的出发航班及当天的运行安排确定，并在接送前通过 WhatsApp 通知。途中可能会前往其他附近酒店接送已预订的乘客。",
          "私人接送可选择希望的接车时间。请在预订表单的备注栏中填写，或通过 WhatsApp 告知我们，以便在确认预订时核实该时间。",
          "请根据出发机场查看相应页面：",
          "- [[卡帕多奇亚到开塞利机场班车|/zh-cn/cappadocia-to-kayseri-airport-shuttle]]",
          "- [[卡帕多奇亚到内夫谢希尔机场班车|/zh-cn/cappadocia-to-nevsehir-airport-shuttle]]"
        ]
      },
      {
        "heading": "酒店接送及车辆通行",
        "blocks": [
          "在服务范围内，接送车辆可以直接抵达大多数酒店。",
          "部分洞穴酒店或历史街区的住宿位于狭窄或陡峭道路上，可能存在车辆通行限制。如果车辆无法安全抵达酒店入口，将安排最近的合适上下车地点，并提前告知您。",
          "如果入住 Airbnb 或私人公寓，不能直接在私人地址上下车。请选择附近适合车辆通行的酒店作为会合或下车地点，并按照预订表单中的住宿说明操作。",
          "更多详情请查看[[卡帕多奇亚洞穴酒店机场接送指南|/zh-cn/cappadocia-cave-hotel-airport-transfer]]。",
          "服务范围外的住宿地点需通过 WhatsApp 单独核实。"
        ]
      },
      {
        "heading": "从伊斯坦布尔前往卡帕多奇亚",
        "blocks": [
          "如果您从伊斯坦布尔机场（IST）或萨比哈·格克琴机场（SAW）转机前往卡帕多奇亚，请确认后续航班抵达开塞利机场（ASR）还是内夫谢希尔机场（NAV）。",
          "[[伊斯坦布尔到卡帕多奇亚指南|/zh-cn/istanbul-to-cappadocia]]介绍了如何安排航班及抵达后的酒店接送。",
          "### 实用旅行规划",
          "- [[卡帕多奇亚机场接送|/zh-cn/cappadocia-airport-transfer]]",
          "- [[卡帕多奇亚机场：ASR 与 NAV|/zh-cn/cappadocia-airport]]",
          "- [[离卡帕多奇亚最近的机场|/zh-cn/nearest-airport-to-cappadocia]]",
          "- [[从卡帕多奇亚前往伊斯坦布尔|/zh-cn/cappadocia-to-istanbul]]"
        ]
      }
    ],
    "prices": {
      "headers": [
        "接送服务",
        "人数或计价单位",
        "开塞利（ASR）",
        "内夫谢希尔（NAV）"
      ],
      "rows": [
        [
          "共享班车",
          "每人"
        ],
        [
          "私人 Mercedes Vito",
          "最多5人"
        ],
        [
          "私人 Mercedes Sprinter",
          "最多16人"
        ]
      ]
    },
    "routes": {
      "headers": [
        "住宿地区",
        "开塞利机场（ASR）",
        "内夫谢希尔机场（NAV）"
      ],
      "rows": [
        {
          "town": "格雷梅（Goreme）",
          "key": "goreme",
          "links": [
            [
              [
                "接机",
                "/zh-cn/kayseri-airport-to-goreme-shuttle"
              ],
              [
                "送机",
                "/zh-cn/goreme-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "接机",
                "/zh-cn/nevsehir-airport-to-goreme-shuttle"
              ],
              [
                "送机",
                "/zh-cn/goreme-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "于尔居普（Urgup）",
          "key": "urgup",
          "links": [
            [
              [
                "接机",
                "/zh-cn/kayseri-airport-to-urgup-shuttle"
              ],
              [
                "送机",
                "/zh-cn/urgup-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "接机",
                "/zh-cn/nevsehir-airport-to-urgup-shuttle"
              ],
              [
                "送机",
                "/zh-cn/urgup-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "乌奇希萨尔（Uchisar）",
          "key": "uchisar",
          "links": [
            [
              [
                "接机",
                "/zh-cn/kayseri-airport-to-uchisar-shuttle"
              ],
              [
                "送机",
                "/zh-cn/uchisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "接机",
                "/zh-cn/nevsehir-airport-to-uchisar-shuttle"
              ],
              [
                "送机",
                "/zh-cn/uchisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "阿瓦诺斯（Avanos）",
          "key": "avanos",
          "links": [
            [
              [
                "接机",
                "/zh-cn/kayseri-airport-to-avanos-shuttle"
              ],
              [
                "送机",
                "/zh-cn/avanos-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "接机",
                "/zh-cn/nevsehir-airport-to-avanos-shuttle"
              ],
              [
                "送机",
                "/zh-cn/avanos-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "奥塔西萨（Ortahisar）",
          "key": "ortahisar",
          "links": [
            [
              [
                "接机",
                "/zh-cn/kayseri-airport-to-ortahisar-shuttle"
              ],
              [
                "送机",
                "/zh-cn/ortahisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "接机",
                "/zh-cn/nevsehir-airport-to-ortahisar-shuttle"
              ],
              [
                "送机",
                "/zh-cn/ortahisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "恰武辛（Cavusin）",
          "key": "cavusin",
          "links": [
            [
              [
                "接机",
                "/zh-cn/kayseri-airport-to-cavusin-shuttle"
              ],
              [
                "送机",
                "/zh-cn/cavusin-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "接机",
                "/zh-cn/nevsehir-airport-to-cavusin-shuttle"
              ],
              [
                "送机",
                "/zh-cn/cavusin-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        }
      ],
      "minuteUnit": "分钟"
    },
    "faqHeading": "常见问题",
    "faq": [
      {
        "q": "可以预订从一个机场抵达、从另一个机场离开的往返接送吗？",
        "a": "可以。例如从内夫谢希尔机场前往酒店，返程从酒店去开塞利机场，也可以安排相反的行程。\n\n标准往返价格适用于使用同一机场和同一种接送服务的行程。\n\n如果使用不同机场，请通过 WhatsApp 提供两段航班号、日期及住宿信息。每段接送将根据对应机场和服务分别计价，并分别核实确认。"
      },
      {
        "q": "抵达航班延误怎么办？",
        "a": "我们会跟踪已确认预订中的抵达航班。如果同一航班延误，将按更新后的抵达时间调整接机安排，不额外收取等待费用。\n\n如果航班号更改、航班取消或改签至其他航班，请通过 WhatsApp 提供新的航班信息，以便重新核实接送是否可安排。"
      },
      {
        "q": "深夜抵达或清晨出发可以预订班车吗？",
        "a": "可以。深夜抵达或清晨出发均可申请共享班车或私人接送。服务全年运营，并根据实际航班信息安排。具体行程的可用性会在确认预订前核实。"
      },
      {
        "q": "航班在凌晨零点之后抵达，应选择哪一天？",
        "a": "请以机票标注的当地抵达日期为准。例如，周一晚出发、周二凌晨00:30抵达，预订时应选择周二作为抵达日期。"
      },
      {
        "q": "如何付款？可以取消预订吗？",
        "a": "仅接受向司机支付现金，可使用土耳其里拉（TRY）、美元（USD）、欧元（EUR）或英镑（GBP）。\n\n价格以欧元显示，使用其他支持的货币付款时，按付款时的适用汇率换算。\n\n无需预付款或订金，不接受银行卡或在线支付。\n\n取消免费。如行程有变，请尽可能提前至少24小时通知。由于未收取预付款，无需办理退款。"
      },
      {
        "q": "找不到司机或司机迟到怎么办？",
        "a": "如果找不到司机，请先确认自己已经走出航站楼出口大门。司机会在大门外举着姓名牌等候。\n\n如果仍未看到您的姓名牌，或司机迟到，请通过 WhatsApp 联系我们并提供预订信息。\n\n工作人员会核实接送安排、为您提供协助，并在必要时安排其他交通方式。"
      }
    ],
    "footer": [
      "预订卡帕多奇亚机场班车",
      "选择机场、接送服务、行程类型和乘客人数，查看总费用后提交预订申请。",
      "*服务运营方：Ekwo Travel & Outdoor Travel Agency · TURSAB No: 7896*"
    ]
  },
  "es": {
    "title": "Shuttle de Aeropuerto en Capadocia | Kayseri y Nevsehir",
    "description": "Reserva tu shuttle compartido o traslado privado entre Kayseri (ASR), Nevsehir (NAV) y tu hotel en Capadocia. Sin prepago, cancelación gratuita.",
    "h1": "Shuttle de aeropuerto en Capadocia",
    "hero": [
      "Cappadocia Airport Shuttle conecta los aeropuertos de Kayseri (ASR) y Nevsehir (NAV) con los hoteles de Goreme, Urgup, Uchisar, Avanos, Ortahisar y Cavusin.",
      "Puedes reservar un traslado compartido o privado para tu llegada, tu regreso al aeropuerto o el viaje de ida y vuelta. Ambos servicios funcionan durante todo el año.",
      "**Shuttle compartido:**",
      "- Aeropuerto de Kayseri (ASR): {{PRICE:kayseri:shuttle}} por persona y trayecto",
      "- Aeropuerto de Nevsehir (NAV): {{PRICE:nevsehir:shuttle}} por persona y trayecto",
      "También puedes reservar un Mercedes Vito o Sprinter privado si prefieres viajar en un vehículo exclusivo para tu grupo.",
      "Después de recoger tu equipaje, sal del edificio de la terminal por la puerta de salida. El conductor te esperará fuera, con un cartel que lleva el nombre de tu reserva.",
      "**Reservar traslado al aeropuerto**",
      "**Sin pago anticipado · Cancelación gratuita · Pago en efectivo al conductor**"
    ],
    "sections": [
      {
        "heading": "Precios del shuttle compartido y del traslado privado",
        "blocks": [
          "@price",
          "Todos los precios indicados corresponden a un trayecto. El shuttle compartido se cobra por persona y el traslado privado, por vehículo.",
          "Si utilizas el mismo aeropuerto y el mismo servicio para la ida y la vuelta, el coste de ambos trayectos es exactamente el doble del precio de solo ida.",
          "Consulta los [[precios de traslados de aeropuerto en Capadocia|/es/airport-transfer-prices]] para comparar tarifas de ida y vuelta, costes totales según el tamaño del grupo y viajes por aeropuertos diferentes."
        ]
      },
      {
        "heading": "Datos que debes preparar para la reserva",
        "blocks": [
          "- Nombre completo de todos los pasajeros, en letras latinas",
          "- Fecha del traslado",
          "- Número de vuelo",
          "- Nombre completo del hotel o alojamiento, en letras latinas",
          "- Número de WhatsApp activo"
        ]
      },
      {
        "heading": "Reserva tu traslado al aeropuerto",
        "blocks": [
          "Selecciona el aeropuerto, el servicio de traslado, el número de pasajeros y el tipo de viaje: solo ida o ida y vuelta. Revisa el precio total antes de enviar la solicitud.",
          "Enviar el formulario no confirma automáticamente la reserva. Tu traslado queda confirmado cuando recibes nuestro mensaje de confirmación por WhatsApp.",
          "Si tienes previsto llegar a un aeropuerto y salir desde otro, escríbenos por WhatsApp para comprobar y organizar cada trayecto por separado."
        ]
      },
      {
        "heading": "Cómo funciona el servicio de shuttle en Capadocia",
        "blocks": [
          "### 1. Envía tu solicitud de reserva",
          "Indica los datos del vuelo, los pasajeros y el alojamiento en el formulario. Elige el shuttle compartido o el vehículo privado según la composición de tu grupo y tus preferencias de viaje.",
          "La organización del traslado se basa en la información que nos facilites.",
          "### 2. Recibe la confirmación por WhatsApp",
          "Comprobamos los datos del vuelo, el alojamiento, los pasajeros y la disponibilidad del servicio.",
          "Antes de viajar, revisa la información que figura en el mensaje de confirmación que recibas por WhatsApp.",
          "### 3. Encuentra al conductor fuera de la terminal",
          "Al aterrizar en Kayseri o Nevsehir, recoge tu equipaje y cruza la puerta de salida de la terminal.",
          "El conductor o el representante del servicio estará esperándote fuera del edificio con un cartel que lleva el nombre indicado en tu reserva. No necesitas buscarlo dentro de la terminal.",
          "Seguimos tu vuelo de llegada y ajustamos la recogida si ese mismo vuelo se retrasa.",
          "### 4. Viaja hasta tu hotel",
          "Una vez que te reúnas con el conductor, te indicarán el vehículo que te corresponde.",
          "El shuttle compartido puede esperar a otros pasajeros con reserva y realizar paradas en distintos hoteles. Un traslado privado se realiza en un vehículo reservado exclusivamente para tu grupo, sin paradas destinadas a recoger o dejar pasajeros de otras reservas.",
          "El traslado te llevará hasta tu hotel si el vehículo puede acceder a él, o hasta el punto adecuado más cercano en caso contrario."
        ]
      },
      {
        "heading": "Rutas del shuttle en Capadocia: distancias y tiempos de viaje",
        "blocks": [
          "Desde los dos aeropuertos se puede llegar a las principales zonas hoteleras que figuran en la siguiente tabla. Compara las distancias por carretera y los tiempos habituales de conducción, y consulta los enlaces del trayecto de llegada o de vuelta que necesites.",
          "@routes",
          "Los tiempos indicados son estimaciones de conducción, no la duración total garantizada del traslado. El tráfico, la meteorología, la espera de otros pasajeros y las paradas en hoteles pueden prolongar el viaje.",
          "### Aeropuerto de Kayseri (ASR)",
          "Desde Kayseri es posible acceder a las seis localidades indicadas en la tabla. Para conocer los puntos de encuentro, la organización del servicio y las rutas detalladas, consulta el [[shuttle del aeropuerto de Kayseri|/es/kayseri-airport-shuttle]].",
          "### Aeropuerto de Nevsehir (NAV)",
          "Nevsehir está más cerca por carretera de las seis localidades de la tabla, por lo que resulta práctico si encuentras un vuelo que te convenga.",
          "Consulta el [[shuttle del aeropuerto de Nevsehir|/es/nevsehir-airport-shuttle]] para conocer las opciones de recogida y las rutas.",
          "Si ya tienes tus vuelos, selecciona el código de aeropuerto que aparece en el billete. Si todavía estás planificando el viaje, puedes consultar la [[comparación entre los aeropuertos de Kayseri y Nevsehir|/es/kayseri-or-nevsehir-airport-for-cappadocia]]."
        ]
      },
      {
        "heading": "¿Shuttle compartido o traslado privado?",
        "blocks": [
          "Las dos opciones conectan los aeropuertos de Kayseri y Nevsehir con los hoteles de las zonas atendidas de Capadocia. La diferencia está en la forma de viajar.",
          "### Shuttle compartido",
          "Suele ser una alternativa económica para quienes viajan solos, en pareja o en grupos pequeños, ya que no es necesario reservar un vehículo completo.",
          "Compartirás el servicio con posibles pasajeros de otras reservas confirmadas y puede haber paradas en varios hoteles.",
          "Los grupos de hasta 16 personas también pueden solicitar un shuttle compartido. El tipo de vehículo utilizado depende del número de pasajeros del día y de la organización del servicio.",
          "Más información en la página del [[shuttle compartido en Capadocia|/es/cappadocia-shuttle-transfer]].",
          "### Traslado privado",
          "El vehículo queda reservado únicamente para tu grupo:",
          "- **Mercedes Vito:** hasta 5 pasajeros.",
          "- **Mercedes Sprinter:** hasta 16 pasajeros.",
          "No compartirás el vehículo con viajeros de otras reservas ni tendrás que hacer paradas para recogerlos o dejarlos en sus hoteles.",
          "Como el precio del traslado privado se calcula por vehículo, a un grupo numeroso puede salirle más económica una Sprinter privada que pagar todos los asientos del shuttle compartido.",
          "Si llevas maletas grandes o equipaje especial, indícalo al reservar para que se compruebe si el vehículo es adecuado.",
          "Consulta el [[traslado privado de aeropuerto en Capadocia|/es/private-airport-transfer-cappadocia]] o la [[comparación entre shuttle compartido y traslado privado|/es/cappadocia-shared-shuttle-vs-private-transfer]]."
        ]
      },
      {
        "heading": "Regreso desde tu hotel al aeropuerto",
        "blocks": [
          "También puedes organizar el traslado al aeropuerto para el final de tu estancia, tanto de solo ida como de ida y vuelta.",
          "En el shuttle compartido, la hora de recogida en el hotel se establece según los datos de tu vuelo de salida y la organización de la ruta. Te comunicaremos la hora por WhatsApp antes del traslado. Durante el recorrido, el shuttle puede recoger a otros pasajeros con reserva en hoteles cercanos.",
          "Con un traslado privado, puedes elegir la hora a la que deseas que te recojan. Indícala en el campo «Notas» del formulario o envíanosla por WhatsApp para que se confirme con tu reserva.",
          "Encuentra más información sobre tu aeropuerto de salida:",
          "- [[Shuttle de Capadocia al aeropuerto de Kayseri|/es/cappadocia-to-kayseri-airport-shuttle]]",
          "- [[Shuttle de Capadocia al aeropuerto de Nevsehir|/es/cappadocia-to-nevsehir-airport-shuttle]]"
        ]
      },
      {
        "heading": "Recogida, llegada al hotel y acceso del vehículo",
        "blocks": [
          "Los vehículos de traslado pueden llegar directamente a la mayoría de los hoteles de las zonas atendidas en Capadocia.",
          "Algunos hoteles cueva y alojamientos de barrios históricos se encuentran en calles estrechas, empinadas o con restricciones de acceso. Si el vehículo no puede llegar de forma segura a la entrada de tu hotel, se acordará el punto adecuado más cercano y se te comunicará por adelantado.",
          "Si te alojas en un Airbnb o apartamento particular, no se ofrecen recogidas ni llegadas directamente en direcciones privadas. Elige un hotel cercano al que pueda acceder el vehículo y sigue las indicaciones de alojamiento del formulario para utilizarlo como punto de encuentro o de llegada.",
          "Consulta nuestra [[guía de traslados a hoteles cueva de Capadocia|/es/cappadocia-cave-hotel-airport-transfer]] para conocer más detalles.",
          "Las solicitudes para alojamientos fuera de las zonas habituales deben consultarse por separado a través de WhatsApp."
        ]
      },
      {
        "heading": "¿Llegas desde Estambul?",
        "blocks": [
          "Si viajas a Capadocia a través del aeropuerto de Estambul (IST) o Sabiha Gokcen (SAW), comprueba si tu siguiente vuelo llega a Kayseri (ASR) o a Nevsehir (NAV).",
          "En la [[guía de Estambul a Capadocia|/es/istanbul-to-cappadocia]] puedes consultar cómo organizar el vuelo y el traslado desde el aeropuerto hasta tu hotel.",
          "### Guías útiles para planificar tu viaje",
          "- [[Traslado de aeropuerto en Capadocia|/es/cappadocia-airport-transfer]]",
          "- [[Aeropuertos de Capadocia: ASR y NAV|/es/cappadocia-airport]]",
          "- [[Aeropuerto más cercano a Capadocia|/es/nearest-airport-to-cappadocia]]",
          "- [[Cómo viajar de Capadocia a Estambul|/es/cappadocia-to-istanbul]]"
        ]
      }
    ],
    "prices": {
      "headers": [
        "Servicio",
        "Capacidad o unidad",
        "Kayseri (ASR)",
        "Nevsehir (NAV)"
      ],
      "rows": [
        [
          "Shuttle compartido",
          "Por persona"
        ],
        [
          "Mercedes Vito privado",
          "Hasta 5 pasajeros"
        ],
        [
          "Mercedes Sprinter privado",
          "Hasta 16 pasajeros"
        ]
      ]
    },
    "routes": {
      "headers": [
        "Localidad",
        "Aeropuerto de Kayseri (ASR)",
        "Aeropuerto de Nevsehir (NAV)"
      ],
      "rows": [
        {
          "town": "Goreme",
          "key": "goreme",
          "links": [
            [
              [
                "Llegada",
                "/es/kayseri-airport-to-goreme-shuttle"
              ],
              [
                "Vuelta",
                "/es/goreme-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Llegada",
                "/es/nevsehir-airport-to-goreme-shuttle"
              ],
              [
                "Vuelta",
                "/es/goreme-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Urgup",
          "key": "urgup",
          "links": [
            [
              [
                "Llegada",
                "/es/kayseri-airport-to-urgup-shuttle"
              ],
              [
                "Vuelta",
                "/es/urgup-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Llegada",
                "/es/nevsehir-airport-to-urgup-shuttle"
              ],
              [
                "Vuelta",
                "/es/urgup-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Uchisar",
          "key": "uchisar",
          "links": [
            [
              [
                "Llegada",
                "/es/kayseri-airport-to-uchisar-shuttle"
              ],
              [
                "Vuelta",
                "/es/uchisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Llegada",
                "/es/nevsehir-airport-to-uchisar-shuttle"
              ],
              [
                "Vuelta",
                "/es/uchisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Avanos",
          "key": "avanos",
          "links": [
            [
              [
                "Llegada",
                "/es/kayseri-airport-to-avanos-shuttle"
              ],
              [
                "Vuelta",
                "/es/avanos-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Llegada",
                "/es/nevsehir-airport-to-avanos-shuttle"
              ],
              [
                "Vuelta",
                "/es/avanos-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Ortahisar",
          "key": "ortahisar",
          "links": [
            [
              [
                "Llegada",
                "/es/kayseri-airport-to-ortahisar-shuttle"
              ],
              [
                "Vuelta",
                "/es/ortahisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Llegada",
                "/es/nevsehir-airport-to-ortahisar-shuttle"
              ],
              [
                "Vuelta",
                "/es/ortahisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Cavusin",
          "key": "cavusin",
          "links": [
            [
              [
                "Llegada",
                "/es/kayseri-airport-to-cavusin-shuttle"
              ],
              [
                "Vuelta",
                "/es/cavusin-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Llegada",
                "/es/nevsehir-airport-to-cavusin-shuttle"
              ],
              [
                "Vuelta",
                "/es/cavusin-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        }
      ],
      "minuteUnit": "min"
    },
    "faqHeading": "Preguntas frecuentes",
    "faq": [
      {
        "q": "¿Puedo reservar ida y vuelta por aeropuertos diferentes?",
        "a": "Sí. Puedes solicitar un traslado desde Nevsehir hasta tu hotel y regresar desde el hotel a Kayseri, o hacer el itinerario inverso.\n\nEl precio estándar de ida y vuelta se aplica a viajes por el mismo aeropuerto y con el mismo servicio de traslado.\n\nSi utilizas aeropuertos distintos, envíanos por WhatsApp los dos números de vuelo, las fechas y los datos del alojamiento. Comprobaremos y calcularemos por separado cada trayecto según el aeropuerto y el servicio seleccionado."
      },
      {
        "q": "¿Qué ocurre si mi vuelo de llegada se retrasa?",
        "a": "Seguimos el vuelo de llegada que has indicado en tu reserva confirmada. Si ese mismo vuelo se retrasa, adaptamos la recogida a la nueva hora de llegada sin cobrar gastos adicionales de espera.\n\nSi cambia el número de vuelo, se cancela el vuelo o te asignan otro, envíanos por WhatsApp los nuevos datos para comprobar de nuevo la disponibilidad."
      },
      {
        "q": "¿Hay shuttle para llegadas de madrugada o salidas a primera hora?",
        "a": "Sí. Puedes solicitar un shuttle compartido o un traslado privado tanto para llegadas a última hora de la noche como para salidas a primera hora de la mañana.\n\nLos servicios funcionan todo el año y se organizan según los datos reales de tu vuelo. La disponibilidad para tu trayecto se verifica antes de confirmar la reserva."
      },
      {
        "q": "¿Qué fecha debo indicar si aterrizo después de medianoche?",
        "a": "Selecciona la fecha de llegada en hora local que aparece en tu billete.\n\nPor ejemplo, si aterrizas a las 00:30 del martes, selecciona el martes como fecha de llegada, aunque hayas comenzado tu viaje el lunes por la noche."
      },
      {
        "q": "¿Cómo se paga el traslado y puedo cancelarlo?",
        "a": "El pago se realiza exclusivamente en efectivo al conductor. Puedes pagar en liras turcas (TRY), dólares estadounidenses (USD), euros (EUR) o libras esterlinas (GBP).\n\nLos precios se muestran en euros. En las demás monedas aceptadas se aplica el tipo de cambio correspondiente en el momento del pago.\n\nNo se requiere pago anticipado ni depósito. No se aceptan tarjetas ni pagos en línea.\n\nLa cancelación es gratuita. Si tus planes cambian, avísanos con al menos 24 horas de antelación, si es posible. Como no se cobra ningún importe por adelantado, no hay que tramitar un reembolso."
      },
      {
        "q": "¿Qué hago si no encuentro al conductor o llega tarde?",
        "a": "Si no lo encuentras, comprueba primero que hayas salido por la puerta de la terminal. Los conductores esperan fuera del edificio con un cartel con el nombre de la reserva.\n\nSi sigues sin ver tu cartel o el conductor se retrasa, escríbenos por WhatsApp con los datos de tu reserva.\n\nNuestro equipo comprobará la organización del traslado, te ayudará y, si es necesario, organizará un transporte alternativo."
      }
    ],
    "footer": [
      "Reserva tu shuttle de aeropuerto en Capadocia",
      "Selecciona el aeropuerto, el servicio, el tipo de viaje y el número de pasajeros para consultar el precio total y enviar tu solicitud.",
      "*Servicio operado por Ekwo Travel & Outdoor Travel Agency · TURSAB No: 7896*"
    ]
  },
  "pt-BR": {
    "title": "Shuttle de Aeroporto na Capadócia | Kayseri e Nevsehir",
    "description": "Reserve shuttle compartilhado ou transfer privativo entre Kayseri (ASR), Nevsehir (NAV) e seu hotel na Capadócia. Sem pré-pagamento, cancelamento gratuito.",
    "h1": "Shuttle de aeroporto na Capadócia",
    "hero": [
      "O Cappadocia Airport Shuttle conecta os aeroportos de Kayseri (ASR) e Nevsehir (NAV) aos hotéis de Goreme, Urgup, Uchisar, Avanos, Ortahisar e Cavusin.",
      "Escolha um shuttle compartilhado ou transfer privativo para a chegada, a volta ao aeroporto ou a viagem de ida e volta. Os dois serviços funcionam durante todo o ano.",
      "**Shuttle compartilhado:**",
      "- Aeroporto de Kayseri (ASR): {{PRICE:kayseri:shuttle}} por pessoa, por trecho",
      "- Aeroporto de Nevsehir (NAV): {{PRICE:nevsehir:shuttle}} por pessoa, por trecho",
      "Também há transfers privativos em Mercedes Vito e Sprinter para quem prefere um veículo exclusivo para o grupo.",
      "Depois de retirar suas bagagens, passe pela porta de saída do terminal e vá para o lado de fora. O motorista estará esperando do lado de fora com uma placa com o nome da reserva.",
      "**Reserve seu transfer de aeroporto**",
      "**Sem pagamento antecipado · Cancelamento gratuito · Pagamento em dinheiro ao motorista**"
    ],
    "sections": [
      {
        "heading": "Preços do shuttle compartilhado e do transfer privativo",
        "blocks": [
          "@price",
          "Os valores apresentados são para um único trecho. O shuttle compartilhado é cobrado por pessoa, enquanto o transfer privativo é cobrado por veículo.",
          "Quando a ida e a volta utilizam o mesmo aeroporto e o mesmo serviço, o valor total é exatamente o dobro do preço de um trecho.",
          "Consulte os [[preços de transfer de aeroporto na Capadócia|/pt-br/airport-transfer-prices]] para comparar os valores de ida e volta, os custos totais por tamanho de grupo e os trajetos com aeroportos diferentes."
        ]
      },
      {
        "heading": "Dados para ter em mãos antes da reserva",
        "blocks": [
          "- Nome completo de todos os passageiros, em letras latinas",
          "- Data do transfer",
          "- Número do voo",
          "- Nome completo do hotel ou da hospedagem, em letras latinas",
          "- Número de WhatsApp ativo"
        ]
      },
      {
        "heading": "Reserve seu transfer de aeroporto",
        "blocks": [
          "Selecione o aeroporto, o serviço, a quantidade de passageiros e o tipo de viagem: só ida ou ida e volta. Confira o valor total antes de enviar a solicitação.",
          "O envio do formulário não confirma automaticamente a reserva. Seu transfer fica confirmado quando você recebe nossa mensagem de confirmação pelo WhatsApp.",
          "Se a chegada e a saída forem por aeroportos diferentes, fale com a gente pelo WhatsApp para que cada trecho possa ser verificado e organizado separadamente."
        ]
      },
      {
        "heading": "Como funciona o shuttle de aeroporto na Capadócia",
        "blocks": [
          "### 1. Envie sua solicitação de reserva",
          "Preencha o formulário com os dados do voo, dos passageiros e da hospedagem. Escolha o shuttle compartilhado ou o veículo privativo de acordo com o tamanho do grupo e suas preferências.",
          "O transfer será planejado com base nas informações fornecidas.",
          "### 2. Receba a confirmação pelo WhatsApp",
          "Conferimos os dados do voo, da hospedagem, dos passageiros e a disponibilidade do serviço.",
          "Antes de viajar, verifique as informações na mensagem de confirmação enviada pelo WhatsApp.",
          "### 3. Encontre o motorista do lado de fora do terminal",
          "Ao chegar ao aeroporto de Kayseri ou Nevsehir, retire as bagagens e passe pela porta de saída do terminal.",
          "O motorista ou representante do serviço estará esperando do lado de fora do prédio com uma placa contendo o nome informado na reserva. Não é necessário procurar o motorista dentro do terminal.",
          "Acompanhamos seu voo de chegada e ajustamos o encontro no aeroporto se esse mesmo voo atrasar.",
          "### 4. Siga para o seu hotel",
          "Após encontrar o motorista, você será orientado a embarcar no veículo correspondente ao seu transfer.",
          "O shuttle compartilhado pode esperar por outros passageiros com reserva e parar em vários hotéis. Já o transfer privativo é exclusivo para o seu grupo, sem paradas para buscar ou deixar passageiros de outras reservas.",
          "O desembarque será feito no hotel, quando houver acesso adequado para o veículo, ou no ponto apropriado mais próximo."
        ]
      },
      {
        "heading": "Rotas, distâncias e tempo de viagem do shuttle na Capadócia",
        "blocks": [
          "Os dois aeroportos atendem as principais regiões hoteleiras da Capadócia. Use a tabela para comparar as distâncias por estrada e os tempos habituais de deslocamento. Os links indicam os detalhes da chegada ao hotel ou da volta para o aeroporto.",
          "@routes",
          "Os tempos da tabela são estimativas de deslocamento por estrada, não uma garantia da duração total do transfer. Trânsito, condições climáticas, espera por outros passageiros e paradas em hotéis podem alterar o tempo total da viagem.",
          "### Aeroporto de Kayseri (ASR)",
          "É possível chegar às seis localidades da tabela a partir de Kayseri. Veja informações de encontro no aeroporto, organização e rotas detalhadas na página [[shuttle do aeroporto de Kayseri|/pt-br/kayseri-airport-shuttle]].",
          "### Aeroporto de Nevsehir (NAV)",
          "Nevsehir fica mais perto, por estrada, de todas as seis localidades da tabela. Pode ser uma opção conveniente quando há voos adequados ao seu itinerário.",
          "Veja as informações sobre a chegada e o serviço no [[shuttle do aeroporto de Nevsehir|/pt-br/nevsehir-airport-shuttle]].",
          "Se você já comprou as passagens, selecione o código do aeroporto indicado no bilhete. Caso ainda esteja planejando a viagem, confira a [[comparação entre os aeroportos de Kayseri e Nevsehir|/pt-br/kayseri-or-nevsehir-airport-for-cappadocia]]."
        ]
      },
      {
        "heading": "Shuttle compartilhado ou transfer privativo?",
        "blocks": [
          "As duas opções conectam Kayseri e Nevsehir aos hotéis das regiões atendidas na Capadócia. A diferença está na maneira de viajar.",
          "### Shuttle compartilhado",
          "Costuma ser uma escolha econômica para quem viaja sozinho, em casal ou em pequenos grupos, porque o valor é por passageiro, sem precisar reservar um veículo inteiro.",
          "Pode haver outros passageiros com reservas confirmadas e paradas em diferentes hotéis.",
          "Grupos de até 16 pessoas também podem solicitar o shuttle compartilhado. O veículo usado depende da quantidade de passageiros do dia e da organização dos transfers.",
          "Saiba mais sobre o [[shuttle compartilhado na Capadócia|/pt-br/cappadocia-shuttle-transfer]].",
          "### Transfer privativo",
          "O veículo é reservado exclusivamente para o seu grupo:",
          "- **Mercedes Vito:** até 5 passageiros.",
          "- **Mercedes Sprinter:** até 16 passageiros.",
          "Você não divide o veículo com pessoas de outras reservas nem faz paradas para buscar ou deixar esses passageiros em outros hotéis.",
          "Como o preço é por veículo, para grupos maiores uma Sprinter privativa pode sair mais barata do que a soma dos assentos do shuttle compartilhado.",
          "Se estiver levando malas grandes ou bagagem especial, informe no momento da reserva para que a adequação do veículo seja verificada.",
          "Confira o [[transfer privativo de aeroporto na Capadócia|/pt-br/private-airport-transfer-cappadocia]] ou a [[comparação entre shuttle compartilhado e transfer privativo|/pt-br/cappadocia-shared-shuttle-vs-private-transfer]]."
        ]
      },
      {
        "heading": "Volta do hotel para o aeroporto",
        "blocks": [
          "Também é possível organizar o transfer para o aeroporto no fim da sua estadia. Você pode reservar somente um trecho ou incluir a volta na sua reserva.",
          "No shuttle compartilhado, o horário de embarque no hotel é definido de acordo com o seu voo de partida e a programação do serviço. O horário será informado pelo WhatsApp antes do transfer. Durante o percurso, o veículo pode buscar outros passageiros com reserva em hotéis próximos.",
          "No transfer privativo, você pode escolher o horário em que deseja ser buscado no hotel. Informe-o no campo “Observações” do formulário ou envie-o pelo WhatsApp para que seja confirmado junto com a reserva.",
          "Consulte a página do seu aeroporto de partida:",
          "- [[Shuttle da Capadócia para o aeroporto de Kayseri|/pt-br/cappadocia-to-kayseri-airport-shuttle]]",
          "- [[Shuttle da Capadócia para o aeroporto de Nevsehir|/pt-br/cappadocia-to-nevsehir-airport-shuttle]]"
        ]
      },
      {
        "heading": "Embarque, desembarque e acesso ao hotel",
        "blocks": [
          "Os veículos de transfer conseguem chegar diretamente à maioria dos hotéis das regiões atendidas na Capadócia.",
          "Alguns hotéis-caverna e hospedagens em bairros históricos ficam em ruas estreitas, íngremes ou com restrições de acesso. Se o veículo não puder chegar com segurança à entrada do hotel, será combinado o ponto adequado mais próximo, com aviso antecipado.",
          "Para quem se hospeda em Airbnb ou apartamento particular, não há embarque ou desembarque diretamente no endereço privado. Escolha um hotel próximo, acessível ao veículo, como ponto de encontro ou desembarque e siga as instruções de hospedagem do formulário.",
          "Veja o [[guia de transfer para hotéis-caverna na Capadócia|/pt-br/cappadocia-cave-hotel-airport-transfer]].",
          "Solicitações para hospedagens fora das áreas habituais precisam ser avaliadas separadamente pelo WhatsApp."
        ]
      },
      {
        "heading": "Vem de Istambul?",
        "blocks": [
          "Se for viajar para a Capadócia via Aeroporto de Istambul (IST) ou Sabiha Gokcen (SAW), confira se o voo seguinte chega a Kayseri (ASR) ou Nevsehir (NAV).",
          "O [[guia de Istambul à Capadócia|/pt-br/istanbul-to-cappadocia]] explica como planejar o voo e o transfer final até seu hotel.",
          "### Guias úteis para planejar a viagem",
          "- [[Transfer de aeroporto na Capadócia|/pt-br/cappadocia-airport-transfer]]",
          "- [[Aeroportos da Capadócia: ASR e NAV|/pt-br/cappadocia-airport]]",
          "- [[Aeroporto mais próximo da Capadócia|/pt-br/nearest-airport-to-cappadocia]]",
          "- [[Da Capadócia a Istambul|/pt-br/cappadocia-to-istanbul]]"
        ]
      }
    ],
    "prices": {
      "headers": [
        "Serviço",
        "Capacidade ou unidade",
        "Kayseri (ASR)",
        "Nevsehir (NAV)"
      ],
      "rows": [
        [
          "Shuttle compartilhado",
          "Por pessoa"
        ],
        [
          "Mercedes Vito privativo",
          "Até 5 passageiros"
        ],
        [
          "Mercedes Sprinter privativo",
          "Até 16 passageiros"
        ]
      ]
    },
    "routes": {
      "headers": [
        "Localidade",
        "Aeroporto de Kayseri (ASR)",
        "Aeroporto de Nevsehir (NAV)"
      ],
      "rows": [
        {
          "town": "Goreme",
          "key": "goreme",
          "links": [
            [
              [
                "Chegada",
                "/pt-br/kayseri-airport-to-goreme-shuttle"
              ],
              [
                "Volta",
                "/pt-br/goreme-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Chegada",
                "/pt-br/nevsehir-airport-to-goreme-shuttle"
              ],
              [
                "Volta",
                "/pt-br/goreme-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Urgup",
          "key": "urgup",
          "links": [
            [
              [
                "Chegada",
                "/pt-br/kayseri-airport-to-urgup-shuttle"
              ],
              [
                "Volta",
                "/pt-br/urgup-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Chegada",
                "/pt-br/nevsehir-airport-to-urgup-shuttle"
              ],
              [
                "Volta",
                "/pt-br/urgup-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Uchisar",
          "key": "uchisar",
          "links": [
            [
              [
                "Chegada",
                "/pt-br/kayseri-airport-to-uchisar-shuttle"
              ],
              [
                "Volta",
                "/pt-br/uchisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Chegada",
                "/pt-br/nevsehir-airport-to-uchisar-shuttle"
              ],
              [
                "Volta",
                "/pt-br/uchisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Avanos",
          "key": "avanos",
          "links": [
            [
              [
                "Chegada",
                "/pt-br/kayseri-airport-to-avanos-shuttle"
              ],
              [
                "Volta",
                "/pt-br/avanos-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Chegada",
                "/pt-br/nevsehir-airport-to-avanos-shuttle"
              ],
              [
                "Volta",
                "/pt-br/avanos-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Ortahisar",
          "key": "ortahisar",
          "links": [
            [
              [
                "Chegada",
                "/pt-br/kayseri-airport-to-ortahisar-shuttle"
              ],
              [
                "Volta",
                "/pt-br/ortahisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Chegada",
                "/pt-br/nevsehir-airport-to-ortahisar-shuttle"
              ],
              [
                "Volta",
                "/pt-br/ortahisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "Cavusin",
          "key": "cavusin",
          "links": [
            [
              [
                "Chegada",
                "/pt-br/kayseri-airport-to-cavusin-shuttle"
              ],
              [
                "Volta",
                "/pt-br/cavusin-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "Chegada",
                "/pt-br/nevsehir-airport-to-cavusin-shuttle"
              ],
              [
                "Volta",
                "/pt-br/cavusin-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        }
      ],
      "minuteUnit": "min"
    },
    "faqHeading": "Perguntas frequentes",
    "faq": [
      {
        "q": "Posso reservar ida e volta por aeroportos diferentes?",
        "a": "Sim. Você pode solicitar o transfer de Nevsehir até o hotel e voltar do hotel para Kayseri, ou fazer o trajeto inverso.\n\nO valor padrão de ida e volta vale quando os dois trechos usam o mesmo aeroporto e o mesmo serviço.\n\nPara aeroportos diferentes, envie os números dos dois voos, as datas e os dados da hospedagem pelo WhatsApp. Cada trecho será calculado e verificado separadamente, de acordo com o aeroporto e o serviço selecionado."
      },
      {
        "q": "O que acontece se meu voo de chegada atrasar?",
        "a": "Acompanhamos o voo de chegada informado na sua reserva confirmada. Se esse mesmo voo atrasar, ajustamos a recepção para o novo horário de chegada sem cobrança adicional de espera.\n\nSe o número do voo mudar, o voo for cancelado ou você for remanejado para outro voo, envie os novos dados pelo WhatsApp. A disponibilidade do transfer precisará ser verificada novamente."
      },
      {
        "q": "Há shuttle para chegadas à noite ou partidas de madrugada?",
        "a": "Sim. Você pode solicitar tanto o shuttle compartilhado quanto o transfer privativo para chegadas tarde da noite ou partidas de madrugada ou no início da manhã.\n\nOs serviços funcionam durante todo o ano e são organizados com base nos dados reais do voo. A disponibilidade para a sua viagem é verificada antes da confirmação da reserva."
      },
      {
        "q": "Qual data devo selecionar se meu voo chegar depois da meia-noite?",
        "a": "Use a data de chegada no horário local que consta no bilhete.\n\nPor exemplo, se o voo chega às 00h30 de terça-feira, informe terça-feira como data de chegada, mesmo que tenha iniciado a viagem na segunda à noite."
      },
      {
        "q": "Como faço o pagamento e posso cancelar minha reserva?",
        "a": "O pagamento é feito somente em dinheiro, diretamente ao motorista. São aceitas liras turcas (TRY), dólares americanos (USD), euros (EUR) e libras esterlinas (GBP).\n\nOs preços são apresentados em euros. Para pagamentos nas outras moedas aceitas, será utilizada a cotação aplicável no momento do pagamento.\n\nNão é necessário pagar antecipadamente nem deixar sinal. Não são aceitos cartões nem pagamentos on-line.\n\nO cancelamento é gratuito. Se os planos mudarem, avise com pelo menos 24 horas de antecedência, se possível. Como não há pagamento antecipado, não é necessário solicitar reembolso."
      },
      {
        "q": "O que fazer se eu não encontrar o motorista ou se ele atrasar?",
        "a": "Se não encontrar o motorista, primeiro confira se você já passou pela porta de saída do terminal. Os motoristas aguardam do lado de fora do prédio com uma placa com o nome da reserva.\n\nSe ainda não localizar a placa ou se o motorista estiver atrasado, fale com a gente pelo WhatsApp e informe os dados da reserva.\n\nA equipe verificará a organização do transfer, prestará auxílio e providenciará transporte alternativo se necessário."
      }
    ],
    "footer": [
      "Reserve seu shuttle de aeroporto na Capadócia",
      "Selecione o aeroporto, o serviço, o tipo de viagem e a quantidade de passageiros para consultar o valor total e enviar sua solicitação de reserva.",
      "*Operado por Ekwo Travel & Outdoor Travel Agency · TURSAB No: 7896*"
    ]
  },
  "ko": {
    "title": "카파도키아 공항 셔틀 | 카이세리·네브셰히르",
    "description": "카이세리(ASR)·네브셰히르(NAV) 공항과 카파도키아 호텔을 오가는 합승 셔틀 및 프라이빗 픽업·샌딩을 예약하세요. 선결제 없이 이용할 수 있으며 취소는 무료입니다.",
    "h1": "카파도키아 공항 셔틀",
    "hero": [
      "Cappadocia Airport Shuttle은 카이세리 공항(ASR), 네브셰히르 공항(NAV)과 괴레메, 위르귀프, 우치히사르, 아바노스, 오르타히사르, 차우신의 호텔을 연결하는 공항 이동 서비스입니다.",
      "공항 픽업, 호텔에서 공항으로 이동하는 샌딩, 왕복 모두 합승 셔틀 또는 프라이빗 차량으로 신청하실 수 있습니다. 두 서비스 모두 연중 운영됩니다.",
      "**합승 셔틀 요금**",
      "- 카이세리 공항(ASR): 1인당 편도 {{PRICE:kayseri:shuttle}}",
      "- 네브셰히르 공항(NAV): 1인당 편도 {{PRICE:nevsehir:shuttle}}",
      "일행만의 전용 차량을 원하시면 프라이빗 Mercedes Vito 또는 Sprinter도 신청하실 수 있습니다.",
      "공항 도착 후 수하물을 찾고 터미널 출구를 지나 건물 밖으로 나오세요. 기사님이 터미널 밖에서 예약자 성명이 적힌 피켓을 들고 기다립니다.",
      "**공항 이동 서비스 예약하기**",
      "**선결제 없음 · 무료 취소 · 기사에게 현금 결제**"
    ],
    "sections": [
      {
        "heading": "합승 셔틀 및 프라이빗 차량 요금",
        "blocks": [
          "@price",
          "위 요금은 모두 편도 기준입니다. 합승 셔틀은 1인당, 프라이빗 차량은 차량 1대당 요금이 적용됩니다.",
          "픽업과 샌딩에 동일한 공항과 서비스를 이용하면 왕복 요금은 편도 요금의 정확히 두 배입니다.",
          "왕복 요금, 인원별 총요금 비교 및 서로 다른 공항을 이용하는 경우의 요금은 [[카파도키아 공항 이동 요금|/ko/airport-transfer-prices]]에서 확인하세요."
        ]
      },
      {
        "heading": "예약 전에 준비할 정보",
        "blocks": [
          "- 모든 승객의 성명(라틴 문자 표기)",
          "- 이용 날짜",
          "- 항공편 번호",
          "- 호텔 또는 숙소의 정확한 명칭(라틴 문자 표기)",
          "- 연락 가능한 WhatsApp 번호"
        ]
      },
      {
        "heading": "공항 이동 서비스 예약하기",
        "blocks": [
          "이용할 공항, 서비스 종류, 인원수, 편도 또는 왕복 여부를 선택하세요. 총요금을 확인한 후 예약 요청을 보내시면 됩니다.",
          "예약 양식을 제출하는 것만으로 예약이 확정되는 것은 아닙니다. 저희가 보내 드리는 WhatsApp 예약 확정 메시지를 받으시면 예약이 확정됩니다.",
          "도착 공항과 출발 공항이 다르면 WhatsApp으로 알려 주세요. 각 구간의 요금과 예약 가능 여부를 별도로 확인하고 일정을 안내해 드립니다."
        ]
      },
      {
        "heading": "카파도키아 공항 셔틀 이용 방법",
        "blocks": [
          "### 1. 예약 요청 보내기",
          "예약 양식에 항공편, 승객 및 숙소 정보를 입력하세요. 일행의 인원수와 이동 방식에 맞춰 합승 셔틀 또는 프라이빗 차량을 선택하실 수 있습니다. 제공해 주신 정보를 바탕으로 이동 일정을 계획합니다.",
          "### 2. WhatsApp 예약 확정 메시지 받기",
          "항공편, 숙소, 승객 정보와 해당 일정의 이용 가능 여부를 확인합니다. 여행 전 WhatsApp으로 받으신 예약 확정 메시지의 내용을 확인해 주세요.",
          "### 3. 터미널 출구 밖에서 기사님 만나기",
          "카이세리 또는 네브셰히르 공항에 도착하면 수하물을 찾은 후 터미널 출구를 지나 건물 밖으로 나오세요.",
          "기사님 또는 현장 담당자가 예약 시 알려 주신 성명이 적힌 피켓을 들고 터미널 밖에서 기다립니다. 건물 안에서 기사님을 찾으실 필요는 없습니다.",
          "도착 항공편의 운항 상황을 확인하며, 동일한 항공편이 지연되면 변경된 도착 시간에 맞춰 픽업 일정을 조정합니다.",
          "### 4. 호텔로 이동하기",
          "기사님과 만나면 해당 예약의 차량을 안내받으실 수 있습니다.",
          "합승 셔틀은 다른 예약 승객을 기다리거나 여러 호텔에 정차할 수 있습니다. 프라이빗 차량은 예약하신 일행만 이용하므로 다른 예약 승객을 태우거나 내려 주기 위해 별도의 호텔에 들르지 않습니다.",
          "차량이 접근할 수 있으면 호텔까지 이동하며, 직접 접근이 어려운 경우 가장 가까운 적절한 하차 지점을 이용합니다."
        ]
      },
      {
        "heading": "카파도키아 공항 셔틀 노선, 거리 및 소요 시간",
        "blocks": [
          "두 공항 모두 아래에 표시된 카파도키아 주요 숙소 지역으로 이동할 수 있습니다. 도로 거리와 일반적인 주행 시간을 비교하고, 숙박할 지역에 맞춰 공항 픽업 또는 샌딩 노선을 확인하세요.",
          "@routes",
          "표의 시간은 예상 주행 시간이며 전체 이동 시간이 보장되는 것은 아닙니다. 교통 상황과 날씨, 다른 승객 대기 및 호텔 정차 여부에 따라 전체 소요 시간이 달라질 수 있습니다.",
          "### 카이세리 공항(ASR)",
          "카이세리 공항에서 위 표의 여섯 지역으로 이동할 수 있습니다. 공항 미팅과 예약 안내, 상세 노선은 [[카이세리 공항 셔틀|/ko/kayseri-airport-shuttle]] 페이지를 참고하세요.",
          "### 네브셰히르 공항(NAV)",
          "도로 거리 기준으로 표에 있는 여섯 지역 모두 네브셰히르 공항에서 더 가깝습니다. 여행 일정에 맞는 항공편이 있다면 편리하게 이용할 수 있습니다.",
          "자세한 공항 픽업 및 노선 정보는 [[네브셰히르 공항 셔틀|/ko/nevsehir-airport-shuttle]] 페이지에서 확인하세요.",
          "이미 항공권을 구입하셨다면 항공권에 표시된 공항 코드를 선택하세요. 항공편을 결정하기 전이라면 [[카이세리와 네브셰히르 공항 비교|/ko/kayseri-or-nevsehir-airport-for-cappadocia]]를 참고하실 수 있습니다."
        ]
      },
      {
        "heading": "합승 셔틀과 프라이빗 차량 중 무엇을 선택할까요?",
        "blocks": [
          "두 서비스 모두 카이세리 및 네브셰히르 공항과 카파도키아의 서비스 대상 호텔을 연결합니다. 차이점은 이동 방식에 있습니다.",
          "### 합승 공항 셔틀",
          "차량 전체를 예약할 필요 없이 1인당 요금을 지불하는 방식이므로 혼자 여행하는 분, 커플이나 소규모 여행객에게 일반적으로 경제적인 선택입니다.",
          "다른 예약 승객과 함께 이동하고 여러 호텔에 정차할 수 있습니다.",
          "16명 이하의 단체도 합승 셔틀을 신청할 수 있습니다. 당일 승객 수와 이동 계획에 따라 운행 차량이 결정됩니다.",
          "자세한 이용 방법은 [[카파도키아 합승 셔틀|/ko/cappadocia-shuttle-transfer]] 페이지를 참고하세요.",
          "### 프라이빗 공항 픽업·샌딩",
          "예약한 일행만 이용하는 전용 차량을 선택할 수 있습니다.",
          "- **Mercedes Vito:** 최대 5명",
          "- **Mercedes Sprinter:** 최대 16명",
          "다른 예약 승객과 차량을 공유하지 않고 그분들의 승하차를 위한 호텔 정차도 하지 않습니다.",
          "프라이빗 차량은 1대당 요금이 적용되므로 인원이 많은 경우 합승 셔틀 좌석을 인원수대로 예약하는 것보다 Sprinter 1대를 이용하는 편이 총요금 면에서 유리할 수 있습니다.",
          "대형 캐리어나 특수 수하물이 있다면 차량 이용 가능 여부를 확인할 수 있도록 예약 시 알려 주세요.",
          "[[카파도키아 프라이빗 공항 이동|/ko/private-airport-transfer-cappadocia]] 및 [[합승 셔틀과 프라이빗 차량 비교|/ko/cappadocia-shared-shuttle-vs-private-transfer]]를 참고하세요."
        ]
      },
      {
        "heading": "호텔에서 공항으로 돌아가는 샌딩",
        "blocks": [
          "카파도키아 여행을 마친 뒤 호텔에서 공항으로 이동하는 서비스도 편도 또는 왕복으로 신청하실 수 있습니다.",
          "합승 셔틀의 호텔 픽업 시간은 출발 항공편 정보와 운행 일정에 따라 결정됩니다. 픽업 전에 WhatsApp으로 시간을 안내해 드립니다. 공항으로 이동하는 도중 다른 예약 승객을 인근 호텔에서 태울 수 있습니다.",
          "프라이빗 차량은 희망 픽업 시간을 선택하실 수 있습니다. 예약 양식의 요청사항란에 작성하거나 WhatsApp으로 보내 주시면 예약 시 해당 시간을 확인해 드립니다.",
          "이용하실 출발 공항의 안내를 확인하세요.",
          "- [[카파도키아에서 카이세리 공항으로 이동|/ko/cappadocia-to-kayseri-airport-shuttle]]",
          "- [[카파도키아에서 네브셰히르 공항으로 이동|/ko/cappadocia-to-nevsehir-airport-shuttle]]"
        ]
      },
      {
        "heading": "호텔 승하차 및 차량 접근성",
        "blocks": [
          "카파도키아 서비스 대상 지역의 대부분의 호텔은 이동 차량으로 바로 접근할 수 있습니다.",
          "일부 동굴 호텔이나 역사 지구의 숙소는 좁거나 경사진 도로에 위치하거나 차량 통행 제한이 있습니다. 호텔 입구까지 안전하게 접근할 수 없다면 가장 가까운 적절한 승하차 지점을 정하여 미리 안내해 드립니다.",
          "Airbnb 또는 개인 아파트에 숙박하시는 경우 개인 주소로 직접 픽업·샌딩 서비스를 제공하지 않습니다. 차량이 접근할 수 있는 가까운 호텔을 미팅 또는 하차 지점으로 지정하고 예약 양식의 숙소 관련 안내를 따라 주세요.",
          "자세한 내용은 [[카파도키아 동굴 호텔 공항 이동 안내|/ko/cappadocia-cave-hotel-airport-transfer]]를 확인하세요.",
          "표준 서비스 지역 외 숙소는 WhatsApp으로 별도 문의해 주세요."
        ]
      },
      {
        "heading": "이스탄불에서 오시나요?",
        "blocks": [
          "이스탄불 공항(IST)이나 사비하 괵첸 공항(SAW)을 통해 카파도키아에 오실 경우, 다음 항공편이 카이세리(ASR)와 네브셰히르(NAV) 중 어느 공항에 도착하는지 확인하세요.",
          "[[이스탄불에서 카파도키아까지 이동 안내|/ko/istanbul-to-cappadocia]]에서 항공편과 도착 후 호텔까지의 이동을 계획하는 방법을 확인할 수 있습니다.",
          "### 여행 계획에 유용한 안내",
          "- [[카파도키아 공항 이동 서비스|/ko/cappadocia-airport-transfer]]",
          "- [[카파도키아 공항: ASR과 NAV|/ko/cappadocia-airport]]",
          "- [[카파도키아에서 가장 가까운 공항|/ko/nearest-airport-to-cappadocia]]",
          "- [[카파도키아에서 이스탄불로 이동|/ko/cappadocia-to-istanbul]]"
        ]
      }
    ],
    "prices": {
      "headers": [
        "서비스",
        "정원 및 요금 기준",
        "카이세리(ASR)",
        "네브셰히르(NAV)"
      ],
      "rows": [
        [
          "합승 셔틀",
          "1인당"
        ],
        [
          "프라이빗 Mercedes Vito",
          "최대 5명"
        ],
        [
          "프라이빗 Mercedes Sprinter",
          "최대 16명"
        ]
      ]
    },
    "routes": {
      "headers": [
        "숙소 지역",
        "카이세리 공항(ASR)",
        "네브셰히르 공항(NAV)"
      ],
      "rows": [
        {
          "town": "괴레메(Goreme)",
          "key": "goreme",
          "links": [
            [
              [
                "픽업",
                "/ko/kayseri-airport-to-goreme-shuttle"
              ],
              [
                "샌딩",
                "/ko/goreme-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "픽업",
                "/ko/nevsehir-airport-to-goreme-shuttle"
              ],
              [
                "샌딩",
                "/ko/goreme-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "위르귀프(Urgup)",
          "key": "urgup",
          "links": [
            [
              [
                "픽업",
                "/ko/kayseri-airport-to-urgup-shuttle"
              ],
              [
                "샌딩",
                "/ko/urgup-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "픽업",
                "/ko/nevsehir-airport-to-urgup-shuttle"
              ],
              [
                "샌딩",
                "/ko/urgup-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "우치히사르(Uchisar)",
          "key": "uchisar",
          "links": [
            [
              [
                "픽업",
                "/ko/kayseri-airport-to-uchisar-shuttle"
              ],
              [
                "샌딩",
                "/ko/uchisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "픽업",
                "/ko/nevsehir-airport-to-uchisar-shuttle"
              ],
              [
                "샌딩",
                "/ko/uchisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "아바노스(Avanos)",
          "key": "avanos",
          "links": [
            [
              [
                "픽업",
                "/ko/kayseri-airport-to-avanos-shuttle"
              ],
              [
                "샌딩",
                "/ko/avanos-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "픽업",
                "/ko/nevsehir-airport-to-avanos-shuttle"
              ],
              [
                "샌딩",
                "/ko/avanos-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "오르타히사르(Ortahisar)",
          "key": "ortahisar",
          "links": [
            [
              [
                "픽업",
                "/ko/kayseri-airport-to-ortahisar-shuttle"
              ],
              [
                "샌딩",
                "/ko/ortahisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "픽업",
                "/ko/nevsehir-airport-to-ortahisar-shuttle"
              ],
              [
                "샌딩",
                "/ko/ortahisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "차우신(Cavusin)",
          "key": "cavusin",
          "links": [
            [
              [
                "픽업",
                "/ko/kayseri-airport-to-cavusin-shuttle"
              ],
              [
                "샌딩",
                "/ko/cavusin-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "픽업",
                "/ko/nevsehir-airport-to-cavusin-shuttle"
              ],
              [
                "샌딩",
                "/ko/cavusin-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        }
      ],
      "minuteUnit": "분"
    },
    "faqHeading": "자주 묻는 질문",
    "faq": [
      {
        "q": "도착 공항과 출발 공항이 달라도 왕복 예약이 가능한가요?",
        "a": "네. 네브셰히르 공항에서 호텔로 이동하고 돌아갈 때 호텔에서 카이세리 공항으로 이동하는 일정이나 그 반대 일정도 신청하실 수 있습니다.\n\n표준 왕복 요금은 동일한 공항과 동일한 서비스를 이용할 때 적용됩니다.\n\n서로 다른 공항을 이용하시는 경우 두 항공편의 번호와 날짜, 숙소 정보를 WhatsApp으로 보내 주세요. 각 구간을 이용 공항과 서비스 종류에 따라 별도로 요금 계산 및 이용 가능 여부 확인을 진행합니다."
      },
      {
        "q": "도착 항공편이 지연되면 어떻게 되나요?",
        "a": "공항 이동 예약이 확정되면 예약 시 알려 주신 도착 항공편의 운항 상황을 확인합니다. 동일한 항공편이 지연될 경우 변경된 도착 시간에 맞춰 픽업을 조정하며 추가 대기 요금은 부과되지 않습니다.\n\n항공편 번호 변경, 결항 또는 다른 항공편으로 변경되는 경우에는 새로운 항공편 정보를 WhatsApp으로 보내 주세요. 변경된 일정의 이용 가능 여부를 다시 확인합니다."
      },
      {
        "q": "심야 도착이나 이른 아침 출발에도 셔틀을 이용할 수 있나요?",
        "a": "네. 늦은 밤 도착하거나 이른 아침 출발하는 경우 합승 셔틀과 프라이빗 차량 모두 신청하실 수 있습니다.\n\n서비스는 연중 운영되며 실제 항공편 정보를 기준으로 이동을 계획합니다. 예약 확정 전에 해당 일정의 이용 가능 여부를 확인합니다."
      },
      {
        "q": "자정이 지나 도착하는 경우 어떤 날짜를 선택해야 하나요?",
        "a": "항공권에 표시된 현지 도착 날짜를 선택하세요. 예를 들어 월요일 밤에 출발하여 화요일 오전 00:30에 도착한다면 도착 날짜는 화요일로 입력하셔야 합니다."
      },
      {
        "q": "요금은 어떻게 결제하며 예약을 취소할 수 있나요?",
        "a": "요금은 기사에게 현금으로만 결제할 수 있습니다. 튀르키예 리라(TRY), 미국 달러(USD), 유로(EUR), 영국 파운드(GBP)를 받습니다.\n\n표시 요금은 유로 기준이며, 다른 허용 통화로 결제하는 경우 결제 시점의 적용 환율을 따릅니다.\n\n선결제 또는 예약금은 필요하지 않습니다. 카드 결제와 온라인 결제는 지원하지 않습니다.\n\n취소는 무료입니다. 일정이 변경될 경우 가능하면 최소 24시간 전에 알려 주세요. 선결제가 없으므로 별도의 환불 절차도 필요하지 않습니다."
      },
      {
        "q": "기사님을 찾지 못하거나 기사님이 늦으면 어떻게 해야 하나요?",
        "a": "기사님을 찾지 못하셨다면 먼저 터미널 출구를 지나 건물 밖으로 나왔는지 확인해 주세요. 기사님은 터미널 밖에서 예약자 성명이 적힌 피켓을 들고 기다립니다.\n\n그래도 피켓을 찾지 못하거나 기사님이 늦는 경우에는 예약 정보를 포함하여 WhatsApp으로 연락해 주세요.\n\n담당자가 이동 일정을 확인하고 필요한 도움을 드리며, 필요시 대체 교통편을 마련합니다."
      }
    ],
    "footer": [
      "카파도키아 공항 셔틀 예약하기",
      "공항, 서비스 종류, 편도·왕복 여부 및 인원수를 선택하여 총요금을 확인한 후 예약 요청을 보내세요.",
      "*운영: Ekwo Travel & Outdoor Travel Agency · TURSAB No: 7896*"
    ]
  },
  "ja": {
    "title": "カッパドキア空港シャトル｜カイセリ・ネヴシェヒル空港",
    "description": "カイセリ（ASR）・ネヴシェヒル（NAV）空港とカッパドキアのホテルを結ぶ乗合シャトル・プライベート送迎をご予約いただけます。前払い不要、キャンセル無料。",
    "h1": "カッパドキア空港シャトル",
    "hero": [
      "Cappadocia Airport Shuttleは、カイセリ空港（ASR）、ネヴシェヒル空港（NAV）と、ギョレメ、ユルギュップ、ウチヒサル、アヴァノス、オルタヒサル、チャウシンのホテルを結ぶ空港送迎サービスです。",
      "空港からホテルへのお迎え、ホテルから空港へのお送り、往復送迎のいずれも、乗合シャトルまたはプライベート送迎をお選びいただけます。どちらのサービスも年間を通して運行しています。",
      "**乗合シャトル料金**",
      "- カイセリ空港（ASR）：1名あたり片道{{PRICE:kayseri:shuttle}}",
      "- ネヴシェヒル空港（NAV）：1名あたり片道{{PRICE:nevsehir:shuttle}}",
      "グループ専用車をご希望の場合は、プライベートMercedes VitoまたはSprinterもお申し込みいただけます。",
      "空港に到着したら、預け入れた荷物を受け取り、ターミナルの出口ドアを通って建物の外へお進みください。ドライバーがご予約のお名前を記載したネームボードを持って、出口の外でお待ちしています。",
      "**空港送迎を予約する**",
      "**前払い不要・キャンセル無料・ドライバーへ現金払い**"
    ],
    "sections": [
      {
        "heading": "乗合シャトルとプライベート送迎の料金",
        "blocks": [
          "@price",
          "掲載料金はすべて片道料金です。乗合シャトルは1名あたり、プライベート送迎は車両1台あたりの料金です。",
          "同じ空港・同じサービスで往復される場合、合計は片道料金のちょうど2倍です。",
          "往復料金、人数別の合計料金、到着と出発で異なる空港を利用する場合の料金については、[[カッパドキア空港送迎料金|/ja/airport-transfer-prices]]をご覧ください。"
        ]
      },
      {
        "heading": "予約前にご用意いただく情報",
        "blocks": [
          "- 乗客全員の氏名（アルファベット表記）",
          "- 利用日",
          "- 便名",
          "- ホテルまたは宿泊施設の正式名称（アルファベット表記）",
          "- 連絡可能なWhatsApp番号"
        ]
      },
      {
        "heading": "空港送迎を予約する",
        "blocks": [
          "利用する空港、送迎サービス、乗車人数、片道・往復を選択してください。合計料金をご確認のうえ、予約リクエストを送信してください。",
          "フォームの送信は予約のリクエストです。当社の確定メッセージがWhatsAppに届いた時点で、ご予約が確定します。",
          "到着空港と出発空港が異なる場合はWhatsAppでご連絡ください。それぞれの区間を個別に確認して手配します。"
        ]
      },
      {
        "heading": "カッパドキア空港シャトルのご利用方法",
        "blocks": [
          "### 1. 予約リクエストを送信する",
          "予約フォームにフライト、乗客、宿泊施設の情報をご入力ください。ご利用人数や移動のご希望に応じて、乗合シャトルまたはプライベート車両をお選びいただけます。",
          "ご入力いただいた情報をもとに、送迎を手配します。",
          "### 2. WhatsAppで予約確定メッセージを受け取る",
          "フライト情報、宿泊先、乗客情報、送迎の空き状況を確認します。ご旅行前に、WhatsAppで受け取った予約確定メッセージの内容をご確認ください。",
          "### 3. ターミナル出口の外でドライバーと合流する",
          "カイセリ空港またはネヴシェヒル空港に到着したら、荷物を受け取った後、ターミナルの出口ドアを通って建物の外へ出てください。",
          "ドライバーまたは担当者が、ご予約時のお名前を記載したネームボードを持って出口の外でお待ちしています。ターミナル内でドライバーを探す必要はありません。",
          "到着便の状況は当社で確認しており、同じ便が遅れたときはお迎えの時間も合わせて変更します。",
          "### 4. ホテルへ移動する",
          "ドライバーと合流後、ご予約の車両へご案内します。",
          "乗合シャトルは、ほかのお客様の到着を待ってから出発したり、途中で何軒かのホテルに停車したりすることがあります。プライベート送迎の車両に乗るのはご予約のグループだけで、ほかのご予約のための停車はありません。",
          "車両でアクセスできる場合はホテルまで直接お送りし、難しい場合は最寄りの適切な降車場所をご利用いただきます。"
        ]
      },
      {
        "heading": "カッパドキア空港シャトルのルート・距離・所要時間",
        "blocks": [
          "両空港からカッパドキアの以下の主な宿泊エリアへ移動できます。道路距離と通常の走行時間を比較し、空港からホテルへのルートや帰りの空港行きルートをご確認ください。",
          "@routes",
          "表に記載しているのは走行時間の目安で、送迎全体の所要時間を保証するものではありません。交通状況や天候、ほかのお客様の到着を待つ時間、ホテルへの立ち寄りによって全体の所要時間が変わる場合があります。",
          "### カイセリ空港（ASR）",
          "カイセリ空港は上記の6つの宿泊エリアに対応しています。空港での待ち合わせ、送迎手配、詳しいルートは[[カイセリ空港シャトル|/ja/kayseri-airport-shuttle]]をご覧ください。",
          "### ネヴシェヒル空港（NAV）",
          "道路距離では、表の6つの町すべてにカイセリ空港より近いため、ご都合のよいフライトがあれば便利な選択肢です。",
          "お迎えとルートの詳細は[[ネヴシェヒル空港シャトル|/ja/nevsehir-airport-shuttle]]をご覧ください。",
          "航空券を購入済みの場合は、航空券に記載されている空港コードをお選びください。これから旅行を計画する場合は、[[カイセリ空港とネヴシェヒル空港の比較|/ja/kayseri-or-nevsehir-airport-for-cappadocia]]もご活用いただけます。"
        ]
      },
      {
        "heading": "乗合シャトルとプライベート送迎、どちらを選ぶ？",
        "blocks": [
          "どちらのサービスもカイセリ・ネヴシェヒル空港とカッパドキアの対象ホテルを結びます。違いは車両の利用方法です。",
          "### 乗合空港シャトル",
          "車両を丸ごと貸し切る必要がなく、1名あたりの料金で利用できるため、一人旅、2名での旅行、少人数の旅行では一般的に料金を抑えやすい選択肢です。",
          "ほかの予約済みのお客様と同乗し、複数のホテルへ立ち寄る場合があります。",
          "16名までの団体でも、乗合シャトルの予約をリクエストできます。実際に使用する車両は、当日の乗客数と送迎の手配状況によって決まります。",
          "詳しくは[[カッパドキア乗合空港シャトル|/ja/cappadocia-shuttle-transfer]]をご覧ください。",
          "### プライベート空港送迎",
          "ご予約のグループ専用の車両で移動できます。",
          "- **Mercedes Vito：** 最大5名",
          "- **Mercedes Sprinter：** 最大16名",
          "ほかの予約のお客様と相乗りしたり、その方々を乗せたり降ろしたりするためにほかのホテルへ立ち寄ったりすることはありません。",
          "車両1台あたりの料金なので、人数が多い場合には、乗合シャトルの人数分の合計料金よりもプライベートSprinter1台のほうが安くなる場合があります。",
          "大型のスーツケースや特殊な荷物がある場合は、車両の適否を確認できるようにご予約時にお知らせください。",
          "[[カッパドキア・プライベート空港送迎|/ja/private-airport-transfer-cappadocia]]、または[[乗合シャトルとプライベート送迎の比較|/ja/cappadocia-shared-shuttle-vs-private-transfer]]をご覧ください。"
        ]
      },
      {
        "heading": "ホテルから空港への帰りの送迎",
        "blocks": [
          "カッパドキア滞在の最終日にホテルから空港へ向かう送迎も、片道または往復でお申し込みいただけます。",
          "乗合シャトルの場合、ホテルへのお迎え時刻は出発便の情報と送迎の運行予定に基づいて決定し、送迎前にWhatsAppでお知らせします。空港に向かう途中、ほかの予約済みのお客様を近隣のホテルでお迎えする場合があります。",
          "プライベート送迎では、ご希望のお迎え時刻をお選びいただけます。予約フォームの備考欄にご記入いただくか、WhatsAppでお知らせください。予約内容とあわせて時刻を確認します。",
          "出発する空港に応じて、該当ページをご確認ください。",
          "- [[カッパドキアからカイセリ空港へのシャトル|/ja/cappadocia-to-kayseri-airport-shuttle]]",
          "- [[カッパドキアからネヴシェヒル空港へのシャトル|/ja/cappadocia-to-nevsehir-airport-shuttle]]"
        ]
      },
      {
        "heading": "ホテルでのお迎え・お送りと車両アクセス",
        "blocks": [
          "カッパドキアの対象エリアにあるほとんどのホテルには、送迎車両で直接アクセスできます。",
          "一部の洞窟ホテルや歴史地区の宿泊施設では、狭い道や急な坂、通行制限などがある場合があります。車両が安全にホテルの入口まで進入できない場合は、最寄りの適切な乗車・降車場所を手配し、事前にお知らせします。",
          "Airbnbや個人アパートメントの住所では直接のお迎え・お送りを行っていません。車両でアクセスできる近隣の適切なホテルを乗車・降車場所として選択し、予約フォームの宿泊施設に関する案内に従ってください。",
          "詳しくは[[カッパドキア洞窟ホテルの空港送迎ガイド|/ja/cappadocia-cave-hotel-airport-transfer]]をご覧ください。",
          "通常の対象エリア外にある宿泊施設については、WhatsAppで個別にお問い合わせください。"
        ]
      },
      {
        "heading": "イスタンブールからお越しですか？",
        "blocks": [
          "イスタンブール空港（IST）またはサビハ・ギョクチェン空港（SAW）を経由してカッパドキアへお越しの場合は、次のフライトの到着空港がカイセリ（ASR）かネヴシェヒル（NAV）かをご確認ください。",
          "[[イスタンブールからカッパドキアへの移動ガイド|/ja/istanbul-to-cappadocia]]では、フライトと到着後のホテルまでの送迎を組み合わせる方法をご案内しています。",
          "### 旅行計画に役立つページ",
          "- [[カッパドキア空港送迎|/ja/cappadocia-airport-transfer]]",
          "- [[カッパドキアの空港：ASRとNAV|/ja/cappadocia-airport]]",
          "- [[カッパドキアに最も近い空港|/ja/nearest-airport-to-cappadocia]]",
          "- [[カッパドキアからイスタンブールへの移動|/ja/cappadocia-to-istanbul]]"
        ]
      }
    ],
    "prices": {
      "headers": [
        "送迎サービス",
        "定員・料金単位",
        "カイセリ（ASR）",
        "ネヴシェヒル（NAV）"
      ],
      "rows": [
        [
          "乗合シャトル",
          "1名あたり"
        ],
        [
          "プライベート Mercedes Vito",
          "最大5名"
        ],
        [
          "プライベート Mercedes Sprinter",
          "最大16名"
        ]
      ]
    },
    "routes": {
      "headers": [
        "宿泊エリア",
        "カイセリ空港（ASR）",
        "ネヴシェヒル空港（NAV）"
      ],
      "rows": [
        {
          "town": "ギョレメ（Goreme）",
          "key": "goreme",
          "links": [
            [
              [
                "到着時",
                "/ja/kayseri-airport-to-goreme-shuttle"
              ],
              [
                "空港行き",
                "/ja/goreme-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "到着時",
                "/ja/nevsehir-airport-to-goreme-shuttle"
              ],
              [
                "空港行き",
                "/ja/goreme-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "ユルギュップ（Urgup）",
          "key": "urgup",
          "links": [
            [
              [
                "到着時",
                "/ja/kayseri-airport-to-urgup-shuttle"
              ],
              [
                "空港行き",
                "/ja/urgup-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "到着時",
                "/ja/nevsehir-airport-to-urgup-shuttle"
              ],
              [
                "空港行き",
                "/ja/urgup-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "ウチヒサル（Uchisar）",
          "key": "uchisar",
          "links": [
            [
              [
                "到着時",
                "/ja/kayseri-airport-to-uchisar-shuttle"
              ],
              [
                "空港行き",
                "/ja/uchisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "到着時",
                "/ja/nevsehir-airport-to-uchisar-shuttle"
              ],
              [
                "空港行き",
                "/ja/uchisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "アヴァノス（Avanos）",
          "key": "avanos",
          "links": [
            [
              [
                "到着時",
                "/ja/kayseri-airport-to-avanos-shuttle"
              ],
              [
                "空港行き",
                "/ja/avanos-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "到着時",
                "/ja/nevsehir-airport-to-avanos-shuttle"
              ],
              [
                "空港行き",
                "/ja/avanos-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "オルタヒサル（Ortahisar）",
          "key": "ortahisar",
          "links": [
            [
              [
                "到着時",
                "/ja/kayseri-airport-to-ortahisar-shuttle"
              ],
              [
                "空港行き",
                "/ja/ortahisar-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "到着時",
                "/ja/nevsehir-airport-to-ortahisar-shuttle"
              ],
              [
                "空港行き",
                "/ja/ortahisar-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        },
        {
          "town": "チャウシン（Cavusin）",
          "key": "cavusin",
          "links": [
            [
              [
                "到着時",
                "/ja/kayseri-airport-to-cavusin-shuttle"
              ],
              [
                "空港行き",
                "/ja/cavusin-to-kayseri-airport-shuttle"
              ]
            ],
            [
              [
                "到着時",
                "/ja/nevsehir-airport-to-cavusin-shuttle"
              ],
              [
                "空港行き",
                "/ja/cavusin-to-nevsehir-airport-shuttle"
              ]
            ]
          ]
        }
      ],
      "minuteUnit": "分"
    },
    "faqHeading": "よくある質問",
    "faq": [
      {
        "q": "到着空港と出発空港が異なる場合も往復送迎を予約できますか？",
        "a": "はい。ネヴシェヒル空港からホテルへ移動し、帰りはホテルからカイセリ空港へ向かう場合や、その逆の旅程もお申し込みいただけます。\n\n通常の往復料金は同じ空港・同じ送迎サービスをご利用の場合に適用されます。\n\n異なる空港をご利用の場合は、両方の便名・日付、宿泊施設の情報をWhatsAppでお知らせください。それぞれの空港と送迎サービスに応じて各区間の料金を計算し、手配可能か個別に確認します。"
      },
      {
        "q": "到着便が遅延した場合はどうなりますか？",
        "a": "送迎のご予約が確定した後は、ご予約時にお知らせいただいた到着便の状況を当社で確認します。その便が遅れても、新しい到着時刻に合わせてお迎えし、追加の待機料金はいただきません。\n\n便名の変更、欠航、別の便への振り替えがあった場合は、新しいフライト情報をWhatsAppでお知らせください。変更後の条件で手配が可能か、改めて確認します。"
      },
      {
        "q": "深夜の到着や早朝の出発でもシャトルを利用できますか？",
        "a": "はい。深夜に到着する便や早朝に出発する便でも、乗合シャトルとプライベート送迎のどちらもお申し込みいただけます。\n\nサービスは年間を通して運行しており、実際のフライト情報をもとに手配を行います。ご利用の日時で手配が可能か、予約確定前に確認します。"
      },
      {
        "q": "日付が変わってから到着する便では、到着日をいつにすればよいですか？",
        "a": "航空券に書かれている現地の到着日をお選びください。月曜の夜に出発して火曜の午前0時30分に着く便なら、到着日は火曜日です。"
      },
      {
        "q": "お支払い方法とキャンセルについて教えてください。",
        "a": "お支払いは現金のみで、ドライバーに直接お渡しください。使える通貨はトルコリラ（TRY）、米ドル（USD）、ユーロ（EUR）、英ポンド（GBP）です。\n\n料金はユーロで表示しています。それ以外の対応通貨でお支払いの場合は、支払い時点の適用為替レートを使用します。\n\n前金・予約金は不要です。カードやオンラインでのお支払いはできません。\n\nキャンセルは無料です。ご予定が変わったときは、できれば送迎予定時刻の24時間前までにご連絡ください。事前にいただく料金がないため、返金の手続きもありません。"
      },
      {
        "q": "ドライバーが見つからない場合や、ドライバーの到着が遅れている場合はどうすればよいですか？",
        "a": "ドライバーが見つからない場合は、まずターミナルの出口ドアから建物の外へ出ているかご確認ください。ドライバーは出口の外でご予約のお名前を記載したボードを持ってお待ちしています。\n\nそれでもボードが見つからない場合やドライバーが遅れている場合は、予約情報を添えてWhatsAppでご連絡ください。\n\n担当者が送迎の手配状況を確認し、ご案内します。必要に応じて代替の移動手段を手配します。"
      }
    ],
    "footer": [
      "カッパドキア空港シャトルを予約する",
      "空港、送迎サービス、片道・往復、人数を選択し、合計料金をご確認のうえ、予約リクエストを送信してください。",
      "*運行：Ekwo Travel & Outdoor Travel Agency · TURSAB No: 7896*"
    ]
  }
};
