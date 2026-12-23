import { OrganismeInfo, FormationInfo, StagiaireInfo } from "@/types/qualiopi";
import { estJourFormation, estFormationHebdo } from "./joursFeries";

export const SAMPLE_ORGANISME: OrganismeInfo = {
  nom: "FormaPro Excellence",
  siret: "892 456 789 00015",
  adresse: "25 avenue de la Formation Professionnelle",
  codePostal: "75008",
  ville: "Paris",
  telephone: "01 42 68 93 14",
  email: "contact@formapro-excellence.fr",
  siteWeb: "",
  nda: "11 75 123456 75",
  dirigeant: "Jean-Marc Beaumont",
  responsablePedagogique: "Dr. Catherine Moreau",
  referentHandicap: "Isabelle Fontaine",
  referentQualite: "Laurent Vasseur",
  poleAdministratif: "Marie Lecomte",
  relationEntreprises: "",
  referentMobilite: "",
  domainesFormation: "Bureautique, Langues, Management, Digital, Esthétique, Informatique",
  typesActions: ["actions-formation", "bilans-competences"],
  certifications: "Qualiopi, RS, RNCP",
  outilsUtilises: "Moodle LMS, Zoom, Google Workspace, Digiforma",
  version: "1",
  dateMaj: new Date().toISOString().slice(0, 10),
};

export const SAMPLE_STAGIAIRES: StagiaireInfo[] = [
  { civilite: "M.", nom: "Dupont", prenom: "Martin", email: "martin.dupont@techsolutions.fr", telephone: "06 12 34 56 78", entreprise: "Tech Solutions SAS", poste: "Comptable", dateNaissance: "1990-03-15" },
  { civilite: "Mme", nom: "Bernard", prenom: "Sophie", email: "sophie.bernard@innovcorp.fr", telephone: "06 23 45 67 89", entreprise: "Innov'Corp", poste: "Assistante RH", dateNaissance: "1985-07-22" },
  { civilite: "M.", nom: "Moreau", prenom: "Lucas", email: "lucas.moreau@greentech.fr", telephone: "06 34 56 78 90", entreprise: "GreenTech SA", poste: "Chef de projet", dateNaissance: "1992-11-08" },
  { civilite: "Mme", nom: "Lefebvre", prenom: "Emma", email: "emma.lefebvre@mediasphere.fr", telephone: "06 45 67 89 01", entreprise: "MediaSphère", poste: "Chargée de communication", dateNaissance: "1988-05-30" },
  { civilite: "M.", nom: "Roux", prenom: "Hugo", email: "hugo.roux@buildpro.fr", telephone: "06 56 78 90 12", entreprise: "BuildPro", poste: "Technicien", dateNaissance: "1995-01-17" },
  { civilite: "Mme", nom: "Fournier", prenom: "Léa", email: "lea.fournier@santeplus.fr", telephone: "06 67 89 01 23", entreprise: "Santé Plus", poste: "Infirmière coordinatrice", dateNaissance: "1991-09-25" },
  { civilite: "M.", nom: "Girard", prenom: "Antoine", email: "antoine.girard@logifrance.fr", telephone: "06 78 90 12 34", entreprise: "LogiFrance", poste: "Responsable logistique", dateNaissance: "1987-12-03" },
  { civilite: "Mme", nom: "Durand", prenom: "Camille", email: "camille.durand@eduservices.fr", telephone: "06 89 01 23 45", entreprise: "EduServices", poste: "Formatrice junior", dateNaissance: "1993-06-14" },
  { civilite: "M.", nom: "Mercier", prenom: "Thomas", email: "thomas.mercier@financegroup.fr", telephone: "06 90 12 34 56", entreprise: "Finance Group", poste: "Analyste financier", dateNaissance: "1989-08-19" },
  { civilite: "Mme", nom: "Lambert", prenom: "Julie", email: "julie.lambert@artisanat.fr", telephone: "06 01 23 45 67", entreprise: "Artisanat & Co", poste: "Gérante", dateNaissance: "1994-02-28" },
  { civilite: "M.", nom: "Petit", prenom: "Karim", email: "karim.petit@translog.fr", telephone: "06 11 22 33 44", entreprise: "TransLog Express", poste: "Agent logistique", dateNaissance: "1996-04-10" },
  { civilite: "Mme", nom: "Haddad", prenom: "Leïla", email: "leila.haddad@beautyspa.fr", telephone: "06 55 66 77 88", entreprise: "Beauty Spa Paris", poste: "Esthéticienne", dateNaissance: "1991-11-02" },
];

export const STAGIAIRES_BAC_PRO_LOGISTIQUE: StagiaireInfo[] = [
  { civilite: "Mme", nom: "FELTZ", prenom: "Lili", email: "f.lili94@yahoo.fr", telephone: "07 77 95 44 36", entreprise: "AFRICA TRADE COMMODITIES", poste: "", dateNaissance: "2000-05-03", adresse: "9 RUE DU 11 NOVEMBRE", codePostal: "94460", commune: "94460", dateDebutFormation: "2025-09-01", dateFinFormation: "2026-05-15" },
  { civilite: "Mme", nom: "CETINKAYA", prenom: "Zeyno", email: "cetinkaya.zeyno93@gmail.com", telephone: "07 80 18 70 46", entreprise: "AMS TRADERS", poste: "", dateNaissance: "2000-06-08", adresse: "21 AVENUE DES VIOLETTES", codePostal: "93270", commune: "SEVRAN", dateDebutFormation: "2025-09-01", dateFinFormation: "2026-05-15" },
  { civilite: "Mme", nom: "LTAILLEUR", prenom: "Sarah", email: "letailleur.sarah9@icloud.com", telephone: "07 65 34 28 12", entreprise: "LA FEE TAHIRA", poste: "", dateNaissance: "2000-04-20", adresse: "4 RUE VOLTAIRE", codePostal: "92300", commune: "LEVALLOIS PERRET", dateDebutFormation: "2025-09-01", dateFinFormation: "2026-05-15" },
  { civilite: "M.", nom: "MATTON", prenom: "Damien", email: "matton94damien@outlook.com", telephone: "07 98 45 93 12", entreprise: "PARTHENOPE DISTRIBUTION", poste: "", dateNaissance: "2001-11-17", adresse: "5 ALLES DES CAMELIAS", codePostal: "94700", commune: "MAISONS-ALFORT", dateDebutFormation: "2025-09-01", dateFinFormation: "2026-05-15" },
  { civilite: "M.", nom: "HAMELET", prenom: "Kevin", email: "hamelet.kevin94@gmail.com", telephone: "06 33 06 50 24", entreprise: "POP TRANSFERT", poste: "", dateNaissance: "2001-05-11", adresse: "3 PLACE AUGUSTE DELAUNE", codePostal: "94800", commune: "VILLEJUIF", dateDebutFormation: "2025-03-04", dateFinFormation: "2025-09-15" },
  { civilite: "M.", nom: "EYBRALY", prenom: "Samuel", email: "sam.eybraly@gmail.com", telephone: "06 53 45 67 56", entreprise: "POP TRANSFERT", poste: "", dateNaissance: "2001-06-29", adresse: "11 RUE DE LA REPUBLIQUE", codePostal: "93200", commune: "SAINT-DENIS", dateDebutFormation: "2025-03-10", dateFinFormation: "2025-09-22" },
  { civilite: "Mme", nom: "POTIER", prenom: "Emmanuelle", email: "manu.potier31@hotmail.com", telephone: "06 78 98 56 34", entreprise: "POP TRANSFERT", poste: "", dateNaissance: "2000-01-11", adresse: "24 RUE DES PARADOUX", codePostal: "31000", commune: "ESQUIROL", dateDebutFormation: "2025-04-11", dateFinFormation: "2025-12-11" },
  { civilite: "Mme", nom: "JOSSE", prenom: "Valentine", email: "v.josse95@icloud.com", telephone: "07 65 34 65 80", entreprise: "TROPIDO", poste: "", dateNaissance: "2000-05-14", adresse: "3 BD GABRIEL PÉRI", codePostal: "95110", commune: "SANNOIS", dateDebutFormation: "2025-09-01", dateFinFormation: "2026-05-15" },
  { civilite: "Mme", nom: "LAUNAY", prenom: "Juliette", email: "juju9lau@gmail.com", telephone: "07 23 89 24 10", entreprise: "TROPIDO", poste: "", dateNaissance: "2000-12-28", adresse: "1 RUE D'ORMESSON", codePostal: "93800", commune: "EPINAY-SUR-SEINE", dateDebutFormation: "2025-09-01", dateFinFormation: "2026-05-15" },
];

// ═══════════════════════════════════════════════════════════════════════════
// HAYB FORMATIONS – Organisme + 10 stagiaires TP GOTRM
// Source : https://www.pappers.fr/entreprise/hayb-formations-935061358
// ═══════════════════════════════════════════════════════════════════════════
export const HAYB_FORMATIONS_ORG: OrganismeInfo = {
  nom: "HAYB FORMATIONS",
  siret: "935 061 358 00013",
  adresse: "32 RUE DE PARIS",
  codePostal: "92100",
  ville: "BOULOGNE-BILLANCOURT",
  telephone: "",
  email: "",
  siteWeb: "",
  nda: "",
  dirigeant: "Benbida Yaniss",
  responsablePedagogique: "",
  referentHandicap: "",
  referentQualite: "",
  poleAdministratif: "Benbida Yaniss",
  relationEntreprises: "",
  referentMobilite: "",
  domainesFormation: "Transport routier de marchandises – Préparation au TP-01329 Gestionnaire des Opérations de Transport Routier de Marchandises",
  typesActions: ["actions-formation"],
  certifications: "TP-01329 (RNCP40990) – Organisme certifié Qualiopi (spécialité Formations générales)",
  outilsUtilises: "Word, Excel, plateformes pédagogiques transport, simulateurs TMS",
  version: "1",
  dateMaj: "2026-08-27",
};

export const STAGIAIRES_HAYB_GOTRM: StagiaireInfo[] = [
  { civilite: "M.", nom: "DEBOUBA", prenom: "Mongi", email: "mongi.debouba@gmail.com", telephone: "06 82 65 25 82", entreprise: "", poste: "", dateNaissance: "", adresse: "4 allée des Framboisiers", codePostal: "91160", commune: "LA VILLE DU BOIS", dateDebutFormation: "2025-01-13", dateFinFormation: "2025-01-17", tarifFormation: "1500" },
  { civilite: "M.", nom: "DABOUBA", prenom: "Khaled", email: "daboubakhaled@hotmail.com", telephone: "06 68 63 70 05", entreprise: "", poste: "", dateNaissance: "", adresse: "45 RUE LUCIEN SAMPAIX", codePostal: "92320", commune: "CHATILLON", dateDebutFormation: "2025-04-07", dateFinFormation: "2025-04-11", tarifFormation: "1500" },
  { civilite: "M.", nom: "RIAHI", prenom: "Ismahel", email: "ismahelr@gmail.com", telephone: "06 66 18 82 42", entreprise: "", poste: "", dateNaissance: "", adresse: "132 Boulevard Stalingrad", codePostal: "94200", commune: "IVRY-SUR-SEINE", dateDebutFormation: "2025-01-13", dateFinFormation: "2025-01-17", tarifFormation: "1500" },
  { civilite: "M.", nom: "TOUABET", prenom: "Samir", email: "tsb94@hotmail.fr", telephone: "06 67 47 60 60", entreprise: "", poste: "", dateNaissance: "", adresse: "L'insurrection Parisienne", codePostal: "94600", commune: "CHOISY-LE-ROI", dateDebutFormation: "2025-01-13", dateFinFormation: "2025-01-17", tarifFormation: "1500" },
  { civilite: "M.", nom: "BENMALEK", prenom: "El Houceine", email: "benmalek13500@gmail.com", telephone: "07 58 67 52 45", entreprise: "", poste: "", dateNaissance: "", adresse: "27 RUE PIERRE LOTI CHEZ MME ZIACH", codePostal: "95110", commune: "SANNOIS", dateDebutFormation: "2025-08-18", dateFinFormation: "2025-08-22", tarifFormation: "1500" },
  { civilite: "M.", nom: "GARY", prenom: "Yakouba", email: "gary-ykb@outlook.fr", telephone: "07 87 46 98 99", entreprise: "", poste: "", dateNaissance: "", adresse: "135 impasse du Lac, Station Plagne Centre", codePostal: "73210", commune: "MACOT-LA-PLAGNE", dateDebutFormation: "2025-03-10", dateFinFormation: "2025-03-14", tarifFormation: "1500" },
  { civilite: "M.", nom: "OGBI", prenom: "Merwane", email: "contact.psm91@gmail.com", telephone: "07 67 07 22 36", entreprise: "", poste: "", dateNaissance: "", adresse: "4 rue Jacob", codePostal: "91670", commune: "ANGERVILLE", dateDebutFormation: "2025-03-13", dateFinFormation: "2025-03-17", tarifFormation: "1500" },
  { civilite: "M.", nom: "DANURE", prenom: "Kirthichandra", email: "Danuke8@gmail.com", telephone: "06 76 22 46 07", entreprise: "", poste: "", dateNaissance: "", adresse: "18 domaine de la butte à la reine", codePostal: "91120", commune: "PALAISEAU", dateDebutFormation: "2025-03-10", dateFinFormation: "2025-03-14", tarifFormation: "1500" },
  { civilite: "M.", nom: "MHADJOU", prenom: "Ahmed", email: "geantgrand603@gmail.com", telephone: "07 53 33 85 49", entreprise: "", poste: "", dateNaissance: "", adresse: "48 AVENUE ALEXIS VARAGNE", codePostal: "95400", commune: "VILLIERS-LE-BEL", dateDebutFormation: "2025-09-22", dateFinFormation: "2025-09-26", tarifFormation: "1500" },
  { civilite: "M.", nom: "DIAGOURAGA", prenom: "Moussa", email: "moussadiagouragara93belr@gmail.com", telephone: "06 19 63 90 79", entreprise: "", poste: "", dateNaissance: "", adresse: "06 RUE ROSA PARKS", codePostal: "93100", commune: "MONTREUIL", dateDebutFormation: "2025-09-21", dateFinFormation: "2025-09-25", tarifFormation: "1500" },
];

// ───────────────────────────────────────────────────────────────────────────
// GOTRM – Session d'examen SEPTEMBRE (01 au 03) – 10 candidats
// Source : GOTRM_SESSION_SEPTEMBRE_STAGIAIRES.xlsx (TP-01329 / RNCP40990)
// Jurés : HAMMOUTI Mimoune / MAATOUG Amar
// ───────────────────────────────────────────────────────────────────────────
export const STAGIAIRES_GOTRM_SEPTEMBRE: StagiaireInfo[] = [
  { civilite: "M.", nom: "ATASOY", prenom: "Dilovan", email: "Dilovan_94@hotmail.fr", telephone: "06 78 98 49 52", entreprise: "", poste: "", dateNaissance: "1993-02-14", adresse: "4 Allée Louis Jouvet", codePostal: "94500", commune: "CHAMPIGNY-SUR-MARNE", numeroAction: "GOTRM-0926-01", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "M.", nom: "BOUZZAOUI", prenom: "Yassine", email: "yasstransport93@yahoo.com", telephone: "07 62 63 98 38", entreprise: "", poste: "", dateNaissance: "1990-06-05", adresse: "Le Blanc-Mesnil", codePostal: "93150", commune: "LE BLANC-MESNIL", numeroAction: "GOTRM-0926-02", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "M.", nom: "DAHOUM", prenom: "Anis", email: "adahoum93@gmail.com", telephone: "06 21 51 73 39", entreprise: "", poste: "", dateNaissance: "1997-08-22", adresse: "7 rue Louise Michel", codePostal: "93440", commune: "DUGNY", numeroAction: "GOTRM-0926-03", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "Mme", nom: "GIMENEZ", prenom: "Jessica", email: "joryjessica12@gmail.com", telephone: "06 15 88 27 41", entreprise: "", poste: "", dateNaissance: "1982-03-12", adresse: "5 rue des Lilas", codePostal: "91100", commune: "CORBEIL-ESSONNES", numeroAction: "GOTRM-0926-04", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "Mme", nom: "HACHMI", prenom: "Lina", email: "lina.hachmii@outlook.fr", telephone: "07 43 58 18 64", entreprise: "", poste: "", dateNaissance: "1997-08-17", adresse: "1 Allée la Boétie", codePostal: "93270", commune: "SEVRAN", numeroAction: "GOTRM-0926-05", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "M.", nom: "HOUARI", prenom: "Hicham", email: "hicham.houari@gmail.com", telephone: "06 52 09 71 19", entreprise: "", poste: "", dateNaissance: "1999-01-30", adresse: "Louvres", codePostal: "95390", commune: "LOUVRES", numeroAction: "GOTRM-0926-06", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "M.", nom: "KACIMI", prenom: "Lahcen", email: "lahcen17mai@gmail.com", telephone: "06 82 95 54 87", entreprise: "", poste: "", dateNaissance: "2001-05-17", adresse: "Vetraz-Monthoux", codePostal: "74100", commune: "VETRAZ-MONTHOUX", numeroAction: "GOTRM-0926-07", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "M.", nom: "LEMAITRE", prenom: "Alexandre", email: "lsrlogistic13@gmail.com", telephone: "06 63 05 82 86", entreprise: "", poste: "", dateNaissance: "1991-06-13", adresse: "Drancy", codePostal: "93700", commune: "DRANCY", numeroAction: "GOTRM-0926-08", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "M.", nom: "MANSEUR", prenom: "Mehdi", email: "mehdi.manseur@gmail.com", telephone: "06 62 98 51 99", entreprise: "", poste: "", dateNaissance: "1991-12-03", adresse: "3 traverse Beaulieu, Les Résidences de Bompard", codePostal: "13007", commune: "MARSEILLE", numeroAction: "GOTRM-0926-09", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },
  { civilite: "M.", nom: "SELHAOUI", prenom: "Ilyes", email: "ilyes.selhaoui@gmail.com", telephone: "07 49 20 90 67", entreprise: "", poste: "", dateNaissance: "1996-05-19", adresse: "Bobigny", codePostal: "93000", commune: "BOBIGNY", numeroAction: "GOTRM-0926-10", dateDebutFormation: "2026-09-01", dateFinFormation: "2026-09-03", tarifFormation: "1500" },

];


// ═══════════════════════════════════════════════════════════════════════════
// MAISON HSY BEAUTÉ – Organisme + 6 stagiaires Maquilleur Professionnel
// Session passée : 01 → 05 juin 2026 (5 jours consécutifs)
// ═══════════════════════════════════════════════════════════════════════════
export const MAISON_HSY_ORG: OrganismeInfo = {
  nom: "MAISON HSY BEAUTÉ",
  siret: "912 435 678 00019",
  adresse: "4 rue de la Ceriseraie",
  codePostal: "78860",
  ville: "SAINT-NOM-LA-BRETÈCHE",
  telephone: "06 24 58 91 07",
  email: "contact@maisonhsy.fr",
  siteWeb: "https://www.maisonhsy.fr",
  nda: "11 78 09876 78",
  dirigeant: "Hasnaa YEDDI",
  responsablePedagogique: "Hasnaa YEDDI",
  referentHandicap: "Hasnaa YEDDI",
  referentQualite: "Hasnaa YEDDI",
  poleAdministratif: "Hasnaa YEDDI",
  relationEntreprises: "",
  referentMobilite: "",
  domainesFormation: "Maquillage professionnel – Formation certifiante France Compétences (make-up artist, techniques du teint, contouring, strobing, préparation examen)",
  typesActions: ["actions-formation"],
  certifications: "Certification France Compétences – Éligible CPF",
  outilsUtilises: "Cabine professionnelle, miroirs lumière du jour 5500 K, kits pinceaux pro, palettes MAC / NARS / Charlotte Tilbury, moodboards, plateformes pédagogiques",
  version: "1",
  dateMaj: "2026-06-05",
};

export const STAGIAIRES_MAQUILLEUR_PRO: StagiaireInfo[] = [
  { civilite: "Mme", nom: "BENALI", prenom: "Yasmine", email: "yasmine.benali@institut-douceur.fr", telephone: "06 82 45 71 33", entreprise: "Institut Douceur & Éclat", poste: "Esthéticienne", dateNaissance: "1994-04-12", adresse: "23 rue Gambetta", codePostal: "92240", commune: "MALAKOFF", dateDebutFormation: "2026-06-01", dateFinFormation: "2026-06-05", tarifFormation: "2100" },
  { civilite: "Mme", nom: "MARTINEZ", prenom: "Léa", email: "lea.martinez.pro@gmail.com", telephone: "06 71 22 84 56", entreprise: "Bellezza & Co", poste: "Esthéticienne indépendante", dateNaissance: "1991-09-27", adresse: "43 rue Pierre Valette", codePostal: "92240", commune: "MALAKOFF", dateDebutFormation: "2026-06-01", dateFinFormation: "2026-06-05", tarifFormation: "2100" },
  { civilite: "Mme", nom: "DIALLO", prenom: "Aminata", email: "aminata.diallo@spa-luxor.fr", telephone: "07 65 39 82 44", entreprise: "Spa Luxor Paris 8", poste: "Prothésiste ongulaire & esthéticienne", dateNaissance: "1988-11-05", adresse: "17 boulevard Haussmann", codePostal: "75008", commune: "PARIS", dateDebutFormation: "2026-06-01", dateFinFormation: "2026-06-05", tarifFormation: "2100" },
  { civilite: "Mme", nom: "LEROY", prenom: "Camille", email: "camille.leroy78@outlook.fr", telephone: "06 45 78 91 22", entreprise: "Auto-entreprise Beauté Camille", poste: "Maquilleuse à domicile", dateNaissance: "1996-02-18", adresse: "8 place du Marché", codePostal: "78100", commune: "SAINT-GERMAIN-EN-LAYE", dateDebutFormation: "2026-06-01", dateFinFormation: "2026-06-05", tarifFormation: "2100" },
  { civilite: "Mme", nom: "NGUYEN", prenom: "Mai-Linh", email: "mailinh.nguyen@zen-beauty.fr", telephone: "07 82 14 66 09", entreprise: "Zen Beauty Institut", poste: "Esthéticienne senior", dateNaissance: "1989-07-30", adresse: "12 rue de la République", codePostal: "92100", commune: "BOULOGNE-BILLANCOURT", dateDebutFormation: "2026-06-01", dateFinFormation: "2026-06-05", tarifFormation: "2100" },
  { civilite: "Mme", nom: "SANTOS", prenom: "Priscilla", email: "priscilla.santos@bienetre-elite.fr", telephone: "06 55 24 87 61", entreprise: "Bien-Être Élite Spa", poste: "Esthéticienne & socio-esthéticienne", dateNaissance: "1992-12-08", adresse: "5 avenue du Général de Gaulle", codePostal: "94160", commune: "SAINT-MANDÉ", dateDebutFormation: "2026-06-01", dateFinFormation: "2026-06-05", tarifFormation: "2100" },
];


export interface FormateurInfo {
  nom: string;
  prenom: string;
  specialite: string;
  diplomes: string;
  experience: string;
  email: string;
}

export const SAMPLE_FORMATEURS: FormateurInfo[] = [
  { nom: "Martin", prenom: "Philippe", specialite: "Bureautique, Excel avancé", diplomes: "Master Informatique de Gestion – Université Paris-Dauphine", experience: "15 ans d'expérience en formation bureautique", email: "p.martin@formapro-excellence.fr" },
  { nom: "Dubois", prenom: "Catherine", specialite: "Anglais professionnel, TOEIC", diplomes: "Master TESOL – University of Cambridge", experience: "12 ans d'enseignement de l'anglais professionnel", email: "c.dubois@formapro-excellence.fr" },
  { nom: "Fontaine", prenom: "Marie", specialite: "Esthétique, Cosmétique", diplomes: "CAP/BEP Esthétique + DU Cosmétologie", experience: "18 ans dans le secteur esthétique", email: "m.fontaine@formapro-excellence.fr" },
  { nom: "Blanc", prenom: "Jean-Pierre", specialite: "Management, Leadership", diplomes: "MBA HEC Paris", experience: "20 ans de direction et formation en management", email: "jp.blanc@formapro-excellence.fr" },
  { nom: "Petit", prenom: "Alexandre", specialite: "Digital Marketing, Informatique", diplomes: "Master Marketing Digital – ESSEC", experience: "10 ans en stratégie digitale et formation", email: "a.petit@formapro-excellence.fr" },
  { nom: "Mendy", prenom: "Fideline", specialite: "Massage prénatal, Thérapies africaines, Bien-être", diplomes: "Spécialiste des thérapies africaines – École du Toucher Bien-naître", experience: "15 ans d'expérience en massages et techniques de bien-être prénatal", email: "f.mendy@naturoafricaine.com" },
];

import { FORMATION_PAIE } from "./paiePreset";
export { PAIE_ORG, STAGIAIRES_PAIE, FORMATION_PAIE, seedPaieAICaches } from "./paiePreset";
import { FORMATION_SECRETARIAT } from "./secretariatPreset";
export { SECRETARIAT_ORG, STAGIAIRES_SECRETARIAT, FORMATION_SECRETARIAT, seedSecretariatAICaches } from "./secretariatPreset";
export { seedGOTRMAICaches, GOTRM_MODULE_EXERCISES } from "./gotrmPreset";
import { FORMATION_SAMA } from "./samaPreset";
export { SAMA_ORG, STAGIAIRES_SAMA, FORMATION_SAMA, seedSAMAAICaches } from "./samaPreset";
import { FORMATION_ARH } from "./arhPreset";
export { ARH_ORG, STAGIAIRES_ARH, FORMATION_ARH, seedARHAICaches } from "./arhPreset";
import { FORMATION_IA_GENERATIVE } from "./iaGenerativePreset";
export { IA_GENERATIVE_ORG, STAGIAIRES_IA_GENERATIVE, FORMATION_IA_GENERATIVE, seedIAGenerativeAICaches } from "./iaGenerativePreset";
import { FORMATION_VITRAGE } from "./vitragePreset";
export { VITRAGE_ORG, STAGIAIRES_VITRAGE, FORMATION_VITRAGE, seedVitrageAICaches } from "./vitragePreset";
import { FORMATION_ONGULAIRE } from "./ongulairePreset";
export { FORMATION_ONGULAIRE, seedOngulaireAICaches } from "./ongulairePreset";
import { FORMATION_RPMS } from "./rpmsPreset";
export { FORMATION_RPMS, seedRPMSAICaches } from "./rpmsPreset";
import { FORMATION_WM14 } from "./webmarketing14hPreset";
export { FORMATION_WM14, seedWM14AICaches } from "./webmarketing14hPreset";
import { FORMATION_TVTE } from "./ventesEnergie35hPreset";
export { FORMATION_TVTE, seedTVTEAICaches } from "./ventesEnergie35hPreset";
import { FORMATION_IAP21 } from "./iaPro21hPreset";
export { FORMATION_IAP21, seedIAP21AICaches } from "./iaPro21hPreset";
import { FORMATION_EXC21 } from "./excelPerf21hPreset";
export { FORMATION_EXC21, seedEXC21AICaches } from "./excelPerf21hPreset";
import { FORMATION_NTCB2 } from "./ntcBloc2Preset";
export { FORMATION_NTCB2, seedNTCB2AICaches } from "./ntcBloc2Preset";
import { FORMATION_MSP21 } from "./msp21Preset";
export { FORMATION_MSP21, seedMSP21AICaches } from "./msp21Preset";
import { FORMATION_ARH41366 } from "./arh41366Preset";
export { FORMATION_ARH41366, seedARH41366AICaches } from "./arh41366Preset";
import { FORMATION_MDL40687 } from "./mdl40687Preset";
export { FORMATION_MDL40687, seedMDL40687AICaches } from "./mdl40687Preset";
import { FORMATION_CAPDEM37895 } from "./capDem37895Preset";
export { FORMATION_CAPDEM37895, seedCAPDEM37895AICaches } from "./capDem37895Preset";
import { FORMATION_GSC35 } from "./gererCentre35hPreset";
export { FORMATION_GSC35, seedGSC35AICaches } from "./gererCentre35hPreset";
import { FORMATION_ANG40 } from "./anglaisPro40hPreset";
export { FORMATION_ANG40, seedANG40AICaches } from "./anglaisPro40hPreset";
import { FORMATION_COH21 } from "./cohesionEquipe21hPreset";
import { FORMATION_GMA70 } from "./projecteursGrandMA70hPreset";
import { FORMATION_MSC70 } from "./machinerieScenique70hPreset";
export { FORMATION_COH21, seedCOH21AICaches } from "./cohesionEquipe21hPreset";
import { FORMATION_HYG14 } from "./hygieneAlimentaire14hPreset";
export { FORMATION_HYG14, seedHYG14AICaches } from "./hygieneAlimentaire14hPreset";
import { FORMATION_HSP7 } from "./hygieneSante7hPreset";
export { FORMATION_HSP7, seedHSP7AICaches } from "./hygieneSante7hPreset";
import { FORMATION_SST14 } from "./sst14hPreset";
export { FORMATION_SST14, seedSST14AICaches } from "./sst14hPreset";
import { FORMATION_VTC48 } from "./vtc48hPreset";
export { FORMATION_VTC48, seedVTC48AICaches } from "./vtc48hPreset";
import { FORMATION_ECO21 } from "./ecommerce21hPreset";
export { FORMATION_ECO21, seedECO21AICaches } from "./ecommerce21hPreset";
import { FORMATION_REC30 } from "./recrutement30hPreset";
export { FORMATION_REC30, seedREC30AICaches } from "./recrutement30hPreset";
import { FORMATION_CIL21 } from "./cils21hPreset";
export { FORMATION_CIL21, seedCIL21AICaches } from "./cils21hPreset";
import { FORMATION_CIL30 } from "./cils30hPreset";
export { FORMATION_CIL30, seedCIL30AICaches } from "./cils30hPreset";
import { FORMATION_CIL45 } from "./cils45hPreset";
export { FORMATION_CIL45, seedCIL45AICaches } from "./cils45hPreset";
import { FORMATION_IAE67 } from "./iaEntreprise67hPreset";
export { FORMATION_IAE67, seedIAE67AICaches } from "./iaEntreprise67hPreset";
export { FORMATION_GMA70, seedGMA70AICaches } from "./projecteursGrandMA70hPreset";
export { FORMATION_MSC70, seedMSC70AICaches } from "./machinerieScenique70hPreset";
import { FORMATION_DRI47, FORMATION_DRI21 } from "./droitInstitutions47hPreset";
export { FORMATION_DRI47, FORMATION_DRI21, seedDRI47AICaches } from "./droitInstitutions47hPreset";
import { FORMATION_FPA45 } from "./fpa45hPreset";
export { FORMATION_FPA45, seedFPA45AICaches } from "./fpa45hPreset";
import { FORMATION_LRB } from "./robertRS7013Preset";
export { FORMATION_LRB, seedLRBAICaches } from "./robertRS7013Preset";

import { FORMATION_LILATE_EN, FORMATION_LILATE_FLE, FORMATION_LILATE_EN_RS6118 } from "./lilateFormations";
export { FORMATION_LILATE_EN, FORMATION_LILATE_FLE, FORMATION_LILATE_EN_RS6118 } from "./lilateFormations";
import { FORMATION_TP_ETRM, FORMATION_TP_GCF, FORMATION_TP_GP, FORMATION_TP_CA, FORMATION_TP_SC } from "./tpFormations";
export { FORMATION_TP_ETRM, FORMATION_TP_GCF, FORMATION_TP_GP, FORMATION_TP_CA, FORMATION_TP_SC } from "./tpFormations";
import { FIPU_FORMATIONS } from "./fipuFormations";
export { FIPU_FORMATIONS } from "./fipuFormations";
import { VTEST_FORMATIONS, PBNC_FORMATIONS } from "./orientaFormations";
export { VTEST_FORMATIONS, PBNC_FORMATIONS } from "./orientaFormations";

export const SAMPLE_FORMATIONS: FormationInfo[] = [
  FORMATION_ONGULAIRE,
  FORMATION_VITRAGE,
  FORMATION_PAIE,
  FORMATION_SECRETARIAT,
  FORMATION_SAMA,
  FORMATION_ARH,
  FORMATION_IA_GENERATIVE,
  {
    intitule: "Maquilleur Professionnel – Formation certifiante (Maison HSY)",
    objectifs: "Se former aux métiers de maquilleur professionnel et obtenir une formation certifiante reconnue par France Compétences.\nÀ l'issue de la formation, la stagiaire sera capable de :\n- Accueillir la cliente et appliquer le protocole d'hygiène professionnel.\n- Identifier les types de peau, la morphologie du visage, la colorimétrie et les carnations.\n- Préparer la peau et corriger les imperfections avec les techniques adaptées.\n- Maîtriser l'application du fond de teint, du contouring et du strobing.\n- Structurer les sourcils (points d'or A-B-C), maquiller les yeux et la bouche selon la morphologie.\n- Réaliser une prestation de maquillage professionnel complet en 1h30.\n- Réussir l'examen de certification (QCM + mise en situation avec tirage au sort du look).",
    prerequis: "Travailler dans le domaine de l'esthétique et/ou du bien-être ; justifier d'une expérience professionnelle d'au moins 1 an dans le domaine de l'esthétique / bien-être.",
    duree: "35 heures (5 jours)",
    modalites: "présentiel",
    tarif: "2 100 € TTC (paiement en plusieurs fois disponible via Pay Beauty ; éligible CPF)",
    programme: "Jour 1 – Accueil client, protocole d'hygiène, identification des types de peaux et produits adaptés.\nJour 2 – Morphologie du faciès et diagnostic du maquillage adapté, technique de préparation de la peau, correction des imperfections.\nJour 3 – Technique d'application du fond de teint, technique du contouring, technique du strobing.\nJour 4 – Structure du sourcil (points d'or A-B-C), maquillage des yeux (nude, smoky, cut-crease, halo, winged liner), forme et contour de la bouche.\nJour 5 – Passage de l'examen : QCM 20 questions (20 min, vocabulaire, fonctionnalité des produits, colorimétrie, carnation) + mise en situation professionnelle 1h30 (prestation complète avec tirage au sort du look sur 3 : jour, soirée, mariée).",
    methodesEvaluation: "Test de positionnement en début de formation (10 QCM), 4 exercices pratiques quotidiens sur modèle vivant, test de positionnement en fin de formation (10 QCM), évaluation finale certificative : QCM 20 questions (20 min) + mise en situation professionnelle 1h30 (accueil, hygiène, choix produits, prestation complète, satisfaction cliente – look tiré au sort sur 3), attestation de fin de formation, questionnaire de satisfaction à chaud et à froid.",
    moyensPedagogiques: "Cabines professionnelles équipées (miroirs lumière du jour 5500 K, fauteuils hydrauliques), kits de pinceaux professionnels (12 pinceaux essentiels), palettes MAC / NARS / Charlotte Tilbury, modèles vivants pour la pratique quotidienne, moodboards, supports de cours numériques 30+ pages, démonstrations par la formatrice, mise en situation continue et débriefing personnalisé.",
    publicVise: "Esthéticiennes, socio-esthéticiennes, prothésistes ongulaires, professionnelles du bien-être justifiant d'au moins 1 an d'expérience, souhaitant se spécialiser en maquillage professionnel et obtenir une certification reconnue.",
    delaiAcces: "14 jours après validation de la préinscription et réception du dossier complet",
    dateDebut: "2026-06-01",
    dateFin: "2026-06-05",
    lieu: "Maison HSY, 4 rue de la Ceriseraie, 78860 Saint-Nom-la-Bretèche / Bellezza & Co – Espace coworking beauté, 43 rue Pierre Valette, 92240 Malakoff",
    nombreParticipants: "6",
    formateur: "Hasnaa YEDDI",
  },
  {
    intitule: "Initiation au Management",
    objectifs: "Développer les compétences essentielles du management opérationnel afin d'encadrer, motiver et organiser une équipe de travail dans un environnement professionnel.\nÀ l'issue de la formation, le stagiaire sera capable de :\n- Identifier son rôle et ses responsabilités managériales.\n- Adapter son style de management aux situations et aux profils de collaborateurs.\n- Fixer des objectifs clairs (SMART) et assurer leur suivi.\n- Communiquer efficacement et gérer les tensions et conflits au sein de son équipe.\n- Motiver et fédérer une équipe autour d'un projet commun.",
    prerequis: "Avoir une première expérience professionnelle, même courte, dans un contexte d'équipe. Être motivé à encadrer, coordonner ou animer une équipe.",
    duree: "21 heures (3 jours)",
    modalites: "présentiel",
    tarif: "1 320 € par participant",
    programme: "Module 1 : Comprendre le rôle du manager\n- Définition et finalités du management.\n- Les missions et responsabilités du manager.\n- Les différents styles de management (directif, persuasif, participatif, délégatif).\nModule 2 : Communiquer efficacement\n- Les fondamentaux de la communication interpersonnelle.\n- L'écoute active et la reformulation.\n- La gestion des conflits et des désaccords.\nModule 3 : Motiver et fédérer une équipe\n- Identifier les leviers de motivation individuels et collectifs.\n- Créer une dynamique d'équipe positive.\n- Encourager la coopération et l'engagement.\nModule 4 : Organiser et piloter l'activité\n- Fixer des objectifs SMART et suivre leur réalisation.\n- Déléguer efficacement.\n- Conduire une réunion ou un entretien individuel.\nModule 5 : Mise en pratique en entreprise\n- Études de cas réels tirés de l'environnement professionnel des stagiaires.\n- Élaboration d'un plan d'action individuel pour améliorer ses pratiques managériales.",
    methodesEvaluation: "Avant la formation : test de positionnement pour mesurer les connaissances initiales.\nPendant la formation : QCM, exercices et cas pratiques.\nEn fin de formation : test de positionnement final.\nAprès la formation : attestation de fin de formation délivrée à chaque stagiaire ayant suivi la totalité du parcours.",
    moyensPedagogiques: "Approche participative et interactive, études de cas réels et mises en situation professionnelle, ateliers collaboratifs et partages d'expériences. Supports de cours numériques et papier, fiches outils, vidéos et quiz d'auto-évaluation. Animation en salle équipée ou directement sur site professionnel.",
    publicVise: "Salariés appelés à encadrer une équipe, futurs managers, chefs d'équipe, responsables de service, entrepreneurs souhaitant structurer le management de leur entreprise.",
    delaiAcces: "14 jours minimum entre la demande d'inscription et l'entrée en formation",
    dateDebut: "2025-03-10",
    dateFin: "2025-03-12",
    lieu: "Secrétariat Académie – 28 rue de la Bretonnerie, 95300 Pontoise (formation réalisée directement dans l'entreprise)",
    nombreParticipants: "8",
    formateur: "Fatiha Cheniti",
  },
  {
    intitule: "Excel Professionnel – Niveau Avancé",
    objectifs: "Maîtriser les tableaux croisés dynamiques, les formules avancées (RECHERCHEV, INDEX/EQUIV, SI imbriqués), les macros VBA de base, et la création de tableaux de bord professionnels.",
    prerequis: "Connaissance de base d'Excel (niveau intermédiaire requis)",
    duree: "21 heures (3 jours)",
    modalites: "présentiel",
    tarif: "1 500 € HT par stagiaire",
    programme: "Jour 1 : Fonctions avancées (RECHERCHEV, INDEX/EQUIV, SI imbriqués, SOMMEPROD)\nJour 2 : Tableaux croisés dynamiques, graphiques avancés, mise en forme conditionnelle\nJour 3 : Introduction aux macros VBA, automatisation de tâches, tableaux de bord",
    methodesEvaluation: "QCM de positionnement en début de formation, exercices pratiques en continu, évaluation finale sur cas pratique, questionnaire de satisfaction",
    moyensPedagogiques: "Salle équipée de PC individuels, vidéoprojecteur, supports de cours numériques et papier, exercices sur fichiers Excel réels",
    publicVise: "Salariés, demandeurs d'emploi, indépendants souhaitant perfectionner leur maîtrise d'Excel",
    delaiAcces: "14 jours après inscription",
    dateDebut: "2024-01-15",
    dateFin: "2024-01-17",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle A1",
    nombreParticipants: "10",
    formateur: "Philippe Martin",
  },
  {
    intitule: "Anglais Professionnel – Préparation TOEIC",
    objectifs: "Développer les compétences en anglais professionnel : communication orale et écrite en contexte business, négociation internationale, animation de réunions, présentations professionnelles, rédaction de documents commerciaux, préparation intensive au TOEIC avec score visé ≥ 785.",
    prerequis: "Niveau B1 minimum (intermédiaire) – Test de positionnement réalisé avant l'entrée en formation",
    duree: "74 heures (11 jours)",
    modalites: "distanciel",
    tarif: "1 443 € HT par stagiaire",
    programme: "Jour 1 : Accueil, test de positionnement, objectifs individuels, révisions grammaticales fondamentales (temps, modaux, voix passive)\nJour 2 : Professional English Fundamentals – Greetings, introductions, téléphone professionnel, vocabulaire corporate\nJour 3 : Business Writing – Structure des emails professionnels, rapports, comptes rendus, registres de langue\nJour 4 : Business Writing avancé – False friends, collocations, rédaction de propositions commerciales\nJour 5 : Meetings & Presentations – Animer et participer à une réunion en anglais, expressions clés, prise de parole\nJour 6 : Presentations avancées – Structurer un pitch, slide design, gestion des Q&A, persuasion\nJour 7 : Negotiation & Persuasion – Techniques de négociation, softening language, méthode PEE\nJour 8 : Cross-Cultural Communication – Dimensions de Hofstede, management interculturel, étiquette internationale\nJour 9 : TOEIC Préparation Listening – Stratégies Listening, exercices chronométrés, pièges courants\nJour 10 : TOEIC Préparation Reading – Stratégies Reading, grammar points TOEIC, gestion du temps\nJour 11 : TOEIC blanc complet (2h), correction détaillée, bilan individuel, plan de progression, évaluation finale",
    methodesEvaluation: "Test de positionnement initial, mises en situation professionnelles (jeux de rôle), évaluations intermédiaires par module, TOEIC blanc chronométré, évaluation finale orale et écrite, grille d'acquisition des compétences",
    moyensPedagogiques: "Plateforme LMS avec classe virtuelle, casques audio, manuels Cambridge Business English, exercices TOEIC officiels (ETS), supports vidéo et audio authentiques, fiches méthodologiques, accès e-learning 24/7",
    publicVise: "Cadres, managers, commerciaux, chefs de projet et employés ayant besoin de l'anglais dans leur contexte professionnel international",
    delaiAcces: "14 jours après inscription",
    dateDebut: "2026-12-01",
    dateFin: "2026-12-15",
    lieu: "Formation à distance – Plateforme LMS + Classe virtuelle Zoom",
    nombreParticipants: "8",
    formateur: "Catherine Dubois",
  },
  {
    intitule: "CAP Esthétique – Cosmétique – Parfumerie",
    objectifs: "Préparer au diplôme CAP Esthétique Cosmétique Parfumerie : soins du visage, épilation, maquillage, manucure, vente conseil en parfumerie.",
    prerequis: "Niveau 3ème minimum, motivation pour le secteur",
    duree: "600 heures (sur 6 mois)",
    modalites: "présentiel",
    tarif: "4 500 € HT",
    programme: "Module 1 : Biologie cutanée et cosmétologie\nModule 2 : Techniques esthétiques (soins visage, corps)\nModule 3 : Maquillage professionnel\nModule 4 : Vente et conseil\nModule 5 : Stage pratique en entreprise",
    methodesEvaluation: "Contrôle continu, examens blancs, évaluation pratique sur modèle, épreuve écrite",
    moyensPedagogiques: "Plateaux techniques équipés, produits professionnels, cabines individuelles, mannequins",
    publicVise: "Personnes en reconversion, jeunes en insertion, salariés du secteur beauté",
    delaiAcces: "30 jours avant le début de la session",
    dateDebut: "2024-01-08",
    dateFin: "2024-06-28",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Espace Esthétique",
    nombreParticipants: "12",
    formateur: "Marie Fontaine",
  },
  {
    intitule: "Formation Bureautique – Pack Office Essentiel",
    objectifs: "Acquérir les bases de Word, Excel et PowerPoint pour une utilisation professionnelle quotidienne efficace.",
    prerequis: "Aucun prérequis spécifique",
    duree: "14 heures (2 jours)",
    modalites: "présentiel",
    tarif: "900 € HT par stagiaire",
    programme: "Jour 1 : Word (mise en forme, tableaux, publipostage) et Excel (formules de base, tableaux, graphiques)\nJour 2 : PowerPoint (créer des présentations, animations) et bonnes pratiques numériques",
    methodesEvaluation: "QCM avant/après, exercices pratiques, évaluation de satisfaction",
    moyensPedagogiques: "PC individuels avec Pack Office installé, vidéoprojecteur, supports imprimés",
    publicVise: "Tout public souhaitant maîtriser les outils bureautiques",
    delaiAcces: "7 jours après inscription",
    dateDebut: "2024-03-11",
    dateFin: "2024-03-12",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle A2",
    nombreParticipants: "10",
    formateur: "Philippe Martin",
  },
  {
    intitule: "Formation Management – Leadership et Gestion d'Équipe",
    objectifs: "Développer les compétences managériales : leadership situationnel, communication, gestion des conflits, motivation d'équipe, conduite du changement.",
    prerequis: "Expérience en poste de responsabilité souhaitée",
    duree: "28 heures (4 jours)",
    modalites: "mixte",
    tarif: "2 800 € HT par stagiaire",
    programme: "Jour 1 : Styles de management et leadership situationnel\nJour 2 : Communication managériale et feedback\nJour 3 : Gestion des conflits et négociation\nJour 4 : Motivation, délégation et conduite du changement",
    methodesEvaluation: "Autodiagnostic managérial, mises en situation filmées, études de cas, évaluation 360°",
    moyensPedagogiques: "Salle de formation, caméra vidéo, cas pratiques réels, outils d'autoévaluation",
    publicVise: "Managers, chefs de projet, responsables d'équipe",
    delaiAcces: "14 jours après inscription",
    dateDebut: "2024-02-19",
    dateFin: "2024-02-22",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle C1",
    nombreParticipants: "8",
    formateur: "Jean-Pierre Blanc",
  },
  {
    intitule: "Formation Digital Marketing – Stratégie et Outils",
    objectifs: "Maîtriser les fondamentaux du marketing digital : SEO/SEA, réseaux sociaux, content marketing, Google Analytics, email marketing, publicité en ligne.",
    prerequis: "Connaissances de base en informatique et navigation web",
    duree: "21 heures (3 jours)",
    modalites: "distanciel",
    tarif: "1 800 € HT par stagiaire",
    programme: "Jour 1 : SEO/SEA et Google Analytics\nJour 2 : Réseaux sociaux (stratégie, community management)\nJour 3 : Content marketing, email marketing, publicité en ligne",
    methodesEvaluation: "Quiz en ligne, projet digital personnel, évaluation finale sur cas pratique",
    moyensPedagogiques: "Plateforme Moodle, visioconférence Zoom, tutoriels vidéo, accès aux outils Google",
    publicVise: "Responsables marketing, entrepreneurs, chargés de communication",
    delaiAcces: "7 jours après inscription",
    dateDebut: "2024-03-18",
    dateFin: "2024-03-20",
    lieu: "Formation à distance – Plateforme Moodle + Zoom",
    nombreParticipants: "15",
    formateur: "Alexandre Petit",
  },
  {
    intitule: "Formation Informatique – Administration Systèmes et Réseaux",
    objectifs: "Acquérir les compétences en administration de systèmes Windows/Linux, gestion de réseaux, cybersécurité de base et virtualisation.",
    prerequis: "Connaissances de base en informatique, notions réseau souhaitées",
    duree: "35 heures (5 jours)",
    modalites: "distanciel",
    tarif: "2 500 € HT par stagiaire",
    programme: "Jour 1 : Administration Windows Server\nJour 2 : Administration Linux (Ubuntu/CentOS)\nJour 3 : Réseaux (TCP/IP, DNS, DHCP, VPN)\nJour 4 : Cybersécurité fondamentale\nJour 5 : Virtualisation et Cloud (VMware, Azure)",
    methodesEvaluation: "Labs pratiques en ligne, QCM par module, projet final d'infrastructure",
    moyensPedagogiques: "Environnements virtuels de labs, plateforme Moodle, machines virtuelles cloud, documentation technique",
    publicVise: "Techniciens IT, administrateurs systèmes juniors, personnes en reconversion IT",
    delaiAcces: "14 jours après inscription",
    dateDebut: "2024-04-08",
    dateFin: "2024-04-12",
    lieu: "Formation à distance – Plateforme Moodle + Labs virtuels",
    nombreParticipants: "10",
    formateur: "Alexandre Petit",
  },
  {
    intitule: "Communiquer en français dans les secteurs du social et du médico-social (niveau B1)",
    objectifs: "Développer les compétences de communication orale et écrite en français à un niveau B1 dans le contexte professionnel du social et du médico-social : accueil des usagers, rédaction de transmissions, participation aux réunions d'équipe, compréhension des protocoles.",
    prerequis: "Niveau A2 en français (élémentaire), être en poste ou en projet d'insertion dans le secteur social ou médico-social",
    duree: "70 heures (10 jours)",
    modalites: "présentiel",
    tarif: "3 500 € HT par stagiaire",
    programme: "Jour 1-2 : Communication orale professionnelle (accueil, écoute active, reformulation)\nJour 3-4 : Vocabulaire spécifique du secteur médico-social (soins, accompagnement, handicap)\nJour 5-6 : Rédaction professionnelle (transmissions, comptes rendus, cahier de liaison)\nJour 7-8 : Compréhension des documents institutionnels (protocoles, projets personnalisés, chartes)\nJour 9 : Participation aux réunions d'équipe et communication avec les familles\nJour 10 : Évaluation finale et bilan de compétences linguistiques",
    methodesEvaluation: "Test de positionnement initial, mises en situation professionnelles, évaluation continue, examen final écrit et oral de niveau B1",
    moyensPedagogiques: "Salle de formation équipée, supports authentiques du secteur médico-social, jeux de rôle, fiches méthodologiques, plateforme e-learning complémentaire",
    publicVise: "Professionnels du secteur social et médico-social (aides-soignants, AES, auxiliaires de vie, agents de service) dont le français n'est pas la langue maternelle",
    delaiAcces: "21 jours avant le début de la session",
    dateDebut: "2024-05-06",
    dateFin: "2024-05-21",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle D1",
    nombreParticipants: "10",
    formateur: "Catherine Dubois",
    codeRNCP: "RS6674",
  },
  {
    intitule: "Création de contenus rédactionnels et visuels par l'usage responsable de l'intelligence artificielle générative",
    objectifs: "Maîtriser les outils d'IA générative (ChatGPT, Midjourney, DALL-E, Canva IA) pour créer des contenus rédactionnels et visuels professionnels de qualité, dans le respect de l'éthique, du droit d'auteur et des bonnes pratiques RGPD.",
    prerequis: "Connaissance de base en informatique et navigation web, aucune compétence en programmation requise",
    duree: "28 heures (4 jours)",
    modalites: "mixte",
    tarif: "3 800 € HT par stagiaire",
    programme: "Jour 1 : Fondamentaux de l'IA générative (fonctionnement, limites, enjeux éthiques), introduction au prompt engineering\nJour 2 : Prompt engineering avancé pour la rédaction (articles, posts réseaux sociaux, newsletters, fiches produit) et création visuelle par IA (Midjourney, DALL-E, Canva IA)\nJour 3 : Retouche et adaptation des visuels, charte graphique, workflow intégré rédactionnel + visuel, cadre juridique (droit d'auteur, RGPD, AI Act, mentions obligatoires)\nJour 4 : Projet final : création d'une campagne de communication complète, soutenance et évaluation",
    methodesEvaluation: "QCM de positionnement initial, exercices pratiques par module, projet final évalué (campagne de communication), questionnaire de satisfaction",
    moyensPedagogiques: "Salle informatique équipée, accès aux outils IA (ChatGPT, Midjourney, Canva Pro), supports de cours numériques, tutoriels vidéo, guides de prompt engineering",
    publicVise: "Responsables communication, community managers, rédacteurs, marketeurs, entrepreneurs, formateurs souhaitant intégrer l'IA dans leur production de contenus",
    delaiAcces: "14 jours après inscription",
    dateDebut: "2024-06-03",
    dateFin: "2024-06-06",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle Numérique B3",
    nombreParticipants: "12",
    formateur: "Alexandre Petit",
    codeRNCP: "RS6776",
  },
  {
    intitule: "Gestion Administrative du Personnel & Obligations Légales",
    objectifs: "Assurer la gestion administrative du personnel de l'entrée à la sortie, appliquer les obligations légales liées au contrat de travail, mettre à jour et sécuriser les dossiers salariés, rédiger les documents RH obligatoires, respecter les procédures, délais et règles du Code du travail.",
    prerequis: "Aucun prérequis spécifique, une expérience en poste administratif est un plus",
    duree: "14 heures (2 jours)",
    modalites: "présentiel",
    tarif: "600 € TTC par participant",
    programme: "Jour 1 : Cadre juridique et documents RH obligatoires, formalités d'embauche (DPAE, registre du personnel, mutuelle), constitution et gestion du dossier salarié\nJour 2 : Gestion des absences, congés et arrêts maladie, rédaction des documents administratifs RH (avenants, certificats), conformité RGPD et archivage, obligations légales de fin de contrat",
    methodesEvaluation: "QCM de validation, mises en situation professionnelles, exercices pratiques sur cas réels",
    moyensPedagogiques: "Salle de formation équipée, supports de cours numériques et papier, modèles de documents RH, cas pratiques",
    publicVise: "Assistants RH, gestionnaires de paie, secrétaires administratifs, responsables de PME/TPE",
    delaiAcces: "7 jours après inscription",
    dateDebut: "2024-12-09",
    dateFin: "2024-12-10",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle A2",
    nombreParticipants: "10",
    formateur: "Philippe Martin",
  },
  {
    intitule: "Titre Professionnel Secrétaire Assistant(e) Médico-Administratif(ve) (TP SAMA)",
    objectifs: "Former des professionnels capables d'assurer la gestion administrative et l'accueil au sein de structures médicales ou médico-sociales, dans le respect des protocoles et de la confidentialité des informations.",
    prerequis: "Niveau 3 (CAP ou équivalent) ou expérience professionnelle dans le secteur administratif, médico-social ou hospitalier. Entretien individuel et test de positionnement.",
    duree: "400 heures",
    modalites: "mixte",
    tarif: "6 950 € – Contrat d'apprentissage",
    programme: "Module 1 : Gestion administrative des rendez-vous, admissions et dossiers médicaux\nModule 2 : Rédaction et mise en forme de documents professionnels\nModule 3 : Accueil et orientation des patients ou usagers\nModule 4 : Collaboration avec les professionnels de santé\nModule 5 : Communication écrite et orale adaptée au secteur médical",
    methodesEvaluation: "Quiz, cas pratiques et mises en situation professionnelles, travaux pratiques de rédaction et de gestion de dossiers, examen final : dossier professionnel, mise en situation, entretien avec jury",
    moyensPedagogiques: "Salle équipée (tableau, connexion internet), plateforme LMS avec classe virtuelle, supports pédagogiques numériques et imprimés, accompagnement individualisé (suivi en entreprise et tutorat pédagogique)",
    publicVise: "Personnes en reconversion, jeunes en insertion, salariés du secteur médico-social ou administratif",
    delaiAcces: "30 jours avant le début de la session",
    dateDebut: "2024-09-02",
    dateFin: "2025-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle D2",
    nombreParticipants: "15",
    formateur: "Catherine Dubois",
    codeRNCP: "RNCP36805",
  },
  {
    intitule: "Initiation Word",
    objectifs: "Identifier l'interface du logiciel Microsoft Word. Créer, enregistrer, ouvrir et modifier un document Word. Mettre en forme du texte et des paragraphes. Insérer des objets simples (images, tableaux, formes). Mettre en page un document en vue de son impression.",
    prerequis: "Savoir utiliser un ordinateur (clavier, souris, navigation simple). Aucun prérequis en bureautique n'est exigé. Formation accessible aux débutants.",
    duree: "14 heures (2 jours)",
    modalites: "présentiel",
    tarif: "700 € TTC",
    programme: "Jour 1 – Découverte et bases (7h) :\n09h00–09h30 : Accueil, présentation de la formation et des objectifs\n09h30–10h30 : Découverte de l'interface de Microsoft Word et test de positionnement\n10h30–11h30 : Création, ouverture et enregistrement d'un document\n11h30–13h00 : Saisie et modification de texte\n14h00–15h30 : Mise en forme du texte (police, taille, couleur, alignement)\n15h30–16h00 : Gestion des paragraphes et interlignes\n16h00–17h00 : Exercices pratiques guidés\n\nJour 2 – Mise en forme et documents professionnels (7h) :\n09h00–11h00 : Insertion d'images, tableaux et formes simples\n11h00–12h00 : Création de listes à puces et numérotées\n13h00–14h30 : Mise en page (marges, orientation, en-têtes, pieds de page)\n14h30–15h30 : Préparation d'un document pour l'impression et test de positionnement fin de formation\n15h30–16h30 : Évaluation finale et bilan de formation\n16h30–17h00 : Grille d'acquisition",
    methodesEvaluation: "Test de positionnement en début et fin de formation, cas pratiques et mises en situation professionnelle, évaluation finale, grille d'acquisition des compétences",
    moyensPedagogiques: "Ordinateur individuel par stagiaire, logiciel Microsoft Word (version récente), vidéoprojecteur ou écran de projection, supports pédagogiques numériques, exercices pratiques fournis par le formateur, connexion Internet, support de stockage (clé USB ou espace cloud), assistance pédagogique continue",
    publicVise: "Débutants en bureautique, salariés, demandeurs d'emploi, indépendants, toute personne souhaitant acquérir les bases de Word",
    delaiAcces: "14 jours après validation de la préinscription et réception du dossier complet",
    dateDebut: "2025-09-16",
    dateFin: "2025-09-17",
    lieu: "9 rue Hélène Boucher, 91550 Paray-Vieille-Poste",
    nombreParticipants: "8",
    formateur: "Philippe Martin",
  },
  {
    intitule: "Titre Professionnel Négociateur Technico-Commercial (TP NTC)",
    objectifs: "Former les apprenants aux techniques de prospection commerciale multicanale, de négociation technico-commerciale et de fidélisation client. Maîtriser l'élaboration d'une stratégie commerciale, la gestion d'un portefeuille clients et l'utilisation d'outils CRM. Préparer aux deux blocs de compétences du titre professionnel NTC (RNCP39063, niveau 5).",
    prerequis: "Niveau Bac ou équivalent. Appétence pour les métiers commerciaux. Maîtrise des outils bureautiques de base. Permis B souhaité.",
    duree: "420 heures (60 jours)",
    modalites: "presentiel",
    tarif: "6 300 € HT par apprenti",
    programme: "Bloc 1 – Élaborer une stratégie de prospection et la mettre en œuvre (210h) :\nModule 1 (35h) : Veille commerciale et analyse de marché – Étude sectorielle, benchmark concurrentiel, outils de veille (Google Alerts, LinkedIn Sales Navigator)\nModule 2 (35h) : Stratégie de prospection multicanale – Plan de prospection, ciblage, approche téléphonique, emailing, social selling\nModule 3 (35h) : Techniques de prise de rendez-vous et de découverte client – Méthodes SPIN, SONCAS, écoute active\nModule 4 (35h) : Outils numériques et CRM – Paramétrage CRM, gestion pipeline, tableaux de bord commerciaux, reporting\nModule 5 (35h) : Communication commerciale – Argumentaire, pitch, présentation de solutions technico-commerciales\nModule 6 (35h) : Droit commercial et environnement réglementaire – CGV, contrats, RGPD, RSE\nBloc 2 – Négocier et réaliser une vente technico-commerciale et la fidélisation (210h) :\nModule 7 (35h) : Analyse des besoins et élaboration de solutions techniques – Cahier des charges, proposition commerciale\nModule 8 (35h) : Techniques de négociation – Méthode Harvard, gestion des objections, closing\nModule 9 (35h) : Chiffrage et proposition commerciale – Calcul de marge, remise, conditions de paiement\nModule 10 (35h) : Contractualisation et suivi de commande – Processus de vente, ADV, satisfaction post-vente\nModule 11 (35h) : Fidélisation et développement de portefeuille – Plan de fidélisation, cross-selling, up-selling, NPS\nModule 12 (35h) : Projet professionnel et préparation au titre – Dossier professionnel, mise en situation, oral devant jury",
    methodesEvaluation: "Évaluations formatives continues, mises en situation professionnelle, jeux de rôles commerciaux, études de cas, dossier professionnel, épreuve de synthèse devant jury",
    moyensPedagogiques: "Salle de formation équipée, ordinateurs individuels, logiciel CRM (HubSpot/Salesforce), vidéoprojecteur, supports pédagogiques numériques, accès LinkedIn Learning, cas pratiques d'entreprises partenaires",
    publicVise: "Apprentis de 16 à 29 ans, demandeurs d'emploi, salariés en reconversion souhaitant obtenir un titre professionnel de niveau 5 en commerce B2B",
    delaiAcces: "14 jours après signature du contrat d'apprentissage",
    dateDebut: "2025-09-01",
    dateFin: "2026-08-31",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris",
    nombreParticipants: "12",
    formateur: "Jean-Pierre Blanc",
    codeRNCP: "RNCP39063",
    rythmeAlternance: "2 jours CFA / 3 jours entreprise",
  },
  {
    intitule: "Accompagnement VAE – Négociateur Technico-Commercial (RNCP39063)",
    objectifs: "Accompagner le candidat dans sa démarche de Validation des Acquis de l'Expérience pour l'obtention du titre professionnel Négociateur Technico-Commercial (niveau 5). Analyser le parcours professionnel, préparer le dossier de faisabilité, rédiger le dossier de validation en lien avec le référentiel RNCP39063, et préparer le candidat à l'entretien devant le jury.",
    prerequis: "Justifier d'une expérience en rapport direct avec la certification visée (aucune durée minimale depuis la loi n° 2022-1598) (activités commerciales, négociation, prospection, relation client). Avoir un projet VAE validé.",
    duree: "24 heures (4 semaines)",
    modalites: "mixte",
    tarif: "2 400 € HT par candidat",
    programme: "Semaine 1 (6h) : Analyse du parcours professionnel, aide à la préparation du dossier de faisabilité, positionnement du candidat par rapport au référentiel RNCP39063\nSemaine 2 (6h) : Début de rédaction du dossier de validation, identification et formalisation des compétences acquises, structuration des expériences professionnelles\nSemaine 3 (8h) : Rédaction approfondie du dossier de validation, mise en lien systématique avec les blocs de compétences du référentiel RNCP39063 (stratégie de prospection, négociation et fidélisation)\nSemaine 4 (6h) : Finalisation du dossier, préparation à l'oral devant le jury, simulation d'entretien avec feedback",
    methodesEvaluation: "Évaluation continue de la progression du dossier de validation, grille de positionnement par bloc de compétences, simulation d'entretien jury avec grille d'observation, auto-évaluation du candidat",
    moyensPedagogiques: "Accompagnement individuel, référentiel RNCP39063 complet, trame du dossier de validation, grilles d'analyse des compétences, supports méthodologiques de rédaction, visioconférence pour les séances à distance",
    publicVise: "Professionnels commerciaux, vendeurs, indépendants, chargés de clientèle souhaitant faire reconnaître leurs compétences par un titre professionnel de niveau 5",
    delaiAcces: "14 jours après validation du projet VAE",
    dateDebut: "2026-02-02",
    dateFin: "2026-02-27",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle A1 + accompagnement à distance",
    nombreParticipants: "1",
    formateur: "Jean-Pierre Blanc",
    codeRNCP: "RNCP39063",
  },
  {
    intitule: "Accompagnement VAE – CAP Esthétique Cosmétique Parfumerie (RNCP39030)",
    objectifs: "Accompagner le candidat dans sa démarche de Validation des Acquis de l'Expérience pour l'obtention du CAP Esthétique Cosmétique Parfumerie (niveau 3). Analyser le parcours professionnel en esthétique, préparer le dossier de faisabilité, rédiger le dossier de validation en lien avec le référentiel RNCP39030 (soins du visage, épilations, maquillage, manucure, conseil et vente), et préparer le candidat à l'entretien devant le jury.",
    prerequis: "Justifier d'une expérience en rapport direct avec la certification visée (aucune durée minimale depuis la loi n° 2022-1598) : activités d'esthétique, cosmétique, parfumerie (soins du visage et du corps, épilations, maquillage, conseil et vente de produits cosmétiques). Avoir un projet VAE validé par un conseiller en évolution professionnelle (CEP) ou lors de l'entretien de faisabilité.",
    duree: "24 heures (4 semaines)",
    modalites: "mixte",
    tarif: "2 200 € HT par candidat",
    programme: "Semaine 1 (6h) : Analyse du parcours professionnel en esthétique, aide à la préparation du dossier de faisabilité, positionnement du candidat par rapport au référentiel RNCP39030 (blocs BC01 à BC03 professionnels)\nSemaine 2 (6h) : Début de rédaction du dossier de validation, identification et formalisation des compétences acquises (soins visage, épilations, maquillage, manucure, vente), structuration des expériences professionnelles\nSemaine 3 (8h) : Rédaction approfondie du dossier de validation, mise en lien systématique avec les 3 blocs de compétences du référentiel RNCP39030 (techniques esthétiques visage/mains/pieds, techniques liées aux phanères, conduite d'institut/conseil et vente)\nSemaine 4 (6h) : Finalisation du dossier, constitution du portefeuille de preuves (photos, attestations employeur, certificats), préparation à l'oral devant le jury, simulation d'entretien avec feedback",
    methodesEvaluation: "Évaluation continue de la progression du dossier de validation, grille de positionnement par bloc de compétences RNCP39030, simulation d'entretien jury avec grille d'observation, auto-évaluation du candidat",
    moyensPedagogiques: "Accompagnement individuel, référentiel RNCP39030 complet, trame du dossier de validation, grilles d'analyse des compétences esthétiques, supports méthodologiques de rédaction, visioconférence pour les séances à distance",
    publicVise: "Esthéticien(ne)s, conseiller(ère)s en parfumerie, prothésistes ongulaires, spa praticien(ne)s, coiffeur(se)s avec expérience en esthétique, toute personne justifiant d'une expérience significative dans les métiers de l'esthétique, de la cosmétique et de la parfumerie",
    delaiAcces: "14 jours après validation du projet VAE et de l'entretien de faisabilité",
    dateDebut: "2026-03-02",
    dateFin: "2026-03-27",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle A1 + accompagnement à distance",
    nombreParticipants: "1",
    formateur: "Catherine Dubois",
    codeRNCP: "RNCP39030",
  },
  {
    intitule: "Développer son activité avec le webmarketing",
    objectifs: "Définir et déployer une stratégie de marketing de contenus et de réseaux sociaux pour développer la visibilité, l'audience et l'activité commerciale. Maîtriser la création de contenus digitaux (rédaction web, visuels, vidéos), gérer les réseaux sociaux, mettre en place des tunnels de vente et analyser les performances pour optimiser sa stratégie.",
    prerequis: "Disposer d'un ordinateur avec accès Internet. Maîtriser les bases de l'utilisation d'un ordinateur et de la navigation web. Aucune compétence technique en marketing digital n'est requise.",
    duree: "74 heures (11 jours)",
    modalites: "mixte",
    tarif: "1 443 € par stagiaire",
    programme: "Jour 1-2 : Stratégie webmarketing – Audit digital, analyse de marché, personas, objectifs SMART, plan de communication digitale, choix des canaux\nJour 3-4 : Rédaction web & SEO – Techniques de rédaction optimisée, structure de contenu, mots-clés, méta-descriptions, outils SEO\nJour 5-6 : Création visuelle & vidéo – Design graphique pour le web, Canva, formats visuels par plateforme, charte graphique digitale, production vidéo courte (Reels, TikTok, Shorts)\nJour 7-8 : Community management – Gestion des réseaux sociaux (LinkedIn, Instagram, Facebook, TikTok), animation de communauté, programmation de contenu, calendrier éditorial\nJour 9 : Publicité en ligne – Facebook Ads, Google Ads, ciblage, retargeting, budget publicitaire\nJour 10 : Email marketing & tunnel de vente – Landing pages, lead magnets, séquences automatisées, plateformes d'emailing\nJour 11 : Analytics & optimisation – Google Analytics 4, KPI, rapports de performance, veille digitale, évaluation finale et soutenance",
    methodesEvaluation: "QCM de positionnement initial et final, exercices pratiques par module, production d'un portefeuille de contenus (articles SEO, visuels, vidéos, calendrier éditorial), création d'un tunnel de vente complet, rapport d'analyse de performance, soutenance devant jury",
    moyensPedagogiques: "Salle informatique équipée, ordinateur individuel avec accès Internet, vidéoprojecteur, accès aux outils (Canva Pro, Mailchimp, Google Analytics, Meta Business Suite, Buffer), supports de cours numériques, exercices pratiques et études de cas",
    publicVise: "Entrepreneurs, indépendants, commerciaux, créateurs de contenu, responsables communication, personnes en reconversion professionnelle vers le marketing digital",
    delaiAcces: "14 jours après validation de l'inscription",
    dateDebut: "2024-12-16",
    dateFin: "2024-12-31",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle Numérique B3",
    nombreParticipants: "10",
    formateur: "Alexandre Petit",
    codeRNCP: "RS6702",
  },
  // Webmarketing 14 h (non certifiante, C1 à C6) : contenus pré-remplis (webmarketing14hPreset), aucun stagiaire importé
  FORMATION_WM14,
  // Techniques de vente – travaux énergétiques 35 h (non certifiante, C1 à C6) : contenus pré-remplis (ventesEnergie35hPreset), aucun stagiaire importé
  FORMATION_TVTE,
  // IA – intégrer les outils d'IA dans son activité professionnelle 21 h (non certifiante, C1 à C5) : contenus pré-remplis (iaPro21hPreset), aucun stagiaire importé
  FORMATION_IAP21,
  // Excel perfectionnement – 21 h (non certifiante, à distance, C1 à C5) : contenus pré-remplis (excelPerf21hPreset), aucun stagiaire importé
  FORMATION_EXC21,
  // Bloc 2 du TP Négociateur technico-commercial (RNCP39063BC02) – 35 h à distance : contenus pré-remplis (ntcBloc2Preset), aucun stagiaire importé ; le TP NTC complet reste inchangé
  FORMATION_NTCB2,
  // Techniques de maquillage semi-permanent (RS6459) – 21 h (certifiante RS, C1 à C11) : contenus pré-remplis (msp21Preset), aucun stagiaire importé
  FORMATION_MSP21,
  // Titre Professionnel Assistant Ressources Humaines (TP ARH) – RNCP41366 (apprentissage, 420 h, CP1 à CP6) : contenus pré-remplis (arh41366Preset), aucun organisme ni apprenti importé
  FORMATION_ARH41366,
  // BAC PRO Métiers de la logistique (RNCP40687) – apprentissage 1350 h (BC01 à BC13) : contenus pré-remplis (mdl40687Preset), aucun organisme ni apprenti importé
  FORMATION_MDL40687,
  // CAP Déménageur sur véhicule utilitaire léger – RNCP37895 (apprentissage, 800 h, BC01 à BC07) : contenus pré-remplis (capDem37895Preset), aucun apprenti importé
  FORMATION_CAPDEM37895,
  // Gérer son centre de formation – 35 h (non certifiante, C1 à C6) : contenus pré-remplis (gererCentre35hPreset), aucun stagiaire importé
  FORMATION_GSC35,
  // Anglais Professionnel – 40 h (non certifiante, C1 à C6) : contenus pré-remplis (anglaisPro40hPreset), aucun stagiaire importé.
  // Distinct de « Anglais Professionnel – Préparation TOEIC », conservé tel quel.
  FORMATION_ANG40,
  // Cohésion d'équipe en entreprise – 21 h (non certifiante, 6 modules, intra-entreprise) : contenus pré-remplis (cohesionEquipe21hPreset), aucun stagiaire importé
  FORMATION_COH21,
  // Hygiène alimentaire en restauration commerciale – 14 h (non certifiante, 2 jours à distance, C1 à C6) : contenus pré-remplis (hygieneAlimentaire14hPreset), aucun stagiaire importé
  FORMATION_HYG14,
  // Hygiène et santé professionnelle – 7 h (non certifiante, 1 jour à distance, C1 à C6) : contenus pré-remplis (hygieneSante7hPreset), aucun stagiaire importé
  FORMATION_HSP7,
  // Sauveteur secouriste du travail (SST) – formation initiale – 14 h (INRS, 2 jours en présentiel, C1 à C8) : contenus pré-remplis (sst14hPreset), aucun stagiaire importé
  FORMATION_SST14,
  // Préparation à l'examen VTC (RS5637) – 140 h (certifiante, Répertoire spécifique, 4 semaines de 5 × 7 h, C1 à C6) : contenus pré-remplis (vtc48hPreset), aucun stagiaire importé
  FORMATION_VTC48,
  // Créer et développer une e-boutique professionnelle (RS6475) – 21 h (certifiante, Répertoire spécifique, 4 semaines à distance, 6 classes virtuelles de 3 h 30, C1 à C7) : contenus pré-remplis (ecommerce21hPreset), aucun stagiaire importé
  FORMATION_ECO21,
  // Recruter et intégrer ses collaborateurs (CP-FFP) – RS6168, 30 h (certifiante, Répertoire spécifique, 100 % à distance, 6 modules de 5 h, C1 à C6) : contenus pré-remplis (recrutement30hPreset), aucun stagiaire importé
  FORMATION_REC30,
  // Réaliser une extension de cils, un rehaussement de cils et de sourcils – RS7814, 45 h (certifiante, Répertoire spécifique, présentiel, 6 journées de 7 h 30, C1 à C7) : contenus pré-remplis (cils45hPreset), aucun stagiaire importé
  FORMATION_CIL45,
  // Extension de cils et rehaussement de cils et de sourcils – 30 h (NON certifiante, présentiel, 4 journées de 7 h 30, C1 à C7, BPF SM BEAUTY 2025) : contenus pré-remplis (cils30hPreset), aucun stagiaire importé
  FORMATION_CIL30,
  // Mettre en valeur le regard par la pose d'extensions et le rehaussement de cils (RS7650) – 21 h (certifiante, présentiel, 3 jours de 7 h, C1 à C6, FORMA-SOUM) : contenus pré-remplis (cils21hPreset), aucun stagiaire importé
  FORMATION_CIL21,
  // Intelligence artificielle en entreprise : déployer les usages de l'IA dans les métiers – 67 h (non certifiante, 100 % à distance, 10 jours : 9 × 7 h + 1 × 4 h, C1 à C6) : contenus pré-remplis (iaEntreprise67hPreset), aucun stagiaire importé
  FORMATION_IAE67,
  // Projecteurs automatiques et pupitre grandMA – 70 h (non certifiante, 10 jours, C1 à C6) : contenus pré-remplis (projecteursGrandMA70hPreset), aucun stagiaire importé
  FORMATION_GMA70,
  // Machinerie scénique, moteurs et ponts : équipements fixes et grils provisoires – 70 h (non certifiante, 10 jours, C1 à C6) : contenus pré-remplis (machinerieScenique70hPreset), aucun stagiaire importé
  FORMATION_MSC70,
  // Enseignement : fondamentaux du droit et des institutions (non certifiante, 47 h à distance, C1 à C6) : contenus pré-remplis (droitInstitutions47hPreset), aucun stagiaire importé
  FORMATION_DRI47,
  // Initiation au droit et aux institutions politiques (non certifiante, 21 h à distance, C1 à C6) : mêmes contenus que la 47 h, support adapté à 6 demi-journées
  FORMATION_DRI21,
  // Formation de formateur professionnel pour adultes (TP FPA – RNCP37275, 45 h à distance, C1 à C6) : contenus pré-remplis (fpa45hPreset), aucun stagiaire importé
  FORMATION_FPA45,
  // Préparation à la Certification en langue française Le Robert (RS7013, 21 h à distance, C1 et C2) : contenus pré-remplis (robertRS7013Preset), aucun stagiaire importé
  FORMATION_LRB,
  {
    intitule: "Anglais Niveau A1 – Débutant",
    objectifs: "Acquérir les bases de la langue anglaise au niveau A1 du CECRL : se présenter, comprendre et utiliser des expressions familières et quotidiennes, poser des questions simples, décrire son environnement immédiat, rédiger des messages courts en anglais.",
    prerequis: "Aucun prérequis en anglais. Formation accessible aux vrais débutants.",
    duree: "74 heures (11 jours)",
    modalites: "distanciel",
    tarif: "1 443 € HT par stagiaire",
    programme: "Jour 1 : Accueil, test de positionnement, alphabet, phonétique de base, salutations et présentations\nJour 2 : Nombres 1-100, jours, mois, dates, heure, verbe TO BE (affirmatif, négatif, interrogatif)\nJour 3 : Vocabulaire de la vie quotidienne (famille, nourriture, vêtements, couleurs, corps)\nJour 4 : Verbe TO HAVE, articles (a/an/the), pronoms personnels et possessifs\nJour 5 : Present Simple – habitudes et routines, adverbes de fréquence, décrire sa journée\nJour 6 : Métiers et professions, parler de son travail, vocabulaire du bureau\nJour 7 : Conversations pratiques – au magasin, au restaurant, à l'hôtel, demander des directions\nJour 8 : Chez le médecin, au téléphone, demander de l'aide, expressions de politesse\nJour 9 : Écrire un email simple, parler de son emploi du temps, communication au travail\nJour 10 : Révisions intensives, dialogues pratiques, erreurs courantes des francophones\nJour 11 : Évaluation finale (QCM + oral + exercices écrits), bilan individuel, plan de progression",
    methodesEvaluation: "Test de positionnement initial, exercices pratiques en continu, mises en situation (jeux de rôle), évaluation intermédiaire, évaluation finale écrite et orale, grille d'acquisition des compétences A1",
    moyensPedagogiques: "Plateforme LMS avec classe virtuelle, supports audio et vidéo, fiches de vocabulaire illustrées, exercices interactifs, jeux de rôle, accès e-learning 24/7",
    publicVise: "Tout public débutant en anglais : salariés, demandeurs d'emploi, indépendants, personnes en reconversion souhaitant acquérir les bases de l'anglais",
    delaiAcces: "14 jours après inscription",
    dateDebut: "2026-11-02",
    dateFin: "2026-11-16",
    lieu: "Formation à distance – Plateforme LMS + Classe virtuelle Zoom",
    nombreParticipants: "12",
    formateur: "Catherine Dubois",
  },
  {
    intitule: "Utiliser les automations et un CRM",
    objectifs: "Maîtriser les outils d'automatisation marketing et de gestion de la relation client (CRM). Configurer des workflows automatisés pour la prospection, le suivi client et la fidélisation. Exploiter un CRM pour centraliser les données clients, segmenter les contacts et piloter l'activité commerciale. Mettre en place des scénarios d'automation (emailing, relances, scoring) pour optimiser le tunnel de vente.",
    prerequis: "Maîtriser les bases de l'utilisation d'un ordinateur et de la navigation web. Avoir une activité professionnelle impliquant de la relation client ou de la prospection commerciale. Aucune compétence technique en programmation n'est requise.",
    duree: "107 heures (15 jours)",
    modalites: "distanciel",
    tarif: "2 086,50 € par stagiaire",
    programme: "Jour 1-2 : Introduction aux CRM – Qu'est-ce qu'un CRM, panorama des solutions (HubSpot, Pipedrive, Salesforce, Zoho), choix d'un CRM adapté à son activité, création et configuration du compte\nJour 3-4 : Gestion des contacts et segmentation – Import et structuration des données clients, création de fiches contacts/entreprises, segmentation avancée (tags, listes, filtres), pipeline de vente, étapes du tunnel commercial\nJour 5-6 : Suivi commercial dans le CRM – Gestion des opportunités et des deals, tableaux de bord commerciaux, prévisions de vente, rapports d'activité, gestion des tâches et relances\nJour 7-8 : Introduction aux automations marketing – Principes de l'automation, mapping des parcours clients, déclencheurs et actions, outils d'automation (HubSpot Workflows, Brevo, ActiveCampaign, Make/Zapier)\nJour 9-10 : Email marketing automatisé – Création de séquences email automatisées, personnalisation dynamique, A/B testing, lead nurturing, scoring des prospects\nJour 11-12 : Automations avancées et intégrations – Connexion CRM + outils tiers (formulaires, calendrier, facturation), automatisation multi-canal (email + SMS + réseaux sociaux), scénarios de relance et fidélisation\nJour 13-14 : Analyse et optimisation – KPI CRM (taux de conversion, cycle de vente, valeur client), tableaux de bord analytics, optimisation des workflows, RGPD et gestion des données personnelles\nJour 15 : Projet final et évaluation – Mise en place d'un CRM complet avec automations pour un cas réel, soutenance et évaluation finale",
    methodesEvaluation: "QCM de positionnement initial et final, exercices pratiques par module (configuration CRM, création de workflows), projet final évalué (mise en place complète d'un CRM avec automations), soutenance devant jury",
    moyensPedagogiques: "Plateforme de visioconférence (Zoom/Teams), accès aux outils CRM (HubSpot gratuit, Brevo), outils d'automation (Make/Zapier), supports de cours numériques, tutoriels vidéo, exercices pratiques sur cas réels, accompagnement individuel à distance",
    publicVise: "Entrepreneurs, indépendants, commerciaux, responsables marketing, chargés de clientèle, personnes en reconversion vers les métiers du digital et de la relation client",
    delaiAcces: "14 jours après validation de l'inscription",
    dateDebut: "2024-11-04",
    dateFin: "2024-11-22",
    lieu: "Formation à distance – Plateforme Zoom + espace collaboratif en ligne",
    nombreParticipants: "2",
    formateur: "Alexandre Petit",
  },
  {
    intitule: "Massage & Relaxation Prénatals",
    objectifs: "Savoir mettre en place et appliquer des séances de relaxation pendant la grossesse grâce à différentes pratiques. Permettre à la femme enceinte de visualiser son schéma corporel en toute douceur à travers des techniques de respiration et palpation afin de vivre la naissance en toute conscience.",
    prerequis: "Aucun",
    duree: "13 heures (2 jours)",
    modalites: "présentiel",
    tarif: "580 € en participation individuelle / 480 € pour les demandeurs d'emploi",
    programme: "Jour 1 (8h30-12h30 / 13h30-18h30 – 9h) : Pratique de recentrage avec exercices de respiration, vivre sa grossesse en pleine conscience, les apports du massage prénatal, les fascias et les liquides, les points sensibles, les conditions du masseur, les produits de massage pour femme enceinte, apprentissage d'un protocole de massage spécifique pendant la période prénatale, adaptation du protocole en fonction du stade et état de grossesse, les contre-indications, l'ergonomie\nJour 2 (8h30-12h30 – 4h) : Prise de conscience du grand et petit bassin (théorie et pratique), prise de conscience des muscles du périnée (théorie et pratique), prise de conscience du col de l'utérus (théorie et pratique), relaxation avec exercices de respirations, présence à soi et au bébé, construction d'une séance de massage prénatal, construction d'une séance de massage et relaxation prénatal 'Maternité en toute sérénité', évaluation continue et évaluation écrite",
    methodesEvaluation: "Évaluation continue des pratiques mises en place lors de la formation, évaluation écrite en fin de formation, mise en situation pratique",
    moyensPedagogiques: "Alternance de parties théoriques et pratiques, pratique de recentrage et apport d'énergie en début de journée, guide pédagogique complet et détaillé, attestation de présence, matériel de massage (tables, huiles, coussins)",
    publicVise: "Professionnels du bien-être, praticiens en massage, sages-femmes, toute personne souhaitant se former au massage prénatal",
    delaiAcces: "1 semaine dans la limite des places disponibles",
    dateDebut: "2026-05-12",
    dateFin: "2026-05-13",
    lieu: "78 Avenue des Champs-Élysées, 75008 Paris",
    nombreParticipants: "4",
    formateur: "Fideline Mendy",
  },
  {
    intitule: "TP - Enseignant de la conduite et de la sécurité routière (ECSR)",
    objectifs: "Préparer à l'obtention du TP ECSR (RNCP35329), former des enseignants de la conduite et de la sécurité routière capables d'assurer l'apprentissage théorique et pratique en sécurité, dans le respect des cadres réglementaires en vigueur.",
    prerequis: "Être titulaire du permis B en cours de validité. Casier judiciaire vierge (bulletin n°2). Bonne maîtrise du français (écrit et oral). Bonne condition physique (visite médicale obligatoire).",
    duree: "1190 heures (910h centre + 280h entreprise)",
    modalites: "présentiel",
    tarif: "5 733,11 € HT",
    programme: "CCP1 – Former des apprenants conducteurs (560h centre + 140h entreprise) :\n- Construction et préparation de séances de formation\n- Animation de séances collectives (Code de la route)\n- Animation de séances individuelles de conduite (véhicule léger)\n- Évaluation des compétences des apprenants\n- Encadrement de tiers (AAC / conduite supervisée)\n- Remédiation des difficultés d'apprentissage\n- Analyse de l'environnement routier\n\nCCP2 – Sensibiliser à la sécurité routière (350h centre + 140h entreprise) :\n- Analyse de demandes de sensibilisation\n- Conception d'actions de sensibilisation\n- Animation de séances de sensibilisation tous publics\n- Analyse et évolution des pratiques professionnelles",
    methodesEvaluation: "QCM réglementaire (semaine 2 et 4), exercice oral conduite commentée (semaine 3), animation pédagogique (semaine 6), examen blanc complet (semaine 8), mise en situation professionnelle, entretien technique, dossier professionnel",
    moyensPedagogiques: "Salle équipée vidéoprojecteur, plateau technique, véhicule à double commande, supports REMC, livret de suivi ECSR, guide du formateur, Livret ECSR Codes Rousseau, classeurs de réglementation, accès e-learning (codesrousseau.fr)",
    publicVise: "Toute personne souhaitant exercer en tant qu'enseignant de la conduite et de la sécurité routière, demandeurs d'emploi, salariés en reconversion",
    delaiAcces: "15 jours avant le début",
    dateDebut: "2025-05-26",
    dateFin: "2026-05-18",
    lieu: "Tour A, 130 rue du 8 mai 1945, 92000 Nanterre",
    nombreParticipants: "12",
    formateur: "Ouachek Abdelhakim",
    codeRNCP: "RNCP35329",
    rythmeAlternance: "Alternance théorie/pratique répartie sur 8 mois (CCP1 : 560h centre + 140h entreprise / CCP2 : 350h centre + 140h entreprise)",
  },
  {
    intitule: "Anglais Professionnel – Certification VTest Business English (RS6905)",
    objectifs: "Développer et certifier les compétences en anglais professionnel à l'oral comme à l'écrit (niveaux A2 à C2 CECRL). Préparer à la certification VTest Business English – 4 Skills (RS6905) : compréhension écrite, compréhension orale, expression écrite, expression orale.",
    prerequis: "Niveau A1 minimum en anglais (test de positionnement réalisé avant l'entrée en formation). Motivation à interagir en anglais.",
    duree: "40 heures (6 jours)",
    modalites: "distanciel",
    tarif: "999 € HT par stagiaire",
    programme: "Jour 1 : Test de positionnement, objectifs individuels, compréhension écrite (emails, rapports, documents RH)\nJour 2 : Compréhension orale (appels téléphoniques, réunions, présentations, consignes)\nJour 3 : Expression écrite (emails professionnels, comptes rendus, propositions commerciales, faux-amis)\nJour 4 : Expression orale (présentation professionnelle, participation en réunion, pitch, négociation)\nJour 5 : Grammaire et vocabulaire professionnel (temps, modaux, vocabulaire thématique, phrasal verbs)\nJour 6 : Préparation certification VTest (format d'examen, stratégies par compétence, simulation complète, bilan)",
    methodesEvaluation: "Test de positionnement initial, exercices pratiques par compétence, mises en situation professionnelles, simulation VTest chronométrée, évaluation finale orale et écrite, grille d'acquisition des compétences",
    moyensPedagogiques: "Plateforme LMS avec classe virtuelle, supports numériques interactifs, études de cas concrets, documents professionnels authentiques, accès démo VTest en ligne, suivi personnalisé avec expert dédié",
    publicVise: "Professionnels souhaitant évoluer dans un environnement anglophone, salariés, demandeurs d'emploi, indépendants",
    delaiAcces: "14 jours après inscription",
    dateDebut: "2026-09-07",
    dateFin: "2026-09-14",
    lieu: "Formation à distance – Plateforme LMS + Classe virtuelle",
    nombreParticipants: "10",
    formateur: "Catherine Dubois",
    codeRNCP: "RS6905",
    rythmeAlternance: "",
  },
  {
    intitule: "Conseiller en Insertion Professionnelle (CIP)",
    objectifs: "Accueillir et diagnostiquer les publics en insertion. Accompagner les parcours d'insertion sociale et professionnelle. Développer et entretenir des relations avec les employeurs et les partenaires du territoire.",
    prerequis: "Niveau Bac ou équivalent, expérience dans le domaine social ou de l'accompagnement souhaitée",
    duree: "497 heures (71 jours)",
    modalites: "présentiel",
    tarif: "6 500 € HT",
    programme: "CCP 1 – Accueillir pour analyser la demande des personnes et poser les bases d'un diagnostic partagé\n• Informer une personne ou un groupe sur les ressources en matière d'insertion\n• Analyser la demande de la personne et poser les bases d'un diagnostic partagé\n• Exercer une veille informationnelle, technique et prospective\n• Travailler en équipe, en réseau et en partenariat\n\nCCP 2 – Accompagner les personnes dans leur parcours d'insertion sociale et professionnelle\n• Contractualiser et suivre avec la personne son parcours d'insertion professionnelle\n• Accompagner une personne à l'élaboration de son projet professionnel\n• Accompagner la réalisation des projets professionnels\n• Concevoir des ateliers thématiques favorisant l'insertion professionnelle\n• Préparer et animer des ateliers de technique de recherche d'emploi\n• Analyser sa pratique professionnelle\n\nCCP 3 – Mettre en œuvre une offre de services auprès des employeurs pour favoriser l'insertion professionnelle\n• Déployer, dans une démarche projet, des actions de prospection avec les employeurs\n• Apporter un appui technique aux employeurs en matière de recrutement\n• Faciliter l'intégration et le maintien du salarié dans son environnement professionnel\n• Inscrire ses actes professionnels dans une démarche de développement durable et inclusive",
    methodesEvaluation: "Évaluations en cours de formation (ECF) par CCP, mise en situation professionnelle (MSP), dossier professionnel (DP), entretien avec le jury, évaluation par le tuteur en entreprise",
    moyensPedagogiques: "Salle de formation équipée, plateforme LMS, outils de simulation d'entretien, fiches techniques ROME/IMT, accès aux bases Pôle emploi et partenaires institutionnels, études de cas réels",
    publicVise: "Demandeurs d'emploi, salariés en reconversion, travailleurs sociaux souhaitant se spécialiser dans l'insertion professionnelle",
    delaiAcces: "30 jours avant le début de la session",
    dateDebut: "2026-09-01",
    dateFin: "2027-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris",
    nombreParticipants: "12",
    formateur: "Sophie Laurent",
    codeRNCP: "RNCP37274",
    rythmeAlternance: "1 semaine CFA / 3 semaines entreprise",
  },
  {
    intitule: "TP Responsable de Petite et Moyenne Structure",
    objectifs: "Animer une équipe, piloter les opérations commerciales et la production de biens et/ou de services, gérer les ressources financières. Contribuer à la gestion des ressources humaines. Participer à la stratégie de la structure.",
    prerequis: "Niveau Bac ou équivalent, expérience professionnelle souhaitée en gestion ou encadrement",
    duree: "560 heures (80 jours)",
    modalites: "présentiel",
    tarif: "7 500 € HT",
    programme: "Bloc 1 – Animer une équipe (140h) : Recrutement, intégration, management d'équipe, gestion des conflits, droit du travail\nBloc 2 – Piloter les opérations commerciales et la production (210h) : Stratégie commerciale, plan d'actions, relation client, CRM, qualité, amélioration continue\nBloc 3 – Gérer les ressources financières (210h) : Comptabilité, trésorerie, budget, analyse financière, tableaux de bord, ratios de gestion",
    methodesEvaluation: "Évaluations formatives continues, études de cas, mises en situation, dossier professionnel, examen final devant jury",
    moyensPedagogiques: "Salle de formation équipée, logiciels de gestion (Sage, EBP), supports numériques, cas pratiques d'entreprises réelles",
    publicVise: "Salariés en reconversion, créateurs/repreneurs d'entreprise, demandeurs d'emploi souhaitant manager une PME/TPE",
    delaiAcces: "30 jours avant le début de la session",
    dateDebut: "2026-09-01",
    dateFin: "2027-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris",
    nombreParticipants: "12",
    formateur: "Jean-Pierre Blanc",
    codeRNCP: "RNCP38575",
  },
  // TP RPMS RNCP38575 à 9 compétences : contenus pré-remplis (rpmsPreset), aucun stagiaire importé
  FORMATION_RPMS,
  {
    intitule: "TP Employé Polyvalent en Restauration",
    objectifs: "Préparer et dresser des entrées et des desserts. Préparer et dresser des plats chauds et des produits snacking. Accueillir, conseiller et servir la clientèle dans un contexte de restauration commerciale, collective ou snacking. Réaliser la plonge et le nettoyage des locaux et des matériels en respectant le PMS, l'HACCP et la réglementation INCO sur les 14 allergènes.",
    prerequis: "Maîtrise du français oral et écrit (niveau A2 minimum), aptitude au travail en équipe et au port de charges, aucun diplôme exigé. Visite médicale d'aptitude au travail en cuisine recommandée.",
    duree: "399 heures (57 jours – 280 h centre + 119 h entreprise)",
    modalites: "présentiel",
    tarif: "5 200 € HT",
    programme: "Socle commun (35h) : Environnement de la restauration (commerciale, collective, snacking), PMS et méthode HACCP (7 principes, températures réglementaires, traçabilité), 14 allergènes INCO (UE) 1169/2011, EPI et prévention des risques (coupures, brûlures, glissades, TMS), lois Egalim, AGEC et Climat & Résilience.\nCCP1 – Préparer et dresser des entrées et des desserts (84h) : Mise en place (épluchage, taillage, portionnement), pâtes et appareils de base, dressage et mise en attente +3°C, traçabilité.\nCCP2 – Préparer et dresser des plats chauds et des produits snacking (84h) : Cuissons (griller, snacker, sauter, rôtir, pocher, frire, vapeur), remise en température des PCEA (+3°C → +63°C en moins d'1h), snacking (burgers, pizzas, sandwichs, bowls), envoi au passe.\nCCP3 – Accueillir, conseiller et servir la clientèle (49h) : Mise en place des espaces, affichages obligatoires (origine viandes, allergènes, fait maison), accueil, conseil, vente additionnelle, encaissement caisse NF525, gestion des titres-restaurant.\nCCP4 – Réaliser la plonge et le nettoyage des locaux et des matériels (28h) : Conduite laverie, plonge batterie, Plan de Nettoyage et Désinfection (méthode TACT), tri 5 flux + biodéchets.\nPériode en entreprise (119h) : 4 semaines en immersion en établissement de restauration.",
    methodesEvaluation: "Évaluations formatives par CCP (cas pratiques, mises en situation chronométrées sur plateau technique), évaluation passée en cours de formation (ECF) sur fiches techniques réelles, dossier professionnel (DP), session de validation devant jury professionnel : mise en situation professionnelle (CCP1 2h40 + CCP2 2h20 + CCP3 1h20 + CCP4 50min) + entretien technique + entretien final.",
    moyensPedagogiques: "Plateau technique de cuisine professionnelle (pianos, fours, friteuses, cellule de refroidissement rapide, lave-vaisselle professionnel), poste laverie batterie, salle de service avec caisse NF525 et TPE, EPI fournis (vestes, tabliers, chaussures sécurité, gants), supports REAC TP-00208 v09, fiches techniques, classeur PMS modèle, plateforme LMS pour les modules transversaux.",
    publicVise: "Demandeurs d'emploi, jeunes en insertion, personnes en reconversion vers les métiers de la restauration, salariés en évolution professionnelle (commis de cuisine, équipiers de restauration rapide, agents polyvalents de restauration collective).",
    delaiAcces: "21 jours avant le début de la session",
    dateDebut: "2025-09-15",
    dateFin: "2026-02-13",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Plateau technique cuisine + salle de service",
    nombreParticipants: "12",
    formateur: "Karim Benali",
    codeRNCP: "RNCP38663",
  },
  {
    intitule: "TP Assistant(e) de Direction",
    objectifs: "Assister la direction au quotidien et faciliter la prise de décisions. Gérer le traitement, l'organisation et le partage de l'information. Assister la direction dans la gestion de projets et dossiers spécifiques.",
    prerequis: "Niveau Bac ou équivalent, maîtrise des outils bureautiques, bonne expression écrite et orale",
    duree: "770 heures (110 jours)",
    modalites: "présentiel",
    tarif: "8 200 € HT",
    programme: "Bloc 1 – Assister la direction au quotidien (250h) : Gestion de l'agenda, organisation des déplacements et réunions, accueil, communication professionnelle écrite et orale\nBloc 2 – Gérer le traitement, l'organisation et le partage de l'information (260h) : Classement, archivage, GED, rédaction professionnelle, outils collaboratifs\nBloc 3 – Assister la direction dans la gestion de projets (260h) : Suivi de projets, tableaux de bord, veille informationnelle, événementiel",
    methodesEvaluation: "Évaluations formatives, mises en situation professionnelle, dossier professionnel, examen final devant jury",
    moyensPedagogiques: "Salle de formation équipée, Pack Office, outils collaboratifs (Teams, SharePoint), supports numériques",
    publicVise: "Demandeurs d'emploi, salariés en reconversion, secrétaires souhaitant évoluer vers un poste d'assistant de direction",
    delaiAcces: "30 jours avant le début de la session",
    dateDebut: "2026-09-01",
    dateFin: "2027-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris",
    nombreParticipants: "12",
    formateur: "Philippe Martin",
    codeRNCP: "RNCP34143",
  },
  {
    intitule: "TP Infographiste Metteur en Page",
    objectifs: "Réaliser des supports de communication print et numériques. Contribuer à la stratégie de communication en produisant des contenus visuels. Maîtriser les logiciels de PAO (Photoshop, Illustrator, InDesign).",
    prerequis: "Sensibilité graphique, maîtrise de l'outil informatique, créativité",
    duree: "630 heures (90 jours)",
    modalites: "présentiel",
    tarif: "7 800 € HT",
    programme: "Bloc 1 – Élaborer une proposition graphique (210h) : Analyse du brief, moodboard, esquisses, théorie de la couleur, typographie, composition\nBloc 2 – Réaliser des supports de communication (210h) : Photoshop (retouche, détourage, photomontage), Illustrator (logo, illustration vectorielle, infographie), InDesign (mise en page, brochures, catalogues)\nBloc 3 – Contribuer à la stratégie de communication (210h) : Charte graphique, identité visuelle, supports print et digitaux, prépresse, chaîne graphique",
    methodesEvaluation: "Évaluations formatives, portfolio de réalisations, dossier professionnel, examen final devant jury avec présentation du book",
    moyensPedagogiques: "Salle informatique équipée, suite Adobe Creative Cloud (Photoshop, Illustrator, InDesign), tablettes graphiques, imprimante professionnelle",
    publicVise: "Demandeurs d'emploi, salariés en reconversion, créatifs souhaitant se professionnaliser en infographie",
    delaiAcces: "30 jours avant le début de la session",
    dateDebut: "2026-09-01",
    dateFin: "2027-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle Numérique B3",
    nombreParticipants: "10",
    formateur: "Alexandre Petit",
    codeRNCP: "RNCP37943",
  },
  {
    intitule: "TP Employé Polyvalent en Restauration",
    objectifs: "Préparer, assembler et mettre en valeur des mets simples en respectant les consignes et les règles d'hygiène et de sécurité alimentaire. Accueillir les clients, prendre les commandes et réaliser le service en salle.",
    prerequis: "Aucun diplôme requis, aptitude au travail debout et en équipe, intérêt pour la restauration",
    duree: "490 heures (70 jours)",
    modalites: "présentiel",
    tarif: "5 500 € HT",
    programme: "Bloc 1 – Préparer, assembler et mettre en valeur des mets simples (245h) : Techniques culinaires de base (découpes, cuissons, sauces), assemblages froids et chauds, HACCP et hygiène alimentaire, gestion des stocks et traçabilité\nBloc 2 – Réaliser le service en salle (245h) : Accueil et installation des clients, prise de commandes, techniques de service, encaissement, gestion de caisse, nettoyage et remise en état",
    methodesEvaluation: "Évaluations formatives continues, mises en situation en cuisine et en salle, dossier professionnel, examen final devant jury",
    moyensPedagogiques: "Cuisine pédagogique équipée, salle de restaurant d'application, matériel professionnel, produits frais, supports numériques",
    publicVise: "Demandeurs d'emploi, jeunes sans qualification, salariés en reconversion souhaitant travailler en restauration",
    delaiAcces: "14 jours avant le début de la session",
    dateDebut: "2026-09-01",
    dateFin: "2027-03-31",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Cuisine pédagogique",
    nombreParticipants: "12",
    formateur: "Marie Fontaine",
    codeRNCP: "RNCP35650",
  },
  {
    intitule: "Bac Professionnel Logistique – RNCP 38302",
    objectifs: "Préparer au Bac Professionnel Logistique : maîtriser la réception, le stockage, la préparation et l'expédition des marchandises, organiser les flux logistiques, gérer les stocks et conduire des engins en sécurité.",
    prerequis: "Niveau 3ème minimum, motivation pour le secteur logistique",
    duree: "589 heures (sur 9 mois)",
    modalites: "distanciel",
    tarif: "5 900 € HT",
    programme: "Module 1 : Introduction à la chaîne logistique (40h)\nModule 2 : Réception et transfert des marchandises – G1 (90h)\nModule 3 : Préparation et expédition des commandes – G2 (90h)\nModule 4 : Organisation des flux logistiques – G3 (85h)\nModule 5 : Gestion des stocks et optimisation – G4 (85h)\nModule 6 : Conduite en sécurité des engins – G5 (70h)\nModule 7 : Communication professionnelle logistique – G6 (45h)\nModule 8 : Préparation aux épreuves professionnelles (44h)",
    methodesEvaluation: "QCM diagnostic, cas pratiques, études de situation professionnelle, mises en situation, exercices chronométrés, examens blancs, évaluation tuteur entreprise",
    moyensPedagogiques: "Plateforme LMS, classes virtuelles, supports PDF, vidéos pédagogiques, fiches métiers, tableaux Excel, logiciel de gestion simulé, dossiers professionnels",
    publicVise: "Apprentis, jeunes en alternance, personnes en reconversion dans le secteur logistique",
    delaiAcces: "14 jours après inscription",
    dateDebut: "2025-09-01",
    dateFin: "2026-05-15",
    lieu: "Formation à distance (FOAD) – La Maison de l'Apprentissage, 32 rue Guy Môquet, 92240 Malakoff",
    nombreParticipants: "9",
    formateur: "David Rosenberg",
    codeRNCP: "RNCP38302",
  },
  {
    intitule: "Réaliser des soins socio-esthétiques – Certification RS5992",
    objectifs: "Acquérir un ensemble de soins et de conseils socio-esthétiques adaptés aux besoins et spécificités des publics en situation de fragilité (handicap, maladie, isolement, vieillissement). Déterminer et appliquer des techniques et/ou conseils socio-esthétiques adaptés, en individuel ou en atelier collectif. Mettre en œuvre des ateliers socio-esthétiques structurés, en tenant compte du contexte institutionnel, des contraintes, des objectifs et des capacités du public accompagné. Renforcer la confiance, l'estime de soi et la dignité des personnes accompagnées.",
    prerequis: "Être titulaire d'un diplôme d'État d'esthétique-cosmétique de niveau 3 minimum, ou présenter le double cursus CAP esthétique + soins socio-esthétiques. Intérêt pour l'accompagnement humain, l'écoute et la bienveillance.",
    duree: "52 heures (8 jours)",
    modalites: "présentiel",
    tarif: "4 100 € TTC (Module 1 Initiation : 20h – 2 100 € TTC / Module 2 Approfondissement : 32h – 3 100 € TTC / Module 3 Parcours complet : 52h – 4 100 € TTC)",
    programme: "Module 1 – Initiation (20h) :\nJour 1-2 : Analyse de la situation d'une personne fragilisée (C1) – Contexte d'intervention (oncologie, gériatrie, insertion), projet d'établissement, diagnostic socio-esthétique\nJour 3 : Élaboration d'un protocole de soins adaptés (C2) – Diagnostic cutané et des phanères, aspects biologiques, psychologiques et sociaux, recommandations de l'équipe pluridisciplinaire\n\nModule 2 – Approfondissement (32h) :\nJour 4 : Accueil bienveillant et consentement (C3-C4) – Communication verbale et non-verbale, écoute active, relation de confiance, consentement éclairé\nJour 5 : Soins d'entretien corporel et d'embellissement adaptés (C5) – Hygiène, sécurité, soins cutanés et phanères, produits dermo-cosmétiques pour peaux fragilisées\nJour 6 : Massages de bien-être adaptés (C6) – Gestuelle, rythme, relaxation, limites corporelles, adaptations aux fragilités\nJour 7 : Conseil en image et auto-soin (C7-C8) – Maquillage correcteur, morphologie, couleurs, prothèses capillaires et mammaires, transmission des gestes\nJour 8 : Évaluation du soin, transmission à l'équipe, ateliers collectifs (C9-C10-C11) – Bilan, critères d'évaluation, écrits professionnels, conception et animation d'ateliers",
    methodesEvaluation: "Mise en situation professionnelle reconstituée + entretien avec le jury : étude de cas écrite (30 min), entretien oral sur la démarche d'accompagnement (20 min), mise en situation reconstituée de soin socio-esthétique (1h15), analyse de la situation professionnelle (15 min). Étude de cas sur la conception d'un atelier socio-esthétique (1h30).",
    moyensPedagogiques: "Tables de massage, fauteuils de soins, matériel professionnel adapté, produits dermo-cosmétiques pour peaux fragilisées, matériel de maquillage correcteur, prothèses esthétiques, supports imprimés (protocoles, fiches techniques), plateforme e-learning, visio-formations Zoom",
    publicVise: "Professionnels de l'esthétique souhaitant se spécialiser en socio-esthétique, professionnels de la santé/social/médico-social, personnes en reconversion professionnelle",
    delaiAcces: "14 jours avant le début de la formation",
    dateDebut: "2025-10-06",
    dateFin: "2025-10-15",
    lieu: "Immeuble Aristote – 9 avenue du Marais – 95100 Argenteuil",
    nombreParticipants: "8",
    formateur: "Marie Fontaine",
    codeRNCP: "RS5992",
  },
  {
    intitule: "Massage Postpartum – Accompagnement maternel",
    objectifs: "Maîtriser les techniques de massage adaptées à la période postpartum. Accompagner la récupération physique et émotionnelle de la mère après l'accouchement. Identifier les contre-indications et adapter les protocoles. Développer une pratique professionnelle éthique et sécurisée du massage postnatal.",
    prerequis: "Diplôme ou certification en massage bien-être, kinésithérapie, ou équivalent. Connaissance de base en anatomie et physiologie.",
    duree: "38 heures (6 jours)",
    modalites: "présentiel",
    tarif: "2 800 € HT par stagiaire",
    programme: "Jour 1 – Fondamentaux du massage postpartum (6h30) :\n09h00–09h30 : Accueil, présentation de la formation et des objectifs\n09h30–10h30 : Anatomie et physiologie post-accouchement\n10h30–11h30 : Contre-indications absolues et relatives\n11h30–13h00 : Produits et huiles adaptés à la période postpartum\n14h00–15h30 : Positionnement sécurisé de la patiente (décubitus latéral, semi-assise)\n15h30–16h30 : Démonstration et pratique guidée de l'installation\n16h30–17h00 : Test de positionnement initial\n\nJour 2 – Techniques de recentrage et respiration (6h30) :\n09h00–10h00 : Respiration abdominale guidée et cohérence cardiaque\n10h00–11h00 : Body scan et relaxation progressive\n11h00–12h00 : Connexion mère-bébé par le toucher\n13h00–14h30 : Pratique guidée : animation d'une séance de recentrage complète\n14h30–15h30 : Techniques de visualisation et méditation postnatale\n15h30–16h30 : Mises en situation par binômes\n16h30–17h00 : Débriefing et retour d'expérience\n\nJour 3 – Massage du dos et des épaules (6h30) :\n09h00–10h00 : Effleurage du dos adapté au postpartum\n10h00–11h00 : Pétrissage doux des paravertébraux\n11h00–12h00 : Pressions glissées et mobilisations des épaules\n13h00–14h30 : Massage du sacrum et soulagement des tensions cervicales\n14h30–15h30 : Protocole complet du dos – pratique sur modèle\n15h30–16h30 : Corrections individuelles et perfectionnement\n16h30–17h00 : Exercices pratiques guidés\n\nJour 4 – Drainage des jambes et massage des pieds (6h30) :\n09h00–10h00 : Drainage lymphatique doux des membres inférieurs\n10h00–11h00 : Techniques de retour veineux et soulagement des œdèmes\n11h00–12h00 : Réflexologie plantaire adaptée au postpartum\n13h00–14h30 : Mobilisations articulaires des chevilles et des pieds\n14h30–15h30 : Protocole complet jambes et pieds – pratique sur modèle\n15h30–16h30 : Mises en situation et corrections\n16h30–17h00 : Exercices pratiques guidés\n\nJour 5 – Conscience du bassin et préparation périnéale (6h30) :\n09h00–10h00 : Exercices de conscience pelvienne sur ballon\n10h00–11h00 : Mobilisations du bassin (antéversion, rétroversion, cercles)\n11h00–12h00 : Travail du périnée et exercices de Kegel\n13h00–14h30 : Étirements sécurisés adaptés au postpartum\n14h30–15h30 : Construction d'une séquence bassin complète\n15h30–16h30 : Pratique guidée et corrections individuelles\n16h30–17h00 : Exercices pratiques guidés\n\nJour 6 – Protocole de séance et pratique professionnelle (5h30) :\n09h00–10h00 : Construction d'un protocole de séance complet (60 min)\n10h00–11h00 : Anamnèse prénatale et bilan initial\n11h00–12h00 : Éthique, déontologie et cadre professionnel\n13h00–14h00 : Test de positionnement fin de formation\n14h00–15h00 : Évaluation finale pratique (protocole complet sur modèle)\n15h00–15h30 : Bilan de formation et grille d'acquisition",
    methodesEvaluation: "QCM de positionnement initial, mises en situation pratiques quotidiennes, évaluation continue par observation, examen final théorique (QCM) et pratique (protocole complet sur modèle)",
    moyensPedagogiques: "Tables de massage professionnelles, huiles et produits bio adaptés, coussins de positionnement, mannequins anatomiques, supports pédagogiques illustrés, vidéos démonstratives",
    publicVise: "Masseurs/masseuses bien-être, kinésithérapeutes, sages-femmes, professionnels de la périnatalité souhaitant se spécialiser",
    delaiAcces: "14 jours avant le début de la session",
    dateDebut: "2025-11-03",
    dateFin: "2025-11-08",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris",
    nombreParticipants: "8",
    formateur: "Marie Fontaine",
  },
  {
    intitule: "Habilitation VTC – Préparation à l'examen (RS5637)",
    objectifs: "Préparer l'examen d'aptitude professionnelle de chauffeur VTC délivré par les CMA France : maîtriser la réglementation T3P, la sécurité routière, la gestion d'entreprise (micro-entrepreneur, fiscalité, facturation), la réglementation spécifique VTC (tarification, mise à disposition, statut), le français (compréhension écrite/orale) et l'anglais niveau A2, et préparer l'épreuve pratique d'admission (conduite, accueil client, itinéraire).",
    prerequis: "Permis B en cours de validité depuis plus de 3 ans (2 ans en conduite accompagnée), casier judiciaire compatible (B2), aptitude médicale délivrée par un médecin agréé préfecture, certificat PSC1 ou équivalent",
    duree: "140 heures (20 jours)",
    modalites: "mixte",
    tarif: "1 990 € HT par stagiaire",
    programme: "Module 1 – Réglementation T3P (21h) :\nCadre juridique du transport public particulier de personnes (loi Thévenoud, Code des transports), différences VTC/Taxi/LOTI, carte professionnelle, registre VTC, sanctions et contrôles\n\nModule 2 – Gestion d'entreprise (21h) :\nStatut micro-entrepreneur, régime fiscal et social, URSSAF, TVA, comptabilité simplifiée, business plan, financement, assurance flotte, choix du véhicule (achat/LLD/LOA)\n\nModule 3 – Sécurité routière (14h) :\nRappel du Code de la route, conduite défensive et économique, gestion de la fatigue, alcool/stupéfiants, premiers secours (PSC1), gestion des situations d'urgence (méthode PAS)\n\nModule 4 – Français (14h) :\nCompréhension écrite (consignes, contrats, documents administratifs), expression orale professionnelle, communication client, gestion des réclamations\n\nModule 5 – Anglais A2 (14h) :\nVocabulaire de l'accueil client, indications d'itinéraire, situations courantes (aéroport, hôtel, paiement), expressions de courtoisie\n\nModule 6 – Réglementation spécifique VTC (21h) :\nTarification (forfait/horokilométrique), interdictions (maraude, station de taxi), mise à disposition préalable, plateformes numériques (Uber, Bolt, Heetch), commissions, statut juridique du chauffeur de plateforme\n\nModule 7 – Développement commercial et qualité de service (14h) :\nRelation client, gestion des avis, fidélisation, image professionnelle, tenue vestimentaire, propreté du véhicule, ZFE-m\n\nModule 8 – Préparation à l'épreuve pratique d'admission (21h) :\nMises en situation : prise en charge client (aéroport, hôtel, gare), conduite avec client à bord, gestion d'itinéraire avec GPS, facturation embarquée, accueil multilingue, examens blancs",
    methodesEvaluation: "QCM de positionnement initial (10 questions), QCM intermédiaires par module, examens blancs CMA France (5 épreuves communes T3P + 2 épreuves spécifiques VTC), évaluation pratique sur véhicule école (épreuve d'admission), grille d'acquisition des compétences, bilan à chaud et à froid",
    moyensPedagogiques: "Salle équipée de PC, vidéoprojecteur, plateforme LMS Moodle (modules e-learning Code de la route VTC, QCM auto-corrigés), véhicule école climatisé équipé GPS et terminal de paiement, supports de cours réglementation T3P (CMA France), Code des transports à jour, simulateur de conduite, classeur stagiaire avec annales d'examens",
    publicVise: "Demandeurs d'emploi en reconversion, salariés souhaitant changer de métier, micro-entrepreneurs en création d'activité VTC, conducteurs souhaitant régulariser leur activité",
    delaiAcces: "14 jours avant le début de la session",
    dateDebut: "2025-10-06",
    dateFin: "2025-12-12",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle B2 + véhicule école",
    nombreParticipants: "8",
    formateur: "Alexandre Petit",
    codeRNCP: "RS5637",
  },
  {
    intitule: "TP Gestionnaire des Opérations de Transport Routier de Marchandises (GOTRM)",
    objectifs: "Préparer au Titre Professionnel Gestionnaire des Opérations de Transport Routier de Marchandises (GOTRM, sigle TP-01329, code RNCP40990, niveau 5, arrêté du 03/06/2025 publié au JO du 14/06/2025, date d'effet 24/08/2025) délivré par le Ministère du Travail. À l'issue de la formation, l'apprenant sera capable de : (1) concevoir, organiser, mettre en œuvre et piloter des prestations de transport routier de marchandises jusqu'à la clôture des dossiers, (2) piloter des trafics réguliers sous contrat de sous-traitance et (3) optimiser l'ensemble des moyens humains, matériels et financiers liés à l'activité de transport. Le titre procure par équivalence l'attestation de capacité professionnelle en transport routier de marchandises (>3,5 t) et de commissionnaire de transport.",
    prerequis: "Niveau Bac ou équivalent. Maîtrise du français écrit et oral. Maîtrise des outils bureautiques (Word, Excel, navigation web). Aisance avec les chiffres (calculs de prix de revient, marges, taux). Permis B souhaité. Bonne capacité d'organisation et de communication. Pour les apprentis : signature d'un contrat d'apprentissage ou de professionnalisation avec une entreprise de transport ou un service logistique.",
    duree: "765 heures sur 12 mois (485h en CFA + 280h minimum en entreprise)",
    modalites: "mixte",
    tarif: "8 400 € HT par apprenti (financement OPCO Mobilités via contrat d'apprentissage)",
    programme: "BLOC 1 / CCP1 – Concevoir, organiser, mettre en œuvre et piloter des prestations de transport routier de marchandises jusqu'à la clôture des dossiers (240h) :\n• Module 1.1 (60h) : Étude de faisabilité et tarification – Code des transports, ADR, ATP, CMR/TIR, calcul du PRK (prix de revient kilométrique), grilles tarifaires, indices CNR, formalisation de la proposition technique sous Word®/Excel®\n• Module 1.2 (70h) : Affectation, affrètement et planification – Choix des moyens, sélection et contrôle administratif des sous-traitants (licence, capacité, assurance RC), bourses de fret (B2P, Teleroute, Wtransnet), TMS (Akanea, Shippeo, Trans-iX), prise en compte des situations de handicap\n• Module 1.3 (60h) : Encadrement d'équipe de conducteurs – Règlement (CE) 561/2006, AETR, accord 35h transport, lecture chronotachygraphes numériques, plans de marche, déclaration des infractions, communication managériale\n• Module 1.4 (50h) : Coordination et clôture des dossiers – Suivi temps réel, gestion des aléas (panne, accident, refus livraison), réserves CMR, indicateurs OTIF, alertes hiérarchie\n\nBLOC 2 / CCP2 – Piloter les trafics réguliers sous contrat de sous-traitance (150h) :\n• Module 2.1 (55h) : Négociation et contractualisation – Contrat-type sous-traitance transport (décret 26/12/2017), clauses tarifaires, indexation gazole, négociation B2B, KPI contractuels\n• Module 2.2 (55h) : Supervision traction / groupage / dégroupage / camionnage – Hubs et plateformes messagerie, optimisation tournées (ORTEC, PTV, OptimoRoute), géolocalisation\n• Module 2.3 (40h) : Service après-vente transport – Litiges (avaries, manquants, retards), expertise contradictoire, indemnisations CMR, satisfaction client B2B\n\nBLOC 3 / CCP3 – Optimiser l'ensemble des moyens liés à l'activité de transport (95h) :\n• Module 3.1 (45h) : Animation et supervision de l'exploitation – Management d'équipe, conduite de réunion, briefings/débriefings, prévention des RPS dans le transport\n• Module 3.2 (50h) : Indicateurs de performance et mesures correctives – Tableau de bord exploitation (km/litre, taux de remplissage, taux de retour à vide, productivité conducteur, marge brute), reporting, PDCA, 5 pourquoi\n\nMODULES TRANSVERSAUX (en fil rouge sur les 485h) :\n• Veille réglementaire transport (sites legifrance, ministère des transports, FNTR, OTRE, AFTRAL)\n• Communication écrite/orale avec vocabulaire technique transport\n• Comportement orienté client et posture de service\n• Utilisation des TIC et outils numériques transport dans le respect des recommandations ANSSI\n\nPÉRIODE EN ENTREPRISE (280h minimum, intégrée au temps en entreprise pour les contrats d'alternance) :\n• Mise en pratique réelle dans un service exploitation d'une entreprise de transport public de marchandises ou d'un commissionnaire\n• Rédaction du document support du Questionnement à partir de production(s) (8 à 12 pages, 10 000 à 17 000 caractères) décrivant : l'entreprise et le service exploitation, une opération de rechargement, un aléa en cours de transport, une situation de litige, les procédures qualité/rentabilité, et l'analyse critique de chaque situation\n\nPRÉPARATION À LA SESSION D'EXAMEN (intégrée) :\n• Mise en situation professionnelle blanche en deux parties (5h + 5h) sur poste informatique avec dossier technique sous Word® et Excel®\n• Entretien technique blanc (1h00) avec 20 min de préparation\n• Questionnement à partir de production(s) blanc (30 min)\n• Entretien final blanc (30 min) sur la culture professionnelle du métier",
    methodesEvaluation: "Évaluations formatives par CCP : QCM réglementaire (RSE, AETR, Code des transports, ADR), études de cas tarifaires, mises en situation sur TMS pédagogique, jeux de rôle SAV/litiges, dossier d'analyse d'opérations vécues en entreprise. Évaluations sommatives blanches reproduisant la session du titre : Mise en situation professionnelle (10h en deux parties indépendantes sur deux jours), Entretien technique (1h), Questionnement à partir de productions (30 min), Entretien final (30 min). Grille d'acquisition des compétences par bloc, bilan à chaud et à froid.",
    moyensPedagogiques: "Salle de formation équipée de PC individuels avec Word®, Excel®, accès Internet et accès aux textes Legifrance. Logiciel TMS pédagogique (type Akanea Transport ou équivalent), logiciel de tournée (PTV, OptimoRoute), simulateur de bourse de fret. Plateforme LMS Moodle (modules e-learning RSE, AETR, Code des transports, QCM auto-corrigés). Documentation à jour : Code des transports, contrats-types DGITM, Convention CMR, IRU, conventions collectives transport routier (3085). Annales de sessions du titre. Supports AFTRAL/PROMOTRANS adaptés. Vidéoprojecteur, paperboard, classeur stagiaire avec exercices et corrigés. Accompagnement individualisé par un formateur référent et tutorat en entreprise.",
    publicVise: "Apprentis 16 à 29 ans révolus, demandeurs d'emploi, salariés en reconversion, conducteurs routiers évoluant vers l'exploitation, agents administratifs du transport souhaitant accéder à un poste d'exploitation, candidats VAE justifiant d'au moins 1 an d'expérience en service exploitation transport.",
    delaiAcces: "14 jours après signature du contrat d'apprentissage ou de la convention de formation – inscription conditionnée à la signature d'un contrat avec une entreprise de transport routier de marchandises ou un commissionnaire de transport.",
    dateDebut: "2025-09-08",
    dateFin: "2026-09-04",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle T1 (Transport-Logistique) + entreprises partenaires",
    nombreParticipants: "12",
    formateur: "Jean-Pierre Blanc",
    rythmeAlternance: "2 jours en CFA (lundi-mardi) / 3 jours en entreprise (mercredi-jeudi-vendredi)",
    codeRNCP: "RNCP40990",
  },
  {
    intitule: "HAYB FORMATIONS – TP GOTRM (Session intensive 5 jours)",
    objectifs: "Préparer la session d'examen du Titre Professionnel TP-01329 « Gestionnaire des Opérations de Transport Routier de Marchandises » (RNCP40990, niveau 5, arrêté du 03/06/2025 publié au JO du 14/06/2025). Session intensive de 5 jours destinée aux candidats déjà professionnels du transport souhaitant valider le titre par capitalisation des 3 CCP ou par session globale. À l'issue, le candidat sera prêt à présenter : (1) la mise en situation professionnelle (10h en deux parties indépendantes sur deux jours, dossier sous Word® et Excel®), (2) l'entretien technique (1h00), (3) le questionnement à partir de productions (30 min, document de 8 à 12 pages), (4) l'entretien final (30 min). Le titre procure par équivalence l'attestation de capacité professionnelle en transport routier de marchandises (>3,5 t) et de commissionnaire de transport.",
    prerequis: "Justifier d'une expérience professionnelle dans le transport routier de marchandises ou la logistique (minimum 1 an souhaité). Maîtrise du français écrit et oral. Maîtrise des outils bureautiques (Word, Excel, navigation web). Aisance avec les chiffres (PRK, marges, indices CNR). Permis B souhaité. Avoir rédigé en amont (ou s'engager à finaliser pendant la session) le document support du Questionnement à partir de productions (8 à 12 pages, 10 000 à 17 000 caractères).",
    duree: "35 heures sur 5 jours consécutifs (lundi au vendredi, 7h/jour)",
    modalites: "presentiel",
    tarif: "1 500 € HT par stagiaire (TVA 0 % – exonération article 261-4-4° du CGI)",
    programme: "JOUR 1 (lundi, 7h) – CCP1 partie 1 : Étude de faisabilité et tarification\n• Code des transports, ADR, ATP, Convention CMR/TIR\n• Calcul du prix de revient kilométrique (PRK), grilles tarifaires, indices CNR\n• Formalisation de la proposition technique sous Word®/Excel® (étude de cas)\n\nJOUR 2 (mardi, 7h) – CCP1 partie 2 : Affectation, affrètement, planification, encadrement conducteurs\n• Choix des moyens humains et matériels, contrôle administratif des sous-traitants (licence, capacité, RC)\n• Bourses de fret (B2P, Teleroute, Wtransnet), TMS pédagogique (Akanea, Trans-iX)\n• Règlement (CE) 561/2006, AETR, accord 35h transport, lecture chronotachygraphes numériques\n• Mise en situation : encadrement d'équipe, plans de marche, gestion des infractions\n\nJOUR 3 (mercredi, 7h) – CCP2 : Trafics réguliers et sous-traitance\n• Contrat-type sous-traitance transport (décret du 26/12/2017), clauses tarifaires et indexation gazole\n• Supervision traction / groupage / dégroupage / camionnage – hubs et plateformes messagerie\n• Optimisation tournées (PTV, OptimoRoute), géolocalisation, suivi temps réel\n• Service après-vente : litiges (avaries, manquants, retards), réserves CMR, indemnisations\n\nJOUR 4 (jeudi, 7h) – CCP3 : Optimisation des moyens et pilotage\n• Animation et supervision de l'exploitation, conduite de réunion, briefings/débriefings\n• Tableau de bord exploitation : km/litre, taux de remplissage, taux de retour à vide, productivité conducteur, marge brute par client\n• Reporting direction, plans d'actions correctives, démarche d'amélioration continue (PDCA, 5 pourquoi)\n• Préparation de l'entretien final sur la culture professionnelle du métier\n\nJOUR 5 (vendredi, 7h) – Examen blanc complet et finalisation\n• Mise en situation professionnelle blanche (matin) sur poste informatique avec dossier technique sous Word® et Excel®\n• Entretien technique blanc (après-midi) avec 20 min de préparation\n• Questionnement à partir de productions blanc (30 min) sur le document rédigé en amont par le candidat\n• Entretien final blanc (30 min) – débriefing collectif et plan de révision personnalisé jusqu'à la session officielle",
    methodesEvaluation: "Évaluations formatives quotidiennes : QCM réglementaire (RSE, AETR, Code des transports, ADR), études de cas tarifaires sur Excel®, mises en situation sur TMS pédagogique, jeux de rôle SAV/litiges, analyse critique des productions du candidat. Évaluation sommative blanche le jour 5 reproduisant fidèlement la session du titre (mise en situation 10h compressées sur la journée + entretiens). Grille d'acquisition des compétences par CCP. Bilan à chaud le dernier jour, bilan à froid à 3 mois.",
    moyensPedagogiques: "Salle de formation équipée de PC individuels avec Word®, Excel®, accès Internet et accès aux textes Legifrance. Logiciel TMS pédagogique (type Akanea Transport ou équivalent), simulateur de bourse de fret. Plateforme LMS de révision (modules e-learning RSE, AETR, Code des transports, QCM auto-corrigés disponibles 6 mois). Documentation à jour : Code des transports, contrats-types DGITM, Convention CMR, IRU, conventions collectives transport routier (3085). Annales des sessions du titre. Vidéoprojecteur, paperboard, classeur stagiaire avec exercices et corrigés. Accompagnement individualisé par un formateur référent du domaine transport.",
    publicVise: "Conducteurs routiers évoluant vers l'exploitation, agents administratifs du transport souhaitant accéder à un poste d'exploitation, exploitants déjà en poste souhaitant valider leur titre par capitalisation des 3 CCP, candidats VAE justifiant d'au moins 1 an d'expérience en service exploitation transport.",
    delaiAcces: "14 jours après signature de la convention de formation et règlement de la facture (1 500 € HT par virement bancaire).",
    dateDebut: "2025-01-13",
    dateFin: "2025-09-26",
    lieu: "HAYB FORMATIONS – 32 RUE DE PARIS, 92100 BOULOGNE-BILLANCOURT",
    nombreParticipants: "10",
    formateur: "Mesbah Morad",
    rythmeAlternance: "Sessions hebdomadaires en présentiel (lundi au vendredi, 7h/jour)",
    codeRNCP: "RNCP40990",
  },
  {
    intitule: "Gestionnaire des opérations de transport routier de marchandises (TP-01329 – RNCP40990)",
    objectifs: "Préparer et présenter la session d'examen du Titre professionnel TP-01329 « Gestionnaire des opérations de transport routier de marchandises » (RNCP40990, millésime 03, niveau 5, arrêté du 03/06/2025 publié au JO du 14/06/2025, date d'effet 24/08/2025). La session se déroule du 01 au 03 septembre pour 10 candidats et comprend : la mise en situation professionnelle (10h00 en 2 parties de 5h00 sur 2 jours distincts), l'entretien technique (1h00 dont 20 min de préparation), le questionnement à partir de production(s) (30 min) et l'entretien final (30 min). Chaque candidat dispose d'un livret d'évaluations passées en cours de formation (ECF) et d'un dossier professionnel (DP).",
    prerequis: "Dossier d'inscription complet (pièce d'identité, CV, attestations d'expérience), dossier professionnel (DP) renseigné et signé, livret ECF complété par l'organisme de formation, maîtrise des outils bureautiques Word® et Excel®.",
    duree: "12h00 d'épreuves par candidat – session collective sur 3 jours",
    modalites: "presentiel",
    tarif: "1 500 € HT par candidat (TVA 0 % – exonération article 261-4-4° du CGI)",
    programme: "JOUR 1 (01/09) – Mise en situation professionnelle, partie 1 (5h00) : périmètre CCP1 – étude de faisabilité et tarification, affectation/affrètement/planification, encadrement de conducteurs, coordination et suivi des opérations. Production d'un dossier technique sous Word® incluant des travaux sous Excel®, sous surveillance, accès internet limité aux textes législatifs et réglementaires, fichiers personnels interdits.\n\nJOUR 2 (02/09) – Mise en situation professionnelle, partie 2 (5h00) : périmètre CCP2 + CCP3 – négociation et contractualisation de la sous-traitance, supervision traction/groupage/dégroupage/camionnage, service après-vente, animation du service exploitation, indicateurs de performance et mesures correctives.\n\nJOUR 3 (03/09) – Entretien technique (1h00, dont 20 min de préparation non décomptées), questionnement à partir de production(s) (30 min), entretien final (30 min) devant le jury (HAMMOUTI Mimoune / MAATOUG Amar), puis délibération.",
    methodesEvaluation: "Évaluation par le jury sur la base : (1) des résultats de la mise en situation professionnelle en deux parties, (2) du dossier professionnel (DP) renseigné par le candidat, (3) des résultats des évaluations passées en cours de formation (livret ECF), (4) de l'entretien final. Grille d'évaluation jury reprenant les 50 critères de performance des 9 compétences professionnelles des 3 CCP.",
    moyensPedagogiques: "Salle d'examen équipée de postes informatiques individuels (Word®, Excel®), accès internet restreint aux textes législatifs et réglementaires, surveillants de salle, matrice des fichiers AC1/AC2, documentation réglementaire (Code des transports, contrats types, Convention CMR).",
    publicVise: "Candidats issus d'un parcours de formation continue, candidats VAE et candidats en capitalisation de CCP dans le domaine du transport routier de marchandises.",
    delaiAcces: "Inscription clôturée 14 jours avant la date de session – convocation adressée à chaque candidat au minimum 15 jours avant l'épreuve.",
    dateDebut: "2026-09-01",
    dateFin: "2026-09-03",
    lieu: "HAYB FORMATIONS – 32 RUE DE PARIS, 92100 BOULOGNE-BILLANCOURT",
    nombreParticipants: "10",
    formateur: "Mesbah Morad",
    codeRNCP: "RNCP40990",
  },

  {
    intitule: "Bac Professionnel Pilote de Ligne de Production (PLP)",
    objectifs: "Former des techniciens capables de préparer, conduire et réguler une ligne de production automatisée ou semi-automatisée dans les secteurs industriels (agroalimentaire, pharmacie, cosmétique, papier-carton, électronique, métallurgie, automobile, textile, céramique, traitement des déchets). À l'issue de la formation, le titulaire sera capable de : organiser la production (A1), conduire l'équipement de production (A2), intervenir et réguler durant les opérations (A3), appliquer et faire appliquer les règles QSSE – Qualité, Santé, Sécurité, Environnement (A4) et participer à l'optimisation des opérations (A5). Le diplôme prépare également au premier encadrement d'atelier et fait le lien entre la production, la maintenance et la gestion de production.",
    prerequis: "Être âgé de 16 à 29 ans révolus (apprentissage) ou tout public en formation continue, niveau 3ème minimum, signature d'un contrat d'apprentissage ou de professionnalisation avec une entreprise industrielle, aptitude médicale au travail en équipes alternantes (postes 3x8), motivation pour les métiers de l'industrie de process",
    duree: "1850 heures sur 24 mois (675h en CFA + 1175h en entreprise)",
    modalites: "mixte",
    tarif: "9 200 € HT (financement OPCO via contrat d'apprentissage)",
    programme: "BLOC 1 – ORGANISER LA PRODUCTION (A1) :\n• A1T1 Approvisionner et préparer les installations, machines et accessoires\n• A1T2 Régler et mettre en production selon le document de réglage, le dossier machine et le manuel de poste (lancement ou changement de production)\n• A1T3 Ordonnancer, organiser, préparer la production à venir\n• A1T4 Assurer la continuité de la production (changement d'équipe, transmission de consignes)\n\nBLOC 2 – CONDUIRE L'ÉQUIPEMENT DE PRODUCTION (A2) :\n• A2T1 Conduire la ligne, y compris depuis un poste de commandes centralisées\n• A2T2 Conduire différents postes opérateurs de la ligne de production\n• A2T3 Poursuivre une production à la prise de poste selon les instructions et modes opératoires\n• A2T4 Renseigner les documents de suivi de la production\n• A2T5 Réaliser les opérations de maintenance préventive de premier niveau\n• A2T6 Gérer l'activité et les moyens de la ligne ou du système de production techniquement coordonné\n• A2T7 Assurer la circulation de l'information concernant la production\n• A2T8 Vérifier la bonne exécution des inspections et travaux périodiques de maintenance préventive\n\nBLOC 3 – INTERVENIR ET RÉGULER DURANT LES OPÉRATIONS (A3) :\n• A3T1 Corriger les dérives de la production dans les situations connues\n• A3T2 Alerter en cas de dysfonctionnement et mettre en œuvre le mode opératoire adapté\n• A3T3 Conduire le système de production en mode dégradé\n• A3T4 Réagir aux situations non prévues (dysfonctionnements, aléas)\n• A3T5 Réaliser les opérations de maintenance corrective de premier niveau\n• A3T6 Être en appui à la fonction support pour la maintenance de niveau 2\n\nBLOC 4 – HYGIÈNE, SANTÉ, SÉCURITÉ, ENVIRONNEMENT (A4) :\n• A4T1 Identifier les risques liés à l'intervention et à son environnement, prendre en compte le plan de prévention\n• A4T2 Appliquer les règles d'hygiène, de santé et d'environnement\n• A4T3 Accompagner le personnel de production dans la mise en œuvre des nouvelles procédures QSSE\n\nBLOC 5 – OPTIMISATION DES OPÉRATIONS (A5) :\n• A5T1 Proposer des pistes d'amélioration\n• A5T2 Accompagner le personnel de production dans la mise en place des plans d'actions\n• A5T3 Collecter les informations auprès du personnel concernant les difficultés de production\n• A5T4 Identifier les sources d'amélioration et formuler des propositions\n• A5T5 Accompagner à la prise de poste et expliquer procédures et modes opératoires\n\nSAVOIRS ASSOCIÉS :\n• S1 – Analyse fonctionnelle et structurelle des systèmes de production\n• S2 – Étude des constituants des systèmes de production\n• S3 – Informatique industrielle et automatique (S31 informatique, S32 automatique)\n• S4 – Organisation et gestion de production (GPAO, ordonnancement, flux)\n• S5 – Qualité et contrôle dans le système de production (SPC, MSP, AMDEC)\n• S6 – Communication professionnelle et compte rendu (oral, écrit, numérique)\n• S7 – Maintenance des équipements (préventive, corrective, niveaux 1 et 2)\n• S8 – Hygiène, santé, sécurité, environnement (QSSE, document unique, EPI)\n• S9 – Procédés et processus de production (continus, discontinus, mixtes)\n\nENSEIGNEMENTS GÉNÉRAUX (Bac Pro) :\nFrançais, Histoire-Géographie-EMC, Mathématiques, Sciences Physiques et Chimiques, Langue vivante (Anglais), Arts Appliqués, EPS, Économie-Gestion, Prévention-Santé-Environnement (PSE)",
    methodesEvaluation: "Contrôle en Cours de Formation (CCF) sur les 5 blocs de compétences professionnelles, épreuves ponctuelles terminales (E1 Épreuve scientifique, E2 Analyse d'une situation professionnelle, E3 Épreuve prenant en compte la formation en milieu professionnel – sous-épreuves E31 Pratique de pilotage en entreprise, E32 Présentation d'un dossier d'activités, E33 Économie-gestion, E34 PSE), épreuves générales (E4 Langue vivante, E5 Français/Histoire-Géo/EMC, E6 Arts appliqués, E7 EPS), QCM de positionnement initial, évaluations formatives par bloc, mises en situation pratiques sur ligne pédagogique, dossier d'activités professionnelles (DAP) rédigé en entreprise, soutenance orale devant jury professionnel, grille d'observation en entreprise par le maître d'apprentissage",
    moyensPedagogiques: "Plateau technique pédagogique reproduisant une ligne de production industrielle (convoyeurs, automates programmables Schneider/Siemens, supervision, robotique, capteurs), salles de cours équipées (vidéoprojecteur, PC), logiciels de GPAO et d'ordonnancement, simulateurs de procédés, plateforme LMS pour les modules à distance (cours, QCM, suivi), notices techniques constructeurs, dossiers machines, manuels de poste, EPI fournis (chaussures de sécurité, casque, lunettes, bouchons), accompagnement individualisé par un référent pédagogique et un maître d'apprentissage en entreprise, livret d'apprentissage tripartite (CFA / apprenti / entreprise)",
    publicVise: "Apprentis 16-29 ans, demandeurs d'emploi en reconversion industrielle, salariés en contrat de professionnalisation, public en alternance dans les secteurs : agroalimentaire, pharmacie, cosmétique, transformation pâtes-papiers-cartons, électronique, métallurgie, sidérurgie, automobile, textile, cuirs et peaux, céramique, traitement des déchets",
    delaiAcces: "14 jours avant le début de la session – inscription conditionnée à la signature d'un contrat d'apprentissage avec une entreprise d'accueil",
    dateDebut: "2025-09-01",
    dateFin: "2027-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Plateau technique industriel + entreprises partenaires",
    nombreParticipants: "12",
    formateur: "Jean-Pierre Blanc",
    rythmeAlternance: "1 semaine en CFA / 3 semaines en entreprise (rythme alternant pour s'adapter aux postes en équipes 3x8)",
    codeRNCP: "RNCP35808",
  },
  {
    intitule: "CAP Conducteur Routier de Marchandises – Option Livraisons Longue Distance",
    objectifs: "Former des conducteurs routiers opérationnels capables d'exercer le métier de conducteur de véhicules articulés (permis CE) pour le transport de marchandises générales sur longues distances, en compte propre ou compte d'autrui. À l'issue de la formation, l'apprenti sera capable de : (1) préparer et clôturer l'opération de transport routier – identifier les contraintes, vérifier l'adéquation du véhicule avec la marchandise, établir le plan de chargement, planifier et gérer ses temps de conduite et de repos en fonction des aléas, renseigner et restituer les documents, rendre compte aux services compétents ; (2) réaliser le transport routier – contrôler la conformité du véhicule et des équipements, effectuer les manœuvres et l'attelage/dételage en toute sécurité, conduire un véhicule articulé de manière rationnelle (écoconduite), charger/décharger/caler/arrimer la marchandise, utiliser le chronotachygraphe numérique 2e génération et les outils embarqués de conduite ; (3) appliquer les procédures liées à la santé, la sûreté et l'environnement – identifier et trier les déchets, appliquer les procédures de sûreté des biens et des personnes, gérer un incident ou un contrôle routier. Le CAP inclut la préparation et le passage du permis B, C puis CE et de la Carte de Qualification de Conducteur (CQC), ainsi que les CACES R489 catégories 1A et 3.",
    prerequis: "Être âgé de 16 à 29 ans révolus pour le contrat d'apprentissage (ou tout public éligible en formation continue, VAE ou candidat de 3 ans d'expérience), niveau 3ème validé minimum, signature d'un contrat d'apprentissage avec une entreprise de transport routier de marchandises, aptitude médicale à la conduite poids lourd (visite médicale préfecture obligatoire avant inscription au permis C/CE), casier judiciaire vierge (B2) compatible avec l'obtention de la CQC, maîtrise du français oral et écrit niveau A2 minimum, permis B (voiture) acquis ou en cours d'acquisition au démarrage de la formation.",
    duree: "1850 heures sur 24 mois (800h en CFA sur 2 années scolaires + 1050h en entreprise, incluant 12 semaines – 420h – de PFMP obligatoires pour les statuts scolaires, intégralement en entreprise pour les apprentis)",
    modalites: "mixte",
    tarif: "10 200 € HT sur 24 mois (financement OPCO Mobilités via contrat d'apprentissage – NPEC 2026 applicable)",
    programme: "BLOC 1 – PRÉPARER ET CLÔTURER L'OPÉRATION DE TRANSPORT ROUTIER (option Livraisons longue distance) :\n• Documents conducteur, véhicule et marchandises : permis CE, CQC, carte conducteur chronotachygraphe, carte grise, assurance, contrôle technique, lettre de voiture CMR, ordre de mission, documents douaniers (T1, T2, EX1)\n• Adéquation véhicule articulé / marchandise : tracteurs routiers, semi-remorques (tautliner, frigo, benne, citerne), PTRA jusqu'à 44T, répartition des charges par essieu, arrimage EN 12195\n• Plan de chargement et préparation d'itinéraire longue distance : cartographie européenne, restrictions de circulation (interdictions WE/fériés), péages, zones transfrontalières, parkings sécurisés certifiés ESPORG\n• RSE, AETR et temps de conduite : Règlement (CE) 561/2006, accord AETR, chronotachygraphe numérique 2e génération, pauses, repos journalier/hebdomadaire normal et réduit, double équipage, dérogations art. 12\n• Clôture : rapport de tournée, réserves CMR, bordereaux de livraison, transmission des données chronotachygraphe, débriefing exploitation\n\nBLOC 2 – RÉALISER LE TRANSPORT ROUTIER :\n• Prise en charge et manœuvre : contrôle de départ (niveaux, pneus, éclairages), attelage/dételage d'un véhicule articulé, manœuvres en sécurité (créneau, demi-tour, mise à quai)\n• Permis B, C puis CE avec formation initiale et examen officiel (ETG + pratique plateau + pratique circulation)\n• Carte de Qualification de Conducteur (CQC) – formation initiale 140h ou 280h selon parcours, tests finaux\n• Conduite rationnelle et écoconduite : anticipation, allure économique, régulation de vitesse, limiteur, freinage moteur, régime moteur optimal, réduction de la consommation (-10%)\n• Manutention et CACES R489 catégorie 1A (transpalette électrique) et catégorie 3 (chariot frontal jusqu'à 6t)\n• Instrumentation de bord et communication : chronotachygraphe numérique, GPS poids lourds, téléphonie main-libre, TMS embarqués, gestion de la fatigue, communication exploitation\n• Gestion d'incident, d'accident et de contrôle routier : constat amiable, mise en sécurité, contrôle DREAL/gendarmerie, tolérance zéro alcool\n\nBLOC 3 – APPLIQUER LES PROCÉDURES LIÉES À LA SANTÉ, LA SÛRETÉ ET L'ENVIRONNEMENT :\n• Santé et prévention : TMS, fatigue et micro-sommeil, hygiène de vie, gestes et postures (PRAP 2S), SST\n• Sûreté des biens et des personnes : stationnement sécurisé, contrôle d'intrusion, procédures anti-vol, plombages, scellés\n• Environnement : tri des déchets, bordereaux de suivi (BSD), écoconduite, réduction CO2, Crit'Air, ZFE\n\nENSEIGNEMENTS GÉNÉRAUX CAP :\n• Français et Histoire-Géographie-EMC\n• Mathématiques et Physique-Chimie (mécanique du freinage, chimie des carburants et AdBlue)\n• Éducation Physique et Sportive adaptée au métier\n• Prévention-Santé-Environnement (PSE)\n• Langue vivante étrangère – Anglais niveau A2 (vocabulaire transport, CMR en anglais, échanges aux quais étrangers)\n\nPFMP / ALTERNANCE EN ENTREPRISE (12 semaines pour les scolaires, 3 semaines sur 4 pour les apprentis) :\n• Accompagnement par un maître d'apprentissage titulaire du permis CE depuis plus de 3 ans\n• Livret d'apprentissage tripartite (CFA / apprenti / entreprise)\n• Tournées accompagnées puis en autonomie progressive\n• Visites du formateur référent CFA en entreprise (2 minimum par an)",
    methodesEvaluation: "Contrôle en Cours de Formation (CCF) sur les blocs professionnels BC01, BC02 (option), BC03 et BC04, évaluation pratique sur véhicule articulé au centre d'examen permis CE agréé, épreuves ponctuelles terminales sur les blocs généraux (BC05 Français/HG-EMC, BC06 Maths/Physique-Chimie, BC07 EPS, BC08 PSE, BC09 Langue vivante A2), QCM de positionnement initial, évaluations formatives par bloc, mises en situation pratiques (manœuvres, arrimage, écoconduite mesurée sur parcours d'évaluation), examen officiel du permis C puis CE (Épreuve Théorique Générale + plateau + circulation), validation CQC, validation CACES R489 1A et 3, dossier professionnel d'activités, soutenance orale devant jury professionnel, grille d'observation en entreprise renseignée par le maître d'apprentissage",
    moyensPedagogiques: "Plateau technique pédagogique : parc de véhicules école (tracteurs routiers + semi-remorques) homologués auto-école poids lourd, zone de manœuvre (créneau, rangement porte à droite, mise à quai), simulateurs de conduite poids lourd 3 écrans, chronotachygraphes numériques 2e génération de démonstration, chariots élévateurs pour CACES R489 1A et 3, quai de chargement pédagogique, zone d'arrimage. Salles de cours équipées (vidéoprojecteur, PC individuels, accès Internet, accès Legifrance). Documentation à jour : Code de la route, Code des transports, Convention CMR, accords AETR, conventions collectives transports routiers (3085). Plateforme LMS (modules e-learning RSE/AETR/ADR, QCM Code de la route et Code des transports, annales ETG). EPI fournis (chaussures de sécurité, gilet haute visibilité, gants). Livret d'apprentissage tripartite, carnet de liaison CFA-entreprise. Accompagnement individualisé par un formateur référent titulaire du permis CE et moniteur d'auto-école poids lourd (CCP ECSR option groupe lourd).",
    publicVise: "Apprentis 16-29 ans révolus souhaitant exercer le métier de conducteur routier longue distance, demandeurs d'emploi en reconversion vers le transport routier, salariés en contrat de professionnalisation, candidats VAE justifiant d'au moins 1 an d'expérience en conduite poids lourd, candidats justifiant de 3 années d'activités professionnelles (épreuve ponctuelle).",
    delaiAcces: "14 jours avant le début de la session – inscription conditionnée à la signature d'un contrat d'apprentissage avec une entreprise de transport routier de marchandises, à l'aptitude médicale à la conduite poids lourd et à la transmission du dossier complet (CV, pièce d'identité, justificatif de diplôme, casier B2, attestation de l'employeur).",
    dateDebut: "2026-09-01",
    dateFin: "2028-06-30",
    lieu: "CFA Transport & Logistique – 25 avenue de la Formation Professionnelle, 75008 Paris – Plateau technique poids lourd + entreprises partenaires",
    nombreParticipants: "12",
    formateur: "Jean-Pierre Blanc",
    rythmeAlternance: "1 semaine en CFA / 3 semaines en entreprise (sur l'ensemble du cycle 2 ans)",
    codeRNCP: "RNCP40995",
  },
  {
    intitule: "CAP Maintenance des véhicules – Option A Voitures Particulières (Mécanique automobile)",
    objectifs: "Former des mécaniciens automobiles capables d'assurer la maintenance périodique et corrective des véhicules particuliers thermiques, hybrides et électriques. À l'issue de la formation, le titulaire sera capable de : (1) accueillir le client et réceptionner le véhicule (prise en charge, ordre de réparation), (2) réaliser les opérations d'entretien périodique (vidanges, freinage, distribution, pneumatiques, climatisation), (3) diagnostiquer une panne mécanique, électrique ou électronique simple à l'aide de la valise diagnostic (OBD II), (4) remplacer ou réparer les organes défectueux (embrayage, suspension, direction, échappement, batterie HT pour VE/VH), (5) effectuer les contrôles et essais après intervention, (6) restituer le véhicule au client en expliquant l'intervention. Préparation aux habilitations électriques B1L/B2L/BCL pour l'intervention sur véhicules hybrides et électriques.",
    prerequis: "Niveau 3ème minimum, signature d'un contrat d'apprentissage avec un garage ou une concession automobile, motivation pour les métiers de l'automobile, aptitude au travail en atelier (port de charges, station debout), pas de contre-indication médicale à la manipulation d'huiles et solvants.",
    duree: "1100 heures sur 24 mois (450h en CFA + 650h en entreprise)",
    modalites: "mixte",
    tarif: "8 800 € HT (financement OPCO Mobilités via contrat d'apprentissage)",
    programme: "BLOC 1 – RÉALISATION D'INTERVENTIONS DE MAINTENANCE PÉRIODIQUE ET CORRECTIVE :\n• Module 1.1 (60h) : Accueil client et prise en charge du véhicule – Ordre de réparation, devis, communication client, sécurité atelier (EPI, levage)\n• Module 1.2 (80h) : Maintenance périodique – Vidange moteur/boîte, filtres (huile, air, habitacle, gazole), freinage (plaquettes, disques, étriers, liquide DOT4), distribution (courroie/chaîne), pneumatiques (équilibrage, géométrie 3D)\n• Module 1.3 (90h) : Maintenance corrective mécanique – Embrayage (volant moteur bi-masse), suspension (amortisseurs, biellettes, rotules), direction (crémaillère, pompe DA), échappement (FAP, catalyseur, sondes lambda)\n• Module 1.4 (60h) : Climatisation – Habilitation manipulation fluides frigorigènes (Catégorie V – arrêté du 30/06/2008), recharge R134a/R1234yf, détection de fuites\n\nBLOC 2 – DIAGNOSTIC SUR LES SYSTÈMES MÉCANIQUES, ÉLECTRIQUES ET ÉLECTRONIQUES :\n• Module 2.1 (70h) : Diagnostic électrique et électronique – Lecture de schémas, multimètre, oscilloscope, valise diagnostic multimarque (Bosch KTS, Delphi, Launch X431), lecture des codes défaut OBD II\n• Module 2.2 (50h) : Véhicules hybrides et électriques – Chaîne de traction HT, batterie lithium-ion, freinage régénératif, habilitations B1L/B2L/BCL (NF C 18-550), consignation/déconsignation\n• Module 2.3 (40h) : Communication multiplexée – Bus CAN, LIN, FlexRay, identification des calculateurs, reprogrammation simple\n\nENSEIGNEMENTS GÉNÉRAUX (CAP) :\nFrançais, Histoire-Géographie-EMC, Mathématiques-Sciences Physiques, Anglais, EPS, Prévention-Santé-Environnement (PSE), Chef-d'œuvre",
    methodesEvaluation: "Contrôle en Cours de Formation (CCF) sur les 2 blocs professionnels (EP1 Réalisation d'interventions, EP2 Diagnostic), épreuves ponctuelles enseignements généraux (EG1 Français/HG/EMC, EG2 Mathématiques-Sciences, EG3 EPS, EG4 PSE, EG5 LV Anglais facultatif), QCM de positionnement, mises en situation atelier, dossier d'activités professionnelles, livret d'apprentissage tripartite (CFA/apprenti/entreprise), grille d'observation par le maître d'apprentissage",
    moyensPedagogiques: "Atelier pédagogique équipé (ponts élévateurs 2 et 4 colonnes, démonte-pneus, équilibreuse, banc de géométrie 3D Hunter, station de climatisation R134a/R1234yf, valises diagnostic Bosch KTS/Launch X431, oscilloscope Pico, banc d'essai injection), véhicules pédagogiques thermiques/hybrides/électriques, EPI fournis (chaussures S3, gants, lunettes, gants isolants classe 0 pour HT), documentation technique (RTA, ETAI, AutoData), plateforme LMS pour cours et QCM, accompagnement individualisé",
    publicVise: "Apprentis 16-29 ans, demandeurs d'emploi en reconversion vers la mécanique automobile, salariés en contrat de professionnalisation, personnes ayant une appétence pour la mécanique et l'électronique embarquée",
    delaiAcces: "14 jours après signature du contrat d'apprentissage avec une entreprise de la maintenance automobile (garage indépendant, concession, MRA, succursale)",
    dateDebut: "2025-09-01",
    dateFin: "2027-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Atelier mécanique pédagogique + entreprises partenaires",
    nombreParticipants: "12",
    formateur: "Jean-Pierre Blanc",
    rythmeAlternance: "2 jours en CFA (lundi-mardi) / 3 jours en entreprise (mercredi-jeudi-vendredi)",
    codeRNCP: "RNCP36796",
  },
  {
    intitule: "Accompagnement VAE – CAP Maintenance des véhicules option A Voitures Particulières (RNCP36796)",
    objectifs: "Accompagner le candidat dans sa démarche de Validation des Acquis de l'Expérience pour l'obtention du CAP Maintenance des véhicules option A Voitures Particulières (niveau 3). Analyser le parcours professionnel en mécanique automobile, préparer le dossier de faisabilité, rédiger le dossier de validation en lien avec le référentiel RNCP36796 (réalisation d'interventions de maintenance et diagnostic), et préparer le candidat à l'entretien devant le jury professionnel.",
    prerequis: "Justifier d'une expérience en rapport direct avec la certification visée, sans durée minimale (loi n° 2022-1598 du 21 décembre 2022) : activités de maintenance automobile (entretien périodique, diagnostic, remplacement d'organes mécaniques/électriques sur véhicules particuliers). Avoir un projet VAE validé par un conseiller en évolution professionnelle (CEP) ou lors de l'entretien de faisabilité.",
    duree: "28 heures (4 semaines)",
    modalites: "mixte",
    tarif: "2 400 € HT par candidat",
    programme: "Semaine 1 (7h) : Analyse du parcours professionnel en mécanique automobile, aide à la préparation du dossier de faisabilité, positionnement du candidat par rapport au référentiel RNCP36796 (2 blocs de compétences), recueil des preuves d'expérience (attestations employeur, fiches de paie, ordres de réparation)\nSemaine 2 (7h) : Début de rédaction du dossier de validation, identification et formalisation des compétences acquises (maintenance périodique, freinage, distribution, climatisation, suspension, direction, diagnostic électronique), structuration des expériences professionnelles avec exemples concrets d'interventions\nSemaine 3 (8h) : Rédaction approfondie du dossier de validation, mise en lien systématique avec les 2 blocs du référentiel RNCP36796 (Bloc 1 Réalisation d'interventions de maintenance périodique et corrective, Bloc 2 Diagnostic sur les systèmes mécaniques/électriques/électroniques), description détaillée d'au moins 2 activités significatives par bloc\nSemaine 4 (6h) : Finalisation du dossier, constitution du portefeuille de preuves (photos d'interventions, schémas, ordres de réparation anonymisés, attestations), préparation à l'oral devant le jury, simulation d'entretien avec mise en situation pratique (lecture de schéma électrique, interprétation d'un code défaut OBD)",
    methodesEvaluation: "Évaluation continue de la progression du dossier de validation, grille de positionnement par bloc de compétences RNCP36796, simulation d'entretien jury avec grille d'observation (capacité à expliciter les choix techniques, à analyser une panne, à respecter les règles de sécurité), auto-évaluation du candidat à chaque étape",
    moyensPedagogiques: "Accompagnement individuel par un référent VAE expert mécanique automobile, référentiel RNCP36796 complet, modèles de dossiers de faisabilité et de validation, grilles d'analyse des compétences mécaniques, supports méthodologiques de rédaction (méthode STAR : Situation – Tâche – Action – Résultat), documentation technique (RTA, schémas électriques), visioconférence pour les séances à distance (Teams/Zoom)",
    publicVise: "Mécaniciens automobiles, techniciens de maintenance, dépanneurs-remorqueurs, contrôleurs techniques, vendeurs en pièces de rechange avec expérience atelier, toute personne justifiant d'une expérience significative dans la maintenance des véhicules particuliers (garage, concession, MRA, flotte d'entreprise)",
    delaiAcces: "14 jours après validation du projet VAE et de l'entretien de faisabilité",
    dateDebut: "2026-04-06",
    dateFin: "2026-05-01",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle A1 + accompagnement à distance",
    nombreParticipants: "1",
    formateur: "Jean-Pierre Blanc",
    codeRNCP: "RNCP36796",
  },
  {
    intitule: "Bilan de compétences – CAP Maintenance des véhicules / Mécanique automobile",
    objectifs: "Permettre au bénéficiaire d'analyser ses compétences professionnelles et personnelles, ses aptitudes et ses motivations afin de définir un projet professionnel et, le cas échéant, un projet de formation dans le secteur de la maintenance automobile. Conformément aux articles L.6313-4 et R.6313-4 à R.6313-8 du Code du travail, le bilan se déroule en 3 phases : (1) phase préliminaire, (2) phase d'investigation, (3) phase de conclusion. Identifier les passerelles possibles vers les métiers de l'automobile (mécanicien, électricien automobile, technicien VE/VH, contrôleur technique, conseiller service après-vente).",
    prerequis: "Être salarié, demandeur d'emploi, indépendant ou en reconversion. Avoir une motivation à engager une réflexion sur son parcours professionnel. Aucun prérequis de diplôme ou d'expérience. Le bilan est mobilisable via le CPF (code 202), un plan de développement des compétences, un congé de reclassement ou en financement personnel.",
    duree: "28 heures (4 semaines, dont 24h en face-à-face/visio et 4h de travail personnel)",
    modalites: "mixte",
    tarif: "1 990 € net de TVA (exonération article 261-4-4°a du CGI) – éligible CPF code 202",
    programme: "PHASE 1 – PRÉLIMINAIRE (Semaine 1, 6h dont 2h travail personnel) :\n• Entretien d'accueil individuel (2h) : analyse de la demande, présentation de la méthodologie, signature de la convention tripartite (bénéficiaire / organisme / financeur), engagement de confidentialité\n• Définition des objectifs personnalisés du bilan, identification des facteurs déclencheurs (lassitude, mobilité, reconversion, projet entrepreneurial dans la mécanique)\n• Travail personnel (2h) : auto-questionnaires sur les valeurs, intérêts professionnels, histoire de vie\n• Entretien de cadrage (2h) : restitution des auto-questionnaires, clarification du contrat pédagogique\n\nPHASE 2 – INVESTIGATION (Semaines 2-3, 16h dont 2h travail personnel) :\n• Module 2.1 (4h) : Analyse du parcours professionnel et personnel – Cartographie des expériences, identification des compétences transférables (techniques, relationnelles, organisationnelles)\n• Module 2.2 (4h) : Tests psychométriques et d'orientation – Inventaire des intérêts professionnels (RIASEC de Holland), test de personnalité (MBTI ou Big Five), test d'aptitudes mécaniques et logiques (test Bennett, raisonnement spatial)\n• Module 2.3 (4h) : Exploration des métiers de l'automobile – Fiches ROME I1604 (mécanique automobile), I1603 (carrosserie), I1607 (réparation cycles/motos), I1310 (maintenance véhicules industriels), témoignages vidéo, enquêtes métier auprès de professionnels (ANFA, GNFA)\n• Module 2.4 (4h) : Étude du marché du travail – Bassin d'emploi local (Pôle emploi/France Travail, ANFA Observatoire), tensions du marché (mécanicien VE/VH très recherché), grilles de salaires Convention Collective Services de l'Automobile (IDCC 1090)\n• Travail personnel (2h) : enquêtes métier téléphoniques, immersion en entreprise (PMSMP)\n\nPHASE 3 – CONCLUSION (Semaine 4, 6h) :\n• Élaboration du projet professionnel principal et d'un projet alternatif (ex : VAE CAP Maintenance véhicules, formation ECSR, création de garage indépendant)\n• Construction du plan d'action concret : étapes, ressources mobilisables (CPF, Transitions Pro, France Travail, OPCO Mobilités), calendrier sur 6-12 mois, indicateurs de suivi\n• Entretien de synthèse (3h) : restitution orale, remise du document de synthèse confidentiel (propriété exclusive du bénéficiaire selon art. R.6313-7), recommandations\n• Entretien de suivi à 6 mois (1h, inclus) pour évaluer la mise en œuvre du projet",
    methodesEvaluation: "Entretiens individuels semi-directifs, auto-évaluations à chaque phase, tests psychométriques normés (RIASEC, MBTI, Bennett), grilles d'analyse du parcours, questionnaire de satisfaction à chaud (fin de bilan) et à froid (à 6 mois), document de synthèse confidentiel remis au bénéficiaire (art. R.6313-7 du Code du travail) – aucun résultat n'est communiqué au financeur sans accord écrit du bénéficiaire",
    moyensPedagogiques: "Accompagnement individuel par un consultant en bilan de compétences certifié (Qualiopi action de bilan de compétences), salle d'entretien confidentielle, plateforme de tests en ligne (Central Test, PerformanSe), accès aux référentiels métiers (ROME, RNCP, ANFA Observatoire), documentation sectorielle automobile (publications ANFA, GNFA, FNAA, Mobilians), visioconférence sécurisée (Teams/Zoom) pour les séances à distance, document de synthèse remis au format papier et numérique",
    publicVise: "Salariés du secteur automobile souhaitant évoluer (mécanicien vers chef d'atelier, conseiller service), demandeurs d'emploi en reconversion vers la mécanique, salariés d'autres secteurs envisageant une reconversion automobile (notamment vers les métiers VE/VH en tension), indépendants envisageant une création de garage, personnes en congé de reclassement",
    delaiAcces: "14 jours après signature de la convention tripartite et validation du financement (CPF, Transitions Pro, employeur, financement personnel)",
    dateDebut: "2025-11-03",
    dateFin: "2025-11-28",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle confidentielle BC1 + visioconférence",
    nombreParticipants: "1",
    formateur: "Catherine Dubois",
  },
  {
    intitule: "Bilan de compétences – Pâtisserie & Cake Design",
    objectifs: "Permettre au bénéficiaire d'analyser ses compétences professionnelles et personnelles, ses aptitudes et ses motivations afin de définir un projet professionnel et, le cas échéant, un projet de formation dans les métiers de la pâtisserie et du cake design (pâtissier(e), cake designer, chef(fe) de laboratoire pâtisserie, créateur(trice) d'atelier de pâtisserie événementielle, vendeur(se) conseil en pâtisserie boutique). Conformément aux articles L.6313-4 et R.6313-4 à R.6313-8 du Code du travail, le bilan se déroule en 3 phases : (1) préliminaire, (2) investigation, (3) conclusion. Vérifier la faisabilité d'un projet en boutique, atelier indépendant, événementiel (mariages, baby showers, cake design) ou reconversion vers le CAP Pâtissier.",
    prerequis: "Être salarié, demandeur d'emploi, indépendant ou en reconversion. Avoir une motivation à engager une réflexion sur son parcours professionnel dans les métiers de bouche et de la création culinaire. Aucun prérequis de diplôme ou d'expérience. Mobilisable via CPF (code 202), plan de développement des compétences, congé de reclassement ou financement personnel.",
    duree: "18 heures sur 2 à 5 mois (12h d'entretien individuel + 6h de travail personnel guidé, hors entretien préalable gratuit de 1h et suivi à 6 mois inclus)",
    modalites: "mixte",
    tarif: "1 990 € net de TVA (exonération article 261-4-4°a du CGI) – éligible CPF code 202",
    programme: "ENTRETIEN PRÉALABLE (1h, gratuit et sans engagement) : vérification que le bilan répondra aux attentes du bénéficiaire, présentation de la méthodologie, recueil du projet et des contraintes (horaires en laboratoire, station debout, créativité, allergènes, hygiène HACCP).\n\nPHASE 1 – PRÉLIMINAIRE (2h d'entretien + 1h de travail personnel) :\n• Entretien d'accueil individuel : analyse de la demande, signature de la convention tripartite (bénéficiaire / organisme / financeur), engagement de confidentialité\n• Définition des objectifs personnalisés (reconversion, création de pâtisserie, spécialisation cake design / wedding cakes / numbercakes)\n• Auto-questionnaires sur les valeurs, intérêts artistiques et sensoriels, histoire de vie\n\nPHASE 2 – INVESTIGATION (8h d'entretien + 4h de travail personnel) :\n• Module 2.1 (2h) – Analyse du parcours : cartographie des expériences, compétences transférables (rigueur, créativité, sens du goût, gestion des commandes)\n• Module 2.2 (2h) – Tests psychométriques : RIASEC (profil Artistique/Réaliste), test de personnalité, test d'aptitudes manuelles et de créativité\n• Module 2.3 (2h) – Exploration des métiers : fiches ROME D1104 (Pâtisserie, confiserie, chocolaterie et glacerie), D1102 (Boulangerie – viennoiserie), D1106 (Vente en alimentation), témoignages de cake designers, enquêtes métier auprès de chefs pâtissiers et de créateurs d'ateliers\n• Module 2.4 (2h) – Étude du marché : tensions sur les métiers de bouche (CNIEL, Confédération Nationale de la Pâtisserie), grilles de salaires Convention Collective Pâtisserie (IDCC 1267), opportunités événementiel (mariages, baby showers, anniversaires personnalisés), tendances cake design (drip cakes, numbercakes, gâteaux sculptés, fleurs en sucre)\n• Travail personnel (4h) : enquêtes métier auprès de 2 professionnels minimum, immersion possible en laboratoire ou atelier (PMSMP), visites de boutiques de référence\n\nPHASE 3 – CONCLUSION (2h d'entretien + 1h de travail personnel) :\n• Élaboration du projet principal (ex : ouverture d'un atelier cake design événementiel, CAP Pâtissier en candidat libre, intégration en laboratoire d'hôtel-restaurant) et d'un projet alternatif\n• Construction du plan d'action : étapes, formations (CAP Pâtissier, CAP Chocolatier-Confiseur, Mention Complémentaire Pâtisserie, formations cake design en école spécialisée Lenôtre / Ferrandi / Bellouet), financements (CPF, Transitions Pro, France Travail, ACRE/ARCE pour la création), calendrier sur 6-12 mois\n• Entretien de synthèse : restitution orale, remise du document de synthèse confidentiel (propriété exclusive du bénéficiaire selon art. R.6313-7)\n\nSUIVI À 6 MOIS (inclus, non comptabilisé dans les 18 heures) : entretien de suivi pour évaluer la mise en œuvre du projet et ajuster le plan d'action si nécessaire.",
    methodesEvaluation: "Entretiens individuels semi-directifs, auto-évaluations à chaque phase, tests psychométriques normés (RIASEC, test de créativité, aptitudes manuelles), grilles d'analyse du parcours, questionnaire de satisfaction à chaud (fin de bilan) et à froid (à 6 mois), document de synthèse confidentiel remis au bénéficiaire (art. R.6313-7) – aucun résultat n'est communiqué au financeur sans accord écrit du bénéficiaire.",
    moyensPedagogiques: "Accompagnement individuel par un consultant en bilan de compétences certifié (Qualiopi action de bilan de compétences) ayant une expertise des métiers de bouche, salle d'entretien confidentielle dans les locaux de BAKERY SOFYIA, plateforme de tests en ligne (Central Test), accès aux référentiels métiers (ROME D1104, RNCP CAP Pâtissier), documentation sectorielle (Confédération Nationale de la Pâtisserie, magazines Fou de Pâtisserie / Le Journal du Pâtissier), visioconférence sécurisée (Teams/Zoom) pour les séances à distance, possibilité de visite d'un laboratoire de pâtisserie, document de synthèse remis au format papier et numérique.",
    publicVise: "Salariés des métiers de bouche souhaitant évoluer (commis vers pâtissier confirmé, vente boutique vers laboratoire), demandeurs d'emploi en reconversion vers la pâtisserie ou le cake design, salariés d'autres secteurs en projet de reconversion artistique et culinaire (notamment vers la création d'atelier événementiel), indépendants envisageant l'ouverture d'une boutique ou d'un atelier de cake design, personnes en congé de reclassement.",
    delaiAcces: "14 jours après signature de la convention tripartite et validation du financement (CPF, Transitions Pro, employeur, financement personnel).",
    dateDebut: "2025-03-03",
    dateFin: "2025-06-02",
    lieu: "En présentiel dans les locaux de BAKERY SOFYIA, à distance par visioconférence ou en format mixte (présentiel/distanciel) selon les besoins du bénéficiaire",
    nombreParticipants: "1",
    formateur: "Catherine Dubois",
  },
  {
    intitule: "Bilan de compétences – Manager : évaluer et développer ses compétences managériales",
    objectifs: "Permettre au bénéficiaire d'analyser ses compétences professionnelles et personnelles, ses aptitudes et ses motivations afin de définir un projet professionnel lié à l'encadrement (prise d'un premier poste de manager, évolution vers un poste de manager intermédiaire, repositionnement dans une filière d'expertise) et, le cas échéant, un projet de formation. À l'issue du bilan, le bénéficiaire aura : évalué ses compétences sur les dix familles du référentiel managérial (techniques, transversales, gestion de projet, comportementales, management d'équipe, gestion du changement, culture d'entreprise, stratégie, innovation et agilité, diversité et inclusion) ; identifié son style de management, ses points d'appui et ses axes de progrès ; confronté son projet à la réalité du métier par une enquête auprès de managers en poste ; construit un plan d'action à 6 mois et un scénario alternatif, formalisés dans un document de synthèse confidentiel.",
    prerequis: "Être salarié, demandeur d'emploi, agent public ou indépendant, avec ou sans expérience d'encadrement (manager en poste, référent ou tuteur, expert pressenti pour encadrer). Avoir une motivation à engager une réflexion sur sa place dans le management. Aucun prérequis de diplôme. Mobilisable via CPF (code 202), plan de développement des compétences ou financement personnel.",
    duree: "22 heures sur 6 à 12 semaines (16h d'entretiens individuels + 6h de travail personnel guidé, hors entretien préalable gratuit de 1h et entretien de suivi à 6 mois inclus)",
    modalites: "distanciel",
    tarif: "1 990 € net de TVA (exonération article 261-4-4°a du CGI) – éligible CPF code 202",
    programme: "ENTRETIEN PRÉALABLE (1h, gratuit et sans engagement) : information sur le bilan, vérification de l'adéquation à la demande (prise de poste, évolution, remise en question du rôle de manager), présentation de la méthodologie et des modalités à distance.\n\nPHASE 1 – PRÉLIMINAIRE (3h) :\n• Entretien d'analyse du besoin : situation, déclencheur, place du management dans le projet, contraintes, financement, consentement (art. L6313-4)\n• Test de positionnement managérial (20 situations) et restitution\n• Définition des objectifs personnalisés du bilan, signature de la convention ou du contrat, engagement de confidentialité\n\nPHASE 2 – INVESTIGATION (14h dont 5h de travail personnel) :\n• Module 2.1 (2h) – Analyse du parcours et portefeuille de compétences : récits d'expériences selon la méthode STAR, compétences managériales acquises sans titre (tutorat, référent, chef de projet)\n• Module 2.2 (2h) – Référentiel des dix compétences du manager : auto-évaluation sur 4 niveaux et confrontation aux preuves\n• Module 2.3 (2h) – Personnalité, valeurs et motivations : test de personnalité, questionnaire d'intérêts, valeurs au travail, rapport au pouvoir et à la responsabilité\n• Module 2.4 (2h) – Styles de management et mises en situation : leadership situationnel, délégation, entretien de recadrage (méthode DESC), feedback, gestion des conflits\n• Module 2.5 (1h) – Cadre légal et responsabilités du manager : obligation de sécurité, prévention des risques psychosociaux, harcèlement, non-discrimination, entretien professionnel\n• Travail personnel (5h) : exercices du support de cours, enquête métier auprès de deux managers en poste, analyse SWOT de son service\n\nPHASE 3 – CONCLUSION (5h dont 1h de travail personnel) :\n• Comparaison des scénarios : prise de poste, montée progressive en responsabilité, filière d'expertise\n• Construction du plan d'action à 6 mois : formations (fondamentaux du management, conduite d'entretiens, gestion de projet), financements, échéances, indicateurs de réussite\n• Entretien de synthèse : restitution orale, remise du document de synthèse confidentiel (propriété exclusive du bénéficiaire, art. R6313-7)\n\nSUIVI À 6 MOIS (inclus, non comptabilisé dans les 22 heures) : entretien de suivi de la mise en œuvre du plan d'action.",
    methodesEvaluation: "Entretiens individuels semi-directifs, test de positionnement managérial corrigé (20 situations), auto-évaluation des dix compétences managériales confrontée aux preuves (récits STAR), test de personnalité et questionnaire de valeurs, mises en situation d'entretien (recadrage, feedback), exercices corrigés du support de cours, enquête métier, questionnaires de satisfaction à chaud (fin de bilan) et à froid (à 6 mois). Le document de synthèse est remis au seul bénéficiaire (art. R6313-7) ; aucun résultat n'est communiqué au financeur ou à l'employeur sans son accord.",
    moyensPedagogiques: "Accompagnement individuel par un consultant unique, entretiens en visioconférence sécurisée (Google Meet / Zoom) avec partage d'écran, support de cours « Manager » (17 chapitres : référentiel des dix compétences, apports, 13 exercices et leurs corrigés, registre de veille), test de positionnement et grilles d'auto-évaluation numériques, guide d'enquête métier, trame de plan d'action, ressources documentaires (Légifrance, INRS, ANACT, APEC, France Travail, France Compétences), document de synthèse remis au format numérique.",
    publicVise: "Managers de proximité ou intermédiaires souhaitant faire le point sur leur pratique ou évoluer ; experts, référents et tuteurs pressentis pour encadrer ; managers en questionnement sur leur rôle (surcharge, perte de sens, souhait de revenir à l'expertise) ; demandeurs d'emploi visant un poste d'encadrement ; créateurs d'entreprise appelés à recruter et animer une équipe.",
    delaiAcces: "14 jours après signature de la convention ou du contrat et validation du financement (CPF, employeur, financement personnel).",
    dateDebut: "2026-10-12",
    dateFin: "2026-12-11",
    lieu: "Google Meet / Zoom",
    nombreParticipants: "1",
    formateur: "",
  },
  {
    intitule: "Bilan de compétences – Fabrication du papier et du carton",
    objectifs: "Permettre au bénéficiaire d'analyser ses compétences professionnelles et personnelles, ses aptitudes et ses motivations afin de définir un projet professionnel et, le cas échéant, un projet de formation dans le secteur de la fabrication du papier et du carton (conducteur(trice) de machine à papier, conducteur(trice) de ligne de transformation, opérateur(trice) cartonnerie, technicien(ne) de production papier-carton, chef(fe) d'équipe industrie papetière, technicien(ne) qualité/environnement papeterie). Conformément aux articles L.6313-4 et R.6313-4 à R.6313-8 du Code du travail, le bilan se déroule en 3 phases : (1) préliminaire, (2) investigation, (3) conclusion. Identifier les passerelles vers les métiers de l'industrie papetière, de l'emballage carton et de la transformation des matériaux fibreux.",
    prerequis: "Être salarié, demandeur d'emploi, indépendant ou en reconversion. Avoir une motivation à engager une réflexion sur son parcours professionnel dans l'industrie papetière, l'emballage carton ou la transformation. Aucun prérequis de diplôme ni d'expérience. Mobilisable via CPF (code 202), plan de développement des compétences, congé de reclassement ou financement personnel.",
    duree: "24 heures (4 semaines, dont 20h en face-à-face/visio et 4h de travail personnel)",
    modalites: "mixte",
    tarif: "1 990 € net de TVA (exonération article 261-4-4°a du CGI) – éligible CPF code 202",
    programme: "ENTRETIEN PRÉALABLE (1h, gratuit et sans engagement) : vérification de l'adéquation du bilan, présentation de la méthodologie, recueil du projet et des contraintes spécifiques à l'industrie papetière (travail posté en 3x8 ou 5x8, environnement chaud/humide, sécurité machine, exigences qualité).\n\nPHASE 1 – PRÉLIMINAIRE (Semaine 1, 5h dont 1h travail personnel) :\n• Entretien d'accueil individuel (2h) : analyse de la demande, signature de la convention tripartite (bénéficiaire / organisme / financeur), engagement de confidentialité\n• Définition des objectifs personnalisés (évolution vers conduite de machine à papier, transformation carton ondulé, qualité/environnement, encadrement d'équipe)\n• Travail personnel (1h) : auto-questionnaires sur les valeurs, intérêts professionnels, histoire de vie\n• Entretien de cadrage (2h) : restitution, clarification du contrat pédagogique\n\nPHASE 2 – INVESTIGATION (Semaines 2-3, 13h dont 2h travail personnel) :\n• Module 2.1 (3h) : Analyse du parcours – Cartographie des expériences, compétences transférables (conduite de ligne, maintenance de 1er niveau, lecture de paramètres process, contrôle qualité, sécurité)\n• Module 2.2 (3h) : Tests psychométriques – RIASEC (profil Réaliste/Investigateur fréquent en industrie), test de personnalité, aptitudes techniques et logiques, raisonnement spatial\n• Module 2.3 (3h) : Exploration des métiers du papier-carton – Fiches ROME H2701 (Pilotage d'installation énergétique et pétrochimique), H2502 (Management et ingénierie de production), H3303 (Préparation de matières et produits industriels – broyage, mélange), H3402 (Conduite d'installation de transformation et de finissage des métaux et matériaux), témoignages de conducteurs de machine à papier et de cartonneries (COPACEL, UNIDIS, ATIP)\n• Module 2.4 (2h) : Étude du marché du travail – Bassin d'emploi (sites papetiers et cartonneries en France : Norske Skog, Smurfit Kappa, DS Smith, Saica, International Paper, Sical), tensions sur les conducteurs de machine (métier en tension forte), grilles de salaires Convention Collective Nationale de la Production des Papiers, Cartons et Celluloses (IDCC 707) et CCN de la Transformation des Papiers et Cartons (IDCC 489), évolutions liées à la transition écologique et au recyclage\n• Travail personnel (2h) : enquêtes métier auprès de 2 professionnels minimum (conducteur machine, technicien qualité), visite virtuelle d'usine, immersion possible en entreprise (PMSMP)\n\nPHASE 3 – CONCLUSION (Semaine 4, 5h dont 1h travail personnel) :\n• Élaboration du projet principal (ex : CQP Conducteur de machine de production papier-carton, BTS Pilotage de Procédés, formation transformation carton ondulé) et d'un projet alternatif\n• Construction du plan d'action : étapes, formations (CQP Conducteur de machine à papier, CQP Conducteur de ligne de transformation, BTS Pilotage des procédés, licence pro PAGORA, formation HSE/environnement papetier), financements (CPF, Transitions Pro, OPCO 2i, France Travail), calendrier sur 6-12 mois\n• Entretien de synthèse (3h) : restitution orale, remise du document de synthèse confidentiel (propriété exclusive du bénéficiaire selon art. R.6313-7), recommandations\n• Travail personnel (1h) : appropriation du plan d'action\n• Entretien de suivi à 6 mois (1h, inclus) pour évaluer la mise en œuvre",
    methodesEvaluation: "Entretiens individuels semi-directifs, auto-évaluations à chaque phase, tests psychométriques normés (RIASEC, test d'aptitudes techniques), grilles d'analyse du parcours, questionnaire de satisfaction à chaud (fin de bilan) et à froid (à 6 mois), document de synthèse confidentiel remis au bénéficiaire (art. R.6313-7) – aucun résultat n'est communiqué au financeur sans accord écrit du bénéficiaire.",
    moyensPedagogiques: "Accompagnement individuel par un consultant en bilan de compétences certifié (Qualiopi action de bilan de compétences) ayant une connaissance du secteur industriel papetier, salle d'entretien confidentielle, plateforme de tests en ligne (Central Test, PerformanSe), accès aux référentiels métiers (ROME H2701/H3303/H3402, RNCP CQP papier-carton, BTS Pilotage des Procédés), documentation sectorielle (COPACEL, UNIDIS, ATIP, Pôle PAGORA Grenoble INP), visioconférence sécurisée (Teams/Zoom) pour les séances à distance, document de synthèse remis au format papier et numérique.",
    publicVise: "Opérateurs et conducteurs de ligne en industrie papetière ou cartonnerie souhaitant évoluer (vers conduite de machine à papier, transformation, qualité, encadrement), demandeurs d'emploi en reconversion vers les métiers de l'industrie en tension, salariés d'autres secteurs industriels (chimie, agroalimentaire, plasturgie) envisageant une transition vers le papier-carton, personnes en congé de reclassement suite à fermeture de site, indépendants envisageant un projet dans le négoce ou la transformation d'emballages carton.",
    delaiAcces: "14 jours après signature de la convention tripartite et validation du financement (CPF, Transitions Pro, employeur, financement personnel).",
    dateDebut: "2026-02-02",
    dateFin: "2026-02-27",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle confidentielle BC1 + visioconférence",
    nombreParticipants: "1",
    formateur: "Catherine Dubois",
  },
  {
    intitule: "Reconversion et transition professionnelle",
    objectifs: "OBJECTIF PÉDAGOGIQUE : Permettre aux apprenants de mieux se connaître en identifiant leurs compétences, valeurs, intérêts et motivations.\n\n• Évaluation des compétences techniques et comportementales pour identifier les points forts et les domaines à améliorer.\n• Analyse des compétences techniques (savoir-faire spécifiques au domaine d'activité) et comportementales (communication, travail en équipe, gestion du temps).\n• Analyse des expériences professionnelles : emplois précédents, responsabilités, compétences acquises.\n• Valorisation des formations et qualifications (diplômes, certifications, formations complémentaires).\n• Accompagnement à la concrétisation des projets et réalisations professionnels.\n• Aider les apprenants à clarifier leur projet professionnel et définir un plan d'action pour atteindre leurs objectifs de carrière.\n• Proposer des recommandations pour le développement des compétences identifiées comme axes d'amélioration.\n• Renforcer la motivation et l'engagement en impliquant activement l'apprenant dans son propre développement professionnel.\n\nRÉSULTATS ATTENDUS : à l'issue du bilan, l'apprenant obtient :\n• Une meilleure connaissance de soi (forces, compétences, axes d'amélioration).\n• Un plan d'action personnalisé (recommandations concrètes et étapes à suivre).\n• Une orientation de carrière clarifiée, alignée avec ses aspirations et compétences.\n• Des opportunités de développement (formations, stages, expériences pratiques).",
    prerequis: "Aucun prérequis de diplôme ni d'expérience. Maîtrise de base du français (oral et écrit) recommandée pour suivre les apports théoriques et rédiger les livrables (projet professionnel, fiche métier, portefeuille de compétences, plan d'action).",
    duree: "28 heures (4 semaines à raison d'une journée de 7h par semaine)",
    modalites: "présentiel",
    tarif: "1 600 € net de TVA (exonération article 261-4-4°a du CGI)",
    programme: "CONTENU GÉNÉRAL : Le bilan de compétences est un processus permettant à toute personne de faire le point sur ses compétences, aptitudes et motivations. Il vise à aider les apprenants à mieux se connaître pour orienter leur carrière et leur développement professionnel.\n\nMÉTHODOLOGIE en plusieurs étapes :\n• Entretien initial : évaluation des attentes et besoins de l'apprenant.\n• Analyse des compétences : utilisation de questionnaires et d'entretiens pour évaluer les compétences techniques et comportementales.\n• Synthèse : restitution des résultats et élaboration d'un plan d'action personnalisé.\n\nMODULE 1 – Bilan et orientation professionnelle (Semaine 1, 7h) :\n• Entretien initial : analyse des attentes, des besoins et des facteurs déclencheurs de la reconversion\n• Analyse du parcours professionnel et personnel (cartographie des expériences, événements clés)\n• Identification des compétences transférables (techniques, relationnelles, organisationnelles) et des soft skills\n• Définition du projet professionnel (valeurs, intérêts, motivations, contraintes personnelles)\n• Travail sur les freins et leviers à la reconversion\n• Livrable : Projet professionnel validé\n\nMODULE 2 – Découverte des métiers et secteurs porteurs (Semaine 2, 7h) :\n• Analyse du marché de l'emploi : sources d'information (France Travail, INSEE, DARES, Observatoires de branche)\n• Étude des secteurs porteurs : numérique, transition écologique, santé/médico-social, services à la personne, BTP, transport-logistique, hôtellerie-restauration\n• Méthodologie d'enquête métier : préparation du guide d'entretien, prise de contact, conduite de l'entretien, restitution\n• Découverte du référentiel ROME et des fiches métiers\n• Livrable : Fiche métier ciblé\n\nMODULE 3 – Compétences transversales (Semaine 3, 7h) :\n• Communication professionnelle : prise de parole, écoute active, communication non-violente, posture professionnelle\n• Organisation et gestion du temps : matrice d'Eisenhower, méthode GTD, planification hebdomadaire\n• Outils numériques de base : messagerie professionnelle, traitement de texte (Word/Google Docs), tableur (Excel/Sheets), navigation web, espace France Travail / Mon Compte Formation\n• Mise à jour du CV et du profil LinkedIn\n• Livrable : Portefeuille de compétences\n\nMODULE 4 – Parcours spécialisé selon le projet (Semaine 4 – matinée + après-midi 1, 7h) :\n• Projets salariat : compétences techniques métier, formations qualifiantes/certifiantes (RNCP, RS), écosystème employeurs du bassin\n• Projets indépendants / création d'activité : statuts juridiques (micro-entreprise, EI, EURL, SASU), bases comptables et fiscales, étude de marché simplifiée, business model canvas, financements (ARCE, ACRE, NACRE, prêts d'honneur)\n• Accompagnement individualisé selon le projet\n• Livrable : Plan professionnel détaillé\n\nMODULE 5 – Insertion et sécurisation du parcours (Semaine 4 – après-midi 2, 7h) :\n• Techniques de recherche d'emploi : ciblage entreprises, candidatures spontanées, réseau professionnel, plateformes (LinkedIn, France Travail, APEC, Indeed)\n• Préparation aux entretiens : téléphonique, face-à-face, visio, méthode STAR, gestion du stress\n• Financements et dispositifs d'aide : CPF, Transitions Pro (PTP), Démission-Reconversion, AIF France Travail, CEP, aides régionales\n• Présentation finale du projet professionnel devant le formateur\n\nRÉSULTATS ET RECOMMANDATIONS : à la fin du bilan, un rapport détaillé est remis à l'apprenant incluant les forces identifiées (points forts et compétences clés), les axes de développement (domaines à améliorer), et un plan d'action (recommandations de formations ou stages).\n\nRESSOURCES ET SOUTIEN : ateliers de développement (sessions sur les compétences identifiées) et accompagnement personnalisé (suivi individuel pour atteindre les objectifs fixés).\n\nPOINTS FORTS DÉVELOPPÉS : compétences techniques solides (maîtrise des logiciels), excellente communication (capacité à exprimer clairement les idées et à écouter), travail en équipe (aptitude à collaborer), gestion du temps (priorisation des tâches), adaptabilité (capacité à s'ajuster).\n\nTYPE DE PARCOURS : mixte – individualisé et modularisé.",
    methodesEvaluation: "Évaluation des compétences techniques et comportementales par questionnaires, auto-positionnement et entretiens semi-directifs à chaque module. Validation des livrables intermédiaires (projet professionnel validé, fiche métier ciblé, portefeuille de compétences, plan professionnel détaillé). Présentation finale du projet professionnel devant le formateur (15 min de présentation + 10 min d'échanges) avec grille d'évaluation (clarté du projet, réalisme, plan d'action structuré, identification des ressources). Rapport détaillé remis à l'apprenant à l'issue du bilan (forces identifiées, axes de développement, plan d'action). Questionnaire de satisfaction à chaud en fin de formation et bilan à froid à 3 mois pour mesurer la mise en œuvre effective du projet.",
    moyensPedagogiques: "Salle de formation équipée (vidéoprojecteur, paperboard, PC stagiaires avec accès Internet, accès aux plateformes France Travail, Mon Compte Formation, LinkedIn). Supports pédagogiques individuels (livret stagiaire, fiches méthodologiques, modèles de CV/lettres de motivation, trame projet professionnel, trame business model canvas). Questionnaires d'évaluation des compétences techniques et comportementales, tests d'orientation (RIASEC, intérêts professionnels). Documentation à jour : référentiels ROME, fiches métiers France Travail, études sectorielles DARES/INSEE, guides création d'entreprise BPI France/CCI. Ateliers de développement et accompagnement personnalisé (suivi individuel) par un formateur consultant en évolution professionnelle expérimenté. Témoignages vidéo de personnes ayant réussi leur reconversion. Parcours mixte individualisé et modularisé.",
    publicVise: "Salariés en réflexion sur leur évolution ou en projet de reconversion, non-salariés / indépendants souhaitant réorienter leur activité, demandeurs d'emploi en repositionnement professionnel, adultes en reconversion professionnelle (changement de métier, retour à l'emploi après une interruption, transition vers une activité indépendante).",
    delaiAcces: "14 jours après signature de la convention de formation et validation du financement (CPF, Transitions Pro, France Travail, employeur, financement personnel).",
    dateDebut: "2025-11-03",
    dateFin: "2025-11-28",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle BC2",
    nombreParticipants: "8",
    formateur: "Catherine Dubois",
  },
  {
    intitule: "BTS Gestion de la PME (RNCP38363)",
    objectifs: "Préparer au BTS Gestion de la PME (diplôme d'État de niveau 5 / Bac+2). Former des collaborateurs polyvalents du dirigeant de PME, capables de : (1) gérer la relation avec les clients et les fournisseurs (prospection, administration des ventes, achats, suivi comptable), (2) participer à la gestion des risques (veille, démarche qualité, risques financiers et numériques, RGPD), (3) gérer le personnel et contribuer à la GRH (paie, recrutement, GPEC, climat social), (4) soutenir le fonctionnement et le développement de la PME (système d'information, analyse financière, communication globale, développement commercial).",
    prerequis: "Être titulaire d'un diplôme de niveau 4 (baccalauréat général, technologique ou professionnel) ou équivalent. Tests de positionnement écrit (français, mathématiques, culture générale) et entretien de motivation à l'entrée. Maîtrise du français écrit et oral indispensable, niveau B1 minimum en LV étrangère (anglais conseillé).",
    duree: "1 350 heures réparties sur 2 ans (24 mois) en centre de formation + 12 semaines minimum de stage en entreprise (PME de 5 à 50 salariés)",
    modalites: "mixte",
    tarif: "9 800 € net de TVA pour le cycle complet (financement OPCO en alternance, CPF, Région, autofinancement)",
    programme: "ANNÉE 1 (675h) :\n• Culture générale et expression française (90h) : techniques de l'écrit et de l'oral, synthèse de documents, écriture personnelle\n• LV étrangère A – Anglais professionnel niveau B2 (90h) : business English, correspondance commerciale, négociation\n• Culture économique, juridique et managériale (CEJM, 120h) : intégration de l'entreprise, régulation, organisation, numérique\n• CEJM appliqué (30h) : application des notions à la PME\n• Atelier de professionnalisation (120h) : ateliers transversaux, projet, soutenance\n• Bloc 1 – Relation clients/fournisseurs (180h) : GRC, administration des ventes, achats, comptabilité commerciale\n• Bloc 2 – Gestion des risques (120h) : veille, gestion de projet, démarche qualité, ISO 31000\n• Stage en entreprise – 1ère période (6 semaines, 210h) : observation, intégration, missions confiées\n\nANNÉE 2 (675h) :\n• Culture générale et expression (90h)\n• LV étrangère A (90h)\n• CEJM (120h)\n• CEJM appliqué (30h)\n• Atelier de professionnalisation (120h) : préparation aux épreuves orales E6, E7\n• Bloc 3 – Gestion du personnel et GRH (120h) : administration du personnel, paie, recrutement, GPEC, plan de développement des compétences\n• Bloc 4 – Soutien au fonctionnement et développement (150h) : SI/PGI, GED, analyse financière (SIG, ratios, CAF), communication globale, RSE, développement commercial\n• Stage en entreprise – 2ème période (6 semaines, 210h) : autonomie, conduite de mission complète, élaboration du dossier professionnel\n\nÉPREUVES D'EXAMEN :\n• E1 Culture générale et expression (écrit 4h, coef. 4)\n• E2 LV étrangère A (oral 30 min, coef. 3)\n• E3 CEJM + CEJM appliqué (écrit 4h + 3h, coef. 6)\n• E4 Gérer la relation clients/fournisseurs (oral CCF ou écrit 4h + oral 30 min, coef. 6)\n• E5 Participer à la gestion des risques (écrit 2h30, coef. 4)\n• E6 Gérer le personnel et contribuer à la GRH (oral 30 min, coef. 4)\n• E7 Communication (oral 30 min) + Analyse de la rentabilité (écrit 4h30), coef. 5",
    methodesEvaluation: "Évaluations diagnostiques en début de chaque module, contrôle continu (devoirs sur table, études de cas, cas pratiques en PGI), évaluations sommatives en fin de bloc, BTS blancs en fin d'année 1 et au cours de l'année 2, soutenances orales préparatoires aux épreuves E6 et E7, dossier professionnel rédigé en année 2 (situations vécues en stage), grilles d'évaluation conformes au référentiel BTS GPME 2018, examen final national en juin de l'année 2 sous l'autorité du recteur d'académie.",
    moyensPedagogiques: "Salles de cours équipées (vidéoprojecteur, paperboard, PC stagiaires), salle informatique avec PGI Sage 100 + EBP + Odoo accessibles, plateforme LMS (Moodle) pour les ressources et l'auto-évaluation, manuels Nathan/Foucher Édition 2024 pour chaque bloc, accès aux bases documentaires (Légifrance, INSEE, France Travail, Pappers), abonnement aux revues professionnelles (Les Échos, Capital, Chef d'Entreprise), licences Microsoft 365 (Excel, Word, PowerPoint, Teams, OneDrive, Power BI), CRM HubSpot Free, simulateur de paie Silae Démo, outils collaboratifs (Trello, Klaxoon), tutorat individuel pour le suivi des stages, livret d'apprentissage numérique partagé entre stagiaire / formateur / tuteur entreprise.",
    publicVise: "Bacheliers (général, technologique STMG, professionnel Gestion-Administration / Métiers de l'Accueil), demandeurs d'emploi en reconversion vers les métiers administratifs et de gestion, salariés en évolution professionnelle (Pro-A, CPF, PTP), candidats à la VAE justifiant d'expériences en gestion de PME.",
    delaiAcces: "30 jours après dépôt du dossier de candidature et entretien de positionnement (rentrée annuelle en septembre, possibilité d'entrée différée jusqu'au 31 décembre selon places disponibles)",
    dateDebut: "2025-09-01",
    dateFin: "2027-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle BTS-GPME (cours) + entreprise d'accueil (alternance) + classe virtuelle Teams (cours à distance pour la modalité mixte)",
    nombreParticipants: "16",
    formateur: "Catherine Dubois (référente pédagogique BTS GPME)",
    rythmeAlternance: "2 jours en centre de formation (lundi-mardi) / 3 jours en entreprise (mercredi-jeudi-vendredi) en année 1 ; 1 jour en centre / 4 jours en entreprise en année 2",
    codeRNCP: "RNCP38363",
  },
  {
    intitule: "BTS Management commercial opérationnel (RNCP38362)",
    objectifs: "Préparer au BTS Management commercial opérationnel (MCO) – diplôme d'État de niveau 5 / Bac+2. Former des managers opérationnels d'unité commerciale capables de : (1) développer la relation client et la vente conseil en contexte omnicanal (veille, études commerciales, vente, fidélisation), (2) animer et dynamiser l'offre commerciale (assortiment, merchandising, communication 360°, évaluation des actions), (3) gérer les opérations courantes et budgétiser l'activité (stocks, approvisionnements, caisse, performance), (4) manager l'équipe commerciale (planning, recrutement, animation, évaluation des performances individuelles et collectives).",
    prerequis: "Être titulaire d'un diplôme de niveau 4 (baccalauréat général, technologique STMG ou professionnel Métiers du commerce et de la vente / Métiers de l'accueil) ou équivalent. Tests de positionnement écrits (français, mathématiques commerciales, culture économique) et entretien de motivation à l'entrée. Maîtrise du français écrit et oral, niveau B1 minimum en anglais.",
    duree: "1 350 heures réparties sur 2 ans (24 mois) en centre de formation + 16 semaines minimum de stage en entreprise (unité commerciale physique ou en ligne)",
    modalites: "mixte",
    tarif: "9 800 € net de TVA pour le cycle complet (financement OPCO en alternance, CPF, Région, autofinancement)",
    programme: "ANNÉE 1 (675h) :\n• Culture générale et expression française (90h) : techniques de l'écrit et de l'oral, synthèse de documents, écriture personnelle\n• LV étrangère A – Anglais commercial niveau B2 (90h) : business English, négociation, customer service\n• Culture économique, juridique et managériale (CEJM, 120h) : intégration de l'entreprise, régulation, organisation, numérique\n• CEJM appliqué (30h) : application des notions à l'unité commerciale\n• Atelier de professionnalisation (120h) : ateliers transversaux, projet, soutenance\n• Bloc 1 – Relation client et vente conseil (150h) : veille, études commerciales, vente omnicanale (SONCAS-E, CAB), CRM, fidélisation\n• Bloc 2 – Animation et dynamisation de l'offre (150h) : assortiment, merchandising, ILV/PLV, communication 360°, social media, ROI\n• Stage en entreprise – 1ère période (8 semaines, 280h) : observation, intégration, missions commerciales\n\nANNÉE 2 (675h) :\n• Culture générale et expression (90h)\n• LV étrangère A (90h)\n• CEJM (120h)\n• CEJM appliqué (30h)\n• Atelier de professionnalisation (120h) : préparation aux épreuves E4, E5\n• Bloc 3 – Gestion opérationnelle (120h) : stocks (Wilson, point de commande), démarque, budgets, écarts, indicateurs (marge, TM, rotation), Power BI\n• Bloc 4 – Management de l'équipe commerciale (120h) : plannings (modulation), recrutement (STAR), animation (Hersey-Blanchard), entretiens annuels et professionnels, GPEC\n• Stage en entreprise – 2ème période (8 semaines, 280h) : autonomie, conduite de projet commercial, management d'équipe\n\nÉPREUVES D'EXAMEN :\n• E1 Culture générale et expression (écrit 4h, coef. 3)\n• E2 LV étrangère A (oral 30 min, coef. 3)\n• E3 CEJM + CEJM appliqué (écrit 4h + 3h, coef. 6)\n• E4 Développement de la relation client et vente conseil (oral 40 min ou CCF, coef. 4)\n• E5 Animation et dynamisation de l'offre commerciale (écrit 3h ou CCF, coef. 4)\n• E6 Gestion opérationnelle (écrit 3h ou CCF, coef. 3)\n• E7 Management de l'équipe commerciale (écrit 2h30 ou CCF, coef. 3)",
    methodesEvaluation: "Évaluations diagnostiques en début de chaque bloc, contrôle continu (devoirs sur table, cas pratiques sur logiciels professionnels, jeux de rôle de vente filmés), évaluations sommatives en fin de bloc, BTS blancs en fin d'année 1 et au cours de l'année 2, soutenances orales préparatoires aux épreuves E4 et E5, dossier professionnel rédigé en année 2 à partir des missions de stage, grilles d'évaluation conformes au référentiel BTS MCO 2024, examen final national en juin de l'année 2 sous l'autorité du recteur d'académie.",
    moyensPedagogiques: "Salles de cours équipées (vidéoprojecteur, paperboard, PC stagiaires), salle informatique avec logiciels commerciaux (Sage 100, EBP, Odoo CRM, HubSpot Free, Sellsy démo), plateforme LMS Moodle pour ressources et auto-évaluation, manuels Nathan/Foucher/Delagrave Édition 2024 pour chaque bloc, accès aux bases documentaires (Légifrance, INSEE, Xerfi, France Travail), abonnement aux revues professionnelles (LSA, Linéaires, e-marketing.fr, Stratégies), licences Microsoft 365 (Excel, Word, PowerPoint, Teams, Power BI), simulateur de planning (PlanningPME démo), outils collaboratifs (Trello, Klaxoon), magasin pédagogique (laboratoire commercial) pour mises en situation merchandising/vente, tutorat individuel pour le suivi des stages, livret d'apprentissage numérique partagé entre stagiaire / formateur / tuteur entreprise.",
    publicVise: "Bacheliers (général, technologique STMG, professionnel Métiers du commerce et de la vente / Métiers de l'accueil), demandeurs d'emploi en reconversion vers la distribution et le management commercial, salariés en évolution professionnelle (Pro-A, CPF, PTP), candidats à la VAE justifiant d'expériences en vente, animation commerciale ou management d'équipe.",
    delaiAcces: "30 jours après dépôt du dossier de candidature et entretien de positionnement (rentrée annuelle en septembre, possibilité d'entrée différée jusqu'au 31 décembre selon places disponibles)",
    dateDebut: "2025-09-01",
    dateFin: "2027-06-30",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle BTS-MCO (cours) + magasin pédagogique + unité commerciale d'accueil (alternance) + classe virtuelle Teams (cours à distance pour la modalité mixte)",
    nombreParticipants: "16",
    formateur: "Catherine Dubois (référente pédagogique BTS MCO)",
    rythmeAlternance: "2 jours en centre de formation (lundi-mardi) / 3 jours en entreprise (mercredi-jeudi-vendredi) en année 1 ; 1 jour en centre / 4 jours en entreprise en année 2",
    codeRNCP: "RNCP38362",
  },
  {
    intitule: "Création d'entreprise – De l'idée au lancement opérationnel",
    objectifs: "À l'issue de la formation, le bénéficiaire sera capable de : structurer une idée de création d'entreprise en projet viable ; réaliser une étude de marché et une analyse concurrentielle ; construire un business model (Business Model Canvas) ; élaborer un business plan financier complet (compte de résultat prévisionnel, plan de trésorerie, plan de financement sur 3 ans) ; choisir le statut juridique, fiscal et social adapté (micro-entreprise, EI, EURL, SASU, SAS, SARL) ; identifier et mobiliser les aides à la création (ACRE, ARCE, NACRE, prêt d'honneur, BPI, France Travail) ; réaliser les formalités d'immatriculation sur le Guichet Unique INPI ; définir sa stratégie commerciale et marketing (positionnement, pricing, plan d'action commercial, communication digitale) ; piloter les premiers mois d'activité (obligations comptables, sociales, fiscales).",
    prerequis: "Avoir un projet ou une idée de création d'entreprise (même au stade embryonnaire). Aucun diplôme requis. Maîtrise de la lecture, de l'écriture et des bases de calcul indispensable. Bonne maîtrise du français oral et écrit.",
    duree: "35 heures (5 jours)",
    modalites: "mixte",
    tarif: "1 950 € HT par stagiaire",
    programme: "Jour 1 – De l'idée au projet : étude de marché et positionnement (7h) :\n09h00–09h30 : Accueil, présentation de la formation, des objectifs et du parcours de chacun\n09h30–10h30 : Test de positionnement initial (auto-évaluation des connaissances en création d'entreprise)\n10h30–11h30 : De l'idée au projet – méthodologie GIMSI, validation de l'opportunité (problème/solution/marché)\n11h30–13h00 : Étude de marché – sources (INSEE, France Stratégie, Pappers, études sectorielles), questionnaires terrain\n14h00–15h30 : Analyse concurrentielle (matrice de Porter, mapping concurrentiel, benchmark)\n15h30–16h00 : Définir sa cible et ses personas\n16h00–17h00 : Atelier pratique – rédaction de la fiche projet et du persona principal\n\nJour 2 – Business Model et stratégie commerciale (7h) :\n09h00–10h30 : Business Model Canvas (Osterwalder) – les 9 blocs appliqués au projet\n10h30–12h00 : Proposition de valeur (Value Proposition Canvas)\n12h00–13h00 : Stratégie de prix (cost+, value-based, pricing concurrentiel)\n14h00–15h30 : Plan d'action commercial – canaux de distribution, prospection, fidélisation\n15h30–16h30 : Stratégie de communication et marketing digital (site web, SEO, réseaux sociaux, emailing)\n16h30–17h00 : Atelier pratique – chaque stagiaire complète son BMC sur son projet\n\nJour 3 – Statut juridique, fiscal et social (7h) :\n09h00–10h30 : Panorama des statuts juridiques : micro-entreprise, EI, EURL, SASU, SAS, SARL – avantages/inconvénients\n10h30–12h00 : Régimes fiscaux (IR, IS, micro-BIC, micro-BNC, réel simplifié, réel normal) et seuils de TVA\n12h00–13h00 : Régime social du dirigeant (TNS vs assimilé salarié) – cotisations, protection sociale\n14h00–15h30 : Aides à la création : ACRE, ARCE, NACRE, prêt d'honneur Réseau Entreprendre / Initiative France, garantie BPI\n15h30–16h30 : Formalités d'immatriculation – Guichet Unique INPI, INSEE, URSSAF, dépôt de capital\n16h30–17h00 : Atelier individuel – choix motivé du statut adapté à chaque projet\n\nJour 4 – Business plan financier et plan de financement (7h) :\n09h00–10h30 : Structure du business plan – executive summary, présentation porteur, marché, offre, équipe, prévisions\n10h30–12h00 : Compte de résultat prévisionnel sur 3 ans (CA, charges variables, charges fixes, masse salariale, amortissements)\n12h00–13h00 : Plan de trésorerie mensuel année 1 (encaissements, décaissements, solde mensuel cumulé)\n14h00–15h30 : Plan de financement – besoins (investissements, BFR) vs ressources (apport, emprunt, subventions, love money, crowdfunding)\n15h30–16h30 : Indicateurs clés – seuil de rentabilité, point mort, marge brute, EBE, capacité d'autofinancement\n16h30–17h00 : Atelier pratique sur Excel – chaque stagiaire construit ses tableaux financiers prévisionnels\n\nJour 5 – Lancement opérationnel et pilotage des premiers mois (7h) :\n09h00–10h30 : Démarches administratives post-immatriculation (compte bancaire pro, assurance RC pro, mutuelle TNS, comptable/expert-comptable)\n10h30–12h00 : Obligations comptables, fiscales et sociales du dirigeant (déclarations URSSAF, TVA, IS/IR, CFE)\n12h00–13h00 : Outils de pilotage – tableaux de bord, KPI commerciaux, suivi de trésorerie\n14h00–15h00 : Pitch projet – chaque stagiaire présente son projet en 5 minutes (mise en situation devant jury)\n15h00–15h30 : Test de positionnement fin de formation\n15h30–16h30 : Évaluation finale écrite et orale, soutenance du business plan\n16h30–17h00 : Bilan de formation, grille d'acquisition des compétences, remise de l'attestation et plan d'action individuel post-formation",
    methodesEvaluation: "Test de positionnement initial (QCM 20 questions + entretien individuel sur le projet), évaluations formatives quotidiennes (études de cas, exercices appliqués au projet de chacun), construction progressive d'un livrable individuel (business plan complet : étude de marché + BMC + prévisions financières + choix juridique), pitch oral devant jury en fin de formation (5 min + 5 min de questions), évaluation finale écrite (QCM 30 questions) + orale (soutenance du business plan), grille d'acquisition des compétences signée, bilan à chaud en fin de formation, bilan à froid à 3 mois et à 6 mois (suivi de la création effective).",
    moyensPedagogiques: "Salle de formation équipée (vidéoprojecteur, paperboard, PC stagiaires avec Excel et accès Internet), plateforme LMS Moodle pour les modules à distance et le partage de ressources, supports de cours numériques et papier, modèles Excel de business plan et plan de trésorerie, accès aux bases documentaires (INSEE, France Stratégie, BPI, Pappers, Légifrance, BPI Création), simulateur de cotisations URSSAF, accès au Guichet Unique INPI en démonstration, guides BPI Création et CCI, intervention possible d'un expert-comptable et d'un conseiller BPI, suivi individualisé par le formateur (3 entretiens individuels de 30 minutes pendant la formation).",
    publicVise: "Porteurs de projet de création ou de reprise d'entreprise, demandeurs d'emploi en reconversion entrepreneuriale, salariés en projet de transition professionnelle (PTP), bénéficiaires d'un bilan de compétences orientés vers la création, professions libérales en phase de lancement, conjoints collaborateurs souhaitant créer leur propre activité.",
    delaiAcces: "14 jours avant le début de la session",
    dateDebut: "2026-09-14",
    dateFin: "2026-09-18",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle Création + classe virtuelle Zoom pour les modules à distance",
    nombreParticipants: "10",
    formateur: "Jean-Pierre Blanc",
    rythmeAlternance: "",
    codeRNCP: "",
  },
  {
    intitule: "Gestion d'entreprise – Piloter et développer une TPE/PME",
    objectifs: "À l'issue de la formation, le stagiaire sera capable de : comprendre l'environnement et les grandes fonctions d'une entreprise (commerciale, production, RH, administrative et financière, SI) ; lire et interpréter les états financiers (bilan, compte de résultat, SIG) ; construire et suivre un plan de trésorerie mensuel et calculer le BFR ; identifier les régimes fiscaux et sociaux adaptés à la PME (TVA, IS/IR, cotisations TNS / assimilé salarié) ; définir une stratégie commerciale et un mix marketing (SWOT, Porter, Business Model Canvas, 4P) ; structurer la fonction RH (recrutement, contrats, paie, obligations légales, entretiens) ; mettre en place un tableau de bord de pilotage et des indicateurs clés ; sécuriser le système d'information de l'entreprise et respecter le RGPD ; suivre les principales obligations administratives, fiscales et sociales d'une PME.",
    prerequis: "Aucun prérequis de diplôme. Maîtrise du français écrit et oral, bases de calcul et utilisation courante d'un ordinateur (Excel, navigation Internet, messagerie).",
    duree: "21 heures réparties sur 3 jours consécutifs (7 heures par jour)",
    modalites: "présentiel",
    tarif: "1 290 € net de TVA par stagiaire",
    programme: "Jour 1 – Fondamentaux et gestion comptable / financière (7h) :\n09h00–09h30 : Accueil, présentation des objectifs, tour de table des projets et attentes\n09h30–10h30 : Test de positionnement initial – auto-évaluation des connaissances en gestion d'entreprise\n10h30–12h00 : L'entreprise et son environnement (PESTEL, parties prenantes, formes juridiques EI/EURL/SARL/SAS/SASU)\n12h00–13h00 : Les grandes fonctions de l'entreprise et le rôle du dirigeant\n14h00–15h30 : Lire un bilan et un compte de résultat – Soldes Intermédiaires de Gestion (SIG)\n15h30–16h30 : Plan de trésorerie mensuel et calcul du BFR\n16h30–17h00 : Atelier pratique – analyse d'un bilan simplifié et construction d'un mini plan de trésorerie\n\nJour 2 – Stratégie commerciale, marketing et fiscalité PME (7h) :\n09h00–10h30 : Diagnostic stratégique – SWOT, 5 forces de Porter, Business Model Canvas\n10h30–12h00 : Politique commerciale et fixation des prix (cost+, concurrentiel, value-based), mix marketing 4P\n12h00–13h00 : Marketing digital pour la PME – site web, SEO, réseaux sociaux, emailing, avis clients\n14h00–15h30 : Fiscalité PME – TVA (régimes et taux), IS / IR, CFE, CVAE\n15h30–16h30 : Régime social du dirigeant (TNS vs assimilé salarié) et aides à la création (ACRE, ARCE, NACRE, BPI)\n16h30–17h00 : Atelier pratique – construire le BMC et le plan d'action commercial de son entreprise\n\nJour 3 – RH, pilotage et obligations administratives (7h) :\n09h00–10h30 : Recrutement, intégration et contrats de travail (CDI, CDD, alternance, intérim)\n10h30–12h00 : Bases du droit du travail et de la paie (durée du travail, congés, brut/net, rupture)\n12h00–13h00 : Management et qualité de vie au travail (styles de management, entretiens, DUERP, CSE)\n14h00–15h00 : Tableaux de bord et contrôle de gestion – KPI commerciaux, financiers, RH, qualité\n15h00–16h00 : Système d'information, RGPD et cybersécurité de la PME\n16h00–16h30 : Obligations administratives courantes (DSN, TVA, liasse fiscale, dépôt des comptes, Guichet Unique INPI)\n16h30–17h00 : Test de positionnement fin de formation, évaluation des acquis, bilan à chaud et plan d'action individuel",
    methodesEvaluation: "Test de positionnement initial (QCM 20 questions + tour de table), évaluations formatives quotidiennes (études de cas, exercices appliqués sur Excel, mises en situation), travail individuel sur le projet/entreprise du stagiaire (mini business model, plan de trésorerie, tableau de bord), évaluation finale écrite (QCM 30 questions) et orale (restitution du plan d'action individuel), grille d'acquisition des compétences signée, bilan à chaud en fin de formation, bilan à froid à 3 mois.",
    moyensPedagogiques: "Salle de formation équipée (vidéoprojecteur, paperboard, PC stagiaires avec Excel et accès Internet), supports de cours numériques et papier (livret stagiaire 60 pages), modèles Excel (bilan simplifié, plan de trésorerie, tableau de bord PME, simulateur de paie), accès aux bases documentaires (INSEE, Légifrance, Pappers, BPI Création, URSSAF, impots.gouv.fr), démonstration d'un CRM (HubSpot Free) et d'un ERP (Odoo / Sage Démo), plateforme LMS Moodle pour les ressources et l'auto-évaluation, suivi individualisé par le formateur, alternance d'apports théoriques (40 %), d'études de cas (30 %) et d'ateliers pratiques sur le projet de chaque stagiaire (30 %).",
    publicVise: "Dirigeants et créateurs de TPE/PME, futurs repreneurs d'entreprise, responsables administratifs et financiers, conjoints collaborateurs, salariés en évolution vers une fonction de gestion ou de management, demandeurs d'emploi en reconversion vers les métiers de la gestion.",
    delaiAcces: "14 jours avant le début de la session",
    dateDebut: "2025-04-27",
    dateFin: "2025-04-29",
    lieu: "25 avenue de la Formation Professionnelle, 75008 Paris – Salle Gestion Entreprise",
    nombreParticipants: "8",
    formateur: "Catherine Dubois",
    rythmeAlternance: "",
    codeRNCP: "",
  },
  // Ajouts en fin de liste : les index existants (sélecteurs) restent inchangés.
  FORMATION_LILATE_EN,
  FORMATION_LILATE_FLE,
  // RS6118 inactive depuis le 24/10/2025 (remplacée par RS7314) : sessions antérieures uniquement.
  FORMATION_LILATE_EN_RS6118,
  // Titres professionnels comptabilité / paie / transport (contenu : presets intégrés builtinTP).
  FORMATION_TP_ETRM,
  FORMATION_TP_GCF,
  FORMATION_TP_GP,
  FORMATION_TP_CA,
  FORMATION_TP_SC,
  // Prévention INRS (TMS Pros, PRAP) proposée dans les dossiers FIPU d'IZILearn.
  ...FIPU_FORMATIONS,
  // Parcours Orienta Campus : VTest Business English RS6905 (A2 à C1) et Product Builder No-Code RNCP41480 (titre et blocs).
  ...VTEST_FORMATIONS,
  ...PBNC_FORMATIONS,
];
export const SATISFACTION_SCORES: Record<string, number[]> = {
  "Excel Professionnel": [5, 4, 5, 5, 4, 5, 4, 5],
  "Anglais Professionnel": [4, 5, 4, 4, 5, 4, 5, 5],
  "CAP Esthétique": [5, 5, 5, 4, 5, 5, 5, 5],
  "Bureautique": [4, 4, 5, 4, 5, 4, 4, 5],
  "Management": [5, 5, 4, 5, 5, 5, 4, 5],
  "Digital Marketing": [5, 4, 5, 5, 4, 5, 5, 4],
  "Informatique": [4, 5, 5, 4, 5, 4, 5, 5],
  "Communiquer en français": [5, 4, 5, 4, 5, 5, 4, 5],
  "Création de contenus": [5, 5, 4, 5, 5, 4, 5, 5],
  "Gestion Administrative": [4, 5, 4, 5, 4, 5, 5, 4],
  "TP SAMA": [5, 4, 5, 5, 4, 5, 4, 5],
  "Initiation Word": [5, 5, 4, 5, 4, 5, 5, 4],
  "Anglais A1": [5, 4, 5, 4, 5, 5, 4, 5],
  "Massage Prénatal": [5, 5, 5, 5, 4, 5, 5, 5],
  "ECSR": [5, 4, 5, 5, 5, 4, 5, 5],
  "VTest": [5, 5, 4, 5, 5, 4, 5, 5],
  "VTC": [5, 4, 5, 5, 4, 5, 5, 5],
};

// Evaluation scores per stagiaire (good scores 8-10/10)
export const EVAL_SCORES: number[][] = [
  [9, 10, 8, 9, 10], // Martin Dupont
  [10, 9, 10, 9, 9], // Sophie Bernard
  [8, 9, 9, 10, 8], // Lucas Moreau
  [9, 8, 9, 8, 9], // Emma Lefebvre
  [10, 10, 9, 10, 10], // Hugo Roux
  [8, 9, 8, 9, 8], // Léa Fournier
  [9, 9, 10, 9, 9], // Antoine Girard
  [10, 8, 9, 9, 10], // Camille Durand
  [9, 10, 9, 10, 9], // Thomas Mercier
  [10, 9, 10, 9, 10], // Julie Lambert
  [8, 9, 8, 10, 9],  // Karim Petit
  [9, 10, 9, 8, 10],  // Leïla Haddad
];

// Connection times for distanciel - 7h/jour (default)
export const CONNECTION_TIMES_7H = [
  { heureConnexion: "08:55", heureDeconnexion: "12:05", duree: "3h10" },
  { heureConnexion: "13:28", heureDeconnexion: "17:02", duree: "3h34" },
  { heureConnexion: "09:02", heureDeconnexion: "12:15", duree: "3h13" },
  { heureConnexion: "13:30", heureDeconnexion: "16:58", duree: "3h28" },
  { heureConnexion: "08:58", heureDeconnexion: "12:10", duree: "3h12" },
  { heureConnexion: "13:32", heureDeconnexion: "17:05", duree: "3h33" },
];

// Connection times for distanciel - 6h/jour
export const CONNECTION_TIMES_6H = [
  { heureConnexion: "09:00", heureDeconnexion: "12:05", duree: "3h05" },
  { heureConnexion: "13:00", heureDeconnexion: "15:58", duree: "2h58" },
  { heureConnexion: "09:02", heureDeconnexion: "12:08", duree: "3h06" },
  { heureConnexion: "13:02", heureDeconnexion: "15:55", duree: "2h53" },
  { heureConnexion: "08:58", heureDeconnexion: "12:03", duree: "3h05" },
  { heureConnexion: "13:05", heureDeconnexion: "16:02", duree: "2h57" },
];

// Backward compat
export const CONNECTION_TIMES = CONNECTION_TIMES_7H;

/** Parse total hours and number of days from duree string like "24 heures (4 jours)" */
export function parseDuree(duree: string): { totalHours: number; days: number; hoursPerDay: number } {
  // « 17,5 heures » : la partie décimale compte (sinon « 5 heures » était lu).
  const hMatch = duree.match(/(\d+(?:[.,]\d{1,2})?)\s*heures?/i);
  const dMatch = duree.match(/(\d+)\s*jours?/i);
  const totalHours = hMatch ? parseFloat(hMatch[1].replace(",", ".")) : 21;
  const days = dMatch ? parseInt(dMatch[1]) : 3;
  const hoursPerDay = days > 0 ? totalHours / days : 7;
  return { totalHours, days, hoursPerDay };
}

/** Get appropriate connection times based on hours per day */
export function getConnectionTimes(f: FormationInfo): typeof CONNECTION_TIMES_7H {
  const { hoursPerDay } = parseDuree(f.duree);
  return hoursPerDay <= 6 ? CONNECTION_TIMES_6H : CONNECTION_TIMES_7H;
}

/** Detect if formation includes Saturdays (e.g. massage postpartum/prénatal 6-day intensive) */
export function formationIncludesSaturday(f: FormationInfo): boolean {
  const t = (f.intitule || "").toLowerCase();
  return t.includes("massage") || t.includes("postpartum") || t.includes("post-partum") || t.includes("prénatal") || t.includes("prenatal");
}

export function getFormationDays(f: FormationInfo): string[] {
  if (!f.dateDebut || !f.dateFin) return ["Jour 1", "Jour 2", "Jour 3"];
  const lire = (v: string): Date => {
    const m = v.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    const iso = v.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    return iso ? new Date(+iso[1], +iso[2] - 1, +iso[3]) : new Date(v);
  };
  const start = lire(f.dateDebut);
  const end = lire(f.dateFin);
  const days: string[] = [];
  const current = new Date(start);
  const includeSat = formationIncludesSaturday(f);
  while (current <= end) {
    if (estJourFormation(current, start, end, { includeSat, hebdo: estFormationHebdo(f) })) {
      days.push(current.toLocaleDateString("fr-FR", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));
    }
    current.setDate(current.getDate() + 1);
  }
  return days.length > 0 ? days : ["Jour 1", "Jour 2", "Jour 3"];
}

/**
 * Complète l'organisme saisi SANS jamais injecter les données d'un autre organisme
 * (l'ancien repli sur « FormaPro Excellence » faisait sortir son NDA, ses référents…
 * dans les dossiers). Un champ vide reste vide, sauf les rôles internes qui reviennent
 * au dirigeant (convention des dossiers : un OF unipersonnel cumule les fonctions).
 */
export function mergeOrganisme(userOrg: OrganismeInfo): OrganismeInfo {
  const u: Partial<OrganismeInfo> = userOrg || {};
  const txt = (x: unknown) => (typeof x === "string" ? x.trim() : "");
  const rempli = (x: unknown) => (typeof x === "string" ? x.trim() !== "" : Array.isArray(x) ? x.length > 0 : x != null && x !== false);
  // Aucune saisie : aperçu de démonstration de l'application.
  if (!Object.values(u).some(rempli)) return { ...SAMPLE_ORGANISME };
  const merged: OrganismeInfo = {
    nom: "", siret: "", adresse: "", codePostal: "", ville: "", telephone: "", email: "", siteWeb: "", nda: "",
    dirigeant: "", responsablePedagogique: "", referentHandicap: "", referentQualite: "", poleAdministratif: "",
    relationEntreprises: "", referentMobilite: "", domainesFormation: "", typesActions: ["actions-formation"],
    certifications: "", outilsUtilises: "", version: "1", dateMaj: new Date().toISOString().slice(0, 10),
  };
  for (const key of Object.keys(u) as (keyof OrganismeInfo)[]) {
    if (rempli(u[key])) (merged as any)[key] = u[key];
  }
  const dirigeant = txt(u.dirigeant);
  const roles: (keyof OrganismeInfo)[] = ["responsablePedagogique", "referentHandicap", "referentQualite", "poleAdministratif", "relationEntreprises", "referentMobilite"];
  for (const r of roles) if (!txt(merged[r])) (merged as any)[r] = dirigeant;
  if (!txt(merged.outilsUtilises)) merged.outilsUtilises = "Google Meet, Zoom, messagerie électronique";
  // Dirigeant : le tampon seul s'il existe, sinon la signature — jamais les deux ensemble.
  if (txt(merged.tamponUrl)) merged.signatureUrl = "";
  // Le dossier est daté de sa mise à jour (V1) : il porte le siège en vigueur à cette date.
  return organismeALaDate(merged, merged.dateMaj);
}

/**
 * Organisme tel qu'il était à `dateISO` : avant un transfert de siège, l'ancienne adresse,
 * l'ancien SIRET et l'ancien tampon. Le siège actuel reste accessible pour les pièces datées
 * après le transfert (revue de direction, veille…) : `organismeALaDate(o, dateRecente)`.
 */
export function organismeALaDate(org: OrganismeInfo, dateISO: string | undefined): OrganismeInfo {
  const { siegeActuel, ...reste } = org;
  const courant: OrganismeInfo = siegeActuel ? { ...reste, ...siegeActuel } : org;
  const a = courant.ancienSiege;
  const jour = (dateISO || "").slice(0, 10);
  if (!a?.jusquAu || !a.adresse || !/^\d{4}-\d{2}-\d{2}$/.test(jour) || jour >= a.jusquAu) return courant;
  return {
    ...courant,
    adresse: a.adresse,
    codePostal: a.codePostal || courant.codePostal,
    ville: a.ville || courant.ville,
    siret: a.siret || courant.siret,
    tamponUrl: a.tamponUrl || courant.tamponUrl,
    siegeActuel: { adresse: courant.adresse, codePostal: courant.codePostal, ville: courant.ville, siret: courant.siret, tamponUrl: courant.tamponUrl },
  };
}

export function mergeStagiaires(userStagiaires: StagiaireInfo[]): StagiaireInfo[] {
  return userStagiaires;
}
