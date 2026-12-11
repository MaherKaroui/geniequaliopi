/**
 * Veille propre au TP Enseignant de la conduite et de la sécurité routière (IND 23, 24, 25).
 * Chaque texte a été ouvert sur sa source (Légifrance, France Compétences, Sénat) le 11/12/2026 :
 * date de parution au JORF (ou de publication) et adresse exactes. Rien n'est daté au jugé.
 */
export interface EntreeVeilleECSR {
  id: string;
  parution: string;
  source: string;
  url: string;
  titre: string;
  resume: string;
  impact: string;
  action: string;
  /** "formateur" : pilotée par le formateur ; sinon par le responsable pédagogique. */
  pilote: "formateur" | "pedagogique";
}

export function veilleECSR(theme: "reglementaire" | "metier" | "technologique", intitule: string): EntreeVeilleECSR[] {
  const f = `« ${intitule} »`;
  if (theme === "reglementaire") return [
    {
      id: "R-ECSR-ENSEIGN", parution: "2026-02-15", source: "Légifrance (JORF n° 0039 du 15 février 2026)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053483556",
      titre: "Arrêté du 9 février 2026 relatif à l'enseignement de la conduite des véhicules à moteur et de la sécurité routière",
      resume: "Texte unique sur l'enseignement de la conduite : il abroge et remplace les arrêtés du 8 janvier 2001 (exploitation des établissements d'enseignement de la conduite, autorisation d'enseigner) et fixe notamment l'équipement du véhicule-école.",
      impact: `Le questionnaire professionnel du bloc 1 porte sur la réglementation de la profession : les cours et QCM de ${f} qui citaient les arrêtés du 8 janvier 2001 (autorisation d'enseigner, établissement, véhicule-école) sont à mettre à jour.`,
      action: "Module « cadre réglementaire de la profession » et QCM correspondants réécrits sur le nouvel arrêté ; références de 2001 retirées des supports ; information des apprentis et des maîtres d'apprentissage.",
      pilote: "pedagogique",
    },
    {
      id: "R-ECSR-FICHE", parution: "2026-01-22", source: "France Compétences", url: "https://www.francecompetences.fr/recherche/rncp/41862/",
      titre: "Fiche RNCP41862 — TP - Enseignant de la conduite et de la sécurité routière (remplace RNCP35329)",
      resume: "Fiche publiée le 22/01/2026, parcours certifiants à compter du 29/04/2026, échéance de l'enregistrement le 28/04/2027. Correspondance totale avec RNCP35329 pour les blocs 1 et 2 ; deux blocs optionnels (CCS deux-roues motorisés, CCS groupe lourd). Référence : arrêté du 3 juin 2025 relatif au titre professionnel.",
      impact: `Les parcours de ${f} commencés avant le 29/04/2026 relèvent de RNCP35329 (blocs repris à l'identique) ; les entrées à compter du 29/04/2026 sont inscrites sur RNCP41862.`,
      action: "Programme, tableau croisé compétences / modules et information des candidats mis à jour pour les entrées à compter du 29/04/2026 ; date d'échéance du 28/04/2027 suivie avec le certificateur.",
      pilote: "pedagogique",
    },
    {
      id: "R-ECSR-LIVRET", parution: "2023-12-27", source: "Légifrance (JORF n° 0299 du 27 décembre 2023)", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000048669153",
      titre: "Arrêté du 19 décembre 2023 relatif au livret d'apprentissage numérique des formations au permis de conduire modifiant plusieurs arrêtés ministériels",
      resume: "Livret d'apprentissage des formations au permis de conduire sous forme numérique ; modification des arrêtés relatifs au livret des différentes catégories.",
      impact: `Les apprentis de ${f} renseignent et commentent le livret numérique de leurs élèves (évaluation des compétences, bloc 1).`,
      action: "Exercices d'évaluation des acquis réalisés sur le livret numérique ; démonstration de l'outil utilisé par l'auto-école d'accueil.",
      pilote: "formateur",
    },
    {
      id: "R-ECSR-17ANS", parution: "2023-12-21", source: "Légifrance (JORF n° 0295 du 21 décembre 2023)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000048604456",
      titre: "Décret n° 2023-1214 du 20 décembre 2023 portant abaissement de l'âge minimal d'obtention de la catégorie B du permis de conduire à dix-sept ans",
      resume: "Permis B possible dès 17 ans ; le décret entre en vigueur le 1er janvier 2024.",
      impact: `Public d'élèves plus jeune pour les apprentis de ${f} : progression, place de l'apprentissage anticipé de la conduite et dialogue avec les parents accompagnateurs.`,
      action: "Mises en situation et QCM sur l'AAC et l'intervention des tiers mis à jour ; information des maîtres d'apprentissage.",
      pilote: "formateur",
    },
    {
      id: "R-ECSR-REMC", parution: "2013-06-06", source: "Légifrance (JORF n° 0129 du 6 juin 2013)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000027506891",
      titre: "Arrêté du 13 mai 2013 relatif au référentiel pour l'éducation à une mobilité citoyenne",
      resume: "Référentiel pour l'éducation à une mobilité citoyenne (REMC) : cadre des programmes de formation à la conduite, organisé en quatre compétences.",
      impact: `Référence des séances de formation à la conduite construites et animées par les apprentis de ${f}.`,
      action: "Scénarios de séance, grilles d'évaluation et livret rattachés aux compétences du REMC.",
      pilote: "formateur",
    },
  ];
  if (theme === "metier") return [
    {
      id: "M-ECSR-SENAT", parution: "2026-04-30", source: "Sénat — question écrite n° 05789", url: "https://www.senat.fr/questions/base/2025/qSEQ250705789.html",
      titre: "Situation critique que traverse actuellement le secteur de l'enseignement de la conduite (réponse du ministère de l'Intérieur)",
      resume: "Réponse ministérielle sur les difficultés du secteur : recrutement d'inspecteurs du permis de conduire et places d'examen supplémentaires.",
      impact: `Délais d'accès à l'examen pratique dans les auto-écoles d'accueil des apprentis de ${f} : organisation des places d'examen et gestion de l'attente des élèves.`,
      action: "Point d'actualité intégré au module sur la profession ; échange avec les maîtres d'apprentissage sur l'organisation des présentations à l'examen.",
      pilote: "pedagogique",
    },
  ];
  return [
    {
      id: "T-ECSR-SIMU", parution: "2009-12-31", source: "Légifrance (JORF n° 0303 du 31 décembre 2009)", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021560658",
      titre: "Arrêté du 22 décembre 2009 relatif à l'apprentissage de la conduite des véhicules à moteur de la catégorie B dans un établissement d'enseignement agréé",
      resume: "Volume minimal de vingt heures de formation pratique, dont une partie peut être réalisée sur un simulateur d'apprentissage doté d'un poste de conduite, sous la responsabilité pédagogique et en présence d'un enseignant.",
      impact: `Les apprentis de ${f} animent des séances sur simulateur lorsque l'auto-école en est équipée : préparation et débriefing propres à cet outil.`,
      action: "Séquence « séance sur simulateur » ajoutée au module sur la séance individuelle ; grille d'observation commune simulateur / circulation.",
      pilote: "formateur",
    },
    {
      id: "T-ECSR-B78", parution: "2024-02-18", source: "Légifrance (JORF n° 0041 du 18 février 2024)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049156323",
      titre: "Arrêté du 15 février 2024 modifiant l'arrêté du 14 octobre 2016 relatif à la formation des titulaires de la catégorie B limitée à la boîte automatique en vue de conduire une boîte manuelle",
      resume: "Modifie la formation des titulaires du permis B limité aux véhicules à boîte automatique qui veulent conduire un véhicule à boîte manuelle.",
      impact: `Formation proposée par les auto-écoles d'accueil : les apprentis de ${f} doivent savoir la construire et l'animer.`,
      action: "Cas pratique « passage de la boîte automatique à la boîte manuelle » ajouté au module sur la séance individuelle.",
      pilote: "formateur",
    },
  ];
}
