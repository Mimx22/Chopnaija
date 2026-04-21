// ============================================================
// Chop Naija — Static Location Data (Backend)
// ============================================================

export const federalUniversities = [
  { id: 1,  name: "University of Lagos",                        shortName: "UNILAG",     city: "Lagos",              type: "federal" },
  { id: 29, name: "Federal University of Petroleum Resources",  shortName: "FUPRE",      city: "Warri",              type: "federal" },
];

export const stateUniversities = [
  { id: 1,  name: "Lagos State University",                     shortName: "LASU",       city: "Lagos",              type: "state" },
  { id: 16, name: "Delta State University (Oleh Campus)",       shortName: "DELSU",      city: "Warri",              type: "state" },
];

export const polytechnics = [
  { id: 1,  name: "Yaba College of Technology",                 shortName: "YABATECH",          city: "Lagos",          type: "polytechnic" },
  { id: 7,  name: "Lagos State Polytechnic",                    shortName: "LASPOTECH",         city: "Lagos",          type: "polytechnic" },
  { id: 21, name: "Delta State Polytechnic Otefe-Oghara",       shortName: "DSPG",              city: "Warri",          type: "polytechnic" },
];

export const cities = [
  { id: 1,  name: "Lagos",              state: "Lagos"       },
  { id: 2,  name: "Warri",              state: "Delta"       },
];

// ============================================================
// Predefined areas per city — Using Official LGAs
// ============================================================
export const areasByCity: Record<string, string[]> = {
  Lagos: [
    "Agege", "Ajeromi-Ifelodun", "Alimosho", "Amuwo-Odofin", "Apapa", "Badagry",
    "Epe", "Eti-Osa (Ikoyi/VI/Lekki)", "Ibeju-Lekki", "Ifako-Ijaiye", "Ikeja", 
    "Ikorodu", "Kosofe", "Lagos Island", "Lagos Mainland (Yaba)", "Mushin", 
    "Ojo", "Oshodi-Isolo", "Shomolu", "Surulere",
  ],
  Warri: [
    "Warri South (Main Warri)", "Warri North", "Warri South-West", 
    "Uvwie (Effurun)", "Udu", "Okpe (Orerokpe)",
  ],
};
