import { towns } from './site';
import { resolvePriceTokensDeep } from './price-content';
import { pricePageLead, pricePageComparison, pricePageComparisonExample, pricePageMixedVitoExample } from './airport-transfer-prices-en';

export type ContentBlock = { kind: 'paragraph' | 'subheading'; text: string };
export type ContentSection = { heading: string; paragraphs: string[]; bullets?: string[]; blocks?: ContentBlock[] };
export type FaqItem = { q: string; a: string };
export type SeoPage = {
  slug: string; title: string; description: string;
  twitterTitle?: string; twitterDescription?: string;
  eyebrow: string; h1: string; lead: string; introParagraphs?: string[];
  sections: ContentSection[]; faq: FaqItem[]; related: string[];
  route?: { airport: 'kayseri' | 'nevsehir'; town: keyof typeof towns; direction: 'arrival' | 'return' };
};


const rawPages: SeoPage[] = [
  {
    "slug": "cappadocia-shuttle-transfer",
    "title": "Cappadocia Shuttle Transfer | Shared Airport Shuttle",
    "description": "Book a shared Cappadocia shuttle from Kayseri or Nevsehir Airport. Learn about hotel transfers, flight delays, airport pickup and WhatsApp confirmation.",
    "eyebrow": "Shared Airport Shuttle",
    "h1": "Cappadocia Shuttle Transfer",
    "lead": "Travel between Kayseri Airport (ASR), Nevsehir Airport (NAV) and your accommodation in Cappadocia with a pre-booked shared shuttle.",
    "introParagraphs": [
      "Our Cappadocia shuttle transfer serves hotels in Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. You can book an airport arrival, a hotel-to-airport departure or a round trip.",
      "Shared shuttle fares are charged per passenger, making this a practical option for solo travelers, couples and small groups who do not need a private vehicle. Other booked passengers and hotel stops may be part of your journey.",
      "Choose your airport and travel details in the booking form to view the applicable fare and submit your reservation request."
    ],
    "sections": [
      {
        "heading": "How the Shared Shuttle Works",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A shared airport shuttle is a pre-booked transfer that carries passengers traveling between the same airport and supported Cappadocia hotel areas."
          },
          {
            "kind": "paragraph",
            "text": "Unlike a private transfer, the vehicle is not reserved exclusively for your booking. Depending on the confirmed passengers, the journey may include waiting for other arrivals, collecting passengers or stopping at several hotels."
          },
          {
            "kind": "paragraph",
            "text": "Your transfer is organized using your flight details, passenger information and accommodation name. The actual journey time can vary according to the airport, hotel location, other passenger stops and road conditions."
          },
          {
            "kind": "paragraph",
            "text": "This service is suitable if you want an airport-to-hotel transfer without booking an entire private vehicle."
          }
        ]
      },
      {
        "heading": "Kayseri and Nevsehir Airport Shuttle",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Cappadocia is served by two airports, and your shuttle reservation must match the airport shown on your flight ticket."
          },
          {
            "kind": "subheading",
            "text": "Kayseri Airport (ASR)"
          },
          {
            "kind": "paragraph",
            "text": "Kayseri Airport serves travelers heading to Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shuttle transfers are available for supported hotel areas in either direction."
          },
          {
            "kind": "paragraph",
            "text": "For airport-specific routes, approximate road times and booking information, visit our [[Kayseri Airport Shuttle|kayseri-airport-shuttle]] page."
          },
          {
            "kind": "subheading",
            "text": "Nevsehir Airport (NAV)"
          },
          {
            "kind": "paragraph",
            "text": "Nevsehir Airport is another option for reaching central Cappadocia. The shuttle connects the airport with supported hotel areas, including Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar."
          },
          {
            "kind": "paragraph",
            "text": "For route information and travel planning, visit our [[Nevsehir Airport Shuttle|nevsehir-airport-shuttle]] page."
          },
          {
            "kind": "paragraph",
            "text": "**Where can the shuttle take you?**"
          },
          {
            "kind": "paragraph",
            "text": "Our standard shared-shuttle service covers accommodation in these six areas:"
          },
          {
            "kind": "paragraph",
            "text": "• Goreme"
          },
          {
            "kind": "paragraph",
            "text": "• Urgup"
          },
          {
            "kind": "paragraph",
            "text": "• Uchisar"
          },
          {
            "kind": "paragraph",
            "text": "• Avanos"
          },
          {
            "kind": "paragraph",
            "text": "• Cavusin"
          },
          {
            "kind": "paragraph",
            "text": "• Ortahisar"
          },
          {
            "kind": "paragraph",
            "text": "Your exact hotel and its vehicle access are checked as part of the reservation process. The town name alone may not be enough to determine the final stopping point."
          }
        ]
      },
      {
        "heading": "Airport Pickup and Flight Delays",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "After landing at Kayseri or Nevsehir Airport, collect your luggage and proceed to the terminal exit."
          },
          {
            "kind": "paragraph",
            "text": "You will be met at the terminal exit by a representative holding a sign with the passenger name provided in your reservation. Your booking confirmation and WhatsApp communication help you identify the correct transfer arrangements."
          },
          {
            "kind": "paragraph",
            "text": "**What if your flight is delayed?**"
          },
          {
            "kind": "paragraph",
            "text": "We monitor your arrival flight and adjust the airport pickup arrangements according to its updated arrival time. There is no additional waiting charge for a flight delay."
          },
          {
            "kind": "paragraph",
            "text": "Because this is a shared shuttle, other confirmed passengers may be traveling on the same service. Waiting and departure arrangements can therefore vary."
          },
          {
            "kind": "paragraph",
            "text": "If your flight number changes, you are moved to a different flight or your original flight is cancelled, contact us on WhatsApp with the new flight details as soon as possible. A replacement flight must be checked against shuttle availability and confirmed separately."
          }
        ]
      },
      {
        "heading": "Hotel Pickup for Your Return Flight",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "You can book a shuttle from your Cappadocia hotel to Kayseri Airport or Nevsehir Airport, as well as a transfer in the opposite direction."
          },
          {
            "kind": "paragraph",
            "text": "For departure transfers, the hotel pickup time is arranged according to your flight departure details and the shared-shuttle schedule. Your pickup time is communicated to you separately."
          },
          {
            "kind": "paragraph",
            "text": "The shuttle may collect other confirmed passengers from nearby hotels before continuing to the airport."
          },
          {
            "kind": "paragraph",
            "text": "Please provide your correct departure flight number, date and accommodation name when booking. Do not assume that your preferred hotel pickup time is automatically confirmed."
          },
          {
            "kind": "paragraph",
            "text": "If you need a dedicated vehicle without unrelated hotel stops, you can compare our [[private transfer service|private-airport-transfer-cappadocia]]."
          }
        ]
      },
      {
        "heading": "Shared Shuttle or Private Transfer?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Both services provide pre-booked transport between the airport and supported Cappadocia accommodation areas, but they work differently."
          },
          {
            "kind": "subheading",
            "text": "Choose Shared Shuttle If You"
          },
          {
            "kind": "paragraph",
            "text": "• Prefer a per-person fare instead of paying for a whole vehicle."
          },
          {
            "kind": "paragraph",
            "text": "• Are comfortable traveling with other confirmed passengers."
          },
          {
            "kind": "paragraph",
            "text": "• Do not mind possible waiting or additional hotel stops."
          },
          {
            "kind": "paragraph",
            "text": "• Want a pre-booked airport connection for a solo trip, couple or small group."
          },
          {
            "kind": "subheading",
            "text": "Choose Private Transfer If You"
          },
          {
            "kind": "paragraph",
            "text": "• Prefer a vehicle reserved exclusively for your booking."
          },
          {
            "kind": "paragraph",
            "text": "• Are traveling with a family or larger group."
          },
          {
            "kind": "paragraph",
            "text": "• Want a more direct journey without unrelated hotel stops."
          },
          {
            "kind": "paragraph",
            "text": "• Need to discuss specific pickup arrangements for your flight."
          },
          {
            "kind": "paragraph",
            "text": "Private transfer vehicles include the Mercedes Vito for up to five passengers and the Mercedes Sprinter for up to sixteen passengers."
          },
          {
            "kind": "paragraph",
            "text": "Private prices are calculated per vehicle, while shared shuttle prices are calculated per passenger. The most suitable option depends on your group size and travel preferences."
          },
          {
            "kind": "paragraph",
            "text": "[[Compare Shared Shuttle and Private Transfer|cappadocia-shared-shuttle-vs-private-transfer]]"
          }
        ]
      },
      {
        "heading": "Hotel Access and Pickup Locations",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Cappadocia has many cave hotels, hillside properties and historic streets where larger vehicles may not be able to reach every entrance."
          },
          {
            "kind": "paragraph",
            "text": "Where vehicle access is suitable, your shuttle can pick you up from or drop you off at your hotel. If the road is unsuitable, a practical nearby meeting or drop-off point may be arranged."
          },
          {
            "kind": "paragraph",
            "text": "Please provide your hotel's full name when booking so the correct location can be checked."
          },
          {
            "kind": "paragraph",
            "text": "If you are staying at an Airbnb or private apartment, follow the separate accommodation instructions in the booking form to select a suitable nearby hotel meeting point."
          }
        ]
      },
      {
        "heading": "Booking, Confirmation and Payment",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Booking a Cappadocia shared shuttle starts with your travel information."
          },
          {
            "kind": "paragraph",
            "text": "1. Select Shared Shuttle and choose Kayseri Airport (ASR) or Nevsehir Airport (NAV)."
          },
          {
            "kind": "paragraph",
            "text": "2. Choose Airport to Hotel, Hotel to Airport or Round Trip."
          },
          {
            "kind": "paragraph",
            "text": "3. Enter your travel date, flight number, passenger details and full accommodation name."
          },
          {
            "kind": "paragraph",
            "text": "4. Review the displayed fare and send your reservation request."
          },
          {
            "kind": "paragraph",
            "text": "5. Receive your booking confirmation and relevant pickup information through WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "**Important:** Submitting the booking form creates a reservation request. Your transfer is confirmed only after our team has reviewed the details and you have received the confirmation message on WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Make sure the WhatsApp number you provide is active and correct."
          },
          {
            "kind": "subheading",
            "text": "How Do I Pay?"
          },
          {
            "kind": "paragraph",
            "text": "Payment is made in cash to the driver. We accept TRY, USD, EUR and GBP cash. Credit and debit card payments and online payments are not available."
          },
          {
            "kind": "paragraph",
            "text": "Shared shuttle fares are calculated per passenger. Private transfer fares are calculated per vehicle. The booking form displays the applicable total for your selected service and journey."
          },
          {
            "kind": "paragraph",
            "text": "For the full current fare comparison, see our [[Airport Transfer Prices|airport-transfer-prices]] page."
          }
        ]
      },
      {
        "heading": "Book Your Cappadocia Shuttle Transfer",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Choose your airport, journey direction, passenger count and accommodation in the booking form below."
          },
          {
            "kind": "paragraph",
            "text": "You can book a one-way transfer or include your return journey. Check the displayed total before submitting your request."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does a shared Cappadocia shuttle cost?",
        "a": "Shared shuttle fares are charged per passenger for each one-way transfer. Check the current Kayseri or Nevsehir fare in the booking form or on our [[Airport Transfer Prices|airport-transfer-prices]] page. A round-trip booking includes both transfer directions."
      },
      {
        "q": "What happens if my flight is delayed?",
        "a": "We monitor your arrival flight and adjust pickup arrangements according to its updated arrival time. There is no additional waiting charge for a flight delay. If you are moved to another flight, send the new flight details on WhatsApp so availability can be checked again."
      },
      {
        "q": "Where do I meet the shuttle at the airport?",
        "a": "After collecting your luggage, proceed to the terminal exit. Look for the representative holding a sign with the passenger name on your reservation. Your WhatsApp confirmation provides the relevant booking information."
      },
      {
        "q": "When is my shuttle reservation confirmed?",
        "a": "Submitting the online form is a booking request, not an automatic confirmation. Your transfer is confirmed when our team sends you the confirmation message on WhatsApp."
      },
      {
        "q": "Can I choose my hotel pickup time for the return transfer?",
        "a": "Shared-shuttle departure pickups are organized according to flight departure details and the transfer schedule. Your confirmed pickup time is communicated separately. A specific requested time is not automatically guaranteed."
      }
    ],
    "related": [
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "private-airport-transfer-cappadocia",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Cappadocia Shuttle Transfer | Shared Airport Shuttle",
    "twitterDescription": "Shared airport shuttle from Kayseri (ASR) and Nevsehir (NAV) to Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar."
  },
  {
    "slug": "cappadocia-airport-transfer",
    "title": "Cappadocia Airport Transfer | Kayseri & Nevsehir",
    "description": "Compare shared shuttle and private airport transfers from Kayseri (ASR) or Nevsehir (NAV) to Cappadocia hotels. Check routes, pickup details and booking options.",
    "eyebrow": "Airport Transfer Service",
    "h1": "Cappadocia Airport Transfer",
    "lead": "Plan your Cappadocia airport transfer from Kayseri Airport (ASR) or Nevsehir Airport (NAV). Choose between a shared shuttle and a private transfer, find the route to your hotel town, and arrange an airport arrival, hotel-to-airport departure or round trip.",
    "sections": [
      {
        "heading": "Choose Your Airport First",
        "paragraphs": [
          "Cappadocia is served by two airports: **Kayseri Airport (ASR)** and **Nevsehir Kapadokya Airport (NAV)**. Both offer access to the main hotel areas, including Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar.",
          "Nevsehir Airport is closer by road to many central Cappadocia towns, while Kayseri Airport may offer flights that better suit your itinerary.",
          "The correct airport for your transfer is the one shown on your flight ticket. Check the airport code before submitting your reservation, especially if you are arriving through one airport and departing through the other.",
          "For airport-specific services, see our [[Kayseri Airport Shuttle|kayseri-airport-shuttle]] and [[Nevsehir Airport Shuttle|nevsehir-airport-shuttle]] pages.",
          "If you have not yet chosen your flight, our [[Nearest Airport to Cappadocia|nearest-airport-to-cappadocia]] and [[Kayseri or Nevsehir Airport|kayseri-or-nevsehir-airport-for-cappadocia]] guides can help you compare the options."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Cappadocia is served by two airports: **Kayseri Airport (ASR)** and **Nevsehir Kapadokya Airport (NAV)**. Both offer access to the main hotel areas, including Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar."
          },
          {
            "kind": "paragraph",
            "text": "Nevsehir Airport is closer by road to many central Cappadocia towns, while Kayseri Airport may offer flights that better suit your itinerary."
          },
          {
            "kind": "paragraph",
            "text": "The correct airport for your transfer is the one shown on your flight ticket. Check the airport code before submitting your reservation, especially if you are arriving through one airport and departing through the other."
          },
          {
            "kind": "paragraph",
            "text": "For airport-specific services, see our [[Kayseri Airport Shuttle|kayseri-airport-shuttle]] and [[Nevsehir Airport Shuttle|nevsehir-airport-shuttle]] pages."
          },
          {
            "kind": "paragraph",
            "text": "If you have not yet chosen your flight, our [[Nearest Airport to Cappadocia|nearest-airport-to-cappadocia]] and [[Kayseri or Nevsehir Airport|kayseri-or-nevsehir-airport-for-cappadocia]] guides can help you compare the options."
          }
        ]
      },
      {
        "heading": "Shared Shuttle or Private Transfer",
        "paragraphs": [
          "You can choose between two types of Cappadocia airport transfer, depending on your group size, travel plans and preferred journey.",
          "The **shared shuttle** is booked in advance and charged per passenger.",
          "It is often a practical option for solo travelers, couples and small groups who are comfortable sharing a vehicle with other confirmed passengers.",
          "Depending on the day's reservations, you may need to wait for other arriving passengers, and the vehicle may make stops at several hotels.",
          "The total journey time can therefore be longer than the direct road travel time.",
          "If you want to know more about waiting, hotel stops and how the service operates, read our [[Cappadocia Shuttle Transfer|cappadocia-shuttle-transfer]] guide.",
          "A **private transfer** reserves a vehicle exclusively for your booking.",
          "It avoids additional stops for passengers from other reservations and is often worth considering for families, groups and travelers who prefer a more direct journey.",
          "Private transfer vehicles include:",
          "• **Mercedes Vito:** up to 5 passengers",
          "• **Mercedes Sprinter:** up to 16 passengers",
          "Unlike the shared shuttle, private transfers are priced per vehicle rather than per passenger. The applicable vehicle price also depends on whether you are using Kayseri or Nevsehir Airport.",
          "To compare both services in detail, visit [[Shared Shuttle vs Private Transfer|cappadocia-shared-shuttle-vs-private-transfer]], or explore our [[Private Airport Transfer|private-airport-transfer-cappadocia]] page.",
          "If you are traveling alone or as a couple, compare the shared shuttle's per-person total with the private vehicle price.",
          "For a family or a group of three to five, a Vito may be worth comparing with the total shared-shuttle fare. For a larger group, a Sprinter may offer a competitive cost per passenger while keeping everyone in one vehicle.",
          "The best choice depends on the actual number of passengers, the vehicle capacity and the current total shown for your selected airport. A larger private vehicle is not automatically the cheapest option for every group.",
          "Use the booking form to compare the applicable prices before sending your request."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "You can choose between two types of Cappadocia airport transfer, depending on your group size, travel plans and preferred journey."
          },
          {
            "kind": "subheading",
            "text": "Shared Airport Shuttle"
          },
          {
            "kind": "paragraph",
            "text": "The **shared shuttle** is booked in advance and charged per passenger."
          },
          {
            "kind": "paragraph",
            "text": "It is often a practical option for solo travelers, couples and small groups who are comfortable sharing a vehicle with other confirmed passengers."
          },
          {
            "kind": "paragraph",
            "text": "Depending on the day's reservations, you may need to wait for other arriving passengers, and the vehicle may make stops at several hotels."
          },
          {
            "kind": "paragraph",
            "text": "The total journey time can therefore be longer than the direct road travel time."
          },
          {
            "kind": "paragraph",
            "text": "If you want to know more about waiting, hotel stops and how the service operates, read our [[Cappadocia Shuttle Transfer|cappadocia-shuttle-transfer]] guide."
          },
          {
            "kind": "subheading",
            "text": "Private Airport Transfer"
          },
          {
            "kind": "paragraph",
            "text": "A **private transfer** reserves a vehicle exclusively for your booking."
          },
          {
            "kind": "paragraph",
            "text": "It avoids additional stops for passengers from other reservations and is often worth considering for families, groups and travelers who prefer a more direct journey."
          },
          {
            "kind": "paragraph",
            "text": "Private transfer vehicles include:"
          },
          {
            "kind": "paragraph",
            "text": "• **Mercedes Vito:** up to 5 passengers"
          },
          {
            "kind": "paragraph",
            "text": "• **Mercedes Sprinter:** up to 16 passengers"
          },
          {
            "kind": "paragraph",
            "text": "Unlike the shared shuttle, private transfers are priced per vehicle rather than per passenger. The applicable vehicle price also depends on whether you are using Kayseri or Nevsehir Airport."
          },
          {
            "kind": "paragraph",
            "text": "To compare both services in detail, visit [[Shared Shuttle vs Private Transfer|cappadocia-shared-shuttle-vs-private-transfer]], or explore our [[Private Airport Transfer|private-airport-transfer-cappadocia]] page."
          },
          {
            "kind": "subheading",
            "text": "Which Option Should You Choose?"
          },
          {
            "kind": "paragraph",
            "text": "If you are traveling alone or as a couple, compare the shared shuttle's per-person total with the private vehicle price."
          },
          {
            "kind": "paragraph",
            "text": "For a family or a group of three to five, a Vito may be worth comparing with the total shared-shuttle fare. For a larger group, a Sprinter may offer a competitive cost per passenger while keeping everyone in one vehicle."
          },
          {
            "kind": "paragraph",
            "text": "The best choice depends on the actual number of passengers, the vehicle capacity and the current total shown for your selected airport. A larger private vehicle is not automatically the cheapest option for every group."
          },
          {
            "kind": "paragraph",
            "text": "Use the booking form to compare the applicable prices before sending your request."
          }
        ]
      },
      {
        "heading": "Airport Pickup, Flight Delays and Return Transfers",
        "paragraphs": [
          "For an airport arrival, provide your correct flight number when requesting the transfer.",
          "We monitor your arrival flight and use the updated arrival time to organize your airport pickup.",
          "After landing, complete any necessary arrival procedures, collect your luggage and proceed to the terminal exit.",
          "A driver or representative will meet you at the terminal exit with a sign displaying the passenger name provided in your reservation.",
          "Keep your WhatsApp booking confirmation available. If you have difficulty finding the representative, check the instructions in your confirmation and contact us through WhatsApp.",
          "If your arrival flight is delayed, we adjust the pickup arrangements according to its updated arrival time.",
          "**There is no additional waiting charge for an arrival flight delay.**",
          "If you have booked a shared shuttle, its departure may also depend on other confirmed passengers.",
          "If the airline changes your flight number, moves you to a different flight or cancels the original flight, send us your new flight information on WhatsApp as soon as possible.",
          "We will need to check the transfer arrangements and availability for the replacement flight. A change to a different flight does not automatically confirm a new pickup.",
          "You can also book a transfer from your Cappadocia hotel to Kayseri Airport or Nevsehir Airport.",
          "For a shared-shuttle departure, we arrange the hotel pickup time according to your departing flight and the other confirmed hotel pickups.",
          "**Your hotel pickup time will be communicated separately.** A time requested by a passenger is not automatically guaranteed.",
          "A shared vehicle may collect other travelers from nearby hotels before heading to the airport. Private transfers do not include stops for passengers from unrelated reservations.",
          "For airport-specific departure planning, see [[Cappadocia to Kayseri Airport Shuttle|cappadocia-to-kayseri-airport-shuttle]] or [[Cappadocia to Nevsehir Airport Shuttle|cappadocia-to-nevsehir-airport-shuttle]].",
          "Availability for late-night arrivals or early departures must be checked against your actual flight details. Do not assume that a fixed shared-shuttle departure is available at every hour."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Meeting Your Driver at the Airport"
          },
          {
            "kind": "paragraph",
            "text": "For an airport arrival, provide your correct flight number when requesting the transfer."
          },
          {
            "kind": "paragraph",
            "text": "We monitor your arrival flight and use the updated arrival time to organize your airport pickup."
          },
          {
            "kind": "paragraph",
            "text": "After landing, complete any necessary arrival procedures, collect your luggage and proceed to the terminal exit."
          },
          {
            "kind": "paragraph",
            "text": "A driver or representative will meet you at the terminal exit with a sign displaying the passenger name provided in your reservation."
          },
          {
            "kind": "paragraph",
            "text": "Keep your WhatsApp booking confirmation available. If you have difficulty finding the representative, check the instructions in your confirmation and contact us through WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "What Happens if Your Arrival Flight Is Delayed?"
          },
          {
            "kind": "paragraph",
            "text": "If your arrival flight is delayed, we adjust the pickup arrangements according to its updated arrival time."
          },
          {
            "kind": "paragraph",
            "text": "**There is no additional waiting charge for an arrival flight delay.**"
          },
          {
            "kind": "paragraph",
            "text": "If you have booked a shared shuttle, its departure may also depend on other confirmed passengers."
          },
          {
            "kind": "paragraph",
            "text": "If the airline changes your flight number, moves you to a different flight or cancels the original flight, send us your new flight information on WhatsApp as soon as possible."
          },
          {
            "kind": "paragraph",
            "text": "We will need to check the transfer arrangements and availability for the replacement flight. A change to a different flight does not automatically confirm a new pickup."
          },
          {
            "kind": "subheading",
            "text": "Returning from Your Hotel to the Airport"
          },
          {
            "kind": "paragraph",
            "text": "You can also book a transfer from your Cappadocia hotel to Kayseri Airport or Nevsehir Airport."
          },
          {
            "kind": "paragraph",
            "text": "For a shared-shuttle departure, we arrange the hotel pickup time according to your departing flight and the other confirmed hotel pickups."
          },
          {
            "kind": "paragraph",
            "text": "**Your hotel pickup time will be communicated separately.** A time requested by a passenger is not automatically guaranteed."
          },
          {
            "kind": "paragraph",
            "text": "A shared vehicle may collect other travelers from nearby hotels before heading to the airport. Private transfers do not include stops for passengers from unrelated reservations."
          },
          {
            "kind": "paragraph",
            "text": "For airport-specific departure planning, see [[Cappadocia to Kayseri Airport Shuttle|cappadocia-to-kayseri-airport-shuttle]] or [[Cappadocia to Nevsehir Airport Shuttle|cappadocia-to-nevsehir-airport-shuttle]]."
          },
          {
            "kind": "paragraph",
            "text": "Availability for late-night arrivals or early departures must be checked against your actual flight details. Do not assume that a fixed shared-shuttle departure is available at every hour."
          }
        ]
      },
      {
        "heading": "Booking Details, Hotel Access and Confirmation",
        "paragraphs": [
          "To request your transfer, select the airport, service type, journey direction and number of passengers in the booking form.",
          "Provide the passenger names, correct flight number, travel date, full accommodation name and an active WhatsApp contact.",
          "Transfers serve supported hotels in the main Cappadocia accommodation areas.",
          "Many cave hotels and old-village properties are located on narrow streets that transfer vehicles cannot always enter.",
          "Where vehicle access is suitable, pickup and drop-off can take place at the hotel. Otherwise, a practical nearby meeting or drop-off point may be arranged.",
          "Please enter your hotel's full name rather than only the street address.",
          "If you are staying in an Airbnb or private apartment, follow the accommodation instructions already provided in the reservation form to select a suitable nearby hotel meeting point. Direct transfers to private Airbnb or apartment addresses are not provided.",
          "For more information about access to historic hotel areas, see our [[Cappadocia Cave Hotel Airport Transfer|cappadocia-cave-hotel-airport-transfer]] guide.",
          "Submitting the booking form sends a **reservation request**, not an automatic confirmation.",
          "Our team checks your travel details and service availability. Your transfer is confirmed only when you receive the booking confirmation message on WhatsApp.",
          "Please ensure that the WhatsApp number in your reservation is correct and available for communication.",
          "Payment is made **in cash to the driver**.",
          "We accept cash in:",
          "• Euros (EUR)",
          "• US dollars (USD)",
          "• Turkish lira (TRY)",
          "• British pounds (GBP)",
          "Credit cards, debit cards and online payments are not accepted.",
          "Shared-shuttle prices are calculated per passenger, while private-transfer prices are calculated per vehicle. Review the applicable total in the booking form or on our [[Airport Transfer Prices|airport-transfer-prices]] page.",
          "Select your arrival or departure airport, hotel town, preferred service and passenger count using the existing booking form.",
          "Check your travel details and the displayed total before sending your request. If you are arriving through one airport and leaving through the other, make sure both flights are provided for separate confirmation."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "To request your transfer, select the airport, service type, journey direction and number of passengers in the booking form."
          },
          {
            "kind": "paragraph",
            "text": "Provide the passenger names, correct flight number, travel date, full accommodation name and an active WhatsApp contact."
          },
          {
            "kind": "subheading",
            "text": "Hotel Pickup and Drop-off"
          },
          {
            "kind": "paragraph",
            "text": "Transfers serve supported hotels in the main Cappadocia accommodation areas."
          },
          {
            "kind": "paragraph",
            "text": "Many cave hotels and old-village properties are located on narrow streets that transfer vehicles cannot always enter."
          },
          {
            "kind": "paragraph",
            "text": "Where vehicle access is suitable, pickup and drop-off can take place at the hotel. Otherwise, a practical nearby meeting or drop-off point may be arranged."
          },
          {
            "kind": "paragraph",
            "text": "Please enter your hotel's full name rather than only the street address."
          },
          {
            "kind": "paragraph",
            "text": "If you are staying in an Airbnb or private apartment, follow the accommodation instructions already provided in the reservation form to select a suitable nearby hotel meeting point. Direct transfers to private Airbnb or apartment addresses are not provided."
          },
          {
            "kind": "paragraph",
            "text": "For more information about access to historic hotel areas, see our [[Cappadocia Cave Hotel Airport Transfer|cappadocia-cave-hotel-airport-transfer]] guide."
          },
          {
            "kind": "subheading",
            "text": "When Is the Booking Confirmed?"
          },
          {
            "kind": "paragraph",
            "text": "Submitting the booking form sends a **reservation request**, not an automatic confirmation."
          },
          {
            "kind": "paragraph",
            "text": "Our team checks your travel details and service availability. Your transfer is confirmed only when you receive the booking confirmation message on WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Please ensure that the WhatsApp number in your reservation is correct and available for communication."
          },
          {
            "kind": "subheading",
            "text": "Payment and Currency"
          },
          {
            "kind": "paragraph",
            "text": "Payment is made **in cash to the driver**."
          },
          {
            "kind": "paragraph",
            "text": "We accept cash in:"
          },
          {
            "kind": "paragraph",
            "text": "• Euros (EUR)"
          },
          {
            "kind": "paragraph",
            "text": "• US dollars (USD)"
          },
          {
            "kind": "paragraph",
            "text": "• Turkish lira (TRY)"
          },
          {
            "kind": "paragraph",
            "text": "• British pounds (GBP)"
          },
          {
            "kind": "paragraph",
            "text": "Credit cards, debit cards and online payments are not accepted."
          },
          {
            "kind": "paragraph",
            "text": "Shared-shuttle prices are calculated per passenger, while private-transfer prices are calculated per vehicle. Review the applicable total in the booking form or on our [[Airport Transfer Prices|airport-transfer-prices]] page."
          },
          {
            "kind": "paragraph",
            "text": "Select your arrival or departure airport, hotel town, preferred service and passenger count using the existing booking form."
          },
          {
            "kind": "paragraph",
            "text": "Check your travel details and the displayed total before sending your request. If you are arriving through one airport and leaving through the other, make sure both flights are provided for separate confirmation."
          }
        ]
      },
      {
        "heading": "Flying In and Out Through Different Airports",
        "paragraphs": [
          "Your arrival and departure airports do not have to be the same.",
          "For example, you may land at Nevsehir Airport (NAV), stay in Goreme and fly home from Kayseri Airport (ASR). The reverse journey is also possible.",
          "However, a journey using two different airports is not the same as a standard round trip through one airport.",
          "Each direction has its own airport, route and applicable service price. For private transfers, vehicle pricing is airport-specific.",
          "If you plan to arrive through one airport and depart through the other, send both flight numbers, dates and hotel information through WhatsApp so that each transfer can be checked and confirmed separately.",
          "**Do not assume that a round-trip price for one airport automatically covers a transfer involving both airports.**",
          "This is particularly important if you are combining a late arrival with an early departure, as shared-shuttle availability must be checked for each direction."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Your arrival and departure airports do not have to be the same."
          },
          {
            "kind": "paragraph",
            "text": "For example, you may land at Nevsehir Airport (NAV), stay in Goreme and fly home from Kayseri Airport (ASR). The reverse journey is also possible."
          },
          {
            "kind": "paragraph",
            "text": "However, a journey using two different airports is not the same as a standard round trip through one airport."
          },
          {
            "kind": "paragraph",
            "text": "Each direction has its own airport, route and applicable service price. For private transfers, vehicle pricing is airport-specific."
          },
          {
            "kind": "paragraph",
            "text": "If you plan to arrive through one airport and depart through the other, send both flight numbers, dates and hotel information through WhatsApp so that each transfer can be checked and confirmed separately."
          },
          {
            "kind": "paragraph",
            "text": "**Do not assume that a round-trip price for one airport automatically covers a transfer involving both airports.**"
          },
          {
            "kind": "paragraph",
            "text": "This is particularly important if you are combining a late arrival with an early departure, as shared-shuttle availability must be checked for each direction."
          }
        ]
      },
      {
        "heading": "Group Size and Vehicle Capacity",
        "paragraphs": [
          "The number of passengers can make a significant difference to the most suitable transfer option.",
          "A Mercedes Vito accommodates up to 5 passengers, while a Mercedes Sprinter accommodates up to 16 passengers.",
          "Private-transfer fares are calculated per vehicle. This means that, as your group grows, the cost per person may become more competitive compared with buying individual shared-shuttle seats.",
          "For example, if you are traveling with six people, a Vito is not suitable because its passenger limit is five. You can compare a Sprinter with the total cost of six shared-shuttle seats.",
          "A vehicle's passenger capacity does not automatically guarantee room for every combination of oversized luggage. If your group has unusual luggage requirements, mention them when making your reservation so the arrangements can be reviewed.",
          "Choose your group size and airport in the booking form to view the applicable total before deciding."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The number of passengers can make a significant difference to the most suitable transfer option."
          },
          {
            "kind": "paragraph",
            "text": "A Mercedes Vito accommodates up to 5 passengers, while a Mercedes Sprinter accommodates up to 16 passengers."
          },
          {
            "kind": "paragraph",
            "text": "Private-transfer fares are calculated per vehicle. This means that, as your group grows, the cost per person may become more competitive compared with buying individual shared-shuttle seats."
          },
          {
            "kind": "paragraph",
            "text": "For example, if you are traveling with six people, a Vito is not suitable because its passenger limit is five. You can compare a Sprinter with the total cost of six shared-shuttle seats."
          },
          {
            "kind": "paragraph",
            "text": "A vehicle's passenger capacity does not automatically guarantee room for every combination of oversized luggage. If your group has unusual luggage requirements, mention them when making your reservation so the arrangements can be reviewed."
          },
          {
            "kind": "paragraph",
            "text": "Choose your group size and airport in the booking form to view the applicable total before deciding."
          }
        ]
      },
      {
        "heading": "Browse Routes by Town",
        "paragraphs": [
          "Already know where you are staying? Choose your hotel town below to see the relevant airport route, road journey information and booking details.",
          "These links cover the main airport-to-hotel routes. If you are traveling from your hotel back to the airport, select the appropriate departure direction in the booking form or consult the corresponding hotel-to-airport service page.",
          "Your exact hotel location and vehicle access are checked during the reservation process."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Already know where you are staying? Choose your hotel town below to see the relevant airport route, road journey information and booking details."
          },
          {
            "kind": "paragraph",
            "text": "These links cover the main airport-to-hotel routes. If you are traveling from your hotel back to the airport, select the appropriate departure direction in the booking form or consult the corresponding hotel-to-airport service page."
          },
          {
            "kind": "paragraph",
            "text": "Your exact hotel location and vehicle access are checked during the reservation process."
          }
        ],
        "bullets": [
          "**Goreme** — [[From Kayseri Airport|kayseri-airport-to-goreme-shuttle]] · [[From Nevsehir Airport|nevsehir-airport-to-goreme-shuttle]]",
          "**Urgup** — [[From Kayseri Airport|kayseri-airport-to-urgup-shuttle]] · [[From Nevsehir Airport|nevsehir-airport-to-urgup-shuttle]]",
          "**Uchisar** — [[From Kayseri Airport|kayseri-airport-to-uchisar-shuttle]] · [[From Nevsehir Airport|nevsehir-airport-to-uchisar-shuttle]]",
          "**Avanos** — [[From Kayseri Airport|kayseri-airport-to-avanos-shuttle]] · [[From Nevsehir Airport|nevsehir-airport-to-avanos-shuttle]]",
          "**Cavusin** — [[From Kayseri Airport|kayseri-airport-to-cavusin-shuttle]] · [[From Nevsehir Airport|nevsehir-airport-to-cavusin-shuttle]]",
          "**Ortahisar** — [[From Kayseri Airport|kayseri-airport-to-ortahisar-shuttle]] · [[From Nevsehir Airport|nevsehir-airport-to-ortahisar-shuttle]]"
        ]
      }
    ],
    "faq": [
      {
        "q": "Which airport should I choose for my Cappadocia transfer?",
        "a": "Choose the airport shown on your flight ticket. Kayseri Airport (ASR) and Nevsehir Airport (NAV) are different airports. Nevsehir is closer by road to many central hotel areas, but your flight schedule may make Kayseri more suitable."
      },
      {
        "q": "What happens if my arrival flight is delayed?",
        "a": "We monitor the arrival flight you provide and adjust the pickup arrangements to its updated arrival time. There is no additional waiting charge for an arrival flight delay. If your flight is changed to a different service, send the new flight details on WhatsApp so availability can be checked again."
      },
      {
        "q": "Where will I meet the driver at the airport?",
        "a": "After collecting your luggage, proceed to the terminal exit. A driver or representative will be there with a sign displaying the passenger name from your reservation. Check your WhatsApp confirmation if you need help locating the meeting point."
      },
      {
        "q": "When is my airport transfer booking confirmed?",
        "a": "Submitting the form creates a booking request. Your transfer is confirmed only after our team reviews the information and you receive a booking confirmation message through WhatsApp."
      },
      {
        "q": "How is my hotel pickup time arranged for departure?",
        "a": "Your departure flight details are used to arrange the hotel pickup. Shared-shuttle pickups also depend on other confirmed hotel collections. The pickup time is communicated separately, and a specifically requested time is not automatically guaranteed."
      },
      {
        "q": "Can I pay for my transfer by card?",
        "a": "No. Payment is made in cash to the driver. TRY, USD, EUR and GBP cash are accepted. Credit cards, debit cards and online payments are not available."
      }
    ],
    "related": [
      "cappadocia-airport",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Cappadocia Airport Transfer | Kayseri & Nevsehir",
    "twitterDescription": "Compare shared shuttle and private airport transfers from Kayseri (ASR) or Nevsehir (NAV) to Cappadocia hotels. Check routes, pickup details and booking options."
  },
  {
    "slug": "private-airport-transfer-cappadocia",
    "title": "Cappadocia Private Airport Transfer | Vito & Sprinter",
    "description": "Private airport transfers from Kayseri (ASR) and Nevsehir (NAV) to Cappadocia hotels. Choose a Vito for up to 5 or Sprinter for up to 16 passengers.",
    "eyebrow": "Dedicated Private Vehicle",
    "h1": "Cappadocia Private Airport Transfer",
    "lead": "Book a private airport transfer between Kayseri Airport (ASR) or Nevsehir Airport (NAV) and your accommodation in Cappadocia. Travel in a dedicated Mercedes Vito for up to 5 passengers or a Mercedes Sprinter for up to 16, without sharing the vehicle with travelers from other bookings. Choose an airport arrival, a hotel-to-airport departure or a round trip. Private transfers are priced per vehicle, with separate rates for each airport and vehicle type. Check the current total when selecting your service in the booking form.",
    "sections": [
      {
        "heading": "Mercedes Vito: Up to 5 Passengers",
        "paragraphs": [
          "The **Mercedes Vito** is the smaller private transfer option, accommodating up to five passengers.",
          "It is worth considering for couples, families and small groups that want to travel together in a vehicle reserved exclusively for their booking.",
          "Your vehicle does not need to collect travelers from unrelated reservations or stop at other hotels to drop them off.",
          "You can arrange a Vito for an arrival at Kayseri or Nevsehir Airport, a departure from your Cappadocia hotel, or a round trip.",
          "The applicable fare is calculated per vehicle and depends on the airport selected. The vehicle's passenger capacity does not automatically guarantee space for every combination of large suitcases."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The **Mercedes Vito** is the smaller private transfer option, accommodating up to five passengers."
          },
          {
            "kind": "paragraph",
            "text": "It is worth considering for couples, families and small groups that want to travel together in a vehicle reserved exclusively for their booking."
          },
          {
            "kind": "paragraph",
            "text": "Your vehicle does not need to collect travelers from unrelated reservations or stop at other hotels to drop them off."
          },
          {
            "kind": "paragraph",
            "text": "You can arrange a Vito for an arrival at Kayseri or Nevsehir Airport, a departure from your Cappadocia hotel, or a round trip."
          },
          {
            "kind": "paragraph",
            "text": "The applicable fare is calculated per vehicle and depends on the airport selected. The vehicle's passenger capacity does not automatically guarantee space for every combination of large suitcases."
          }
        ]
      },
      {
        "heading": "Mercedes Sprinter: Up to 16 Passengers",
        "paragraphs": [
          "The **Mercedes Sprinter** is the larger private transfer option, accommodating up to 16 passengers.",
          "It is suitable to consider when a group is too large for a Vito or when everyone wants to travel together in a dedicated vehicle.",
          "For example, six passengers exceed the Vito's five-passenger limit. A Sprinter allows that group to compare one private vehicle with the total cost of six individual shuttle seats.",
          "The Sprinter is charged per vehicle, not per person. Prices depend on whether the transfer uses Kayseri Airport (ASR) or Nevsehir Airport (NAV).",
          "**A larger vehicle is not automatically the cheaper choice for every group.** Compare the current booking total before deciding.",
          "If your group is traveling with particularly large suitcases or unusual luggage, mention this in the booking details so the vehicle arrangements can be reviewed."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "The **Mercedes Sprinter** is the larger private transfer option, accommodating up to 16 passengers."
          },
          {
            "kind": "paragraph",
            "text": "It is suitable to consider when a group is too large for a Vito or when everyone wants to travel together in a dedicated vehicle."
          },
          {
            "kind": "paragraph",
            "text": "For example, six passengers exceed the Vito's five-passenger limit. A Sprinter allows that group to compare one private vehicle with the total cost of six individual shuttle seats."
          },
          {
            "kind": "paragraph",
            "text": "The Sprinter is charged per vehicle, not per person. Prices depend on whether the transfer uses Kayseri Airport (ASR) or Nevsehir Airport (NAV)."
          },
          {
            "kind": "paragraph",
            "text": "**A larger vehicle is not automatically the cheaper choice for every group.** Compare the current booking total before deciding."
          },
          {
            "kind": "paragraph",
            "text": "If your group is traveling with particularly large suitcases or unusual luggage, mention this in the booking details so the vehicle arrangements can be reviewed."
          }
        ]
      },
      {
        "heading": "How Your Private Airport Pickup Works",
        "paragraphs": [
          "A private arrival transfer is arranged around your confirmed booking and the flight information you provide.",
          "Select the correct arrival airport, vehicle type, passenger count and hotel area when requesting your transfer.",
          "Provide the passenger names, arrival date, accurate flight number, full accommodation name and an active WhatsApp contact.",
          "Submitting the form creates a booking request. The transfer is confirmed only after your details and service availability have been checked and you receive the booking confirmation message through WhatsApp.",
          "We monitor your arrival flight and use its updated arrival information when organizing the pickup.",
          "After landing, complete any necessary arrival procedures, collect your luggage and proceed to the **terminal exit**.",
          "A driver or representative will meet you there with a sign displaying the passenger name provided for your reservation.",
          "Keep your WhatsApp confirmation available. If you have difficulty locating the meeting point or the representative, check the confirmation instructions and contact us through WhatsApp.",
          "Once you have met the driver, your dedicated vehicle takes your booking party toward the confirmed accommodation or agreed drop-off point.",
          "There are no extra hotel stops for passengers from unrelated reservations.",
          "Where road access permits, the vehicle can take you directly to your hotel. Some historic streets and cave-hotel locations require a nearby practical stopping point instead."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A private arrival transfer is arranged around your confirmed booking and the flight information you provide."
          },
          {
            "kind": "subheading",
            "text": "Before You Travel"
          },
          {
            "kind": "paragraph",
            "text": "Select the correct arrival airport, vehicle type, passenger count and hotel area when requesting your transfer."
          },
          {
            "kind": "paragraph",
            "text": "Provide the passenger names, arrival date, accurate flight number, full accommodation name and an active WhatsApp contact."
          },
          {
            "kind": "paragraph",
            "text": "Submitting the form creates a booking request. The transfer is confirmed only after your details and service availability have been checked and you receive the booking confirmation message through WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "Meeting Your Driver at the Airport"
          },
          {
            "kind": "paragraph",
            "text": "We monitor your arrival flight and use its updated arrival information when organizing the pickup."
          },
          {
            "kind": "paragraph",
            "text": "After landing, complete any necessary arrival procedures, collect your luggage and proceed to the **terminal exit**."
          },
          {
            "kind": "paragraph",
            "text": "A driver or representative will meet you there with a sign displaying the passenger name provided for your reservation."
          },
          {
            "kind": "paragraph",
            "text": "Keep your WhatsApp confirmation available. If you have difficulty locating the meeting point or the representative, check the confirmation instructions and contact us through WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "From the Airport to Your Hotel"
          },
          {
            "kind": "paragraph",
            "text": "Once you have met the driver, your dedicated vehicle takes your booking party toward the confirmed accommodation or agreed drop-off point."
          },
          {
            "kind": "paragraph",
            "text": "There are no extra hotel stops for passengers from unrelated reservations."
          },
          {
            "kind": "paragraph",
            "text": "Where road access permits, the vehicle can take you directly to your hotel. Some historic streets and cave-hotel locations require a nearby practical stopping point instead."
          }
        ]
      },
      {
        "heading": "Flight Delays and Changes",
        "paragraphs": [
          "We monitor the arrival flight you provide and adjust the airport pickup arrangements according to its updated arrival time.",
          "**There is no additional waiting charge for an arrival flight delay.**",
          "The private vehicle is reserved for your booking, so the journey does not depend on collecting other customers from separate reservations.",
          "If your airline moves you to a different flight, changes the flight number or cancels the original flight, send the updated details through WhatsApp as soon as possible.",
          "A replacement flight may have a different arrival time or airport. We will need to review the arrangements and confirm availability for the new flight.",
          "Changing to another flight does not automatically guarantee the original transfer arrangement will remain available."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "If Your Arrival Flight Is Delayed"
          },
          {
            "kind": "paragraph",
            "text": "We monitor the arrival flight you provide and adjust the airport pickup arrangements according to its updated arrival time."
          },
          {
            "kind": "paragraph",
            "text": "**There is no additional waiting charge for an arrival flight delay.**"
          },
          {
            "kind": "paragraph",
            "text": "The private vehicle is reserved for your booking, so the journey does not depend on collecting other customers from separate reservations."
          },
          {
            "kind": "subheading",
            "text": "If Your Flight Number Changes"
          },
          {
            "kind": "paragraph",
            "text": "If your airline moves you to a different flight, changes the flight number or cancels the original flight, send the updated details through WhatsApp as soon as possible."
          },
          {
            "kind": "paragraph",
            "text": "A replacement flight may have a different arrival time or airport. We will need to review the arrangements and confirm availability for the new flight."
          },
          {
            "kind": "paragraph",
            "text": "Changing to another flight does not automatically guarantee the original transfer arrangement will remain available."
          }
        ]
      },
      {
        "heading": "Hotel Pickup, Cave Hotels and Airbnb Addresses",
        "paragraphs": [
          "Private transfers are also available from Cappadocia accommodation areas to Kayseri Airport or Nevsehir Airport.",
          "The hotel pickup arrangements are reviewed using your departure flight details, accommodation location and confirmed booking information.",
          "**Your agreed pickup time will be communicated separately.** A requested departure time should not be treated as confirmed until it has been accepted.",
          "Unlike a shared shuttle, a private transfer does not have to stop at other hotels to collect passengers from separate bookings.",
          "For airport-specific departure information, see our [[Cappadocia to Kayseri Airport|cappadocia-to-kayseri-airport-shuttle]] and [[Cappadocia to Nevsehir Airport|cappadocia-to-nevsehir-airport-shuttle]] guides.",
          "Many Cappadocia cave hotels are located in historic neighborhoods with steep or narrow streets.",
          "A dedicated vehicle does not remove the road-access restrictions that apply to these areas.",
          "If the vehicle can safely reach your hotel, pickup or drop-off can take place there. Otherwise, a practical nearby meeting or drop-off location may need to be arranged.",
          "Please provide your accommodation's full name rather than only the street address. For further details, see our [[Cappadocia Cave Hotel Airport Transfer|cappadocia-cave-hotel-airport-transfer]] guide.",
          "We do not provide direct pickup or drop-off at private Airbnb or apartment addresses.",
          "If you are staying in one of these properties, follow the instructions in the reservation form and select a suitable nearby hotel as the meeting or drop-off point.",
          "The location must be appropriate for vehicle access and confirmed as part of the transfer arrangements."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Hotel-to-Airport Departures"
          },
          {
            "kind": "paragraph",
            "text": "Private transfers are also available from Cappadocia accommodation areas to Kayseri Airport or Nevsehir Airport."
          },
          {
            "kind": "paragraph",
            "text": "The hotel pickup arrangements are reviewed using your departure flight details, accommodation location and confirmed booking information."
          },
          {
            "kind": "paragraph",
            "text": "**Your agreed pickup time will be communicated separately.** A requested departure time should not be treated as confirmed until it has been accepted."
          },
          {
            "kind": "paragraph",
            "text": "Unlike a shared shuttle, a private transfer does not have to stop at other hotels to collect passengers from separate bookings."
          },
          {
            "kind": "paragraph",
            "text": "For airport-specific departure information, see our [[Cappadocia to Kayseri Airport|cappadocia-to-kayseri-airport-shuttle]] and [[Cappadocia to Nevsehir Airport|cappadocia-to-nevsehir-airport-shuttle]] guides."
          },
          {
            "kind": "subheading",
            "text": "Cave Hotels and Narrow Streets"
          },
          {
            "kind": "paragraph",
            "text": "Many Cappadocia cave hotels are located in historic neighborhoods with steep or narrow streets."
          },
          {
            "kind": "paragraph",
            "text": "A dedicated vehicle does not remove the road-access restrictions that apply to these areas."
          },
          {
            "kind": "paragraph",
            "text": "If the vehicle can safely reach your hotel, pickup or drop-off can take place there. Otherwise, a practical nearby meeting or drop-off location may need to be arranged."
          },
          {
            "kind": "paragraph",
            "text": "Please provide your accommodation's full name rather than only the street address. For further details, see our [[Cappadocia Cave Hotel Airport Transfer|cappadocia-cave-hotel-airport-transfer]] guide."
          },
          {
            "kind": "subheading",
            "text": "Airbnb and Private Apartments"
          },
          {
            "kind": "paragraph",
            "text": "We do not provide direct pickup or drop-off at private Airbnb or apartment addresses."
          },
          {
            "kind": "paragraph",
            "text": "If you are staying in one of these properties, follow the instructions in the reservation form and select a suitable nearby hotel as the meeting or drop-off point."
          },
          {
            "kind": "paragraph",
            "text": "The location must be appropriate for vehicle access and confirmed as part of the transfer arrangements."
          }
        ]
      },
      {
        "heading": "When Private Makes More Sense Than Shuttle",
        "paragraphs": [
          "A private transfer may be worth considering if you want a vehicle reserved for your group, are traveling as a family, have several people traveling together or prefer to avoid hotel stops for unrelated passengers.",
          "It can also be useful to compare for late arrivals or early departures, although availability must be confirmed for the actual travel date and flight.",
          "A [[shared airport shuttle|cappadocia-shuttle-transfer]] is different: it is priced per passenger, and other confirmed travelers may share the vehicle. Waiting for other arriving passengers and multiple hotel stops can be part of the journey.",
          "For one or two travelers, a shared shuttle may cost less than a private vehicle. For a larger group, compare the full cost of all shuttle seats with the private vehicle rate.",
          "If you are deciding between the two services, see our [[Cappadocia Shuttle Transfer|cappadocia-shuttle-transfer]] page or [[Shared Shuttle vs Private Transfer|cappadocia-shared-shuttle-vs-private-transfer]] comparison."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "A private transfer may be worth considering if you want a vehicle reserved for your group, are traveling as a family, have several people traveling together or prefer to avoid hotel stops for unrelated passengers."
          },
          {
            "kind": "paragraph",
            "text": "It can also be useful to compare for late arrivals or early departures, although availability must be confirmed for the actual travel date and flight."
          },
          {
            "kind": "paragraph",
            "text": "A [[shared airport shuttle|cappadocia-shuttle-transfer]] is different: it is priced per passenger, and other confirmed travelers may share the vehicle. Waiting for other arriving passengers and multiple hotel stops can be part of the journey."
          },
          {
            "kind": "paragraph",
            "text": "For one or two travelers, a shared shuttle may cost less than a private vehicle. For a larger group, compare the full cost of all shuttle seats with the private vehicle rate."
          },
          {
            "kind": "paragraph",
            "text": "If you are deciding between the two services, see our [[Cappadocia Shuttle Transfer|cappadocia-shuttle-transfer]] page or [[Shared Shuttle vs Private Transfer|cappadocia-shared-shuttle-vs-private-transfer]] comparison."
          }
        ]
      },
      {
        "heading": "Group Size, Luggage and Vehicle Access",
        "paragraphs": [
          "Before choosing a private vehicle, consider three things: the number of passengers, the luggage being carried and the accommodation's accessibility.",
          "The Vito carries up to five passengers, while the Sprinter carries up to sixteen. These are passenger limits, not guarantees that every possible combination of passengers and oversized luggage will fit.",
          "If you are traveling with unusually large baggage or specialist equipment, include those details when requesting the transfer. Vehicle suitability can then be reviewed.",
          "Even with a private vehicle, the final hotel pickup or drop-off point depends on road conditions and safe vehicle access.",
          "A dedicated vehicle means your party travels without passengers from unrelated reservations. It does not mean every hotel entrance or private street address is accessible."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Before choosing a private vehicle, consider three things: the number of passengers, the luggage being carried and the accommodation's accessibility."
          },
          {
            "kind": "paragraph",
            "text": "The Vito carries up to five passengers, while the Sprinter carries up to sixteen. These are passenger limits, not guarantees that every possible combination of passengers and oversized luggage will fit."
          },
          {
            "kind": "paragraph",
            "text": "If you are traveling with unusually large baggage or specialist equipment, include those details when requesting the transfer. Vehicle suitability can then be reviewed."
          },
          {
            "kind": "paragraph",
            "text": "Even with a private vehicle, the final hotel pickup or drop-off point depends on road conditions and safe vehicle access."
          },
          {
            "kind": "paragraph",
            "text": "A dedicated vehicle means your party travels without passengers from unrelated reservations. It does not mean every hotel entrance or private street address is accessible."
          }
        ]
      },
      {
        "heading": "Payment and WhatsApp Booking Confirmation",
        "paragraphs": [
          "Submitting the booking form sends a reservation request. It is **not an automatic booking confirmation**.",
          "We review the flight, accommodation, passenger information and service availability.",
          "Your reservation is confirmed when you receive the booking confirmation message on WhatsApp.",
          "Please provide an active WhatsApp number and check your confirmation details before traveling.",
          "Payment is made **in cash to the driver**.",
          "The accepted cash currencies are:",
          "Turkish lira (TRY) · US dollars (USD) · Euros (EUR) · British pounds (GBP)",
          "Credit cards, debit cards and online payments are not accepted.",
          "Private transfer fares are calculated per vehicle. Your applicable total depends on the airport, vehicle and journey selected in the booking form.",
          "You can also review the [[Airport Transfer Prices|airport-transfer-prices]] page."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "When Is the Booking Confirmed?"
          },
          {
            "kind": "paragraph",
            "text": "Submitting the booking form sends a reservation request. It is **not an automatic booking confirmation**."
          },
          {
            "kind": "paragraph",
            "text": "We review the flight, accommodation, passenger information and service availability."
          },
          {
            "kind": "paragraph",
            "text": "Your reservation is confirmed when you receive the booking confirmation message on WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Please provide an active WhatsApp number and check your confirmation details before traveling."
          },
          {
            "kind": "subheading",
            "text": "How Do I Pay?"
          },
          {
            "kind": "paragraph",
            "text": "Payment is made **in cash to the driver**."
          },
          {
            "kind": "paragraph",
            "text": "The accepted cash currencies are:"
          },
          {
            "kind": "paragraph",
            "text": "Turkish lira (TRY) · US dollars (USD) · Euros (EUR) · British pounds (GBP)"
          },
          {
            "kind": "paragraph",
            "text": "Credit cards, debit cards and online payments are not accepted."
          },
          {
            "kind": "paragraph",
            "text": "Private transfer fares are calculated per vehicle. Your applicable total depends on the airport, vehicle and journey selected in the booking form."
          },
          {
            "kind": "paragraph",
            "text": "You can also review the [[Airport Transfer Prices|airport-transfer-prices]] page."
          }
        ]
      },
      {
        "heading": "One-Way and Round-Trip Private Transfers",
        "paragraphs": [
          "Private transfers can be requested for either direction:",
          "**Airport to hotel:** pickup at Kayseri (ASR) or Nevsehir (NAV), followed by travel to your confirmed accommodation or agreed drop-off point.  ·  **Hotel to airport:** pickup from the confirmed hotel location or agreed meeting point, followed by travel to the selected airport.  ·  **Round trip:** airport arrival and return departure arrangements for the same booking party.",
          "The booking system currently calculates a standard same-airport round trip as twice the corresponding one-way vehicle fare.",
          "If you arrive through Nevsehir Airport but depart from Kayseri Airport, or the reverse, **each transfer leg must be reviewed and priced for its own airport**.",
          "Send both flight numbers, travel dates and accommodation details through WhatsApp so the two arrangements can be checked and confirmed separately.",
          "The availability of late-night arrivals or early departures must be confirmed for the actual flight details. A dedicated vehicle should not be taken to mean that every date or time is automatically available.",
          "For a broader explanation of the two airports and mixed-airport itineraries, see [[Cappadocia Airport Transfer|cappadocia-airport-transfer]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Private transfers can be requested for either direction:"
          },
          {
            "kind": "paragraph",
            "text": "**Airport to hotel:** pickup at Kayseri (ASR) or Nevsehir (NAV), followed by travel to your confirmed accommodation or agreed drop-off point.  ·  **Hotel to airport:** pickup from the confirmed hotel location or agreed meeting point, followed by travel to the selected airport.  ·  **Round trip:** airport arrival and return departure arrangements for the same booking party."
          },
          {
            "kind": "paragraph",
            "text": "The booking system currently calculates a standard same-airport round trip as twice the corresponding one-way vehicle fare."
          },
          {
            "kind": "paragraph",
            "text": "If you arrive through Nevsehir Airport but depart from Kayseri Airport, or the reverse, **each transfer leg must be reviewed and priced for its own airport**."
          },
          {
            "kind": "paragraph",
            "text": "Send both flight numbers, travel dates and accommodation details through WhatsApp so the two arrangements can be checked and confirmed separately."
          },
          {
            "kind": "paragraph",
            "text": "The availability of late-night arrivals or early departures must be confirmed for the actual flight details. A dedicated vehicle should not be taken to mean that every date or time is automatically available."
          },
          {
            "kind": "paragraph",
            "text": "For a broader explanation of the two airports and mixed-airport itineraries, see [[Cappadocia Airport Transfer|cappadocia-airport-transfer]]."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the private airport transfer price calculated?",
        "a": "Private transfers are priced per vehicle, not per passenger. The applicable total depends on Kayseri (ASR) or Nevsehir (NAV), your selected Vito or Sprinter, and whether you book one way or round trip. Check the current total in the booking form."
      },
      {
        "q": "Where will I meet my private transfer driver?",
        "a": "After collecting your luggage, proceed to the airport terminal exit. The driver or representative will meet you with a sign displaying the passenger name from your reservation. Keep your WhatsApp confirmation available."
      },
      {
        "q": "What happens if my arrival flight is delayed?",
        "a": "We monitor your arrival flight and adjust the pickup according to its updated arrival time. There is no additional waiting charge for an arrival flight delay. If you are moved to a different flight, send us the new details for another availability check."
      },
      {
        "q": "When is my private transfer booking confirmed?",
        "a": "Submitting the form sends a booking request. Your transfer is confirmed only after the details have been reviewed and you receive the booking confirmation message through WhatsApp."
      },
      {
        "q": "How is my hotel pickup time arranged for departure?",
        "a": "The pickup arrangement is based on your departure flight and confirmed accommodation details. The agreed pickup time is communicated separately. A time requested by the passenger is not automatically guaranteed."
      },
      {
        "q": "Can a private vehicle reach every hotel or Airbnb?",
        "a": "No. Private vehicles can collect and drop off passengers at suitable hotel locations, but narrow historic streets may require a nearby practical meeting point. Direct pickup or drop-off at private Airbnb or apartment addresses is not provided."
      },
      {
        "q": "How can I pay for my private transfer?",
        "a": "Pay in cash to the driver. TRY, USD, EUR and GBP cash are accepted. Credit cards, debit cards and online payments are not accepted."
      }
    ],
    "related": [
      "airport-transfer-prices",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Cappadocia Private Airport Transfer | Vito & Sprinter",
    "twitterDescription": "Private airport transfers from Kayseri (ASR) and Nevsehir (NAV) to Cappadocia hotels. Choose a Vito for up to 5 or Sprinter for up to 16 passengers."
  },
  {
    "slug": "airport-transfer-prices",
    "title": "Cappadocia Airport Transfer Prices | Shuttle, Vito & Sprinter",
    "description": "Compare current Cappadocia airport transfer prices for shared shuttle, private Vito and Sprinter from Kayseri and Nevsehir. One-way and round-trip options.",
    "twitterTitle": "Cappadocia Airport Transfer Prices | Shuttle, Vito & Sprinter",
    "twitterDescription": "Compare current Cappadocia airport transfer prices for shared shuttle, private Vito and Sprinter from Kayseri and Nevsehir. One-way and round-trip options.",
    "eyebrow": "Clear price matrix",
    "h1": "Cappadocia Airport Transfer Prices",
    "lead": pricePageLead(),
    "sections": [
      {
        "heading": "Current Airport Transfer Prices",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Our airport transfer prices depend on your selected airport, transfer service, passenger count and journey type."
          },
          {
            "kind": "paragraph",
            "text": "Shared shuttle fares are charged per passenger, while private transfer fares are charged per vehicle within its stated passenger capacity."
          },
          {
            "kind": "paragraph",
            "text": "Round-trip prices shown above apply when both journeys use the same airport. Hotel-to-airport transfers use the same airport-specific one-way fares as airport-to-hotel transfers."
          }
        ]
      },
      {
        "heading": "Which Transfer Costs Less for Your Group?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Shared shuttle is generally the more economical option for solo travelers, couples and small groups. However, because private transfers are priced per vehicle, a larger group may pay less by booking a private Sprinter instead of purchasing individual shuttle seats."
          },
          {
            "kind": "paragraph",
            "text": "The following examples compare the total one-way transfer cost for the entire group."
          },
          {
            "kind": "subheading",
            "text": "Kayseri Airport (ASR)"
          },
          {
            "kind": "paragraph",
            "text": pricePageComparison("kayseri")
          },
          {
            "kind": "paragraph",
            "text": pricePageComparisonExample("kayseri", 8)
          },
          {
            "kind": "subheading",
            "text": "Nevsehir Airport (NAV)"
          },
          {
            "kind": "paragraph",
            "text": pricePageComparison("nevsehir")
          },
          {
            "kind": "paragraph",
            "text": pricePageComparisonExample("nevsehir", 12)
          },
          {
            "kind": "subheading",
            "text": "Price Is Not the Only Difference"
          },
          {
            "kind": "paragraph",
            "text": "A shared shuttle may carry other confirmed passengers, include waiting for other arrivals and make stops at several hotels."
          },
          {
            "kind": "paragraph",
            "text": "A private Vito or Sprinter is reserved exclusively for your booking, offering a more direct journey without unrelated hotel stops."
          },
          {
            "kind": "paragraph",
            "text": "You can choose either service according to your budget and travel preferences. Larger groups are not required to select a private transfer."
          },
          {
            "kind": "paragraph",
            "text": "For more information, compare our [[shared shuttle and private transfer services|cappadocia-shared-shuttle-vs-private-transfer]]."
          }
        ]
      },
      {
        "heading": "One-Way, Round-Trip and Mixed-Airport Prices",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "One-Way Airport Transfers"
          },
          {
            "kind": "paragraph",
            "text": "One-way fares apply to transfers from Kayseri or Nevsehir Airport to your Cappadocia accommodation, as well as transfers from your accommodation to the selected airport."
          },
          {
            "kind": "subheading",
            "text": "Round Trips Through the Same Airport"
          },
          {
            "kind": "paragraph",
            "text": "When your arrival and departure use the same airport and the same transfer service, the round-trip price is exactly twice the applicable one-way fare."
          },
          {
            "kind": "paragraph",
            "text": "There is no separate round-trip discount."
          },
          {
            "kind": "subheading",
            "text": "Arriving and Departing Through Different Airports"
          },
          {
            "kind": "paragraph",
            "text": "You can arrive at Nevsehir Airport and depart from Kayseri Airport, or travel in the opposite direction."
          },
          {
            "kind": "paragraph",
            "text": "When two different airports are involved, each transfer journey is priced according to its own airport and selected service."
          },
          {
            "kind": "paragraph",
            "text": pricePageMixedVitoExample()
          },
          {
            "kind": "paragraph",
            "text": "The standard round-trip price displayed in the booking form applies to journeys using the same airport."
          },
          {
            "kind": "paragraph",
            "text": "For mixed-airport reservations, please send both flight numbers, travel dates and accommodation details through WhatsApp. Each journey must be checked and confirmed separately."
          },
          {
            "kind": "paragraph",
            "text": "Learn more on our [[Cappadocia Airport Transfer|cappadocia-airport-transfer]] page."
          }
        ]
      },
      {
        "heading": "Where These Transfer Prices Apply",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Our standard airport transfer fares apply to supported accommodation locations in the following Cappadocia towns:"
          },
          {
            "kind": "paragraph",
            "text": "• Goreme"
          },
          {
            "kind": "paragraph",
            "text": "• Urgup"
          },
          {
            "kind": "paragraph",
            "text": "• Uchisar"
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
            "text": "• Cavusin"
          },
          {
            "kind": "paragraph",
            "text": "The published airport-based fares do not vary between these standard service towns."
          },
          {
            "kind": "paragraph",
            "text": "Where vehicle access is suitable, pickup and drop-off take place at your hotel. If a narrow street or unsuitable entrance prevents direct vehicle access, a nearby practical meeting or drop-off point will be arranged."
          },
          {
            "kind": "paragraph",
            "text": "For Airbnb or private apartment accommodation, please use a suitable nearby hotel for pickup and drop-off, following the instructions in the booking form."
          },
          {
            "kind": "paragraph",
            "text": "Requests outside the standard service area must be reviewed separately through WhatsApp."
          }
        ]
      },
      {
        "heading": "Payment, Cancellation and Flight Delays",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Payment Methods and Accepted Currencies"
          },
          {
            "kind": "paragraph",
            "text": "All prices are displayed in euros. Payment is made only in cash to the driver."
          },
          {
            "kind": "paragraph",
            "text": "We accept the following currencies:"
          },
          {
            "kind": "paragraph",
            "text": "• Euros (EUR)"
          },
          {
            "kind": "paragraph",
            "text": "• US dollars (USD)"
          },
          {
            "kind": "paragraph",
            "text": "• Turkish lira (TRY)"
          },
          {
            "kind": "paragraph",
            "text": "• British pounds (GBP)"
          },
          {
            "kind": "paragraph",
            "text": "Payments in currencies other than EUR use the applicable exchange rate at the time of payment."
          },
          {
            "kind": "paragraph",
            "text": "No advance payment or deposit is required. Credit cards, debit cards and online payments are not accepted."
          },
          {
            "kind": "subheading",
            "text": "Free Cancellation"
          },
          {
            "kind": "paragraph",
            "text": "You can cancel your airport transfer free of charge. Please inform us at least 24 hours in advance whenever possible."
          },
          {
            "kind": "paragraph",
            "text": "As no prepayment is required, there is no prepaid amount to refund."
          },
          {
            "kind": "subheading",
            "text": "Flight Delays and Changes"
          },
          {
            "kind": "paragraph",
            "text": "We monitor your confirmed arrival flight. If the same flight is delayed, your airport pickup is adjusted to its updated arrival time without an additional waiting charge."
          },
          {
            "kind": "paragraph",
            "text": "If your flight number changes, you are moved to another flight or your original flight is cancelled, please send the updated flight information through WhatsApp so availability can be checked again."
          },
          {
            "kind": "paragraph",
            "text": "Hotel pickup times for departure transfers are arranged according to your flight details and the transfer schedule. Your pickup time will be communicated before your departure."
          }
        ]
      },
      {
        "heading": "Booking Your Airport Transfer",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Select your airport, journey type, preferred transfer service and passenger count in the booking form to review the applicable total fare."
          },
          {
            "kind": "paragraph",
            "text": "Please have the following information ready:"
          },
          {
            "kind": "paragraph",
            "text": "• Full names of all passengers."
          },
          {
            "kind": "paragraph",
            "text": "• Transfer date and flight number."
          },
          {
            "kind": "paragraph",
            "text": "• Full name of your hotel or accommodation."
          },
          {
            "kind": "paragraph",
            "text": "• An active WhatsApp number."
          },
          {
            "kind": "paragraph",
            "text": "Submitting the booking form creates a reservation request, not an automatic booking confirmation."
          },
          {
            "kind": "paragraph",
            "text": "Your reservation is confirmed only after our team checks your travel details and you receive the confirmation message through WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "For airport arrivals, collect your luggage and proceed to the terminal exit, where a driver or representative will meet you with a sign displaying the passenger name from your reservation."
          },
          {
            "kind": "paragraph",
            "text": "Read more about our [[Cappadocia Shared Shuttle|cappadocia-shuttle-transfer]] and [[Private Airport Transfer|private-airport-transfer-cappadocia]] services."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the private transfer price for the whole vehicle?",
        "a": "Yes. Private Vito and Sprinter prices are for the entire vehicle, provided that your group fits within its stated passenger capacity. Shared shuttle fares are charged per passenger."
      },
      {
        "q": "Can I book a Vito for six passengers?",
        "a": "No. A Mercedes Vito accommodates up to five passengers. Groups of six or more can choose a private Sprinter, which accommodates up to sixteen passengers, or continue with the shared shuttle option."
      },
      {
        "q": "Can I still choose a shared shuttle for a large group?",
        "a": "Yes. Shared shuttle reservations can be requested for groups of up to sixteen passengers. A private vehicle may offer a lower total price for larger groups, but the service choice remains yours."
      },
      {
        "q": "Are airport transfers available for late-night arrivals and early-morning departures?",
        "a": "Our airport transfer services operate throughout the year. Arrangements are planned according to your flight details, with availability confirmed for your specific arrival or departure. You can request either shared shuttle or private transfer."
      },
      {
        "q": "Will I pay extra if my arrival flight is delayed?",
        "a": "There is no additional waiting charge when your originally confirmed arrival flight is delayed. If you are transferred to another flight or your flight number changes, send the new details through WhatsApp so availability can be checked again."
      },
      {
        "q": "Which date should I enter if my arrival flight lands after midnight?",
        "a": "Enter the local arrival date shown on your flight ticket. If you depart on Monday evening but land after midnight on Tuesday, enter Tuesday as your arrival date."
      },
      {
        "q": "Can I arrive at Nevsehir Airport and return from Kayseri Airport?",
        "a": "Yes. Each transfer is priced according to its own airport and selected service. Please send both flight details through WhatsApp so availability and the combined fare can be confirmed."
      },
      {
        "q": "Can I cancel my transfer?",
        "a": "Yes. Cancellation is free. Please let us know at least 24 hours in advance whenever possible. No prepayment is required, so no prepaid amount needs to be refunded."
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
    "title": "Kayseri Airport Shuttle to Cappadocia | Airport & Hotel Service",
    "description": "Kayseri Airport (ASR) shuttle to Cappadocia hotels in Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shared shuttle and private transfer; cash to driver.",
    "eyebrow": "ASR shuttle service",
    "h1": "Kayseri Airport Shuttle to Cappadocia",
    "lead": "Book the {{PRICE:kayseri:shuttle}} per person one way shared shuttle from Kayseri Erkilet Airport to supported Cappadocia accommodation, with flight-based meeting details confirmed on WhatsApp.",
    "sections": [
      {
        "heading": "Kayseri Airport shuttle: the longer road gateway to Cappadocia",
        "paragraphs": [
          "ASR sits farther from the central hotel towns than NAV, so travelers should judge the service by the real hotel destination rather than a single “Cappadocia” time. Goreme is about 75 km / 60–75 minutes by road, while the supported towns generally fall around 70–80 km before any shared hotel stops."
        ]
      },
      {
        "heading": "The shared fare stays {{PRICE:kayseri:shuttle}} per person one way even from ASR",
        "paragraphs": [
          "The Kayseri shared airport shuttle is **{{PRICE:kayseri:shuttle}} per person one way** and **{{PRICE:kayseri:shuttle:roundTrip}} per person round trip**. The fare remains {{PRICE:kayseri:shuttle}} per person one way even though ASR is farther away. Travelers who prefer a dedicated vehicle can choose Vito {{PRICE:kayseri:vito}} or Sprinter {{PRICE:kayseri:sprinter}} one way per vehicle."
        ]
      },
      {
        "heading": "What to Have Ready After Landing at ASR",
        "paragraphs": [
          "Use the flight number and full hotel name when booking, then follow the WhatsApp meeting instructions after baggage claim. Passenger names are required for every reservation. The full hotel name tells the driver which town route applies after the airport meeting, whether your hotel is in Goreme, Urgup, Uchisar, Avanos, Ortahisar or Cavusin."
        ]
      },
      {
        "heading": "ASR Travel Time Depends on the Hotel Town",
        "paragraphs": [
          "Travel time varies by hotel town. Use the road estimate and hotel-access details for your actual accommodation rather than treating every journey as Kayseri-to-Goreme."
        ]
      },
      {
        "heading": "Return to ASR Uses a Separate Hotel-Pickup Plan",
        "paragraphs": [
          "The shared fare from supported hotels back to Kayseri Airport is also {{PRICE:kayseri:shuttle}} per person one way. The return is not a reversed arrival timetable: use the outbound flight and [[Cappadocia to Kayseri Airport shuttle|cappadocia-to-kayseri-airport-shuttle]] details, then match the pickup plan to the actual hotel town."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much is the Kayseri Airport shuttle to Cappadocia?",
        "a": "{{PRICE:kayseri:shuttle}} per person one way; round trip is {{PRICE:kayseri:shuttle:roundTrip}} per person."
      },
      {
        "q": "How long is ASR to Goreme by road?",
        "a": "About 75 km / 60–75 minutes before possible shared hotel stops."
      },
      {
        "q": "What are the Kayseri private-transfer prices?",
        "a": "Vito {{PRICE:kayseri:vito}} and Sprinter {{PRICE:kayseri:sprinter}} one way per vehicle."
      },
      {
        "q": "Which hotel towns are served from ASR?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar."
      },
      {
        "q": "Can I book the return shuttle back to ASR at the same time?",
        "a": "Yes. Choose Round Trip and provide the departure flight as a separate leg."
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
    "twitterTitle": "Kayseri Airport Shuttle to Cappadocia",
    "twitterDescription": "Kayseri Airport (ASR) shuttle to Cappadocia hotels in Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shared shuttle and private transfer; cash to driver."
  },
  {
    "slug": "nevsehir-airport-shuttle",
    "title": "Nevsehir Airport Shuttle to Cappadocia | Airport & Hotel Service",
    "description": "Nevsehir Airport (NAV) shuttle to Cappadocia hotels in Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shared shuttle and private transfer; cash to driver.",
    "eyebrow": "NAV shuttle service",
    "h1": "Nevsehir Airport Shuttle to Cappadocia",
    "lead": "Book the {{PRICE:nevsehir:shuttle}} per person one way shared shuttle from Nevsehir Kapadokya Airport to supported Cappadocia accommodation, with flight-based meeting details confirmed on WhatsApp.",
    "sections": [
      {
        "heading": "Nevsehir Airport Shuttle: The Shorter Road Gateway for Many Central Stays",
        "paragraphs": [
          "NAV is closer by road to Goreme, Uchisar and several other central hotel areas. Uchisar is about 35 km / 30–40 minutes and Goreme about 40 km / 35–45 minutes before shared stops, while Urgup, Avanos, Ortahisar and Cavusin have their own route times."
        ]
      },
      {
        "heading": "NAV Shared Shuttle Is {{PRICE:nevsehir:shuttle}} Per Person One Way",
        "paragraphs": [
          "The Nevsehir shared airport shuttle is **{{PRICE:nevsehir:shuttle}} per person one way** and **{{PRICE:nevsehir:shuttle:roundTrip}} per person round trip**. Private pricing is airport-specific: from NAV, Vito is {{PRICE:nevsehir:vito}} and Sprinter {{PRICE:nevsehir:sprinter}} one way per vehicle. Compare the current ASR rates separately if both airports work for your flights."
        ]
      },
      {
        "heading": "What to Have Ready After Landing at NAV",
        "paragraphs": [
          "The service is pre-booked rather than a public bus timetable, and shared passengers may still be grouped with compatible hotel stops. Enter the flight number, full hotel name, passenger details and WhatsApp contact when booking, then follow the confirmed airport meeting instruction after collecting baggage — even on a shorter route, the flight number and full accommodation name are still what match the traveler with the correct shared run."
        ]
      },
      {
        "heading": "Hotel Town Still Decides the Route",
        "paragraphs": [
          "NAV being close overall doesn't mean every Cappadocia hotel follows the same approach: Uchisar is particularly close, Avanos and Urgup sit farther out, and Goreme's cave-hotel streets or the village roads of Ortahisar and Cavusin can change the final access. Use the timing and access details for your actual hotel town rather than one generic NAV-to-Cappadocia estimate."
        ]
      },
      {
        "heading": "Return to NAV Uses the Hotel Town, Not a Generic Pickup",
        "paragraphs": [
          "The shared fare back to Nevsehir Airport is {{PRICE:nevsehir:shuttle}} per person one way. Use the actual departure flight and the relevant town route from [[Cappadocia to Nevsehir Airport shuttle|cappadocia-to-nevsehir-airport-shuttle]] so a Goreme pickup isn't planned the same way as Uchisar, Avanos or another hotel area."
        ]
      },
      {
        "heading": "Nevsehir Kapadokya Airport and NAV Airport Are the Same Airport",
        "paragraphs": [
          "Travelers may see **Nevsehir Kapadokya Airport**, **Kapadokya Airport** or **NAV Airport** in search results and travel documents. For this transfer service, those names all point to the same airport serving Nevsehir/Cappadocia. The booking should still use the NAV airport selection and the actual flight number."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much is the Nevsehir Airport shuttle to Cappadocia?",
        "a": "{{PRICE:nevsehir:shuttle}} per person one way; round trip is {{PRICE:nevsehir:shuttle:roundTrip}} per person."
      },
      {
        "q": "Is NAV the closer airport for Goreme and Uchisar?",
        "a": "Yes, NAV is generally closer by road to those central areas than ASR."
      },
      {
        "q": "What are the Nevsehir private-transfer prices?",
        "a": "Vito {{PRICE:nevsehir:vito}} and Sprinter {{PRICE:nevsehir:sprinter}} one way per vehicle."
      },
      {
        "q": "Does the NAV shuttle operate like a fixed public bus?",
        "a": "No. It is a pre-booked shared airport-to-hotel service organized around confirmed passengers and flights."
      },
      {
        "q": "Can the NAV shuttle also collect me from the hotel for departure?",
        "a": "Yes. Book Hotel → Airport or Round Trip and use the confirmed pickup time."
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
    "twitterTitle": "Nevsehir Airport Shuttle to Cappadocia",
    "twitterDescription": "Nevsehir Airport (NAV) shuttle to Cappadocia hotels in Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shared shuttle and private transfer; cash to driver."
  },
  {
    "slug": "cappadocia-to-kayseri-airport-shuttle",
    "title": "Cappadocia to Kayseri Airport Shuttle | Hotel Pickup",
    "description": "Cappadocia hotel to Kayseri Airport (ASR) shuttle from Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shared or private hotel pickup.",
    "eyebrow": "Cappadocia → ASR",
    "h1": "Cappadocia to Kayseri Airport Shuttle",
    "lead": "Book the hotel-to-airport shuttle from supported Cappadocia towns to Kayseri Erkilet Airport for {{PRICE:kayseri:shuttle}} per person one way, with the pickup point and timing confirmed from your departure flight.",
    "sections": [
      {
        "heading": "ASR Departure Planning Starts Earlier Than the Map Distance Suggests",
        "paragraphs": [
          "Kayseri Airport is the longer road departure for most central Cappadocia hotels. The confirmed hotel pickup is based on the real outbound flight, the town, other shared collections and the airport buffer — not on simply reversing the arrival driving time."
        ]
      },
      {
        "heading": "Six Hotel Towns, Six Different Starts to the Kayseri Road",
        "paragraphs": [
          "Hotel access differs by town and property, especially around cave hotels, narrow village streets and harder-to-reach addresses. The confirmed pickup point should match the actual accommodation rather than a generic town location."
        ]
      },
      {
        "heading": "Be Ready Before the Confirmed ASR Pickup Window",
        "paragraphs": [
          "Because the road to Kayseri is longer, be back with your luggage and ready at the confirmed pickup point before the pickup window begins. Do not calculate departure only from the direct road time; shared hotel pickups and the airport-arrival margin are already considered in the confirmed pickup plan."
        ]
      },
      {
        "heading": "Private Kayseri Pickup for a Dedicated Departure",
        "paragraphs": [
          "A [[private|private-airport-transfer-cappadocia]] Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. Private service removes unrelated hotel collections, but the vehicle still needs a safe, accessible pickup point at the property."
        ]
      },
      {
        "heading": "One Final Check Before the Longer Hotel-to-ASR Run",
        "paragraphs": [
          "Before the Kayseri pickup, finish checkout, have luggage ready and verify the flight number and meeting point. A shared vehicle may collect another supported hotel before the longer airport road, so treat the confirmed time as the start of the pickup window rather than an approximate suggestion."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much is the Cappadocia to Kayseri Airport shuttle?",
        "a": "{{PRICE:kayseri:shuttle}} per person one way."
      },
      {
        "q": "Why should I not calculate ASR pickup from direct road time alone?",
        "a": "The longer airport road, hotel access and other shared collections all need to be included in the confirmed pickup plan."
      },
      {
        "q": "Which towns can use the shared shuttle to ASR?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar."
      },
      {
        "q": "Can I book a private vehicle to Kayseri Airport?",
        "a": "Yes. Vito {{PRICE:kayseri:vito}} or Sprinter {{PRICE:kayseri:sprinter}} one way per vehicle."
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
    "twitterTitle": "Cappadocia to Kayseri Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Cappadocia hotel to Kayseri Airport (ASR) shuttle from Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shared or private hotel pickup."
  },
  {
    "slug": "cappadocia-to-nevsehir-airport-shuttle",
    "title": "Cappadocia to Nevsehir Airport Shuttle | Hotel Pickup",
    "description": "Cappadocia hotel to Nevsehir Airport (NAV) shuttle from Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shared or private hotel pickup.",
    "eyebrow": "Cappadocia → NAV",
    "h1": "Cappadocia to Nevsehir Airport Shuttle",
    "lead": "Book the hotel-to-airport shuttle from supported Cappadocia towns to Nevsehir Kapadokya Airport for {{PRICE:nevsehir:shuttle}} per person one way, with the pickup point and timing confirmed from your departure flight.",
    "sections": [
      {
        "heading": "NAV Is Closer, But the Hotel Pickup Still Comes From the Flight",
        "paragraphs": [
          "Nevsehir Airport has a shorter road distance from many central Cappadocia towns, but that's not a reason to invent a later pickup time. The shared collection is confirmed from the actual departure flight, hotel location and the day's passenger plan."
        ]
      },
      {
        "heading": "The Short NAV Route Changes by Hotel Town",
        "paragraphs": [
          "Uchisar is especially close to NAV, Goreme is also relatively near, while Urgup, Avanos, Ortahisar and Cavusin follow different local roads. Pickup timing and the practical meeting point should match the actual hotel town rather than a broad “Cappadocia to Nevsehir” estimate."
        ]
      },
      {
        "heading": "Be Ready Before the Confirmed NAV Pickup Window",
        "paragraphs": [
          "NAV is closer to many central towns, but the confirmed pickup time still allows for hotel access, shared pickups and the airport-arrival margin. Have your luggage ready and be at the confirmed pickup point before the pickup window begins."
        ]
      },
      {
        "heading": "Private Nevsehir Departure Is the Direct Alternative",
        "paragraphs": [
          "A dedicated [[private|private-airport-transfer-cappadocia]] Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. It avoids unrelated hotel pickups, while the final hotel meeting point still depends on safe vehicle access."
        ]
      },
      {
        "heading": "NAV's Shorter Distance Doesn't Mean a Later Pickup",
        "paragraphs": [
          "Before the Nevsehir pickup, keep luggage ready and verify the flight number and meeting point. The airport is closer to many towns, but a shared vehicle can still have another hotel collection, so treat the confirmed time as the start of the pickup window rather than an approximate suggestion."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much is the Cappadocia to Nevsehir Airport shuttle?",
        "a": "{{PRICE:nevsehir:shuttle}} per person one way."
      },
      {
        "q": "Can I leave later just because NAV is closer?",
        "a": "Do not change the pickup yourself. Use the flight-based time confirmed for your hotel and shared collection."
      },
      {
        "q": "Which towns can use the shared shuttle to NAV?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar."
      },
      {
        "q": "Can I book a private vehicle to Nevsehir Airport?",
        "a": "Yes. Vito {{PRICE:nevsehir:vito}} or Sprinter {{PRICE:nevsehir:sprinter}} one way per vehicle."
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
    "twitterTitle": "Cappadocia to Nevsehir Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Cappadocia hotel to Nevsehir Airport (NAV) shuttle from Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Shared or private hotel pickup."
  },
  {
    "slug": "goreme-airport-transfer",
    "title": "Goreme Airport Transfer | ASR & NAV Shuttle",
    "description": "Goreme airport transfer from Kayseri and Nevsehir airports. Compare shared shuttle and private Vito/Sprinter, hotel access, route times and return pickup.",
    "eyebrow": "Goreme transfer guide",
    "h1": "Goreme Airport Transfer",
    "lead": "Compare Kayseri Airport and Nevsehir Airport for a Goreme stay, then use the matching airport-shuttle route.",
    "sections": [
      {
        "heading": "Goreme Transfer Planning Starts With the Cave-Hotel Streets",
        "paragraphs": [
          "Goreme is one of the main accommodation bases in Cappadocia, with many cave hotels around the compact town center. That convenience also creates a transfer detail that matters: not every hotel entrance is on a wide street, so the full property name is more useful than simply writing \"Goreme\" in the booking.",
          "Many Goreme hotels have similar names. Sending the exact reservation name helps distinguish between properties with \"cave\", \"suite\", \"house\" or \"stone\" in the name. This is especially useful when a guesthouse has more than one entrance or a reception on a different lane from the map marker."
        ]
      },
      {
        "heading": "Cave Hotels, Hillside Lanes and Practical Drop-Off Points",
        "paragraphs": [
          "Hotel access in Goreme changes from one street to another. Properties around the bus station and lower center are often easier to access, while hillside cave hotels can sit on steep, narrow or one-way lanes. A shuttle may use the nearest safe stopping point if a larger vehicle cannot wait directly at the entrance. [[Private Vito access|private-airport-transfer-cappadocia]] can be easier in some lanes, but the exact meeting point is always confirmed from the real property location rather than promised in advance."
        ]
      },
      {
        "heading": "ASR or NAV: Which Airport Works Better for Goreme?",
        "paragraphs": [
          "Kayseri Airport (ASR) to Goreme is approximately **75 km** / **60–75 min**. Nevsehir Airport (NAV) is approximately **40 km** / **35–45 min**. NAV is often shorter by road, while the flight timetable can still make ASR the better whole-trip choice. Compare [[Kayseri or Nevsehir Airport|kayseri-or-nevsehir-airport-for-cappadocia]] if both flights work."
        ]
      },
      {
        "heading": "Goreme Hotels and Accommodation Names Worth Identifying Correctly",
        "paragraphs": [
          "Examples of well-known Goreme accommodation names are listed below only to make transfer planning easier; this is not a hotel ranking. If your hotel is not listed, the service can still be requested as long as the accommodation is within the supported Goreme area."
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
        "heading": "Planning a Goreme Hotel Pickup for the Flight Home",
        "paragraphs": [
          "On departure day, return to the confirmed pickup point with your luggage ready before the pickup window begins. Sunrise road activity, winter weather and hotel collection order can affect timing, so follow the confirmed pickup time rather than estimating departure from map distance alone.",
          "For ASR use [[Goreme to Kayseri Airport|goreme-to-kayseri-airport-shuttle]]; for NAV use [[Goreme to Nevsehir Airport|goreme-to-nevsehir-airport-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the Goreme shuttle fares from Kayseri and Nevsehir?",
        "a": "Current shared-shuttle fares are {{PRICE:kayseri:shuttle}} per person one way from ASR and {{PRICE:nevsehir:shuttle}} per person one way from NAV. Check the fare for the airport on your ticket together with the road distance for that route."
      },
      {
        "q": "Can I arrange the airport arrival and Goreme hotel pickup for departure in one booking?",
        "a": "Yes. Choose Round Trip and enter both flight numbers and dates so the arrival meeting and departure pickup can be planned separately."
      },
      {
        "q": "Do I need to choose ASR or NAV before submitting the Goreme form?",
        "a": "Yes. Select the airport shown on the airline ticket because the private price, road distance, meeting plan and return route depend on it."
      },
      {
        "q": "Can the shuttle reach every cave hotel door in Goreme?",
        "a": "Not always. Some hillside lanes are too narrow or unsuitable for a larger vehicle, so the closest safe meeting or drop-off point may be confirmed on WhatsApp."
      },
      {
        "q": "Is balloon traffic relevant to an airport pickup from Goreme?",
        "a": "It can be around sunrise. Road activity and hotel collections are reasons to follow the confirmed pickup time rather than calculating only from the map distance."
      },
      {
        "q": "Should I enter the hotel name or only Goreme?",
        "a": "Enter the complete hotel or accommodation name. Goreme has many similarly named cave properties and the exact property is important for route planning."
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
    "twitterTitle": "Goreme Airport Transfer | ASR & NAV Shuttle",
    "twitterDescription": "Goreme airport transfer from Kayseri and Nevsehir airports. Compare shared shuttle and private Vito/Sprinter, hotel access, route times and return pickup."
  },
  {
    "slug": "kayseri-airport-to-goreme-shuttle",
    "title": "Kayseri Airport to Goreme Shuttle | Shared & Private Transfer",
    "description": "Kayseri Airport (ASR) to Goreme: shared airport shuttle, private Vito/Sprinter, 75 km, 60–75 min, hotel drop-off and booking details.",
    "eyebrow": "ASR → Goreme airport shuttle",
    "h1": "Kayseri Airport to Goreme Shuttle",
    "lead": "Travel from Kayseri Airport (ASR) to Goreme by shared shuttle for {{PRICE:kayseri:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 75 km, with a typical driving time of 60–75 minutes. Goreme’s cave-hotel streets can affect the final practical drop-off point, so the full accommodation name matters.",
    "route": {
      "airport": "kayseri",
      "town": "goreme",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "What the 75 km ASR Road Means Before You Reach Goreme",
        "paragraphs": [
          "Kayseri Airport is the longer of the two common airport approaches to Goreme. The published road estimate is about **75 km / 60-75 minutes**. After baggage claim, the main variable is how the final hotel approach fits into the longer ASR journey. For the airport-wide picture, see [[Kayseri Airport Shuttle|kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "The Final Minutes Can Be Slower Than the Highway",
        "paragraphs": [
          "Goreme becomes compact and steep around many cave-hotel streets. The final approach can still take time, even when the main road journey has been straightforward. Give the booked property name exactly as it appears on your reservation so the transfer team can identify the correct lane or practical drop-off area.",
          "If your flight lands late, the best first plan is usually simple: check in and keep the rest of the day flexible. The drive from ASR is already a substantial part of the journey."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      },
      {
        "heading": "If NAV Is Still an Option, Compare the Actual Flight — Not Only Distance",
        "paragraphs": [
          "Nevsehir Airport is closer to Goreme by road, but a better ASR flight can still produce the easier total journey. Compare [[Nevsehir Airport to Goreme Shuttle|nevsehir-airport-to-goreme-shuttle]] if you have not bought the ticket yet. For both airport options together, use [[Goreme Airport Transfer|goreme-airport-transfer]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Kayseri Airport too far for a Goreme shuttle?",
        "a": "No. ASR is a standard Cappadocia gateway; Goreme is about 75 km away with a typical road estimate around 60-75 minutes before any shared-stop variation."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:kayseri:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Kayseri Airport to Goreme Shuttle | Shared & Private Transfer",
    "twitterDescription": "Kayseri Airport (ASR) to Goreme: shared airport shuttle, private Vito/Sprinter, 75 km, 60–75 min, hotel drop-off and booking details."
  },
  {
    "slug": "kayseri-airport-to-urgup-shuttle",
    "title": "Kayseri Airport to Urgup Shuttle | Shared & Private Transfer",
    "description": "Kayseri Airport (ASR) to Urgup: shared airport shuttle, private Vito/Sprinter, 70 km, 60–75 min, hotel drop-off and booking details.",
    "eyebrow": "ASR → Urgup airport shuttle",
    "h1": "Kayseri Airport to Urgup Shuttle",
    "lead": "Travel from Kayseri Airport (ASR) to Urgup by shared shuttle for {{PRICE:kayseri:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 70 km, with a typical driving time of 60–75 minutes. Central Urgup is generally straightforward to reach, while some hillside stone and cave properties may need a different final approach.",
    "route": {
      "airport": "kayseri",
      "town": "urgup",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Kayseri Airport to Urgup: About 70 km / 60–75 Minutes",
        "paragraphs": [
          "Urgup sits on the eastern side of central Cappadocia. The usual road reference from Kayseri Airport is about 70 km / 60–75 minutes. If your accommodation is in Urgup, choose Urgup in the booking so the final hotel approach can be planned correctly."
        ]
      },
      {
        "heading": "Central Urgup and Hillside Stone Hotels Need Different Final Approaches",
        "paragraphs": [
          "Much of Urgup is accessible by normal town roads, while some historic stone and cave properties sit on slopes or smaller lanes. The final approach depends on the actual accommodation location; there is no single drop-off point for every Urgup hotel. Give the booked property name exactly as it appears on your reservation so the transfer team can plan the correct final approach."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details. If you prefer NAV instead of ASR, compare [[Nevsehir Airport to Urgup Shuttle|nevsehir-airport-to-urgup-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the Kayseri Airport shuttle go directly to Urgup accommodation?",
        "a": "It serves confirmed Urgup accommodation within the supported area, subject to the real road access at the property."
      },
      {
        "q": "How long is Kayseri Airport to Urgup?",
        "a": "The usual road estimate is about 70 km / 60–75 minutes before any shared-stop variation."
      }
    ],
    "related": [
      "urgup-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Kayseri Airport to Urgup Shuttle | Shared & Private Transfer",
    "twitterDescription": "Kayseri Airport (ASR) to Urgup: shared airport shuttle, private Vito/Sprinter, 70 km, 60–75 min, hotel drop-off and booking details."
  },
  {
    "slug": "kayseri-airport-to-uchisar-shuttle",
    "title": "Kayseri Airport to Uchisar Shuttle | Shared & Private Transfer",
    "description": "Kayseri Airport (ASR) to Uchisar: shared airport shuttle, private Vito/Sprinter, 80 km, 70–85 min, hotel drop-off and booking details.",
    "eyebrow": "ASR → Uchisar airport shuttle",
    "h1": "Kayseri Airport to Uchisar Shuttle",
    "lead": "Travel from Kayseri Airport (ASR) to Uchisar by shared shuttle for {{PRICE:kayseri:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 80 km, with a typical driving time of 70–85 minutes. Uchisar’s hillside streets can be steep or narrow, so the final hotel approach depends on the exact property and practical vehicle access.",
    "route": {
      "airport": "kayseri",
      "town": "uchisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Kayseri Airport to Uchisar: About 80 km / 70–85 Minutes",
        "paragraphs": [
          "Uchisar sits on higher ground than several neighboring towns, and many hotels are spread across sloping streets. The usual road estimate from Kayseri Airport is about 80 km / 70–85 minutes. If your accommodation is in Uchisar, choose Uchisar in the booking so the final hotel approach can be planned correctly."
        ]
      },
      {
        "heading": "Why the Last Part of the Uchisar Transfer Can Take Extra Time",
        "paragraphs": [
          "Many streets in Uchisar climb steeply toward the upper village, and several cave and stone properties sit on narrow lanes that a larger vehicle cannot always reach directly. The final approach depends on the actual accommodation location; there is no single drop-off point for every Uchisar hotel. Give the booked property name exactly as it appears on your reservation so the transfer team can plan the correct final approach or nearest practical stop."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details. If you prefer NAV instead of ASR, compare [[Nevsehir Airport to Uchisar Shuttle|nevsehir-airport-to-uchisar-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the Kayseri Airport shuttle go directly to Uchisar accommodation?",
        "a": "It serves confirmed Uchisar accommodation within the supported area, subject to the real road access at the property."
      },
      {
        "q": "How long is Kayseri Airport to Uchisar?",
        "a": "The usual road estimate is about 80 km / 70–85 minutes before any shared-stop variation."
      }
    ],
    "related": [
      "uchisar-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Kayseri Airport to Uchisar Shuttle | Shared & Private Transfer",
    "twitterDescription": "Kayseri Airport (ASR) to Uchisar: shared airport shuttle, private Vito/Sprinter, 80 km, 70–85 min, hotel drop-off and booking details."
  },
  {
    "slug": "kayseri-airport-to-avanos-shuttle",
    "title": "Kayseri Airport to Avanos Shuttle | Shared & Private Transfer",
    "description": "Kayseri Airport (ASR) to Avanos: shared airport shuttle, private Vito/Sprinter, 70 km, 60–75 min, hotel drop-off and booking details.",
    "eyebrow": "ASR → Avanos airport shuttle",
    "h1": "Kayseri Airport to Avanos Shuttle",
    "lead": "Travel from Kayseri Airport (ASR) to Avanos by shared shuttle for {{PRICE:kayseri:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 70 km, with a typical driving time of 60–75 minutes. Avanos accommodation is spread across a wider area around the river, so the full hotel name is important for identifying the correct final stop.",
    "route": {
      "airport": "kayseri",
      "town": "avanos",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Avanos Sits Along the River, About 70 km / 60–75 Minutes From ASR",
        "paragraphs": [
          "Avanos is spread along the river, with a flatter and wider street pattern than several hillside towns nearby. The usual road estimate from Kayseri Airport is about 70 km / 60–75 minutes. If your accommodation is in Avanos, choose Avanos in the booking so the final hotel approach can be planned correctly."
        ]
      },
      {
        "heading": "Avanos Is More Spread Out Than the Hillside Hotel Towns",
        "paragraphs": [
          "Avanos accommodation is spread across a wider area and on streets around both sides of the river rather than concentrated in one compact center. The full accommodation name helps the transfer team identify the correct final stop instead of planning only from a generic \"Avanos\" location."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details. If you prefer NAV instead of ASR, compare [[Nevsehir Airport to Avanos Shuttle|nevsehir-airport-to-avanos-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the Kayseri Airport shuttle go directly to Avanos accommodation?",
        "a": "Yes, for confirmed accommodation within the supported Avanos area, subject to practical road access at the property."
      },
      {
        "q": "How long is Kayseri Airport to Avanos?",
        "a": "The usual road estimate is about 70 km / 60–75 minutes before any shared-stop variation."
      }
    ],
    "related": [
      "avanos-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Kayseri Airport to Avanos Shuttle | Shared & Private Transfer",
    "twitterDescription": "Kayseri Airport (ASR) to Avanos: shared airport shuttle, private Vito/Sprinter, 70 km, 60–75 min, hotel drop-off and booking details."
  },
  {
    "slug": "kayseri-airport-to-ortahisar-shuttle",
    "title": "Kayseri Airport to Ortahisar Shuttle | Shared & Private Transfer",
    "description": "Kayseri Airport (ASR) to Ortahisar: shared airport shuttle, private Vito/Sprinter, 75 km, 60–75 min, hotel drop-off and booking details.",
    "eyebrow": "ASR → Ortahisar airport shuttle",
    "h1": "Kayseri Airport to Ortahisar Shuttle",
    "lead": "Travel from Kayseri Airport (ASR) to Ortahisar by shared shuttle for {{PRICE:kayseri:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 75 km, with a typical driving time of 60–75 minutes. Some accommodation streets narrow around Ortahisar’s village center, so final access is confirmed from the exact property rather than the town name alone.",
    "route": {
      "airport": "kayseri",
      "town": "ortahisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Ortahisar Has Compact Village Streets, About 75 km / 60–75 Minutes From ASR",
        "paragraphs": [
          "Ortahisar is compact, with some accommodation streets narrowing around the village center. The usual road estimate from Kayseri Airport is about 75 km / 60–75 minutes. If your accommodation is in Ortahisar, choose Ortahisar in the booking so the final hotel approach can be planned correctly."
        ]
      },
      {
        "heading": "A Smaller Village Still Needs the Exact Property Name",
        "paragraphs": [
          "Being a smaller village doesn't make every address simple to reach — some guesthouses are on narrow lanes where a larger vehicle may need to stop short of the door. The full accommodation name helps the transfer team identify the correct final stop and, where needed, the nearest practical drop-off point."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details. If you prefer NAV instead of ASR, compare [[Nevsehir Airport to Ortahisar Shuttle|nevsehir-airport-to-ortahisar-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the Kayseri Airport shuttle go directly to Ortahisar accommodation?",
        "a": "Yes, for confirmed accommodation within the supported Ortahisar area, subject to practical road access at the property."
      },
      {
        "q": "How long is Kayseri Airport to Ortahisar?",
        "a": "The usual road estimate is about 75 km / 60–75 minutes before any shared-stop variation."
      }
    ],
    "related": [
      "ortahisar-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Kayseri Airport to Ortahisar Shuttle | Shared & Private Transfer",
    "twitterDescription": "Kayseri Airport (ASR) to Ortahisar: shared airport shuttle, private Vito/Sprinter, 75 km, 60–75 min, hotel drop-off and booking details."
  },
  {
    "slug": "kayseri-airport-to-cavusin-shuttle",
    "title": "Kayseri Airport to Cavusin Shuttle | Shared & Private Transfer",
    "description": "Kayseri Airport (ASR) to Cavusin: shared airport shuttle, private Vito/Sprinter, 75 km, 65–80 min, hotel drop-off and booking details.",
    "eyebrow": "ASR → Cavusin airport shuttle",
    "h1": "Kayseri Airport to Cavusin Shuttle",
    "lead": "Travel from Kayseri Airport (ASR) to Cavusin by shared shuttle for {{PRICE:kayseri:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 75 km, with a typical driving time of 65–80 minutes. Cavusin accommodation ranges from main-road properties to older hillside streets, so the practical stopping point depends on the exact hotel.",
    "route": {
      "airport": "kayseri",
      "town": "cavusin",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Cavusin Has Older and Newer Accommodation Areas, About 75 km / 65–80 Minutes From ASR",
        "paragraphs": [
          "Cavusin has both hillside guesthouses on older streets and newer accommodation along the main road, so the final approach can vary considerably by property. The usual road estimate from Kayseri Airport is about 75 km / 65–80 minutes. If your accommodation is in Cavusin, choose Cavusin in the booking so the final hotel approach can be planned correctly."
        ]
      },
      {
        "heading": "Why the Exact Cavusin Property Name Matters",
        "paragraphs": [
          "Accommodation in Cavusin is spread between older hillside streets and newer roadside areas. A generic \"Cavusin\" location is not enough for the final approach, so the full accommodation name helps the transfer team identify the correct part of the village and the practical stopping point."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details. If you prefer NAV instead of ASR, compare [[Nevsehir Airport to Cavusin Shuttle|nevsehir-airport-to-cavusin-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the Kayseri Airport shuttle serve Cavusin hotels?",
        "a": "The shuttle serves confirmed Cavusin accommodation, but the exact drop-off point depends on practical vehicle access at the property."
      },
      {
        "q": "How long is Kayseri Airport to Cavusin?",
        "a": "The usual road estimate is about 75 km / 65–80 minutes before any shared-stop variation."
      }
    ],
    "related": [
      "cavusin-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Kayseri Airport to Cavusin Shuttle | Shared & Private Transfer",
    "twitterDescription": "Kayseri Airport (ASR) to Cavusin: shared airport shuttle, private Vito/Sprinter, 75 km, 65–80 min, hotel drop-off and booking details."
  },
  {
    "slug": "nevsehir-airport-to-goreme-shuttle",
    "title": "Nevsehir Airport to Goreme Shuttle | Shared & Private Transfer",
    "description": "Nevsehir Airport (NAV) to Goreme: shared airport shuttle, private Vito/Sprinter, 40 km, 35–45 min, hotel drop-off and booking details.",
    "eyebrow": "NAV → Goreme airport shuttle",
    "h1": "Nevsehir Airport to Goreme Shuttle",
    "lead": "Travel from Nevsehir Airport (NAV) to Goreme by shared shuttle for {{PRICE:nevsehir:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 40 km, with a typical driving time of 35–45 minutes. Goreme’s cave-hotel streets can affect the final practical drop-off point, so the full accommodation name matters.",
    "route": {
      "airport": "nevsehir",
      "town": "goreme",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "NAV Is the Shorter Road Option for Goreme",
        "paragraphs": [
          "The usual road estimate from Nevsehir Airport to Goreme is about 40 km / 35–45 minutes. That shorter road can make the airport-to-hotel leg more straightforward after arrival. It does not turn every cave-hotel entrance into a simple roadside stop."
        ]
      },
      {
        "heading": "The Shorter Airport Road Does Not Remove the Final Hotel Approach",
        "paragraphs": [
          "NAV is closer to Goreme by road, but the final minutes still depend on the actual accommodation. Hillside cave hotels can require a slower approach or a nearby practical stopping point, so the full accommodation name remains important even on the shorter NAV route.",
          "For a comparison of both airports, see [[Goreme Airport Transfer|goreme-airport-transfer]]. If ASR has the better flight, [[Kayseri Airport to Goreme Shuttle|kayseri-airport-to-goreme-shuttle]] is still a practical alternative."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Nevsehir Airport the closer airport to Goreme?",
        "a": "Yes. NAV is about 40 km from Goreme, compared with roughly 75 km from ASR."
      },
      {
        "q": "Does the shorter NAV road guarantee hotel-door drop-off?",
        "a": "No. Cave-hotel street access is a separate local issue from the airport distance."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Nevsehir Airport to Goreme Shuttle | Shared & Private Transfer",
    "twitterDescription": "Nevsehir Airport (NAV) to Goreme: shared airport shuttle, private Vito/Sprinter, 40 km, 35–45 min, hotel drop-off and booking details."
  },
  {
    "slug": "nevsehir-airport-to-urgup-shuttle",
    "title": "Nevsehir Airport to Urgup Shuttle | Shared & Private Transfer",
    "description": "Nevsehir Airport (NAV) to Urgup: shared airport shuttle, private Vito/Sprinter, 50 km, 45–60 min, hotel drop-off and booking details.",
    "eyebrow": "NAV → Urgup airport shuttle",
    "h1": "Nevsehir Airport to Urgup Shuttle",
    "lead": "Travel from Nevsehir Airport (NAV) to Urgup by shared shuttle for {{PRICE:nevsehir:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 50 km, with a typical driving time of 45–60 minutes. Central Urgup is generally straightforward to reach, while some hillside stone and cave properties may need a different final approach.",
    "route": {
      "airport": "nevsehir",
      "town": "urgup",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "NAV Shortens the Regional Drive, but Urgup Is Farther East Than Goreme or Uchisar",
        "paragraphs": [
          "Nevsehir Airport to Urgup is about **50 km / 45–60 minutes**. The route crosses central Cappadocia toward a town with a broader street pattern and more spread-out accommodation than a compact village."
        ]
      },
      {
        "heading": "Shuttle for Value, Private Vehicle for a Dedicated Run",
        "paragraphs": [
          "For one or two passengers, the shared option keeps the cost low. A private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and a private Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details, or compare the service types in [[Shared Shuttle vs Private Transfer|cappadocia-shared-shuttle-vs-private-transfer]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is Nevsehir Airport to Urgup?",
        "a": "The usual road estimate is about 50 km / 45–60 minutes before any shared-stop variation."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Nevsehir Airport to Urgup Shuttle | Shared & Private Transfer",
    "twitterDescription": "Nevsehir Airport (NAV) to Urgup: shared airport shuttle, private Vito/Sprinter, 50 km, 45–60 min, hotel drop-off and booking details."
  },
  {
    "slug": "nevsehir-airport-to-uchisar-shuttle",
    "title": "Nevsehir Airport to Uchisar Shuttle | Shared & Private Transfer",
    "description": "Nevsehir Airport (NAV) to Uchisar: shared airport shuttle, private Vito/Sprinter, 35 km, 30–40 min, hotel drop-off and booking details.",
    "eyebrow": "NAV → Uchisar airport shuttle",
    "h1": "Nevsehir Airport to Uchisar Shuttle",
    "lead": "Travel from Nevsehir Airport (NAV) to Uchisar by shared shuttle for {{PRICE:nevsehir:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 35 km, with a typical driving time of 30–40 minutes. Uchisar’s hillside streets can be steep or narrow, so the final hotel approach depends on the exact property and practical vehicle access.",
    "route": {
      "airport": "nevsehir",
      "town": "uchisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Nevsehir Airport to Uchisar: About 35 km / 30–40 Minutes",
        "paragraphs": [
          "The airport and town are about 35 km apart, with a usual road estimate of around 30–40 minutes. Even on this shorter route, the final approach to hillside hotels can still add time depending on the property location and road access."
        ]
      },
      {
        "heading": "A Short Route Still Needs the Full Accommodation Name",
        "paragraphs": [
          "Uchisar's streets narrow and climb toward the upper village, so the short airport distance does not remove the need to plan the final hotel approach carefully. The full accommodation name helps the transfer team plan the correct final stop or nearest practical drop-off point.",
          "Arriving through ASR instead? See [[Kayseri Airport to Uchisar Shuttle|kayseri-airport-to-uchisar-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is Nevsehir Airport to Uchisar by road?",
        "a": "The usual road estimate is about 35 km / 30–40 minutes before any extra time for shared hotel stops or the final hotel approach."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Nevsehir Airport to Uchisar Shuttle | Shared & Private Transfer",
    "twitterDescription": "Nevsehir Airport (NAV) to Uchisar: shared airport shuttle, private Vito/Sprinter, 35 km, 30–40 min, hotel drop-off and booking details."
  },
  {
    "slug": "nevsehir-airport-to-avanos-shuttle",
    "title": "Nevsehir Airport to Avanos Shuttle | Shared & Private Transfer",
    "description": "Nevsehir Airport (NAV) to Avanos: shared airport shuttle, private Vito/Sprinter, 38 km, 35–50 min, hotel drop-off and booking details.",
    "eyebrow": "NAV → Avanos airport shuttle",
    "h1": "Nevsehir Airport to Avanos Shuttle",
    "lead": "Travel from Nevsehir Airport (NAV) to Avanos by shared shuttle for {{PRICE:nevsehir:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 38 km, with a typical driving time of 35–50 minutes. Avanos accommodation is spread across a wider area around the river, so the full hotel name is important for identifying the correct final stop.",
    "route": {
      "airport": "nevsehir",
      "town": "avanos",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Nevsehir Airport to Avanos: About 38 km / 35–50 Minutes",
        "paragraphs": [
          "The usual road estimate from Nevsehir Airport to Avanos is about 38 km / 35–50 minutes. Avanos accommodation is spread across different parts of town, so the full accommodation name helps the transfer team identify the correct final stop rather than relying on a generic \"Avanos\" location."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Avanos close to Nevsehir Airport?",
        "a": "The usual road estimate is about 38 km / 35–50 minutes."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Nevsehir Airport to Avanos Shuttle | Shared & Private Transfer",
    "twitterDescription": "Nevsehir Airport (NAV) to Avanos: shared airport shuttle, private Vito/Sprinter, 38 km, 35–50 min, hotel drop-off and booking details."
  },
  {
    "slug": "nevsehir-airport-to-ortahisar-shuttle",
    "title": "Nevsehir Airport to Ortahisar Shuttle | Shared & Private Transfer",
    "description": "Nevsehir Airport (NAV) to Ortahisar: shared airport shuttle, private Vito/Sprinter, 45 km, 40–50 min, hotel drop-off and booking details.",
    "eyebrow": "NAV → Ortahisar airport shuttle",
    "h1": "Nevsehir Airport to Ortahisar Shuttle",
    "lead": "Travel from Nevsehir Airport (NAV) to Ortahisar by shared shuttle for {{PRICE:nevsehir:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 45 km, with a typical driving time of 40–50 minutes. Some accommodation streets narrow around Ortahisar’s village center, so final access is confirmed from the exact property rather than the town name alone.",
    "route": {
      "airport": "nevsehir",
      "town": "ortahisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Nevsehir Airport to Ortahisar: About 45 km / 40–50 Minutes",
        "paragraphs": [
          "The usual road estimate from Nevsehir Airport to Ortahisar is about 45 km / 40–50 minutes. The final minutes around the village can vary depending on the accommodation street and practical vehicle access."
        ]
      },
      {
        "heading": "Why the Full Accommodation Name Matters in Ortahisar",
        "paragraphs": [
          "Ortahisar is compact, with some accommodation streets narrowing around the village center. The full accommodation name helps the transfer team identify the correct stopping point, as an \"Ortahisar\" location alone is not precise enough for hotel access.",
          "Flying out of NAV later? See [[Ortahisar to Nevsehir Airport Shuttle|ortahisar-to-nevsehir-airport-shuttle]] for the return journey."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Ortahisar on the shared shuttle route from NAV?",
        "a": "Yes. Shared shuttle service from Nevsehir Airport (NAV) is available for accommodation in Ortahisar."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Nevsehir Airport to Ortahisar Shuttle | Shared & Private Transfer",
    "twitterDescription": "Nevsehir Airport (NAV) to Ortahisar: shared airport shuttle, private Vito/Sprinter, 45 km, 40–50 min, hotel drop-off and booking details."
  },
  {
    "slug": "nevsehir-airport-to-cavusin-shuttle",
    "title": "Nevsehir Airport to Cavusin Shuttle | Shared & Private Transfer",
    "description": "Nevsehir Airport (NAV) to Cavusin: shared airport shuttle, private Vito/Sprinter, 42 km, 40–55 min, hotel drop-off and booking details.",
    "eyebrow": "NAV → Cavusin airport shuttle",
    "h1": "Nevsehir Airport to Cavusin Shuttle",
    "lead": "Travel from Nevsehir Airport (NAV) to Cavusin by shared shuttle for {{PRICE:nevsehir:shuttle}} per person one way, or choose a private Vito or Sprinter. The usual road distance is about 42 km, with a typical driving time of 40–55 minutes. Cavusin accommodation ranges from main-road properties to older hillside streets, so the practical stopping point depends on the exact hotel.",
    "route": {
      "airport": "nevsehir",
      "town": "cavusin",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Nevsehir Airport to Cavusin: About 42 km / 40–55 Minutes",
        "paragraphs": [
          "The usual road estimate from Nevsehir Airport to Cavusin is about 42 km / 40–55 minutes. Cavusin accommodation can sit on the main village road, near the old settlement, or closer to valley access, so the full accommodation name matters for planning the correct final stop."
        ]
      },
      {
        "heading": "Early-Morning Traffic Can Affect the Final Approach",
        "paragraphs": [
          "Early-morning traffic around valley and balloon-launch areas can affect the last part of the route into Cavusin, even though the overall distance from NAV is short."
        ]
      },
      {
        "heading": "ASR Remains an Alternative When the Flight Works Better",
        "paragraphs": [
          "The longer option is [[Kayseri Airport to Cavusin Shuttle|kayseri-airport-to-cavusin-shuttle]]. Compare the current airport-specific shared fare as well as flight convenience and road distance before choosing."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Cavusin a separate shuttle destination from Goreme?",
        "a": "Yes. Cavusin and Goreme are separate pickup and drop-off areas, so the full accommodation name is needed for the correct stop."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Nevsehir Airport to Cavusin Shuttle | Shared & Private Transfer",
    "twitterDescription": "Nevsehir Airport (NAV) to Cavusin: shared airport shuttle, private Vito/Sprinter, 42 km, 40–55 min, hotel drop-off and booking details."
  },
  {
    "slug": "goreme-to-kayseri-airport-shuttle",
    "title": "Goreme to Kayseri Airport Shuttle | Hotel Pickup",
    "description": "Goreme to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 75 km and 60–75 min, with route-specific departure guidance.",
    "eyebrow": "Goreme → ASR airport shuttle",
    "h1": "Goreme to Kayseri Airport Shuttle",
    "lead": "Hotel pickup from Goreme to Kayseri Airport (ASR) is available by shared shuttle at {{PRICE:kayseri:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 75 km, with a typical driving time of 60–75 minutes. Goreme’s cave-hotel and hillside streets can add local pickup time before the vehicle reaches the main road. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "kayseri",
      "town": "goreme",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "ASR Needs a Real Departure Margin From Goreme",
        "paragraphs": [
          "Goreme to Kayseri Airport is about 75 km / 60–75 minutes by road. Your confirmed pickup time also allows for shared hotel pickups and the airport arrival buffer, so it may be earlier than the road time alone suggests."
        ]
      },
      {
        "heading": "Why Goreme Pickup Time Can Vary",
        "paragraphs": [
          "Shared hotel pickups in Goreme can add time before the vehicle reaches the main road, especially when several are scheduled. Follow the confirmed pickup time sent for your booking rather than calculating departure from the road journey alone. Balloon mornings can also add local traffic before the vehicle reaches the open road.",
          "Flying from NAV instead? See [[Goreme to Nevsehir Airport Shuttle|goreme-to-nevsehir-airport-shuttle]]. For a comparison of both airport options, see [[Goreme Airport Transfer|goreme-airport-transfer]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can Goreme pickup be earlier than the 60–75 minute road estimate suggests?",
        "a": "A shared departure can include time for hotel pickups plus the airport buffer needed before the flight."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:kayseri:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Goreme to Kayseri Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Goreme to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 75 km and 60–75 min, with route-specific departure guidance."
  },
  {
    "slug": "urgup-to-kayseri-airport-shuttle",
    "title": "Urgup to Kayseri Airport Shuttle | Hotel Pickup",
    "description": "Urgup to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 70 km and 60–75 min, with route-specific departure guidance.",
    "eyebrow": "Urgup → ASR airport shuttle",
    "h1": "Urgup to Kayseri Airport Shuttle",
    "lead": "Hotel pickup from Urgup to Kayseri Airport (ASR) is available by shared shuttle at {{PRICE:kayseri:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 70 km, with a typical driving time of 60–75 minutes. Urgup accommodation spans central streets and hillside quarters, so the confirmed pickup point matters before the airport drive begins. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "kayseri",
      "town": "urgup",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Why the Urgup Pickup Point Matters",
        "paragraphs": [
          "Accommodation in Urgup is spread between central streets and hillside quarters, so the hotel pickup itself can add time before the vehicle reaches the main road. Be ready at the confirmed pickup point rather than assuming the vehicle can reach every old-town lane."
        ]
      },
      {
        "heading": "Urgup to Kayseri Airport: About 70 km / 60–75 Minutes",
        "paragraphs": [
          "The road estimate is about 70 km / 60–75 minutes. Follow the confirmed pickup time rather than calculating your own departure from the road distance alone.",
          "For the arrival direction, use [[Kayseri Airport to Urgup Shuttle|kayseri-airport-to-urgup-shuttle]]. Flying from NAV instead? See [[Urgup to Nevsehir Airport Shuttle|urgup-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "Central Urgup and Hillside Properties Have Different Pickup Access",
        "paragraphs": [
          "Central hotels typically have straightforward vehicle access. Hillside and stone properties may need a few extra minutes for the vehicle to reach the confirmed pickup point, so have luggage ready in advance for an early departure."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can the shared shuttle pick me up from a cave hotel in Urgup for ASR?",
        "a": "Yes, subject to the confirmed vehicle-access point for that accommodation."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:kayseri:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} for up to 16, both per vehicle."
      }
    ],
    "related": [
      "kayseri-airport-to-urgup-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Urgup to Kayseri Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Urgup to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 70 km and 60–75 min, with route-specific departure guidance."
  },
  {
    "slug": "uchisar-to-kayseri-airport-shuttle",
    "title": "Uchisar to Kayseri Airport Shuttle | Hotel Pickup",
    "description": "Uchisar to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 80 km and 70–85 min, with route-specific departure guidance.",
    "eyebrow": "Uchisar → ASR airport shuttle",
    "h1": "Uchisar to Kayseri Airport Shuttle",
    "lead": "Hotel pickup from Uchisar to Kayseri Airport (ASR) is available by shared shuttle at {{PRICE:kayseri:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 80 km, with a typical driving time of 70–85 minutes. Uchisar’s steep upper-village streets can require a practical pickup point rather than direct access to every hotel door. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "kayseri",
      "town": "uchisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Uchisar to Kayseri Airport: About 80 km / 70–85 Minutes",
        "paragraphs": [
          "The usual road estimate from Uchisar to Kayseri Airport is about 80 km / 70–85 minutes. Because the journey is relatively long, following the confirmed pickup time is important for the airport departure."
        ]
      },
      {
        "heading": "Why the Uchisar Pickup Point Matters",
        "paragraphs": [
          "Uchisar's streets narrow and climb toward the upper village, so the vehicle may need a specific practical stopping point rather than reaching every door directly. Be ready at the confirmed pickup point before the pickup window begins, since the longer ASR journey leaves less room to recover from a late start.",
          "Flying from NAV instead? See [[Uchisar to Nevsehir Airport Shuttle|uchisar-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is Uchisar to Kayseri Airport by road?",
        "a": "The usual road estimate is about 80 km / 70–85 minutes."
      },
      {
        "q": "What if my hotel is on a steep Uchisar street?",
        "a": "Follow the confirmed pickup point and be ready there with your luggage before the pickup window."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:kayseri:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} for up to 16, both per vehicle."
      }
    ],
    "related": [
      "kayseri-airport-to-uchisar-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Uchisar to Kayseri Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Uchisar to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 80 km and 70–85 min, with route-specific departure guidance."
  },
  {
    "slug": "avanos-to-kayseri-airport-shuttle",
    "title": "Avanos to Kayseri Airport Shuttle | Hotel Pickup",
    "description": "Avanos to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 70 km and 60–75 min, with route-specific departure guidance.",
    "eyebrow": "Avanos → ASR airport shuttle",
    "h1": "Avanos to Kayseri Airport Shuttle",
    "lead": "Hotel pickup from Avanos to Kayseri Airport (ASR) is available by shared shuttle at {{PRICE:kayseri:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 70 km, with a typical driving time of 60–75 minutes. Avanos accommodation is spread across different parts of town, so the full hotel name helps confirm the correct pickup point. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "kayseri",
      "town": "avanos",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Avanos to Kayseri Airport: About 70 km / 60–75 Minutes",
        "paragraphs": [
          "The 60–75 minute road estimate covers the drive itself. For a shared departure, follow the confirmed pickup time sent for your booking, since hotel pickups and the airport arrival buffer are included separately from the road journey.",
          "Avanos accommodation is spread across different parts of town, so the full accommodation name helps the transfer team confirm the correct pickup point rather than relying on a generic \"Avanos\" location.",
          "Flying from NAV instead? See [[Avanos to Nevsehir Airport Shuttle|avanos-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where will the shuttle pick me up in Avanos for Kayseri Airport?",
        "a": "Pickup is arranged for the confirmed accommodation or the nearest practical stopping point, depending on vehicle access."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:kayseri:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} for up to 16, both per vehicle."
      }
    ],
    "related": [
      "kayseri-airport-to-avanos-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Avanos to Kayseri Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Avanos to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 70 km and 60–75 min, with route-specific departure guidance."
  },
  {
    "slug": "ortahisar-to-kayseri-airport-shuttle",
    "title": "Ortahisar to Kayseri Airport Shuttle | Hotel Pickup",
    "description": "Ortahisar to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 75 km and 60–75 min, with route-specific departure guidance.",
    "eyebrow": "Ortahisar → ASR airport shuttle",
    "h1": "Ortahisar to Kayseri Airport Shuttle",
    "lead": "Hotel pickup from Ortahisar to Kayseri Airport (ASR) is available by shared shuttle at {{PRICE:kayseri:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 75 km, with a typical driving time of 60–75 minutes. Narrow old-village streets can affect the first minutes of an Ortahisar pickup, making the confirmed meeting point important. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "kayseri",
      "town": "ortahisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Ortahisar to Kayseri Airport: About 75 km / 60–75 Minutes",
        "paragraphs": [
          "The road estimate covers the drive itself; the actual pickup time also depends on shared hotel pickups and the airport arrival buffer. Old-village access can influence the first few minutes, so the confirmed pickup point for your accommodation is the important starting point, not the road distance alone."
        ]
      },
      {
        "heading": "Why Ortahisar Pickup Timing Matters",
        "paragraphs": [
          "A shared vehicle may make other hotel pickups before leaving Ortahisar, and narrow village streets can affect how quickly it reaches the confirmed pickup point. Have your luggage ready before the pickup window so the vehicle can continue toward Kayseri Airport without unnecessary delay.",
          "Flying from NAV instead? See [[Ortahisar to Nevsehir Airport Shuttle|ortahisar-to-nevsehir-airport-shuttle]]. For the arrival direction, see [[Kayseri Airport to Ortahisar Shuttle|kayseri-airport-to-ortahisar-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:kayseri:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why should I be ready early for an Ortahisar-to-ASR pickup?",
        "a": "A shared departure may include other hotel pickups, so follow the confirmed pickup time sent for your booking."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:kayseri:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:kayseri:sprinter}} for up to 16, both per vehicle."
      }
    ],
    "related": [
      "kayseri-airport-to-ortahisar-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Ortahisar to Kayseri Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Ortahisar to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 75 km and 60–75 min, with route-specific departure guidance."
  },
  {
    "slug": "cavusin-to-kayseri-airport-shuttle",
    "title": "Cavusin to Kayseri Airport Shuttle | Hotel Pickup",
    "description": "Cavusin to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 75 km and 65–80 min, with route-specific departure guidance.",
    "eyebrow": "Cavusin → ASR airport shuttle",
    "h1": "Cavusin to Kayseri Airport Shuttle",
    "lead": "If you're flying out of Kayseri Erkilet Airport (ASR) and staying in Cavusin (Çavuşin), you can book a shared airport shuttle or a private transfer from your hotel. There's no need to travel to Goreme first to catch an airport shuttle.",
    "introParagraphs": [
      "The journey covers approximately 75 km and usually takes around 65–80 minutes by road. Your actual departure pickup time will also account for the flight schedule, any shared hotel stops and the time needed at the airport."
    ],
    "route": {
      "airport": "kayseri",
      "town": "cavusin",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "How Is Your Airport Pickup Time Arranged?",
        "paragraphs": [
          "Shared shuttles from Cavusin to Kayseri Airport do not operate on one fixed departure timetable for every passenger.",
          "Your pickup time is arranged around your departure flight and communicated separately, allowing for other hotel pickups and sufficient time at the airport.",
          "The 65–80-minute driving estimate is not your hotel pickup time. Please follow your confirmed pickup instructions instead of working backwards from the driving time.",
          "We also recommend completing your airline's online check-in in advance, when available, to help make your airport departure smoother.",
          "For an early-morning flight, have your luggage ready and follow the confirmed pickup instructions. Local road activity can vary around Cavusin, including on mornings when hot-air balloon operations are taking place nearby."
        ]
      },
      {
        "heading": "Where Will the Shuttle Pick You Up in Cavusin?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Cavusin hotels are served by direct hotel pickup wherever the transfer vehicle can safely access the entrance. The village lies between Goreme and Avanos, and the hotel's full name helps us confirm the pickup location."
          },
          {
            "kind": "subheading",
            "text": "Hotels Along the Goreme–Avanos Road"
          },
          {
            "kind": "paragraph",
            "text": "Accommodation near the main road generally has more straightforward vehicle access than properties higher up in the old village."
          },
          {
            "kind": "paragraph",
            "text": "Hotels near the main road generally allow pickup at their accessible entrance."
          },
          {
            "kind": "subheading",
            "text": "Cave Hotels in the Old Village"
          },
          {
            "kind": "paragraph",
            "text": "The historic part of Cavusin, around the Church of St. John the Baptist, includes hillside accommodation and older streets where vehicle access can be limited."
          },
          {
            "kind": "paragraph",
            "text": "Only if a vehicle cannot safely reach your hotel entrance will we arrange a suitable nearby pickup point and tell you its location in advance."
          },
          {
            "kind": "subheading",
            "text": "Accommodation Near the Valleys"
          },
          {
            "kind": "paragraph",
            "text": "Some properties are located toward the access areas for Rose Valley (Güllüdere) and Red Valley (Kızılçukur), away from the village's main road."
          },
          {
            "kind": "paragraph",
            "text": "For accommodation near the valleys, provide your hotel's full name rather than only 'Cavusin', so we can check the location."
          }
        ]
      },
      {
        "heading": "Shared Shuttle or Private Transfer from Cavusin?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Both shared and private transfers are available for the journey from Cavusin to Kayseri Airport. The most suitable option depends on your group size, luggage and travel preferences."
          },
          {
            "kind": "subheading",
            "text": "Shared Airport Shuttle"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:shuttle}} per person, one way**"
          },
          {
            "kind": "paragraph",
            "text": "A shared shuttle is a practical choice for solo travellers, couples and smaller groups. The vehicle may collect other booked passengers from their accommodation before continuing towards the airport."
          },
          {
            "kind": "paragraph",
            "text": "Pickup times are coordinated with flight details and the shared service schedule rather than selected from a fixed hourly timetable."
          },
          {
            "kind": "subheading",
            "text": "Private Mercedes Vito"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:vito}} per vehicle, one way**"
          },
          {
            "kind": "paragraph",
            "text": "A Mercedes Vito is available for groups of up to five passengers. The vehicle is reserved for your booking, without hotel pickups for passengers from unrelated reservations."
          },
          {
            "kind": "paragraph",
            "text": "A private transfer is worth considering if you prefer to travel with your own group rather than share the journey."
          },
          {
            "kind": "subheading",
            "text": "Private Mercedes Sprinter"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:sprinter}} per vehicle, one way**"
          },
          {
            "kind": "paragraph",
            "text": "The private Sprinter accommodates up to 16 passengers. It can be a useful option for families and groups who want to travel together to Kayseri Airport."
          },
          {
            "kind": "paragraph",
            "text": "Passenger capacity does not guarantee unlimited space for oversized luggage. Let us know about unusually large bags or equipment when booking."
          },
          {
            "kind": "subheading",
            "text": "Travelling as a Group?"
          },
          {
            "kind": "paragraph",
            "text": "For your group, compare the shared shuttle total (passengers × per-person fare) with the Sprinter's per-vehicle fare; a private transfer may cost less for some groups."
          },
          {
            "kind": "paragraph",
            "text": "The Sprinter accommodates up to 16 passengers, subject to luggage requirements."
          },
          {
            "kind": "paragraph",
            "text": "For more information about dedicated vehicles, see our [[Cappadocia private airport transfer|private-airport-transfer-cappadocia]] service."
          }
        ]
      },
      {
        "heading": "Flight Changes, Luggage and Payment",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "If your airline changes your departure time or flight number, send the updated details by WhatsApp as soon as possible. We will review the transfer arrangements and communicate any updated pickup information."
          },
          {
            "kind": "paragraph",
            "text": "To request your transfer, you'll need the passenger names, departure date, flight number, full accommodation name and a WhatsApp contact."
          },
          {
            "kind": "paragraph",
            "text": "If you're travelling with several large suitcases, sports equipment or other bulky items, mention them when booking so the appropriate transfer option can be considered."
          },
          {
            "kind": "paragraph",
            "text": "You can request a one-way journey or include a return transfer in your booking."
          },
          {
            "kind": "paragraph",
            "text": "Payment is made **in cash to the driver**, in TRY, USD, EUR or GBP. Credit cards and online payments are not accepted."
          },
          {
            "kind": "subheading",
            "text": "Booking and Availability"
          },
          {
            "kind": "paragraph",
            "text": "We recommend booking your Cavusin to Kayseri Airport transfer as early as possible, especially if you need a shared shuttle."
          },
          {
            "kind": "paragraph",
            "text": "Last-minute requests may be difficult to arrange because availability and pickup schedules need to be checked."
          },
          {
            "kind": "paragraph",
            "text": "You can contact us on WhatsApp or submit a booking request through our website. We will check availability and confirm the arrangements with you on WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Sending a request does not automatically confirm your reservation. Your booking is confirmed only after you receive our confirmation message on WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Please provide an active WhatsApp number and check your messages for confirmation and pickup details."
          }
        ]
      },
      {
        "heading": "Flying from Nevsehir Airport Instead?",
        "paragraphs": [
          "Kayseri Erkilet Airport (ASR) and Nevsehir Kapadokya Airport (NAV) are different airports serving the Cappadocia region.",
          "Check your ticket before choosing your transfer. If your flight departs from NAV rather than ASR, see our [[Cavusin to Nevsehir Airport shuttle|cavusin-to-nevsehir-airport-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "What time will I be picked up from my hotel?",
        "a": "On the shared shuttle, we usually pick you up from your hotel about 3 hours before your flight. This can vary depending on your flight and the shuttle route. We send you your exact pickup time on WhatsApp before your transfer. With a private transfer, you choose the pickup time."
      },
      {
        "q": "Will I have enough time at the airport?",
        "a": "On our shared shuttle, arrival at the airport is usually planned for about 75–90 minutes before your flight. Kayseri and Nevsehir airports are smaller than Istanbul Airport, and airport procedures usually take less time. We carry more than 400 passengers every day, and to date, we have not received any reports of passengers missing their flights due to our transfer service. We recommend checking in online to speed up your airport procedures."
      },
      {
        "q": "Can I go to the airport earlier?",
        "a": "Of course. Just write to us on WhatsApp. If we have an earlier shuttle with seats available, we can add you to it. If you want to leave at a time of your own choosing, you can book a private transfer."
      },
      {
        "q": "How do I check in online?",
        "a": "You can check in online on the website or mobile app of the airline you bought your ticket from. We recommend completing it before you are picked up from your hotel."
      },
      {
        "q": "Do I need to be ready before the pickup time?",
        "a": "Yes. Please be ready in the hotel lobby about 10 minutes before the pickup time we give you."
      },
      {
        "q": "What should I do if the shuttle is late?",
        "a": "Just write to us on WhatsApp. We will check the status of your shuttle and keep you informed."
      },
      {
        "q": "How much is a shuttle from Cavusin to Kayseri Airport?",
        "a": "A shared shuttle costs {{PRICE:kayseri:shuttle}} per passenger, one way. A private Mercedes Vito costs {{PRICE:kayseri:vito}} per vehicle for up to five passengers, while a private Sprinter costs {{PRICE:kayseri:sprinter}} per vehicle for up to 16 passengers."
      },
      {
        "q": "Can I be picked up from a cave hotel in the old part of Cavusin?",
        "a": "Yes, pickup can be arranged for hotels in Cavusin, subject to safe vehicle access. If the vehicle cannot reach the hotel entrance, we will communicate a nearby accessible pickup point."
      },
      {
        "q": "What happens if my departure flight time changes?",
        "a": "Send the new departure time or flight number through WhatsApp as soon as possible. We will review the arrangements and let you know if your pickup information needs to change. A changed flight does not automatically confirm a new pickup time; please wait for our updated confirmation."
      },
      {
        "q": "Will a private transfer stop to pick up other passengers?",
        "a": "No. A private transfer is reserved for your group and does not collect passengers from unrelated bookings."
      },
      {
        "q": "Can I book the return journey from Kayseri Airport to Cavusin?",
        "a": "Yes. You can request a round-trip booking. For information about arriving in Cappadocia, see our [[Kayseri Airport to Cavusin shuttle|kayseri-airport-to-cavusin-shuttle]] page."
      },
      {
        "q": "Can I cancel my Cavusin to Kayseri Airport transfer?",
        "a": "Cancellation is free. Please let us know at least 24 hours in advance if possible. There is no prepayment, so no refund is needed."
      },
      {
        "q": "How do I pay, and which currencies are accepted?",
        "a": "Payment is in cash to the driver. Turkish lira (TRY), US dollars (USD), euros (EUR) and British pounds (GBP) are all accepted. Credit cards and online payments are not accepted."
      },
      {
        "q": "Can winter weather or early-morning balloon traffic make the journey longer?",
        "a": "Yes. In winter, and on early mornings when hot-air balloon traffic is on the roads, the drive can take longer. Our drivers plan for this and set off with extra time."
      }
    ],
    "related": [
      "kayseri-airport-to-cavusin-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Cavusin to Kayseri Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Cavusin to Kayseri Airport (ASR) hotel pickup by shared shuttle or private transfer; approx. 75 km and 65–80 min, with route-specific departure guidance."
  },
  {
    "slug": "goreme-to-nevsehir-airport-shuttle",
    "title": "Goreme to Nevsehir Airport Shuttle | Hotel Pickup",
    "description": "Goreme to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 40 km and 35–45 min, with route-specific departure guidance.",
    "eyebrow": "Goreme → NAV airport shuttle",
    "h1": "Goreme to Nevsehir Airport Shuttle",
    "lead": "Hotel pickup from Goreme to Nevsehir Airport (NAV) is available by shared shuttle at {{PRICE:nevsehir:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 40 km, with a typical driving time of 35–45 minutes. Goreme’s cave-hotel and hillside streets can add local pickup time before the vehicle reaches the main road. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "nevsehir",
      "town": "goreme",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Goreme to Nevsehir Airport: About 40 km / 35–45 Minutes",
        "paragraphs": [
          "The road journey is relatively short, but the confirmed pickup time also allows for hotel pickups and the airport arrival buffer."
        ]
      },
      {
        "heading": "Cave-Hotel Pickup Can Add Time Before Leaving Goreme",
        "paragraphs": [
          "The road from Goreme to NAV is short, but a cave hotel or hillside property can still add local pickup time before the vehicle leaves Goreme. On an early departure, keep your luggage ready and be at the confirmed pickup point on time, even though the road journey to NAV is relatively short.",
          "For Kayseri flights, use [[Goreme to Kayseri Airport Shuttle|goreme-to-kayseri-airport-shuttle]]. For a comparison of both airports, see [[Goreme Airport Transfer|goreme-airport-transfer]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "How far is Goreme from Nevsehir Airport?",
        "a": "The usual road estimate is about 40 km / 35–45 minutes. Traffic and other confirmed pickups can change the total time."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Goreme to Nevsehir Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Goreme to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 40 km and 35–45 min, with route-specific departure guidance."
  },
  {
    "slug": "urgup-to-nevsehir-airport-shuttle",
    "title": "Urgup to Nevsehir Airport Shuttle | Hotel Pickup",
    "description": "Urgup to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 50 km and 45–60 min, with route-specific departure guidance.",
    "eyebrow": "Urgup → NAV airport shuttle",
    "h1": "Urgup to Nevsehir Airport Shuttle",
    "lead": "Hotel pickup from Urgup to Nevsehir Airport (NAV) is available by shared shuttle at {{PRICE:nevsehir:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 50 km, with a typical driving time of 45–60 minutes. Urgup accommodation spans central streets and hillside quarters, so the confirmed pickup point matters before the airport drive begins. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "nevsehir",
      "town": "urgup",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Urgup to Nevsehir Airport: About 50 km / 45–60 Minutes",
        "paragraphs": [
          "The road estimate covers the drive itself; the actual pickup time also depends on shared hotel pickups and the airport arrival buffer."
        ]
      },
      {
        "heading": "Why the Confirmed Pickup Point Matters in Urgup",
        "paragraphs": [
          "Some old-town accommodation in Urgup may require a specific practical pickup point depending on vehicle access. Follow the confirmed pickup point for your booking rather than relying on the road estimate alone.",
          "If you are flying from Kayseri instead, use [[Urgup to Kayseri Airport Shuttle|urgup-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is Urgup to Nevsehir Airport by road?",
        "a": "The usual road estimate is about 50 km / 45–60 minutes."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Urgup to Nevsehir Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Urgup to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 50 km and 45–60 min, with route-specific departure guidance."
  },
  {
    "slug": "uchisar-to-nevsehir-airport-shuttle",
    "title": "Uchisar to Nevsehir Airport Shuttle | Hotel Pickup",
    "description": "Uchisar to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 35 km and 30–40 min, with route-specific departure guidance.",
    "eyebrow": "Uchisar → NAV airport shuttle",
    "h1": "Uchisar to Nevsehir Airport Shuttle",
    "lead": "Hotel pickup from Uchisar to Nevsehir Airport (NAV) is available by shared shuttle at {{PRICE:nevsehir:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 35 km, with a typical driving time of 30–40 minutes. Uchisar’s steep upper-village streets can require a practical pickup point rather than direct access to every hotel door. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "nevsehir",
      "town": "uchisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Uchisar to Nevsehir Airport: About 35 km / 30–40 Minutes",
        "paragraphs": [
          "The road estimate is about 35 km / 30–40 minutes, but the confirmed pickup time also allows for shared hotel pickups and the airport arrival buffer."
        ]
      },
      {
        "heading": "A Short Distance Still Needs the Confirmed Pickup Point",
        "paragraphs": [
          "Uchisar's streets narrow and climb toward the upper village, so a short airport distance doesn't remove the need for a specific, confirmed pickup point rather than a generic \"Uchisar\" location.",
          "Flying from ASR instead? See [[Uchisar to Kayseri Airport Shuttle|uchisar-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is 30–40 minutes enough to plan my own hotel departure time?",
        "a": "No. The 30–40 minutes is the road estimate only. Follow the confirmed pickup time, which also allows for shared hotel pickups and the airport arrival buffer."
      },
      {
        "q": "Why do you need my Nevsehir Airport departure flight number?",
        "a": "It helps the transfer team confirm your departure flight and plan the pickup time for your booking."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Uchisar to Nevsehir Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Uchisar to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 35 km and 30–40 min, with route-specific departure guidance."
  },
  {
    "slug": "avanos-to-nevsehir-airport-shuttle",
    "title": "Avanos to Nevsehir Airport Shuttle | Hotel Pickup",
    "description": "Avanos to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 38 km and 35–50 min, with route-specific departure guidance.",
    "eyebrow": "Avanos → NAV airport shuttle",
    "h1": "Avanos to Nevsehir Airport Shuttle",
    "lead": "Hotel pickup from Avanos to Nevsehir Airport (NAV) is available by shared shuttle at {{PRICE:nevsehir:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 38 km, with a typical driving time of 35–50 minutes. Avanos accommodation is spread across different parts of town, so the full hotel name helps confirm the correct pickup point. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "nevsehir",
      "town": "avanos",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Avanos to Nevsehir Airport: About 38 km / 35–50 Minutes",
        "paragraphs": [
          "The road estimate covers the drive itself; the actual pickup time also depends on shared hotel pickups and the airport arrival buffer. Avanos accommodation is spread across different parts of town, so the full accommodation name helps the transfer team confirm the correct pickup point rather than relying on a generic \"Avanos\" location.",
          "Flying from ASR instead? See [[Avanos to Kayseri Airport Shuttle|avanos-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long is Avanos to Nevsehir Airport by road?",
        "a": "The usual road estimate is about 38 km / 35–50 minutes."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Avanos to Nevsehir Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Avanos to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 38 km and 35–50 min, with route-specific departure guidance."
  },
  {
    "slug": "ortahisar-to-nevsehir-airport-shuttle",
    "title": "Ortahisar to Nevsehir Airport Shuttle | Hotel Pickup",
    "description": "Ortahisar to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 45 km and 40–50 min, with route-specific departure guidance.",
    "eyebrow": "Ortahisar → NAV airport shuttle",
    "h1": "Ortahisar to Nevsehir Airport Shuttle",
    "lead": "Hotel pickup from Ortahisar to Nevsehir Airport (NAV) is available by shared shuttle at {{PRICE:nevsehir:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 45 km, with a typical driving time of 40–50 minutes. Narrow old-village streets can affect the first minutes of an Ortahisar pickup, making the confirmed meeting point important. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "nevsehir",
      "town": "ortahisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Ortahisar to Nevsehir Airport: About 45 km / 40–50 Minutes",
        "paragraphs": [
          "The road estimate covers the drive itself; the actual pickup time also depends on shared hotel pickups and the airport arrival buffer. Old-village access can influence the first few minutes, so the confirmed pickup point for your accommodation is what actually matters for departure planning."
        ]
      },
      {
        "heading": "A Short NAV Journey Still Needs a Confirmed Ortahisar Pickup",
        "paragraphs": [
          "The drive to Nevsehir Airport is relatively short, but narrow village streets can still affect where the shared shuttle can meet you. Use the confirmed pickup point for your accommodation and be ready before the pickup window rather than planning departure from the 40–50 minute road estimate alone.",
          "Flying from ASR instead? See [[Ortahisar to Kayseri Airport Shuttle|ortahisar-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where will the shuttle pick me up in Ortahisar for Nevsehir Airport?",
        "a": "Pickup is arranged for the confirmed accommodation or the nearest practical stopping point, depending on vehicle access."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Ortahisar to Nevsehir Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Ortahisar to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 45 km and 40–50 min, with route-specific departure guidance."
  },
  {
    "slug": "cavusin-to-nevsehir-airport-shuttle",
    "title": "Cavusin to Nevsehir Airport Shuttle | Hotel Pickup",
    "description": "Cavusin to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 42 km and 40–55 min, with route-specific departure guidance.",
    "eyebrow": "Cavusin → NAV airport shuttle",
    "h1": "Cavusin to Nevsehir Airport Shuttle",
    "lead": "Hotel pickup from Cavusin to Nevsehir Airport (NAV) is available by shared shuttle at {{PRICE:nevsehir:shuttle}} per person one way or by private Vito/Sprinter. The usual road distance is about 42 km, with a typical driving time of 40–55 minutes. Cavusin accommodation can be near the main road, the old village, or valley-side areas, so the confirmed pickup point matters. Follow the confirmed pickup time, which also allows for shared pickups and the airport-arrival margin.",
    "route": {
      "airport": "nevsehir",
      "town": "cavusin",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Cavusin to Nevsehir Airport: About 42 km / 40–55 Minutes",
        "paragraphs": [
          "The road estimate is about 42 km / 40–55 minutes, but the confirmed pickup time also allows for shared hotel pickups and the airport arrival buffer."
        ]
      },
      {
        "heading": "A Clear Pickup Location Matters More Than the Short Road",
        "paragraphs": [
          "Accommodation in Cavusin can be spread between the village road and valley-side areas. A clear, confirmed pickup point helps avoid delays caused by meeting at the wrong location. Vehicle access to every entrance is not guaranteed, so the confirmed pickup point or nearest practical stopping point should be followed.",
          "Flying from ASR instead? See [[Cavusin to Kayseri Airport Shuttle|cavusin-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Private Transfer for This Route",
        "paragraphs": [
          "Prefer a dedicated vehicle? Private Vito is {{PRICE:nevsehir:vito}} per vehicle one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} per vehicle one way for up to 16. See [[Private Airport Transfer|private-airport-transfer-cappadocia]] for full details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does early balloon activity affect Cavusin departures to NAV?",
        "a": "It can make local roads busier on some mornings, so be ready at the confirmed pickup point."
      },
      {
        "q": "Where will the shuttle pick me up in Cavusin for Nevsehir Airport?",
        "a": "Pickup is arranged for the confirmed accommodation or the nearest practical stopping point, depending on vehicle access."
      },
      {
        "q": "Can I book a private vehicle for this route instead of the shared shuttle?",
        "a": "Yes. Private Vito is {{PRICE:nevsehir:vito}} one way for up to 5 passengers, and Sprinter is {{PRICE:nevsehir:sprinter}} for up to 16, both per vehicle."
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
    "twitterTitle": "Cavusin to Nevsehir Airport Shuttle | Hotel Pickup",
    "twitterDescription": "Cavusin to Nevsehir Airport (NAV) hotel pickup by shared shuttle or private transfer; approx. 42 km and 40–55 min, with route-specific departure guidance."
  },
  {
    "slug": "cappadocia-airport",
    "title": "Cappadocia Airport Guide | NAV, ASR & Hotel Shuttle",
    "description": "Cappadocia Airport guide: understand Nevsehir Kapadokya Airport (NAV), Kayseri Airport (ASR), Goreme transfers, shared shuttle and private options.",
    "eyebrow": "Airport gateway guide",
    "h1": "Cappadocia Airport: NAV, ASR & Hotel Transfers",
    "lead": "The phrase “Cappadocia Airport” can refer to Nevsehir Kapadokya Airport (NAV), while Kayseri Airport (ASR) is also widely used for Cappadocia travel. The airport code on your flight ticket is the one needed for booking.",
    "sections": [
      {
        "heading": "Which airport is Cappadocia Airport?",
        "paragraphs": [
          "Nevsehir Kapadokya Airport uses the IATA code **NAV** and is the airport whose official name carries Kapadokya/Cappadocia. In travel planning, however, “Cappadocia airport” is also used loosely for the two practical gateways serving the region: NAV and Kayseri Airport **ASR**. That is why a hotel transfer booking should use the airport code on the flight ticket rather than only the regional word Cappadocia.",
          "If you are still choosing a flight, compare [[Nearest Airport to Cappadocia|nearest-airport-to-cappadocia]] and [[Kayseri or Nevsehir Airport for Cappadocia|kayseri-or-nevsehir-airport-for-cappadocia]] before booking your ticket. If your journey starts with a domestic flight from Istanbul, [[Istanbul to Cappadocia|istanbul-to-cappadocia]] explains how the flight and onward airport transfer fit together."
        ]
      },
      {
        "heading": "Nevsehir Kapadokya Airport (NAV)",
        "paragraphs": [
          "NAV is generally the shorter road transfer to central Cappadocia. Published route estimates include Goreme at about **40 km / 35–45 minutes**, Uchisar 35 km / 30–40 minutes, Avanos 38 km / 35–50 minutes, Cavusin 42 km / 40–55 minutes, Ortahisar 45 km / 40–50 minutes and Urgup 50 km / 45–60 minutes before possible shared-shuttle stops.",
          "The shared [[Nevsehir Airport shuttle|nevsehir-airport-shuttle]] is **{{PRICE:nevsehir:shuttle}} per person one way**. Private one-way pricing per vehicle is Vito {{PRICE:nevsehir:vito}} for up to 5 passengers or Sprinter {{PRICE:nevsehir:sprinter}} for up to 16."
        ]
      },
      {
        "heading": "Kayseri Airport (ASR)",
        "paragraphs": [
          "ASR is farther by road but is widely used for Cappadocia because flight timing and availability can make it the better overall journey. Goreme is about **75 km / 60–75 minutes**, with the other supported towns generally in the 70–80 km range before shared stops.",
          "The [[Kayseri Airport shuttle|kayseri-airport-shuttle]] is **{{PRICE:kayseri:shuttle}} per person one way**. Private one-way pricing per vehicle is Vito {{PRICE:kayseri:vito}} or Sprinter {{PRICE:kayseri:sprinter}}. Compare the ASR fare, flight schedule and road distance together before choosing the airport."
        ]
      },
      {
        "heading": "Cappadocia Airport to Goreme: first identify NAV or ASR",
        "paragraphs": [
          "Goreme can be reached from both airports, so “Cappadocia Airport to Goreme” is not specific enough for a booking. For NAV use [[Nevsehir Airport to Goreme Shuttle|nevsehir-airport-to-goreme-shuttle]]; for ASR use [[Kayseri Airport to Goreme Shuttle|kayseri-airport-to-goreme-shuttle]]. [[Goreme Airport Transfer|goreme-airport-transfer]] covers both airport options, cave-hotel access and return pickup details."
        ]
      },
      {
        "heading": "Airport to hotel: shuttle or private vehicle",
        "paragraphs": [
          "The shared shuttle is the main value service for Goreme, Urgup, Uchisar, Avanos, Ortahisar and Cavusin. The current fare is {{PRICE:kayseri:shuttle}} per person one way from ASR and {{PRICE:nevsehir:shuttle}} per person one way from NAV. It is shared, so other passengers and hotel stops can be part of the run. Travelers who want a dedicated vehicle can choose a private Vito or Sprinter; private prices are per vehicle rather than per person. For a broader service overview, see [[Cappadocia Airport Transfer|cappadocia-airport-transfer]], while [[Airport Transfer Prices|airport-transfer-prices]] keeps the airport-specific fare structure in one place.",
          "The booking request collects the airport, journey direction, flight details, hotel, WhatsApp contact and passenger names. Payment is made in cash to the driver after the booking is confirmed."
        ]
      },
      {
        "heading": "Returning from Cappadocia to the airport",
        "paragraphs": [
          "For departure, the useful question changes from “which airport is Cappadocia Airport?” to “which airport is on my outbound ticket?” Use [[Cappadocia to Nevsehir Airport shuttle|cappadocia-to-nevsehir-airport-shuttle]] for NAV or [[Cappadocia to Kayseri Airport shuttle|cappadocia-to-kayseri-airport-shuttle]] for ASR. Pickup timing is confirmed from the actual flight and shared pickup plan rather than a universal clock rule."
        ]
      },
      {
        "heading": "NAV or ASR: Confirm the Code on Your Ticket",
        "paragraphs": [
          "The phrase “Cappadocia Airport” can refer to Nevsehir Kapadokya Airport (NAV), while Kayseri Airport (ASR) is also widely used for Cappadocia travel. The airport code on your flight ticket is the one needed for booking — see [[Nearest Airport to Cappadocia|nearest-airport-to-cappadocia]] if you haven't chosen a flight yet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there an airport actually called Cappadocia Airport?",
        "a": "Nevsehir Kapadokya Airport (NAV) carries the Kapadokya/Cappadocia name. Kayseri Airport (ASR) is also a major airport used for Cappadocia trips."
      },
      {
        "q": "What is the Cappadocia airport code?",
        "a": "There is no single code for every Cappadocia traveler. NAV is Nevsehir Kapadokya Airport and ASR is Kayseri Airport."
      },
      {
        "q": "Which Cappadocia airport is closest to Goreme?",
        "a": "Nevsehir Kapadokya Airport (NAV) is closer by road to Goreme."
      },
      {
        "q": "How much is the airport shuttle from NAV or ASR?",
        "a": "The shared shuttle is {{PRICE:kayseri:shuttle}} per person one way from Kayseri (ASR) and {{PRICE:nevsehir:shuttle}} per person one way from Nevsehir (NAV) to supported central Cappadocia hotel areas."
      },
      {
        "q": "What does NAV Airport mean?",
        "a": "NAV is the IATA code for Nevsehir Kapadokya Airport."
      },
      {
        "q": "Can I use Kayseri Airport for Goreme?",
        "a": "Yes. ASR is farther by road than NAV but is a common Cappadocia gateway."
      },
      {
        "q": "Does Goreme have its own airport?",
        "a": "No. Goreme uses NAV or ASR for commercial passenger flights."
      },
      {
        "q": "Can I arrive through NAV and depart through ASR?",
        "a": "Yes, but it should be confirmed as two airport-specific legs because the route and private pricing are airport-specific."
      }
    ],
    "related": [
      "nearest-airport-to-cappadocia",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-airport-transfer"
    ],
    "twitterTitle": "Cappadocia Airport Guide | NAV, ASR & Hotel Shuttle",
    "twitterDescription": "Cappadocia Airport guide for Nevsehir (NAV) and Kayseri (ASR): airport codes, hotel shuttle prices, private transfer options and supported towns."
  },
  {
    "slug": "nearest-airport-to-cappadocia",
    "title": "Nearest Airport to Cappadocia | NAV vs ASR",
    "description": "Which airport is closest to Cappadocia? Compare Nevsehir NAV and Kayseri ASR distances, transfer times and shuttle prices to Goreme and other towns.",
    "eyebrow": "Airport planning guide",
    "h1": "Nearest Airport to Cappadocia",
    "lead": "Nevsehir Airport is generally closer by road to central Cappadocia, but Kayseri Airport can still be the better trip when the flight schedule or fare is stronger.",
    "sections": [
      {
        "heading": "Cappadocia has two practical airport choices",
        "paragraphs": [
          "Nevsehir Kapadokya Airport (NAV) and Kayseri Erkilet Airport (ASR) are the main airports used by travelers staying in central Cappadocia. NAV is closer to Goreme, Uchisar and many central areas, while ASR has a longer road transfer but may offer a flight that better fits the itinerary."
        ]
      },
      {
        "heading": "Nearest does not always mean best",
        "paragraphs": [
          "A shorter transfer is useful, but a poor flight time or expensive connection can cancel the advantage. Compare the total journey from your origin, not just the final road distance. Shared-shuttle fares are airport-specific: ASR is {{PRICE:kayseri:shuttle}} per person one way and NAV is {{PRICE:nevsehir:shuttle}} per person one way."
        ]
      },
      {
        "heading": "Goreme example",
        "paragraphs": [
          "NAV to Goreme is approximately 40 km / 35–45 minutes by road. ASR to Goreme is approximately 75 km / 60–75 minutes before shared stops. For hotel access and arrival details, compare [[Nevsehir Airport to Goreme Shuttle|nevsehir-airport-to-goreme-shuttle]] with [[Kayseri Airport to Goreme Shuttle|kayseri-airport-to-goreme-shuttle]]."
        ]
      },
      {
        "heading": "Other towns can change the comparison",
        "paragraphs": [
          "Uchisar is especially close to NAV, while Kayseri can feel more natural for eastern approaches such as Urgup. Always compare the town where you are actually sleeping rather than treating all of Cappadocia as Goreme."
        ]
      },
      {
        "heading": "Nearest airport to Uchisar, Goreme and Urgup",
        "paragraphs": [
          "NAV has a particularly strong road-distance advantage for Uchisar and Goreme. Urgup is farther east, so the difference is smaller than it is for Uchisar. Avanos, Ortahisar and Cavusin each have their own route figures. Check the actual hotel town before deciding what “nearest” means for your trip."
        ]
      },
      {
        "heading": "Airport name does not determine hotel coverage",
        "paragraphs": [
          "Both ASR and NAV shuttle services cover the same supported central hotel towns. Choosing Kayseri does not mean you lose access to Goreme or Uchisar; it simply means a longer road transfer. Likewise, choosing NAV does not guarantee a faster total trip if the flight connection itself is worse."
        ]
      },
      {
        "heading": "Compare shared and private prices by airport",
        "paragraphs": [
          "Shared shuttle is {{PRICE:nevsehir:shuttle}} per person one way from NAV and {{PRICE:kayseri:shuttle}} per person one way from ASR. Private transfer is {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}} per vehicle one way for NAV Vito/Sprinter and {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}} per vehicle one way for ASR. Compare the airport-specific totals for your booking."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the nearest airport to Cappadocia?",
        "a": "Nevsehir Kapadokya Airport (NAV) is generally the closest main airport to central Cappadocia, while Kayseri Airport (ASR) is the other major gateway."
      },
      {
        "q": "Is Kayseri Airport far from Cappadocia?",
        "a": "It is farther by road than NAV but remains a common and practical airport for the region."
      },
      {
        "q": "Which airport is closer to Goreme?",
        "a": "Nevsehir Airport."
      },
      {
        "q": "Is the shuttle cheaper from NAV?",
        "a": "Current shared-shuttle fares are {{PRICE:kayseri:shuttle}} per person one way from Kayseri and {{PRICE:nevsehir:shuttle}} per person one way from Nevsehir."
      },
      {
        "q": "Should I choose flight time or road distance?",
        "a": "Consider the full itinerary. A better flight can make Kayseri more practical even with a longer road transfer."
      },
      {
        "q": "What are the airport codes?",
        "a": "ASR for Kayseri and NAV for Nevsehir."
      }
    ],
    "related": [
      "cappadocia-airport",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Nearest Airport to Cappadocia | NAV vs ASR",
    "twitterDescription": "Which airport is closest to Cappadocia? Compare Nevsehir NAV and Kayseri ASR distances, transfer times and shuttle prices."
  },
  {
    "slug": "kayseri-or-nevsehir-airport-for-cappadocia",
    "title": "Kayseri or Nevsehir Airport for Cappadocia?",
    "description": "Compare Kayseri ASR and Nevsehir NAV for Cappadocia: road times, shuttle and private prices, Goreme distances and which airport fits different trips.",
    "eyebrow": "ASR vs NAV",
    "h1": "Kayseri or Nevsehir Airport for Cappadocia?",
    "lead": "NAV usually wins on road distance; ASR can win on flight availability. The best airport is the one that gives the best whole journey to your actual hotel town.",
    "sections": [
      {
        "heading": "Road-distance advantage: Nevsehir",
        "paragraphs": [
          "NAV is closer to most central Cappadocia bases. Goreme is roughly 40 km, Uchisar 35 km and Avanos about 38 km. This can reduce time in the vehicle after landing. For airport-specific service details, compare the [[Nevsehir Airport Shuttle|nevsehir-airport-shuttle]] and [[Kayseri Airport Shuttle|kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Flight-choice advantage can favor Kayseri",
        "paragraphs": [
          "ASR is farther from the central hotel towns, but a better-timed or better-priced flight can be worth the extra road time. Do not reject Kayseri before checking the flight options from Istanbul or your connecting city. The [[Cappadocia Airport guide|cappadocia-airport]] explains why both airport codes appear in trip planning."
        ]
      },
      {
        "heading": "Compare shuttle price by airport",
        "paragraphs": [
          "Shared shuttle is {{PRICE:kayseri:shuttle}} per person one way from Kayseri and {{PRICE:nevsehir:shuttle}} per person one way from Nevsehir. Private transfer prices are also managed by airport and are per vehicle one way: Kayseri Vito/Sprinter {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}}; Nevsehir {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}}."
        ]
      },
      {
        "heading": "Compare the hotel town",
        "paragraphs": [
          "Uchisar, Goreme, Urgup, Avanos, Ortahisar and Cavusin all have different distances and local access conditions. Compare the figures for the town where you are actually staying before deciding."
        ]
      },
      {
        "heading": "Town-by-town comparison matters",
        "paragraphs": [
          "For Goreme, NAV is about 40 km while ASR is about 75 km. For Uchisar, NAV is about 35 km while ASR is about 80 km. Urgup is about 50 km from NAV and 70 km from ASR. Those differences are meaningful, but they should be compared with flight departure time, connection length and airfare."
        ]
      },
      {
        "heading": "A cheaper or better-timed flight can outweigh the road difference",
        "paragraphs": [
          "Saving 25 or 35 minutes on the road is not always valuable if the closer airport requires a poor connection or an inconvenient departure. Compare the full itinerary together with the current airport-specific shuttle fare rather than assuming the closer airport is automatically cheaper."
        ]
      },
      {
        "heading": "Different arrival and departure airports need special confirmation",
        "paragraphs": [
          "Some travelers fly into one airport and leave from the other. That is operationally different from a standard round trip using one airport. Send both flight details clearly on WhatsApp so each direction can be confirmed with the correct airport and price."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is NAV or ASR closer to Goreme?",
        "a": "Nevsehir Airport (NAV)."
      },
      {
        "q": "Which airport has cheaper shuttle?",
        "a": "Kayseri is {{PRICE:kayseri:shuttle}} per person one way and Nevsehir is {{PRICE:nevsehir:shuttle}} per person one way; compare the current airport-specific fare."
      },
      {
        "q": "How do private transfer prices compare between the two airports?",
        "a": "Current one-way vehicle prices are NAV: Vito {{PRICE:nevsehir:vito}} / Sprinter {{PRICE:nevsehir:sprinter}}; ASR: Vito {{PRICE:kayseri:vito}} / Sprinter {{PRICE:kayseri:sprinter}}."
      },
      {
        "q": "Is Kayseri still a good airport for Cappadocia?",
        "a": "Yes, especially when the flight schedule is more convenient."
      },
      {
        "q": "Can I arrive at one airport and depart from the other?",
        "a": "The booking form is designed around one airport per request. If your round trip uses different airports, send the details on WhatsApp so each airport leg can be confirmed correctly."
      }
    ],
    "related": [
      "nearest-airport-to-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Kayseri or Nevsehir Airport for Cappadocia? | NAV vs ASR",
    "twitterDescription": "Compare Kayseri ASR and Nevsehir NAV for Cappadocia: road times, shuttle and private prices, Goreme distances and which airport fits different trips."
  },
  {
    "slug": "cappadocia-shared-shuttle-vs-private-transfer",
    "title": "Cappadocia Shuttle vs Private Transfer | Price & Timing",
    "description": "Compare Cappadocia shared shuttle vs private transfer: current rates, Vito/Sprinter options, hotel stops, timing, group size and airport coverage.",
    "eyebrow": "Service comparison",
    "h1": "Cappadocia Shuttle vs Private Transfer",
    "lead": "Shared shuttle wins on low per-person price; private transfer gives a dedicated vehicle and more direct hotel timing.",
    "sections": [
      {
        "heading": "Shared shuttle: best for value",
        "paragraphs": [
          "The shared fare is airport-specific: {{PRICE:kayseri:shuttle}} per person one way from ASR and {{PRICE:nevsehir:shuttle}} per person one way from NAV. For solo travelers and couples, the shuttle is usually the lowest-cost pre-booked airport-to-hotel choice. It may carry other passengers and make several hotel stops. Booking details for the [[shared shuttle|cappadocia-shuttle-transfer]] are explained on the service page."
        ]
      },
      {
        "heading": "Private transfer: best for control",
        "paragraphs": [
          "The Vito or Sprinter is dedicated to your booking. That is useful for groups, families, early flights, late arrivals and travelers who prefer no unrelated hotel drops. For vehicle capacities and dedicated-service details, see [[private airport transfer|private-airport-transfer-cappadocia]]."
        ]
      },
      {
        "heading": "Price comparison",
        "paragraphs": [
          "Kayseri: shared shuttle {{PRICE:kayseri:shuttle}} per person one way, Vito {{PRICE:kayseri:vito}} per vehicle one way, Sprinter {{PRICE:kayseri:sprinter}} per vehicle one way. Nevsehir: shared shuttle {{PRICE:nevsehir:shuttle}} per person one way, Vito {{PRICE:nevsehir:vito}} per vehicle one way, Sprinter {{PRICE:nevsehir:sprinter}} per vehicle one way. Round trip doubles the applicable one-way total. [[Airport Transfer Prices|airport-transfer-prices]] shows the same airport-specific fare structure in one place."
        ]
      },
      {
        "heading": "Coverage and hotel access",
        "paragraphs": [
          "Shared service covers Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. Historic hotel lanes can still require a nearby safe stop even with a private vehicle if the road is unsuitable."
        ]
      },
      {
        "heading": "Passenger details",
        "paragraphs": [
          "Both service types require passenger names for the reservation."
        ]
      },
      {
        "heading": "Group-size examples make the choice clearer",
        "paragraphs": [
          "Using Nevsehir as an example, the shuttle fare for one passenger is {{PRICE:nevsehir:shuttle}} per person one way, while six passengers pay {{PRICE:nevsehir:shuttle:x6}} total one way. That begins to overlap with private vehicle pricing. For larger groups, compare the Sprinter’s per-vehicle price against the total per-person shuttle fare rather than looking only at the headline numbers."
        ]
      },
      {
        "heading": "Early flights and late arrivals change the value calculation",
        "paragraphs": [
          "Travelers with a normal daytime flight may be comfortable with shared timing. A very early departure, a late arrival, young children, unusual luggage or a tight onward connection can make the control of a dedicated private vehicle more important than the price difference."
        ]
      },
      {
        "heading": "Shared does not mean unplanned",
        "paragraphs": [
          "The shuttle is still a pre-booked airport service with flight, passenger and hotel details. “Shared” simply means other confirmed passengers and hotel stops can be part of the same run."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is shared shuttle the same as Cappadocia shuttle transfer?",
        "a": "Yes. “Shared” describes how the service operates; the current fare is {{PRICE:kayseri:shuttle}} per person one way from ASR and {{PRICE:nevsehir:shuttle}} per person one way from NAV."
      },
      {
        "q": "Which is faster?",
        "a": "Private transfer is normally more direct because it has no unrelated hotel stops."
      },
      {
        "q": "Which is cheaper for one person?",
        "a": "The shared shuttle is currently {{PRICE:kayseri:shuttle}} per person one way from ASR and {{PRICE:nevsehir:shuttle}} per person one way from NAV."
      },
      {
        "q": "Which can be better for a large group?",
        "a": "Private Sprinter can be attractive because the price is per vehicle for up to 16 passengers."
      },
      {
        "q": "Does private guarantee every cave-hotel doorway?",
        "a": "No. Vehicle access still depends on the actual street."
      },
      {
        "q": "Can I pay cash?",
        "a": "Yes, cash payment to the driver."
      }
    ],
    "related": [
      "cappadocia-shuttle-transfer",
      "private-airport-transfer-cappadocia",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shared Shuttle vs Private Transfer in Cappadocia",
    "twitterDescription": "Compare Cappadocia shared airport shuttle and private Vito/Sprinter transfers by price, group size, hotel access and travel style."
  },
  {
    "slug": "cappadocia-cave-hotel-airport-transfer",
    "title": "Cappadocia Cave Hotel Airport Shuttle & Transfer",
    "description": "Airport shuttle and private transfer for Cappadocia cave hotels, cave suites and boutique accommodation from Kayseri ASR and Nevsehir NAV.",
    "eyebrow": "Accommodation access guide",
    "h1": "Cappadocia Cave Hotel Airport Transfer",
    "lead": "Cave hotels are a highlight of Cappadocia, but historic lanes and hillside entrances make exact accommodation details important for airport pickup and drop-off.",
    "sections": [
      {
        "heading": "Why the complete hotel name matters",
        "paragraphs": [
          "Cappadocia has many properties using words such as cave, suite, house, stone and boutique. Enter the full reservation name and town so the correct property can be identified."
        ]
      },
      {
        "heading": "When a vehicle cannot stop at the door",
        "paragraphs": [
          "Some old lanes are too narrow, steep or unsuitable for a shuttle or Sprinter to wait safely. In that case a nearby practical stop can be confirmed on WhatsApp. This is a normal access issue, not a reason to assume the town is outside the service area."
        ]
      },
      {
        "heading": "Cave-Hotel Access in Goreme",
        "paragraphs": [
          "Goreme's hillside accommodation includes properties such as Kelebek Cave Hotel, Sultan Cave Suites, Aydinli Cave Hotel, Divan Cave House, Artemis Cave Suites, Mithra Cave Hotel, Koza Cave Hotel and many others. See [[Goreme Airport Transfer|goreme-airport-transfer]] for local access notes and hotel examples."
        ]
      },
      {
        "heading": "Uchisar, Urgup, Ortahisar and Cavusin are different",
        "paragraphs": [
          "Uchisar has steep castle-side terraces; Urgup mixes town roads with historic quarters; Ortahisar uses smaller village lanes; Cavusin accommodation is more dispersed. Do not assume one cave-hotel access rule applies everywhere."
        ]
      },
      {
        "heading": "Cave hotel does not automatically mean difficult access",
        "paragraphs": [
          "Some cave properties sit on normal vehicle roads and are straightforward; others have steep steps, narrow lanes or reception points away from the room entrance. The correct property name is what allows the team to distinguish those cases."
        ]
      },
      {
        "heading": "Arrival luggage and departure luggage create different problems",
        "paragraphs": [
          "On arrival, guests may be able to walk a short distance from a safe stop while the driver unloads luggage. On departure, the passenger must already be at the agreed point because the shared vehicle has a schedule. Packing and checkout should be finished before the pickup window."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can the shuttle serve cave hotels?",
        "a": "Yes, in supported towns, subject to safe vehicle access or a nearby confirmed point."
      },
      {
        "q": "Can a Sprinter reach every cave-hotel lane?",
        "a": "No. Vehicle size and street conditions vary."
      },
      {
        "q": "Is Goreme the only cave-hotel area?",
        "a": "No. Uchisar, Urgup, Ortahisar and Cavusin also have cave and stone accommodation."
      },
      {
        "q": "Can I book hotel pickup for departure?",
        "a": "Yes, with the pickup point confirmed for the property."
      },
    ],
    "related": [
      "goreme-airport-transfer",
      "cappadocia-airport-transfer",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Cappadocia Cave Hotel Airport Transfer",
    "twitterDescription": "Cave hotel airport pickup and drop-off in supported Cappadocia towns, with full accommodation names, practical access notes and confirmed pickup points."
  },
  {
    "slug": "istanbul-to-cappadocia",
    "title": "Istanbul to Cappadocia Flights & Airport Shuttle Guide",
    "description": "Istanbul to Cappadocia: fly from IST/SAW to Kayseri ASR or Nevsehir NAV, then continue by pre-booked airport shuttle to central Cappadocia hotels.",
    "eyebrow": "Flight + transfer guide",
    "h1": "Istanbul to Cappadocia: Flight & Airport Transfer Guide",
    "lead": "For most visitors, the practical route is an Istanbul flight to Kayseri (ASR) or Nevsehir (NAV), followed by a pre-booked Cappadocia airport shuttle to the hotel.",
    "sections": [
      {
        "heading": "Fly rather than treating it as an airport road transfer",
        "paragraphs": [
          "This service does not operate a direct shared road shuttle from Istanbul to Cappadocia. Travelers normally fly from Istanbul Airport (IST) or Sabiha Gokcen (SAW) to ASR or NAV, then continue by airport shuttle."
        ]
      },
      {
        "heading": "Choose ASR or NAV from the full itinerary",
        "paragraphs": [
          "NAV is closer by road to many Cappadocia hotels; ASR can have a flight time or fare that makes the longer road transfer worthwhile. Shared shuttle is {{PRICE:nevsehir:shuttle}} per person one way from NAV and {{PRICE:kayseri:shuttle}} per person one way from ASR, so compare both the flight and current transfer fare."
        ]
      },
      {
        "heading": "After landing in Cappadocia",
        "paragraphs": [
          "Collect baggage, follow the WhatsApp-confirmed meeting instructions and use the passenger reservation name for the airport meeting. The booking needs the correct flight number, hotel, passenger names."
        ]
      },
      {
        "heading": "Hotel drop-off areas",
        "paragraphs": [
          "Shared service covers Goreme, Urgup, Uchisar, Avanos, Cavusin and Ortahisar. "
        ]
      },
      {
        "heading": "Build the transfer around the flight, not only the Istanbul airport",
        "paragraphs": [
          "Istanbul has two major airports, IST and SAW, while the Cappadocia end normally uses ASR or NAV. The important transfer information is the flight that actually lands in Kayseri or Nevsehir. Enter its flight number so arrival coordination is tied to the correct landing."
        ]
      },
      {
        "heading": "Leave room for baggage claim before meeting the shuttle",
        "paragraphs": [
          "The airport shuttle does not start at the aircraft door. After landing, complete baggage claim and continue to the meeting point using the instructions confirmed on WhatsApp. This is particularly important for travelers connecting through Istanbul who may be tired or unfamiliar with the final airport."
        ]
      },
      {
        "heading": "Return to Istanbul follows the hotel-to-airport flow",
        "paragraphs": [
          "For the journey home, the Cappadocia shuttle collects from the confirmed hotel area and drives to ASR or NAV for the domestic flight back to Istanbul. Use the [[Cappadocia to Istanbul guide|cappadocia-to-istanbul]] and match the hotel pickup to the departure airport and actual hotel town."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a direct shuttle from Istanbul to Cappadocia?",
        "a": "Not as this shared airport service. Fly to ASR or NAV and use the airport shuttle from there."
      },
      {
        "q": "Which Istanbul airports fly to Cappadocia?",
        "a": "Travelers commonly use IST or SAW for flights to Kayseri or Nevsehir; check the current airline schedule for your dates."
      },
      {
        "q": "Which Cappadocia airport should I choose?",
        "a": "NAV is closer by road; ASR can still be better if the flight schedule is more convenient."
      },
      {
        "q": "How much is the shuttle after landing?",
        "a": "ASR is {{PRICE:kayseri:shuttle}} per person one way and NAV is {{PRICE:nevsehir:shuttle}} per person one way."
      },
      {
        "q": "Do I book the shuttle using my Istanbul flight number?",
        "a": "Use the flight number that lands at Kayseri or Nevsehir for the Cappadocia arrival."
      },
      {
        "q": "Can I book the return shuttle for my flight back to Istanbul?",
        "a": "Yes. Use the departure flight from ASR or NAV and the hotel-to-airport direction."
      },
      {
        "q": "Is baggage claim included in the published road time?",
        "a": "No. Road estimates begin after the airport process; baggage claim happens before the shuttle journey starts."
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
    "twitterTitle": "Istanbul to Cappadocia: Flight & Airport Transfer Guide",
    "twitterDescription": "Istanbul to Cappadocia: fly from IST/SAW to Kayseri ASR or Nevsehir NAV, then continue by pre-booked airport shuttle to central Cappadocia hotels."
  },
  {
    "slug": "cappadocia-to-istanbul",
    "title": "Cappadocia to Istanbul | Airport Shuttle & Flight Guide",
    "description": "Cappadocia to Istanbul travel guide: hotel shuttle to NAV or ASR, flight planning, Goreme road distance context and airport pickup timing.",
    "eyebrow": "Cappadocia → Istanbul",
    "h1": "Cappadocia to Istanbul: Hotel Shuttle & Flight Guide",
    "lead": "For most short-stay travelers, the practical return is a hotel pickup to Nevsehir (NAV) or Kayseri (ASR) followed by a flight to Istanbul. The shuttle covers the Cappadocia hotel-to-airport leg; the Istanbul segment is by air.",
    "sections": [
      {
        "heading": "The airport transfer is the first leg, not the whole Istanbul journey",
        "paragraphs": [
          "This service does **not** operate a shared road shuttle from Cappadocia all the way to Istanbul. Instead, book the Cappadocia hotel-to-airport leg, then use the airline ticket from NAV or ASR to Istanbul. That keeps a regional airport service separate from a much longer intercity journey."
        ]
      },
      {
        "heading": "Choose NAV or ASR from the outbound flight",
        "paragraphs": [
          "NAV is generally closer to Goreme, Uchisar and other central towns. ASR is farther but may have a flight time or fare that works better. The shared hotel-to-airport shuttle is **{{PRICE:nevsehir:shuttle}} per person one way to NAV** and **{{PRICE:kayseri:shuttle}} per person one way to ASR**, while private one-way prices per vehicle are NAV {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}} and ASR {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}} for Vito/Sprinter.",
          "If the departure airport is not chosen yet, compare [[Nearest Airport to Cappadocia|nearest-airport-to-cappadocia]] and [[Kayseri or Nevsehir Airport|kayseri-or-nevsehir-airport-for-cappadocia]] before booking the flight."
        ]
      },
      {
        "heading": "Cappadocia to Istanbul distance: road distance is not shuttle distance",
        "paragraphs": [
          "From Goreme to central Istanbul the road journey is roughly **725 km**, so it is a very different trip from the 35–80 km airport transfers within Cappadocia. The exact figure changes with the Istanbul endpoint and the Cappadocia town. For most visitors with limited time, flying from NAV or ASR is the practical way to separate the long intercity journey from the short hotel-to-airport transfer."
        ]
      },
      {
        "heading": "Hotel pickup before the Istanbul flight",
        "paragraphs": [
          "Enter the outbound flight number, complete accommodation name, passenger details and WhatsApp contact. The pickup time is confirmed from the actual flight and shared pickup order. Do not calculate the departure only from the direct road time because a shared run can include other hotel pickups before leaving Cappadocia. Use [[Cappadocia to Nevsehir Airport shuttle|cappadocia-to-nevsehir-airport-shuttle]] or [[Cappadocia to Kayseri Airport shuttle|cappadocia-to-kayseri-airport-shuttle]] according to the outbound airport, then match the pickup timing and meeting point to Goreme, Urgup, Uchisar, Avanos, Ortahisar or Cavusin where you are staying."
        ]
      },
      {
        "heading": "Departure-Day Pickup Timing Varies by Town",
        "paragraphs": [
          "Pickup timing can vary between Goreme, Urgup, Uchisar, Avanos, Ortahisar and Cavusin because road access and practical stopping points differ. Follow the confirmed pickup time and pickup point sent for your reservation rather than planning from the direct road time alone."
        ]
      },
      {
        "heading": "Flying back to IST or SAW",
        "paragraphs": [
          "Istanbul Airport (IST) and Sabiha Gokcen (SAW) are different airports. Follow the airport shown on the airline booking after the Cappadocia flight is selected. The Cappadocia shuttle booking itself is based on the airport you depart from in Cappadocia—NAV or ASR—not on whether the Istanbul arrival is IST or SAW."
        ]
      },
      {
        "heading": "Do not confuse Istanbul distance with airport pickup timing",
        "paragraphs": [
          "The long road distance to Istanbul is useful for deciding whether to fly or travel overland, but it should never be used to calculate the Cappadocia hotel pickup. The airport transfer ends at NAV or ASR, and its pickup is confirmed from the departure flight and the shared pickup plan."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a direct Cappadocia to Istanbul shuttle?",
        "a": "Not as this airport-shuttle service. The normal flow is hotel transfer to NAV or ASR and then a flight to Istanbul."
      },
      {
        "q": "How far is Cappadocia from Istanbul by road?",
        "a": "Goreme to central Istanbul is roughly 725 km by road; the exact distance changes with the start and end point."
      },
      {
        "q": "Which airport should I use to fly from Cappadocia to Istanbul?",
        "a": "Use the NAV or ASR flight that best fits your schedule; NAV is usually closer by road to central Cappadocia."
      },
      {
        "q": "How much is the hotel shuttle to the airport?",
        "a": "From supported hotel towns, the shuttle is {{PRICE:nevsehir:shuttle}} per person one way to NAV and {{PRICE:kayseri:shuttle}} per person one way to ASR."
      },
      {
        "q": "Can I book a private hotel transfer for the Istanbul flight?",
        "a": "Yes. Vito and Sprinter are available with airport-specific fixed prices."
      },
      {
        "q": "Can I leave from a different airport than I arrived at?",
        "a": "Yes, but each airport leg must be confirmed correctly because the route and private pricing are airport-specific."
      },
      {
        "q": "Should I use my Istanbul airport code in the Cappadocia shuttle form?",
        "a": "No. Select the Cappadocia departure airport—NAV or ASR—and enter the flight number leaving that airport."
      }
    ],
    "related": [
      "istanbul-to-cappadocia",
      "cappadocia-to-nevsehir-airport-shuttle",
      "nearest-airport-to-cappadocia",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "cappadocia-to-kayseri-airport-shuttle"
    ],
    "twitterTitle": "Cappadocia to Istanbul: Hotel Shuttle & Flight Guide",
    "twitterDescription": "Cappadocia to Istanbul travel guide: hotel shuttle to NAV or ASR, flight planning, Goreme road distance context and airport pickup timing."
  }
];

export const pages: SeoPage[] = resolvePriceTokensDeep(rawPages);

export const pageBySlug = new Map(pages.map((page) => [page.slug, page]));
export function prettySlug(slug:string){ const page=pageBySlug.get(slug); return page?.h1 || slug.split('-').map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' '); }
