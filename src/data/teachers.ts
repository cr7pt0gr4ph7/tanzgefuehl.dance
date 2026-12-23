export interface Teacher {
  /** Used as the anchor of the teacher's section on the team page. */
  id: string;
  imageUrl: string;
  name: {
    givenName: string;
    familyName: string;
  };
  contact: {
    email: string;
  };
  about: {
    location: string;
    dances: readonly string[];
    specialities: readonly string[];
    text: string;
  };
}

export const teachers: readonly Teacher[] = [
  {
    id: "lukas-waslowski",
    imageUrl: "/assets/img/Profile-LukasWaslowski-Square-Full.jpg",
    name: { givenName: "Lukas", familyName: "Waslowski" },
    contact: { email: "wuppertal@tanzgefuehl.dance" },
    about: {
      location: "Wuppertal",
      dances: ["Standard/Latein", "Discofox", "Salsa", "Bachata", "Kizomba", "West Coast Swing"],
      specialities: ["West Coast Swing", "Hochzeitstanz"],
      text: `
        Seit er in seiner Jugend den Paartanz für sich entdeckte, ist er dafür Feuer und Flamme und mit ansteckender Begeisterung dabei.
        Seine größte Leidenschaft gilt den „Social Dances” und Ihrer Community, allen voran dem West Coast Swing.
      `,
    },
  },
  {
    id: "klara-epperlein",
    imageUrl: "/assets/img/Profile-KlaraEpperlein-Original-Full.jpg",
    name: { givenName: "Klara", familyName: "Epperlein" },
    contact: { email: "aachen@tanzgefuehl.dance" },
    about: {
      location: "Aachen",
      dances: [
        "Standard/Latein",
        "Discofox",
        "Salsa",
        "Bachata",
        "West Coast Swing",
        "Rock'n'Roll",
        "Boogie Woogie",
        "Tango Argentino",
      ],
      specialities: ["West Coast Swing"],
      text: `
        Mit vielen Jahren Lehrerfahrung und immer noch ungebrochener Begeisterung ist sie eine Konstante,
        die aus der Aachener Tanzszene nicht mehr wegzudenken ist.
        Nach ihrer Tanzlehrerausbildung war sie schon unter anderem schon auf den Schiffen der AIDA-Flotte unterwegs,
        um als DJane und Tanzlehrerin den Gästen dort die Freude an der Bewegung zur Musik näherzubringen.
      `,
    },
  },
];
