export type TimelineStep = {
  title: string;
  subtitle: string;
  desc: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type Procedure = {
  category: string;
  title: string;
  subtitle: string;
  timeline: TimelineStep[];
  dos: string[];
  donts: string[];
  faq: FaqItem[];
};

export const procedures: Record<string, Procedure> = {
  wybielanie: {
    category: "Higienizacja i Estetyka",
    title: "Wybielanie zębów",
    subtitle:
      "Ciesz się blaskiem! Pory w szkliwie są teraz otwarte, bardzo ważne jest przestrzeganie zaleceń.",
    timeline: [
      {
        title: "Dni 1-3",
        subtitle: "Ścisła Biała Dieta",
        desc: "Twoje szkliwo jest chłonne jak gąbka.",
      },
      {
        title: "Dni 4-14",
        subtitle: "Stabilizacja Koloru",
        desc: "Kolor się stabilizuje. Możliwa nadwrażliwość.",
      },
    ],
    dos: [
      "Biała Dieta (nabiał, ryż, ziemniaki)",
      "Pasta do nadwrażliwości (2x dziennie przez 14 dni)",
    ],
    donts: [
      "Picia kawy, wina i herbaty",
      "Palenia papierosów",
      "Jedzenia buraków, kurkumy, jagód",
    ],
    faq: [
      {
        q: "Odczuwam krótki ból przypominający prąd?",
        a: "To klasyczna nadwrażliwość po zabiegu. Minie w 24-48h.",
      },
    ],
  },
  plomba: {
    category: "Stomatologia Zachowawcza",
    title: "Plomba i Higienizacja",
    subtitle:
      "Szybki serwis za Tobą. Zęby są czyste i zabezpieczone.",
    timeline: [
      {
        title: "Dzień 1",
        subtitle: "Biała dieta",
        desc: "Dziąsła mogą być podrażnione. Obowiązuje 24h biała dieta.",
      },
      {
        title: "Dni 2-3",
        subtitle: "Wrażliwość",
        desc: "Możliwa wrażliwość na zimno lub słodkie.",
      },
    ],
    dos: ["Wymień szczoteczkę na nową", "Pij dużo czystej wody"],
    donts: [
      "Jedzenia przed ustąpieniem znieczulenia",
      "Picia kawy bezpośrednio po piaskowaniu",
    ],
    faq: [
      {
        q: "Dziąsła krwawią przy myciu?",
        a: "To normalne do 2 dni po usuwaniu kamienia.",
      },
    ],
  },
  kanalowe: {
    category: "Endodoncja",
    title: "Leczenie kanałowe",
    subtitle: "Ząb został uratowany! Znieczulenie niedługo minie.",
    timeline: [
      {
        title: "Dzień 1",
        subtitle: "Uwaga przy jedzeniu",
        desc: "Czekaj na ustąpienie znieczulenia.",
      },
      {
        title: "Dni 2-3",
        subtitle: "Tkliwość",
        desc: "Możliwa tkliwość przy nagryzaniu. To naturalny proces.",
      },
    ],
    dos: [
      "Lek przeciwbólowy w razie dyskomfortu",
      "Dokładna, delikatna higiena",
    ],
    donts: [
      "Zakaz jedzenia przed powrotem czucia",
      "Gryzienia twardych pokarmów leczonym zębem",
    ],
    faq: [
      {
        q: "Ból przy dotyku?",
        a: "Normalny objaw trwający kilka dni.",
      },
    ],
  },
  protetyka: {
    category: "Protetyka",
    title: "Odbudowa protetyczna",
    subtitle:
      "Twój wymarzony uśmiech jest już z Tobą. Zobacz, jak o niego dbać.",
    timeline: [
      {
        title: "Dzień 1",
        subtitle: "Adaptacja mózgu",
        desc: "Mózg musi przyzwyczaić się do nowych kształtów.",
      },
      {
        title: "Dni 2-3",
        subtitle: "Wrażliwość",
        desc: "Zaczerwienione dziąsła wokół nowej korony.",
      },
    ],
    dos: [
      "Miękka szczoteczka i nić dentystyczna",
      "Nakładka relaksacyjna na noc (jeśli zalecono)",
    ],
    donts: [
      "Otwierania opakowań zębami",
      "Obgryzania paznokci",
      "Odgryzania twardych jabłek w całości",
    ],
    faq: [
      {
        q: "Czy mogę pić kawę po bondingu?",
        a: "Można, ale wymaga higienizacji co 6 miesięcy, by zachować błysk.",
      },
    ],
  },
  ekstrakcja: {
    category: "Chirurgia",
    title: "Usunięcie zęba",
    subtitle: "Najtrudniejsze już za Tobą, teraz czas na regenerację.",
    timeline: [
      {
        title: "Dzień 1",
        subtitle: "Ochrona skrzepu",
        desc: "Trzymaj gazik przez 30 min. Zimne okłady.",
      },
      {
        title: "Dni 2-3",
        subtitle: "Zarządzanie opuchlizną",
        desc: "Czas największego dyskomfortu i opuchlizny.",
      },
    ],
    dos: ["Zimne okłady 20/20", "Głowa uniesiona wyżej podczas snu"],
    donts: [
      "Picia przez słomkę (ryzyko suchego zębodołu)!",
      "Palenia papierosów (min 48h)",
      "Gorących napojów i płukania ust",
    ],
    faq: [
      {
        q: "Sącząca się krew?",
        a: "Lekkie podbarwienie śliny to norma. Przy silnym krwawieniu zagryź sterylny gazik.",
      },
    ],
  },
  implanty: {
    category: "Implantologia",
    title: "Wszczepienie implantu",
    subtitle: "Twój nowy uśmiech właśnie zaczął się tworzyć.",
    timeline: [
      {
        title: "Dzień 1",
        subtitle: "Odpoczynek",
        desc: "Najważniejszy czas dla stabilizacji. Zimne okłady.",
      },
      {
        title: "Dni 2-4",
        subtitle: "Miękka dieta",
        desc: "Unikaj nachylania się i wysiłku.",
      },
      {
        title: "Dzień 10-14",
        subtitle: "Wizyta kontrolna",
        desc: "Zdjęcie szwów i profesjonalna ocena gojenia.",
      },
    ],
    dos: [
      "Antybiotyk ściśle wg harmonogramu",
      "Kichanie z otwartymi ustami",
    ],
    donts: [
      "Dotykania językiem okolicy implantu",
      "Odchylania wargi (ryzyko pęknięcia szwów)",
      "Sauny i basenu przez 2 tygodnie",
    ],
    faq: [
      {
        q: "Czy siniak jest normalny?",
        a: "Tak, zasinienie na twarzy to naturalna reakcja organizmu.",
      },
    ],
  },
};

// Category metadata for the home page cards
export const categoryMeta: Record<
  string,
  { icon: string; description: string }
> = {
  "Higienizacja i Estetyka": {
    icon: "auto_awesome",
    description: "Wybielanie i pielęgnacja estetyczna uśmiechu.",
  },
  "Stomatologia Zachowawcza": {
    icon: "healing",
    description: "Wypełnienia, plomby i leczenie zachowawcze.",
  },
  Endodoncja: {
    icon: "favorite",
    description: "Leczenie kanałowe i ratowanie zębów.",
  },
  Protetyka: {
    icon: "diamond",
    description: "Korony, mosty i odbudowa protetyczna.",
  },
  Chirurgia: {
    icon: "medical_services",
    description: "Ekstrakcje i zabiegi chirurgii stomatologicznej.",
  },
  Implantologia: {
    icon: "workspace_premium",
    description: "Implanty i trwałe uzupełnienia zębów.",
  },
};
