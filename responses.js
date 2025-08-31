const responses = [
  {
    category: "Hilsen",
    keywords: ["hej", "hello", "hi"],
    answers: ["Hej med dig!", "Hello there!", "Hej! Hvordan går det?"],
  },
  {
    category: "Status",
    keywords: ["hvordan går det", "hvordan har du det"],
    answers: ["Jeg har det fint, tak!", "Det går godt med mig!"],
  },
  {
    category: "Farvel",
    keywords: ["farvel", "bye", "ses"],
    answers: ["Farvel!", "Vi ses!", "Tak for snakken!"],
  },
  {
    category: "Rejser",
    keywords: ["rejse", "ferie", "by", "land", "hotel", "strand", "fly"],
    answers: [
      "Rejser giver nye oplevelser! Hvor vil du helst hen?",
      "Strand eller storbyferie hvad er din favorit?",
      "Har du en drømmerejse du håber på at tage?",
      "At udforske nye steder er altid spændende!",
      "Rejser giver minder for livet. Har du et yndlingssted?",
    ],
  },
  {
    category: "Hjælp",
    keywords: ["hjælp", "help"],
    answers: [
      "Hilsen, Status, Farvel, Rejser, Dyr, Teknologi, Hjælp er kategorier som du kan spørge om."
    ],
  },
  {
    category: "Dyr",
    keywords: ["dyr", "hund", "kat", "fugl", "natur", "skov", "hav"],
    answers: [
      "Dyr gør livet hyggeligere! Har du selv et kæledyr?",
      "Jeg elsker at høre om dyr hunde eller katte?",
      "Naturen er fredelig. Kan du lide at gå ture i skoven?",
      "Havet gemmer på så mange hemmeligheder!",
      "At være tæt på naturen giver ro i sjælen.",
    ],
  },
  {
    category: "Teknologi",
    keywords: ["computer", "telefon", "app", "program", "teknologi", "spil"],
    answers: [
      "Teknologi ændrer verden hurtigt! Hvad bruger du mest?",
      "Spiller du nogen sjove spil for tiden?",
      "Jeg synes apps er smarte hvilken kan du ikke undvære?",
      "Hvilken teknologi gør dit liv lettere?",
      "Computere og spil det er altid et spændende emne!",
    ],
  },
];

export default responses;
