export type AccentTheme = "amber" | "red" | "cyan" | "emerald";

export interface StudioPackage {
  id: string;
  name: string;
  tag: string;
  basePrice: number;
  duration: string;
  description: string;
  features: string[];
}

export interface StudioConfig {
  slug: string;
  name: string;
  shortName: string;
  ownerGreeting?: string;
  city: string;
  address: string;
  phoneDisplay: string;
  phoneClean: string;
  hours: string;
  rating: string;
  reviewsCount: number;
  accent: AccentTheme;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  mapsQuery: string;
  packages: StudioPackage[];
  reviews: {
    author: string;
    car: string;
    text: string;
  }[];
}

export const DEFAULT_PACKAGES: StudioPackage[] = [
  {
    id: "vip-wash",
    name: "Mycie Detailingowe & Dekontaminacja",
    tag: "Szybkie odświeżenie",
    basePrice: 220,
    duration: "ok. 2–3 godz.",
    description:
      "Bezpieczne mycie na dwa wiadra, usunięcie smoły i opiłków metalicznych, pędzelkowanie detali oraz quick detailer podbijający szklistość.",
    features: [
      "Aktywna piana o neutralnym pH",
      "Dekontaminacja lakieru i felg",
      "Odkurzanie i dressing plastików wewnątrz",
      "Hydrofobowy wosk syntetyczny (do 2 mies.)",
    ],
  },
  {
    id: "interior",
    name: "Detailing Wnętrza & Pranie Tapicerki",
    tag: "Efekt nowego środka",
    basePrice: 550,
    duration: "1 dzień roboczy",
    description:
      "Głębokie pranie ekstrakcyjne foteli i wykładzin lub czyszczenie i odżywienie skór, czyszczenie szczelin parą oraz neutralizacja zapachów.",
    features: [
      "Pranie tapicerki materiałowej lub czyszczenie skór",
      "Detailing nawiewów, przycisków i podsufitki",
      "Matowy dressing z filtrem UV na kokpit",
      "Mycie szyb od wewnątrz bez smug",
    ],
  },
  {
    id: "onestep",
    name: "Korekta Lakieru One-Step + Ochrona",
    tag: "Najczęściej wybierany",
    basePrice: 950,
    duration: "1–2 dni robocze",
    description:
      "Maszynowe usunięcie 60–75% drobnych zarysowań i zmatowień po myjniach automatycznych. Wydobycie głębokiego, lustrzanego połysku.",
    features: [
      "Pełna dekontaminacja i glinkowanie lakieru",
      "Jednoetapowa maszynowa korekta lakieru",
      "Odtłuszczenie IPA i aplikacja twardego wosku / powłoki rocznej",
      "Czyszczenie i zabezpieczenie opon oraz felg",
    ],
  },
  {
    id: "ceramic",
    name: "Powłoka Ceramiczna 3–5 Lat (Pakiet Premium)",
    tag: "Maksymalna ochrona",
    basePrice: 1850,
    duration: "2–3 dni robocze",
    description:
      "Wieloetapowe przygotowanie lakieru połączone z certyfikowaną powłoką ceramiczną. Efekt oblania szkłem, zrzut wody i łatwe mycie na lata.",
    features: [
      "Korekta lakieru przygotowująca pod ceramikę",
      "Powłoka ceramiczna 9H na lakier i reflektory",
      "Ekstremalna hydrofobowość i ochrona przed chemią/UV",
      "Pisemna karta gwarancyjna i instrukcja pielęgnacji",
    ],
  },
];

export const STUDIOS: Record<string, StudioConfig> = {
  zytnia: {
    slug: "zytnia",
    name: "Żytnia Car Wash & Detailing",
    shortName: "Żytnia Detailing",
    city: "Koszalin",
    address: "ul. Żytnia 20A, 75-818 Koszalin",
    phoneDisplay: "+48 880 300 811",
    phoneClean: "+48880300811",
    hours: "Pon–Pt: 08:00–18:00 • Sob: 09:00–15:00",
    rating: "4.9",
    reviewsCount: 84,
    accent: "amber",
    heroBadge: "Koszalin • Myjnia Ręczna & Studio Detailingu",
    heroTitle: "Lustrzany połysk i czystość, którą widać z daleka.",
    heroSubtitle:
      "Sprawdź cenę dla swojego auta w 30 sekund bez dzwonienia w ciemno. Profesjonalne mycie ręczne, pranie wnętrza, korekta lakieru i ceramika przy ul. Żytniej 20A.",
    mapsQuery: "Żytnia+20A+75-818+Koszalin",
    packages: DEFAULT_PACKAGES,
    reviews: [
      {
        author: "Marek K.",
        car: "BMW Serii 5 Touring",
        text: "Świetne podejście do auta. Po korekcie One-Step i praniu środka samochód wygląda lepiej niż w dniu zakupu. Wszystko na czas.",
      },
      {
        author: "Karolina W.",
        car: "Audi Q5",
        text: "Jasna wycena przed oddaniem auta, tapicerka po dzieciach doprana idealnie, zero zapachu wilgoci. Najlepsza myjnia i detailing w Koszalinie.",
      },
      {
        author: "Paweł D.",
        car: "Mercedes C-Klasa",
        text: "Położona ceramika robi niesamowitą robotę w deszczu — brud schodzi na bezdotyku samą wodą. Polecam ekipę z Żytniej!",
      },
    ],
  },
  "lift-car": {
    slug: "lift-car",
    name: "LIFT-CAR Auto Detailing",
    shortName: "LIFT-CAR",
    ownerGreeting: "Studio Tomasza Michalskiego",
    city: "Słupsk",
    address: "ul. Kaszubska 67, 76-200 Słupsk",
    phoneDisplay: "+48 663 512 600",
    phoneClean: "+48663512600",
    hours: "Pon–Pt: 08:30–18:00 • Sob: po umówieniu",
    rating: "5.0",
    reviewsCount: 62,
    accent: "red",
    heroBadge: "Słupsk • Profesjonalna Renowacja i Ochrona Pojazdów",
    heroTitle: "Przywracamy salonowy wygląd Twojego samochodu.",
    heroSubtitle:
      "Autorskie studio detailingu przy ul. Kaszubskiej 67 w Słupsku. Wybierz gabaryt auta poniżej, poznaj orientacyjny koszt w pół minuty i zarezerwuj dogodny termin.",
    mapsQuery: "ul.+Kaszubska+67+76-200+Słupsk",
    packages: DEFAULT_PACKAGES,
    reviews: [
      {
        author: "Kamil S.",
        car: "Porsche Macan",
        text: "Pełen profesjonalizm u Pana Tomasza. Lakier po korekcie i zabezpieczeniu wygląda jak lustro, każdy detal dopieszczony w 100%.",
      },
      {
        author: "Tomasz R.",
        car: "Volvo XC60",
        text: "Skóry wyczyszczone i zaimpregnowane na matowo jak w nowym aucie z salonu. Świetny kontakt i uczciwe doradztwo bez naciągania.",
      },
      {
        author: "Michał B.",
        car: "Volkswagen Arteon",
        text: "Oddałem auto całe w rysach po myjniach szczotkowych. Efekt po odbiorze przeszedł moje oczekiwania — zdecydowanie polecam LIFT-CAR w Słupsku.",
      },
    ],
  },
};
