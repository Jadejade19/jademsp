"use strict";
// MSP Neuro : sclérose en plaques, syndrome de Guillain-Barré, neuropathies périphériques et troubles de la sensibilité.
// Sources : CR MSP neuro 2026-27 (cours 1, cours 3, cours Delobel, oral du 22/10), CR 2024-25 (SEP 17/04/2025, pratique simulée GB 24/10, 07/11, 14/11/2024,
// MS 17/10/2024, bilans 26/09/2024, groupe C 15/05/2025), CR OTR 12/12/2024 (lombalgie sur SEP), notes de Lise (GB, sensibilité, fiches neuro scannées),
// fiches de cours SEP et GB, cours « Kiné neurologique 1 », condensés M2 / M3 / complet, synthèses, rapport de stage Charcot-Marie-Tooth, cours respi (polyneuropathie de réanimation).
// Aucun ajout hors bibliothèque : ce qui manque est signalé dans les remarques (« Manques dans les cours »).
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const S = (k, t, f, kind) => (M.SRC[k] = { t, k: kind, f: f ? LIB + f : undefined });
  const yt = s => "https://www.youtube.com/results?search_query=" + encodeURIComponent(s);
  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const H = t => `<p class="small">💡 ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  const A = (qq, p, r) => ({ q: qq, r, p });
  const B = (b, r, ok, tests) => (tests ? { b, r, ok, tests } : { b, r, ok });
  const C = (t, ok, why) => (why ? { t, ok, why } : { t, ok });
  const NA = "02_NEURO › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const NB = "02_NEURO › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › ";
  const NL = "02_NEURO › B_Comptes rendus MSP annees precedentes › Notes de cours MSP de Lise (annee anterieure) › ";
  const NC = "02_NEURO › C_Cours de base et fiches de cours › ";
  const ND = "02_NEURO › D_Syntheses et fiches d'etudiants › ";
  const NE = "02_NEURO › E_Rapports de stage (exemples) › ";
  const RB = "03_RESPI › B_Comptes rendus MSP annees precedentes › ";
  const RC = "03_RESPI › C_Cours de base et fiches de cours › ";
  const RD = "03_RESPI › D_Syntheses et fiches d'etudiants › ";

  // ======================= SOURCES =======================
  S("ns_a_delobel", "MSP neuro 09/2026 (cours Delobel, groupe C) : anamnèse et bilans par pathologie (SEP, Guillain-Barré)", NA + "2026-09 - Neuro - Cours Delobel groupe C (anamnese + bilans).docx", "CR 2026-27");
  S("ns_a_c1", "MSP neuro 24/09/2026 (cours 1) : anamnèse générique et questions spécifiques SEP et Guillain-Barré", NA + "2026-09-24 - Neuro - Cours 1 anamnese.docx", "CR 2026-27");
  S("ns_a_c3", "MSP neuro 10/2026 (cours 3) : grille /200 et fiche SEP (remarques, anamnèse, 15 bilans dans l'ordre)", NA + "2026-10 - Neuro - Cours 3 grille + Parkinson.docx", "CR 2026-27");
  S("ns_a_oral", "MSP neuro 22/10/2026 : déroulé de l'oral et remarques du jury (dont un cas de Guillain-Barré)", NA + "2026-10-22 - Neuro - Oral MSP + cas Parkinson.docx", "CR 2026-27");
  S("ns_sep2404", "MSP neuro 17/04/2025 (fichier 25.04.24) : situation d'examen SEP (femme de 50 ans), bilans, corrections, objectifs, traitement de la station assise", NB + "25.04.24_Bilan + traitement SEP.pdf", "CR 2024-25");
  S("ns_gb1024", "MSP neuro 24/10/2024 : pratique simulée Guillain-Barré (Nathalie, 49 ans, GB il y a 16 ans) : anamnèse, bilans, débriefing", NB + "24.10.24_PS Guillain-Barré.pdf", "CR 2024-25");
  S("ns_gb1107", "MSP neuro 07/11/2024 : suite de la pratique simulée GB (corrections des bilans sensitif, articulaire, équilibre)", NB + "24.11.7_PS Guillain-Barré suite.pdf", "CR 2024-25");
  S("ns_gb1114", "MSP neuro 14/11/2024 : plans de traitement GB par stade (réanimation, sortie de réa, début de marche, séquelles à 16 ans)", NB + "24.11.14_Plan de traitement G-B.pdf", "CR 2024-25");
  S("ns_ms1017", "MSP neuro 17/10/2024 : bilans et exercices du membre supérieur (partie Guillain-Barré)", NB + "24.10.17_MS_Exercices AVC pariétal _ GB _ Cérébelleux _ Parkinson.pdf", "CR 2024-25");
  S("ns_b1003", "MSP neuro 26/09/2024 (fichier 24.10.03) : entraînement pratique des bilans (GB, sensibilité, marche)", NB + "24.10.03_Entraînement-pratique-des-bilans .pdf", "CR 2024-25");
  S("ns_g1505", "MSP neuro + respi 15/05/2025 (groupe C) : tonus, bilan moteur central ou périphérique, sensibilité", NB + "25.05.15 - Groupe C - MSP Neuro+Respi.pdf", "CR 2024-25");
  S("ns_alice", "Cours « Kiné neurologique 1 » (notes 2019-2020) : SEP, douleur neurogène, fatigue, spasticité et ses traitements", NB + "Neuro M1 alice.pdf", "Cours de prof (notes)");
  S("ns_otr1212", "MSP ortho/neuro 12/12/2024 : cas 2, lombalgie sur SEP secondairement progressive (homme, même patient 10 ans après le cas Marfan)", "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.12.12_Pb Sacro-Iliaque sur maladie de Morfan + Lombalgie sur SEP.pdf", "CR 2024-25");
  S("ns_l0510", "Notes de Lise, MSP 05/10/2023 : GB tétraparétique, bilans et exercices du membre supérieur", NL + "0510 GB MS.docx", "Notes d'une étudiante (année antérieure)");
  S("ns_l0612", "Notes de Lise, MSP 06/12 : GB (37 ans, 4 semaines), exercices pour améliorer la marche", NL + "0612 GB marche.docx", "Notes d'une étudiante (année antérieure)");
  S("ns_l1210", "Notes de Lise, MSP 12/10 : GB, bilans du membre inférieur (questions-réponses) et idées d'exercices", NL + "1210 GB.docx", "Notes d'une étudiante (année antérieure)");
  S("ns_l1502", "Notes de Lise, pratique simulée 15 et 22/02 : GB il y a 5 ans (patiente de 45 ans)", NL + "1502 GB pratique simulée.docx", "Notes d'une étudiante (année antérieure)");
  S("ns_l2504", "Notes de Lise, MSP 25/04/2023 : bilan de la sensibilité et traitements (cas SEP 45 ans, cas GB 40 ans)", NL + "2504 bilan de la sensibilité et ttt pathos.docx", "Notes d'une étudiante (année antérieure)");
  S("ns_l09", "Notes de Lise, MSP neuro cours 1 : bilans par pathologie (Guillain-Barré, SEP)", NL + "09 cours 1 tous les bilans.docx", "Notes d'une étudiante (année antérieure)");
  S("ns_lf2", "Fiches neuro de Lise (scan) n° 2, p. 14-15 : fiche manuscrite SEP (définition, formes, diagnostic, symptômes)", NL + "fiches neuro 2.pdf", "Notes d'une étudiante (année antérieure)");
  S("ns_lf3", "Fiches neuro de Lise (scan) n° 3 : GB manuscrit et tapé (p. 9-16), SEP (p. 17-24 : Uhthoff, EDSS de Kurtzke illustré, mini GDS, anamnèse, bilans, FSS)", NL + "fiches neuro 3.pdf", "Notes d'une étudiante (année antérieure)");
  S("ns_lf4", "Fiches neuro de Lise (scan) n° 4, p. 1-7 : fin de la fiche SEP (bilan moteur, marche, fonctionnel, objectifs, PEC par EDSS)", NL + "fiches neuro 4.pdf", "Notes d'une étudiante (année antérieure)");
  S("ns_fsep", "Fiche de cours « Sclérose en plaques » (définition, formes, EDSS, PEC par phase et par EDSS, Uhthoff, anamnèse, bilans)", NC + "SCLÉROSE EN PLAQUE.docx", "Fiche de cours");
  S("ns_fgb", "Fiche de cours « Syndrome de Guillain-Barré » (3 phases, PEC, anamnèse, bilans, rééducation du MS, Kabat)", NC + "SYNDROME DE GUILLAIN BARRÉ.docx", "Fiche de cours");
  S("ns_glob", "« 1_NEURO GLOBAL » : compilation (parties GB et SEP identiques aux fiches de cours, remarques générales sur le bilan sensitif)", NC + "1_NEURO GLOBAL.docx", "Synthèse d'étudiant");
  S("ns_m2", "Condensé Neuro M2 (cours de Mme Delobel) : GB, SEP, ataxie sensitive, test de l'hallux", NC + "Condensé Neuro M2 (1).docx", "Condensé de cours");
  S("ns_compl", "Condensé de neuro complet : SEP détaillée (formes, EDSS, PEC par phase et EDSS, fauteuil, verticalisation), douleur neurogène, fatigue", NC + "Condensé de neuro complet (2).docx", "Condensé de cours");
  S("ns_m3t", "Condensé Neuro M3 théorie (Mme Weenen) : pathologies centrales et périphériques, GB, méthode de Kabat, fauteuils", NC + "Condensé neuro M3 théorie (2).docx", "Condensé de cours");
  S("ns_m3p", "« Partie pratique 2022-2023 » (et condensé M3 pratique) : prise en charge du GB et prises de main des diagonales de Kabat", NC + "Partie pratique 2022-2023 modifiée.pdf", "Condensé de cours");
  S("ns_marie", "Synthèse « NEURO MARIE » : GB (phases, Kabat, verticalisation) et SEP (bilans)", NC + "NEURO MARIE.docx", "Synthèse d'étudiant");
  S("ns_sensp", "Fiche « Exercices sensibilité profonde » (facile, moyen, difficile)", NC + "Exercices sensibilité profonde.docx", "Fiche de cours");
  S("ns_dsep", "Synthèse « Sclérose en plaques MSP »", ND + "Sclérose en plaques_MSP.pdf", "Synthèse d'étudiant");
  S("ns_dgb", "Synthèse « Guillain-Barré MSP » (3 phases, Kabat)", ND + "Guillain Barre_MSP.pdf", "Synthèse d'étudiant");
  S("ns_transf", "Synthèse « Transferts neuro » (dont passage debout → à genoux, IMC / SEP)", ND + "Transferts neuro.pdf", "Synthèse d'étudiant");
  S("ns_cmt", "Rapport de stage : maladie de Charcot-Marie-Tooth (homme de 84 ans, 2023), bilans, objectifs et traitement", NE + "rapport neuropathie charcot.pdf", "Rapport de stage (exemple)");
  S("ns_rea1219", "MSP respi 19/12/2024 (groupe B) : AVC en réanimation, polyneuropathie périphérique des soins intensifs", RB + "Notes de cours MSP 2024-25 › 24.12.19-Groupe B_AVC en réanimation.pdf", "CR 2024-25");
  S("ns_macro", "MSP respi 20/02/2025 (groupe D) : cas MACROVIE, polyneuropathie (origine multifactorielle)", RB + "Notes de cours MSP 2024-25 › 25.02.20 - Groupe D - Cas cliniques MACROVIE.pdf", "CR 2024-25");
  S("ns_rnotes", "Notes MSP respi 2024-25 : polyneuropathie post-USI", RB + "Mes notes 2024-25 › MSP RESPI.docx", "Notes de cours (2024-25)");
  S("ns_efr", "Fiche « Explorations fonctionnelles respiratoires » : pathologies restrictives (SLA, poliomyélite, myopathie)", RC + "EXPLORATIONS FONCTIONNELLES RESPIRATOIRES.docx", "Fiche de cours");
  S("ns_physio", "Cours de physiologie respiratoire (Crombin) : muscles respiratoires (GB, polynévrite, SEP), maladies neuro-musculaires", RC + "Physio respi crombin EVA.pdf", "Cours de prof (notes)");
  S("ns_prespi", "« PATHO RESPI » : syndrome restrictif d'origine musculaire (myopathie)", RC + "PATHO RESPI.docx", "Fiche de cours");
  S("ns_reabk3", "« Résumé réa BK3 MSP » : déficits après soins intensifs (polyneuromyopathies)", RD + "Résumé réa_BK3_MSP.pdf", "Synthèse d'étudiant");
  S("ns_synth", "« MSP NEURO : synthèse des questions » (anamnèse et bilans neuro)", "07_TRANSVERSAL - bilans, tests et echelles › MSP NEURO synthèse des questions.pdf", "Synthèse d'étudiant");
  S("ns_tgn", "Tests gériatrie et neurologie (Nine Hole Peg Test : AVC, SEP, Parkinson)", "07_TRANSVERSAL - bilans, tests et echelles › TESTS GERIATRIE ET NEUROLOGIE.docx", "Fiche d'échelles");
  S("ns_carte", "Carte MSP 2026-27 : pathologies officielles de la cellule neuro", "01_EXAMEN - fonctionnement, grilles, planning › Carte_MSP.md", "Document d'examen");
  S("ns_plan", "Planning de révision : « cas possibles en MSP » (GB aigu, GB revalidation, SEP début, SEP chronique, polyneuropathie, SLA)", "01_EXAMEN - fonctionnement, grilles, planning › PLANNING RÉVISION.pdf", "Document d'examen");

  // ======================= TESTS ET ÉCHELLES AJOUTÉS =======================
  const NEWT = {
    ns_edss: { nom: "EDSS (Expanded Disability Status Scale, Kurtzke 1983)", cat: "Échelle globale", but: "Mesurer l'évolution du handicap du patient atteint de SEP et orienter les objectifs de prise en charge.",
      deroul: "Échelle de 0 à 10 utilisée par les neurologues : elle évalue plusieurs fonctions (pyramidale, cérébelleuse, sensitive, sphinctérienne, visuelle…) et surtout la marche. Le kiné la lit dans le dossier médical ou la demande en anamnèse : elle n'est pas obligatoire (regarder sa date).",
      faux: ["Le kiné chronomètre une marche sur 25 pieds et convertit le temps en score.", "Le patient cote 9 affirmations de 1 à 7.", "4 questions oui / non sur la semaine écoulée."],
      cot: "Repères illustrés (fiche de Lise, d'après Kurtzke) : 1 absence de handicap ; 2 handicap minime ; 3 handicap modéré, pleine capacité ambulatoire ; 4 handicap relativement important, marche d'environ 500 m sans aide ; 5 incapacité de travailler la journée entière, marche d'environ 200 m sans aide ; 6 aide unilatérale nécessaire pour parcourir environ 100 m ; 7 ne peut marcher plus de 5 m avec aide, essentiellement confiné au fauteuil roulant ; 8 essentiellement confiné au fauteuil, à une chaise ou au lit ; 9 grabataire, confiné au lit.",
      positif: "3 niveaux : 0 à 3 = handicap minime, marche non altérée ; 3,5 à 7 = limitation progressive de la marche ; plus de 7 = marche impossible (patient au fauteuil ou alité).",
      diag: "Niveau de handicap dans la SEP ; sert à choisir les objectifs (EDSS inférieur à 3, de 3 à 5,5, de 6 à 7, supérieur à 7).",
      incl: "Ne tient pas compte de tous les symptômes (fatigue, douleur, vertiges, fonction des membres supérieurs, cognition) : il ne remplace pas le bilan kiné.",
      src: ["ns_lf3", "ns_alice", "ns_compl", "ns_fsep", "ns_a_c1"], video: yt("EDSS Kurtzke échelle sclérose en plaques") },
    ns_fss: { nom: "Fatigue Severity Scale (FSS)", cat: "Fatigue", but: "Objectiver l'impact de la fatigue, symptôme qui invalide le plus le patient SEP.",
      deroul: "Le patient cote 9 affirmations de 1 (pas du tout d'accord) à 7 (tout à fait d'accord) : ma motivation baisse quand je suis fatigué ; l'exercice m'amène la fatigue ; je me fatigue facilement ; la fatigue gêne mon fonctionnement physique ; elle me cause des problèmes fréquents ; elle empêche un effort physique soutenu ; elle gêne certaines tâches et responsabilités ; elle fait partie de mes 3 symptômes les plus invalidants ; elle gêne mon travail, ma famille ou ma vie sociale.",
      faux: ["Le patient cote son essoufflement de 0 à 10 pendant l'effort.", "Le neurologue cote de 0 à 10 selon la distance de marche.", "On compte les siestes de la semaine."],
      cot: "9 items de 1 à 7 ; tes supports ne donnent pas de seuil.",
      positif: "Plus les réponses sont élevées, plus la fatigue a d'impact ; à comparer d'un bilan à l'autre et à compléter par une EVA de fatigue (0 à 10).",
      diag: "Impact de la fatigue (SEP et autres atteintes centrales).",
      incl: "Le cours 3 (2026-27) cite aussi la MFIS (Modified Fatigue Impact Scale), non détaillée dans tes supports. Voir aussi le test « Évaluation de la fatigue (EVA, FSS, FIS, journal) ».",
      src: ["ns_lf3", "ns_a_c3", "ns_alice"], video: yt("Fatigue Severity Scale FSS multiple sclerosis") },
    ns_minigds: { nom: "Mini GDS (4 questions)", cat: "Psycho-cognitif", but: "Dépister rapidement une dépression (environ un tiers des patients SEP selon tes cours).",
      deroul: "4 questions sur la semaine précédente (ni la vie passée, ni l'instant présent) : 1) Vous sentez-vous découragé(e) et triste ? 2) Avez-vous le sentiment que votre vie est vide ? 3) Êtes-vous heureux(se) la plupart du temps ? 4) Avez-vous l'impression que votre situation est désespérée ?",
      faux: ["15 questions oui / non, score sur 15.", "3 items cotés de 1 à 5 par le soignant (discours, comportement, plaintes somatiques).", "30 points d'orientation, de mémoire et de langage."],
      cot: "Questions 1, 2 et 4 : oui = 1 ; question 3 : non = 1. Score sur 4.",
      positif: "Score de 1 ou plus : forte probabilité de dépression ; score de 0 : forte probabilité d'absence de dépression.",
      diag: "Dépression (dépistage).", incl: "Dépistage rapide, pas un diagnostic ; cité dans la fiche SEP : « dépression (Hamilton ou mini GDS) ».",
      src: ["ns_lf3", "ns_fsep"], video: yt("mini GDS 4 questions dépistage dépression") },
    ns_t25fw: { nom: "T25FW (Timed 25-Foot Walk, 25 pieds chronométrés)", cat: "Marche", but: "Chronométrer une marche courte ; cité comme très utilisé dans la SEP.",
      deroul: "Marche chronométrée sur 25 pieds. Tes cours ne détaillent ni les consignes ni le nombre d'essais.",
      faux: ["Marcher le plus loin possible en 2 minutes.", "Se lever, marcher 3 m, faire demi-tour et se rasseoir.", "Répondre à un questionnaire sur la gêne à la marche."],
      cot: "Temps en secondes.", positif: "Aucun seuil dans tes cours : on compare d'un bilan à l'autre.", diag: "Vitesse de marche sur une courte distance (SEP).",
      incl: "Seulement cité dans le cours 3 (2026-27) : à l'examen, utilise d'abord les tests détaillés dans tes cours (10 m ou 14 m, 2MWT ou 6MWT). Voir Remarques.",
      src: ["ns_a_c3"], video: yt("Timed 25-Foot Walk test multiple sclerosis") },
    ns_msws12: { nom: "MSWS-12 (échelle de marche de la SEP)", cat: "Marche", but: "Échelle de marche citée comme très utilisée dans la SEP.",
      deroul: "Citée par son sigle uniquement : son contenu n'est pas détaillé dans tes cours.",
      faux: ["Marche chronométrée sur 25 pieds.", "14 items d'équilibre cotés de 0 à 4.", "Marche de 6 minutes avec mesure de la distance."],
      cot: "Non détaillée dans tes cours.", positif: "Non détaillé dans tes cours.", diag: "Retentissement de la SEP sur la marche.",
      incl: "Seulement citée dans le cours 3 (2026-27) ; voir Remarques (« Manques dans les cours »).",
      src: ["ns_a_c3"], video: yt("MSWS-12 Multiple Sclerosis Walking Scale") },
    ns_toucher: { nom: "Test du toucher (touche / rien)", cat: "Sensibilité", but: "Évaluer la sensibilité tactile superficielle par effleurement (différent du pic-touche).",
      deroul: "On effleure brièvement la peau (on passe le doigt, on « caresse » sur quelques centimètres, sans pression). Consigne : « De temps en temps je vais vous toucher ou ne rien faire, dites-moi si vous sentez que je vous touche. » Démonstration yeux ouverts, puis yeux fermés, 10 essais par segment (bras, avant-bras, main ; cuisse, jambe, pied).",
      faux: ["Alterner la pointe et le côté mousse et faire dire « pique » ou « touche ».", "Poser deux pointes en même temps et les rapprocher.", "Placer l'hallux dans 3 positions."],
      cot: "Bonnes réponses sur 10 par segment.", positif: "Erreurs répétées sur une zone : trouble de la sensibilité tactile ; affiner la zone et comparer au côté sain.",
      diag: "Trouble de la sensibilité superficielle (central ou périphérique).",
      incl: "Ne pas stigmatiser les réponses. En cas de trouble de l'attention, tester aussi le côté sain pour distinguer distraction et trouble sensitif.",
      src: ["ns_lf3", "ns_l2504"], video: yt("light touch sensation test neurology") },
    ns_thermique: { nom: "Sensibilité thermique (chaud-froid)", cat: "Sensibilité", but: "Rechercher un trouble de la sensibilité thermique (risque de brûlure).",
      deroul: "Packs ou objets chauds et froids (selon le matériel) appliqués au hasard, yeux fermés, 10 fois sur 3 segments ; le froid se pose toujours à travers un linge, sinon il déclenche la voie nociceptive.",
      faux: ["Diapason posé sur un relief osseux.", "Pique ou touche avec un crayon.", "Mobilisation passive dans 3 positions."],
      cot: "Bonnes réponses sur 10 par segment.", positif: "Confusions chaud / froid sur une zone.", diag: "Atteinte de la sensibilité thermique (voies thermo-algiques).",
      incl: "Utile si le patient risque de se brûler (douche, plaque chauffante, héminégligence) ; cité dans les bilans du GB et de la SEP.",
      src: ["ns_b1003", "ns_l2504", "ns_lf3", "ns_ms1017", "ns_fsep"], video: yt("temperature sensation test hot cold") },
    ns_algesie: { nom: "Sensibilité douloureuse (pincettes)", cat: "Sensibilité", but: "Tester la sensibilité nociceptive (douloureuse).",
      deroul: "Pincettes appliquées brièvement, toujours les yeux fermés ; le patient dit ce qu'il ressent.",
      faux: ["Effleurer la peau sans pression.", "Poser deux pointes en même temps.", "Faire reconnaître un objet au toucher."],
      cot: "Perçue / non perçue, par zone.", positif: "Stimulation douloureuse non perçue, ou ressentie de façon exagérée (hyperesthésie).",
      diag: "Atteinte de la sensibilité douloureuse.", incl: "Le pic-touche évalue déjà la nociception (CR 2026-27) : les pincettes complètent si besoin.",
      src: ["ns_lf3", "ns_b1003", "ns_a_delobel", "ns_alice"], video: yt("pinprick pain sensation test") },
    ns_kinesth: { nom: "Kinesthésie (test des 3 mouvements)", cat: "Sensibilité", but: "Évaluer la perception du mouvement (sensibilité profonde).",
      deroul: "Le kiné réalise 3 mouvements différents avec le membre du patient (montrés yeux ouverts) ; yeux fermés, il refait un des mouvements et le patient dit lequel. En séance, on peut aussi demander pendant les mobilisations : « Sentez-vous que je bouge votre bras ? »",
      faux: ["Le patient dit si on le pique ou si on le touche.", "On pose un diapason sur la malléole.", "On lâche brusquement l'avant-bras fléchi contre résistance."],
      cot: "Bonnes réponses sur le nombre d'essais.", positif: "Erreurs : trouble de la kinesthésie.", diag: "Atteinte de la sensibilité profonde (sens du mouvement).",
      incl: "Peut être perturbée par une dystonie spastique (CR 17/10/2024). Un CR classe aussi le talon-genou et le doigt-nez dans la kinesthésie (24.10.03).",
      src: ["ns_ms1017", "ns_b1003", "ns_l2504"], video: yt("kinesthesia test proprioception movement sense") },
    ns_hallux: { nom: "Test des 3 positions de l'hallux", cat: "Sensibilité", but: "Évaluer le sens de position (statesthésie) à l'extrémité du membre inférieur.",
      deroul: "Montrer yeux ouverts les 3 positions du gros orteil (1 flexion maximale, 2 neutre, 3 extension maximale), puis yeux fermés : placer l'orteil dans une position et faire dire 1, 2 ou 3. Bien mélanger les positions, prise latérale sur la phalange (pas sur la pulpe), sans pousser ni trop appuyer.",
      faux: ["Pique ou touche sur la face dorsale du pied.", "Le patient piétine 50 pas yeux fermés.", "On percute le tendon calcanéen."],
      cot: "Erreurs sur le nombre d'essais (ex. sur 5 ou sur 10).", positif: "Erreurs : trouble de la sensibilité profonde ; si le résultat est mauvais, remonter (genou, hanche).",
      diag: "Atteinte proprioceptive distale (Guillain-Barré, neuropathies, SEP…).", incl: "Un 10/10 n'exclut pas un trouble : si le patient se plaint encore, affiner (5 positions, positions plus rapprochées).",
      src: ["ns_m2", "ns_l2504", "ns_gb1024", "ns_cmt"], video: yt("great toe position sense test") },
    ns_reglettes: { nom: "Test des réglettes (languettes) des doigts", cat: "Sensibilité", but: "Évaluer finement la sensibilité profonde des doigts (hauteur, épaisseur).",
      deroul: "Montrer yeux ouverts 3 réglettes ou languettes de hauteurs différentes (1, 2, 3) ; yeux fermés, en placer une sous un doigt ou entre deux doigts (par exemple la pince pouce-index) et faire dire laquelle.",
      faux: ["Faire reconnaître une clé dans la main.", "Passer des cubes par-dessus une cloison en 1 minute.", "Effleurer la paume avec le doigt."],
      cot: "Bonnes réponses sur le nombre d'essais.", positif: "Erreurs : trouble de la sensibilité profonde fine des doigts.", diag: "Atteinte proprioceptive distale du membre supérieur.",
      incl: "Sert aussi d'exercice (adaptation de Perfetti) ; les languettes sont plus fines que les balles (utile pour un patient qui travaille sur ordinateur).",
      src: ["ns_l2504", "ns_ms1017"], video: yt("exercice Perfetti sensibilité doigts") },
    ns_toux: { nom: "Testing des abdominaux par la toux (Guillain-Barré)", cat: "Respiratoire", but: "Savoir si le patient peut tousser et expectorer seul ; tester les abdominaux en premier dans le bilan musculaire du GB.",
      deroul: "Les mains du kiné au contact de l'abdomen du patient, on lui demande de tousser ; on apprécie la contraction des abdominaux et l'efficacité de la toux.",
      faux: ["Le patient renifle fort par une narine.", "Le patient souffle lentement pendant 6 s dans un spiromètre.", "On compte la fréquence respiratoire sur 1 minute."],
      cot: "Description : toux efficace, faible ou inefficace ; expectoration seule possible ou non.", positif: "Toux faible ou inefficace : risque d'encombrement, kiné respiratoire prioritaire.",
      diag: "Faiblesse des abdominaux (muscles expiratoires) dans le GB.",
      incl: "« Le testing des abdos est le plus important, il doit être fait en premier dans le bilan musculaire » (CR 17/10/2024). Un CR cite aussi le DEP comme indicateur de réintubation (14/11/2024).",
      src: ["ns_fgb", "ns_ms1017", "ns_gb1114", "ns_l09"], video: yt("évaluation de la toux kinésithérapie neurologique") },
    ns_perim: { nom: "Périmétrie (mètre ruban)", cat: "Cutané", but: "Objectiver une amyotrophie ou un œdème et suivre son évolution.",
      deroul: "Mesure au mètre ruban à des repères fixes, comparée au côté opposé et d'un bilan à l'autre ; l'œdème du pied est mesuré « en 8 » dans un rapport de stage.",
      faux: ["Coter la force de 0 à 5.", "Appuyer avec le doigt sur l'œdème.", "Mesurer l'angle articulaire au goniomètre."],
      cot: "Centimètres, comparaison droite / gauche et dans le temps.", positif: "Périmètre diminué (amyotrophie) ou augmenté (œdème) par rapport au côté opposé ou au bilan précédent.",
      diag: "Amyotrophie, œdème.", incl: "Dans le GB, l'amyotrophie est souvent bilatérale : pas de point de comparaison, on suit l'évolution dans le temps.",
      src: ["ns_fgb", "ns_l0510", "ns_b1003", "ns_cmt"], video: yt("mesure périmétrique en 8 oedème cheville") },
    ns_godet: { nom: "Signe du godet", cat: "Cutané", but: "Mettre en évidence un œdème qui prend le godet.",
      deroul: "Appui du doigt sur la zone œdématiée (pied, zone sus-malléolaire), puis on regarde si l'empreinte persiste (méthode non détaillée dans le rapport).",
      faux: ["Pincer la peau du poignet.", "Mesurer le périmètre en 8.", "Flexion dorsale passive du pied en cherchant une douleur du mollet."],
      cot: "Positif / négatif, zone concernée.", positif: "L'empreinte persiste : œdème (ex. pieds du patient Charcot-Marie-Tooth, présent dès le matin).",
      diag: "Œdème.", incl: "Rechercher aussi les signes de thrombose veineuse profonde (ballant du mollet).",
      src: ["ns_cmt"], video: yt("signe du godet oedème") },
    ns_pli: { nom: "Pli cutané (déshydratation)", cat: "Cutané", but: "Repérer une déshydratation.",
      deroul: "Pincer la peau (au poignet dans le rapport) et observer combien de temps le pli persiste.",
      faux: ["Appuyer sur l'œdème et regarder l'empreinte.", "Mesurer le périmètre du mollet.", "Questionnaire alimentaire en 18 items."],
      cot: "Temps de persistance du pli (secondes).", positif: "Persistance du pli (7 s chez le patient Charcot-Marie-Tooth qui buvait moins d'1 L par jour).",
      diag: "Déshydratation (à relier à l'hydratation en anamnèse).", incl: "Repère issu d'un rapport de stage ; aucun seuil dans tes cours.",
      src: ["ns_cmt"], video: yt("pli cutané déshydratation") },
    ns_balances: { nom: "Répartition du poids sur deux balances", cat: "Équilibre", but: "Objectiver une asymétrie de mise en charge.",
      deroul: "Debout, un pied sur chaque balance ; on lit le poids sous chaque pied.",
      faux: ["Debout pieds joints, yeux ouverts puis fermés.", "Tenir sur un pied 30 s.", "Se lever 5 fois d'une chaise."],
      cot: "Poids sous chaque pied.", positif: "Répartition asymétrique.", diag: "Mise en charge asymétrique (déficit d'un côté, appréhension).",
      incl: "Cité dans le bilan fonctionnel de la fiche SEP de Lise.", src: ["ns_lf4"], video: yt("répartition du poids deux balances kinésithérapie") },
    ns_escaliers: { nom: "Bilan des escaliers", cat: "Fonctionnel", but: "Évaluer la montée et la descente des escaliers.",
      deroul: "Observer (et chronométrer) : nombre de marches par minute, utilisation de la rampe ou non, type d'enjambement (alterné ou marche par marche), jambe qui commence, besoin d'une aide technique ou humaine.",
      faux: ["Marcher 2 minutes dans un couloir.", "Monter sur un step 10 fois en 20 s.", "Se tenir sur une marche pieds joints."],
      cot: "Description et nombre de marches par minute.", positif: "Marche par marche, rampe ou aide indispensable, appréhension.",
      diag: "Limitation fonctionnelle aux escaliers.", incl: "Indispensable si le patient a des escaliers chez lui (objectif de traitement ou adaptation du domicile).",
      src: ["ns_fsep", "ns_lf4", "ns_cmt"], video: yt("bilan escaliers kinésithérapie neurologique") },
    ns_doubletache: { nom: "Marche en double tâche", cat: "Marche", but: "Évaluer l'influence d'une tâche attentionnelle sur la marche (conditions de la vie quotidienne).",
      deroul: "Après la marche spontanée, ajouter un décompte (compter à l'envers) ou une tâche verbale ; observer les paramètres de la marche et noter les mots, chiffres et erreurs.",
      faux: ["Marcher 10 m le plus vite possible sans consigne.", "Marcher en tandem yeux fermés.", "Monter et descendre un escalier."],
      cot: "Paramètres de marche avec et sans tâche ; nombre de mots, de chiffres et d'erreurs.", positif: "La marche ou la tâche cognitive se dégrade en double tâche.",
      diag: "Marche dépendante de l'attention, risque de chute augmenté.", incl: "La double tâche reproduit la vie quotidienne (obstacles, distractions sonores), qui mobilise l'attention et augmente le risque de chute.",
      src: ["ns_fsep", "ns_lf4", "ns_fgb", "ns_b1003"], video: yt("dual task walking test") },
    ns_postgb: { nom: "Cotation posturale du patient périphérique (GB)", cat: "Équilibre", but: "Coter la station assise et debout quand le déséquilibre vient d'un manque de force des deux côtés (pas d'un côté plégique).",
      deroul: "Assis pieds au sol, puis debout ; poussées déséquilibrantes dans tous les sens, car le patient peut tomber de n'importe quel côté.",
      faux: ["Debout : 2 = se penche du côté de la plégie quand on le lâche.", "14 tâches cotées de 0 à 4.", "Pieds joints, yeux fermés pendant 30 s."],
      cot: "Assis (fiche GB) : 0 ne tient pas ; 1 avec une aide ; 2 seul mais instable ; 3 résiste aux poussées. Debout (CR 24.10.03) : 0 pas capable ; 1 avec aide (en général 2 aides, atteinte bilatérale) ; 2 seul sur ses 2 jambes ; 3 seul et résiste aux poussées dans tous les sens.",
      positif: "Cotation basse : travail postural et renforcement du tronc prioritaires.", diag: "Contrôle postural limité par la force (tronc, membres inférieurs).",
      incl: "Les supports varient : la fiche GB reprend la cotation debout de l'AVC (0 à 4), une note de Lise propose 0 à 5 (4 tourner la tête, 5 yeux fermés) en précisant qu'« il faut juste être logique ». Voir Remarques.",
      src: ["ns_b1003", "ns_fgb", "ns_l1210", "ns_l09"], video: yt("équilibre assis poussées déséquilibrantes kinésithérapie") }
  };
  for (const [k, v] of Object.entries(NEWT)) if (!M.TESTS[k]) M.TESTS[k] = v;

  const NEWF = [];

  // ======================= FICHE 1 : SCLÉROSE EN PLAQUES =======================
  const sep = {
    id: "ns_sep", cell: "neuro", titre: "Sclérose en plaques (SEP) : du début au fauteuil", court: "Sclérose en plaques",
    statut: "Construite avec les CR 2026-27 (cours 1, cours 3, cours Delobel), la situation d'examen SEP du 17/04/2025, le cas « lombalgie sur SEP » (OTR, 12/12/2024), la fiche de cours SEP, le cours Kiné neurologique 1, les condensés et les fiches de Lise (scans compris). Les échelles T25FW, MSWS-12 et MFIS sont seulement citées dans tes cours : leurs détails manquent (voir Remarques).",
    resume: [
      "<b>SEP</b> (sclérose en plaques) : maladie <b>chronique évolutive, auto-immune, du système nerveux central</b> (SNC) : lésions inflammatoires de la substance blanche (encéphale, nerf optique, moelle) <b>disséminées dans le temps et dans l'espace</b> → démyélinisation, puis atteinte de l'axone (handicap irréversible). C'est une atteinte <b>centrale</b> (le Guillain-Barré est périphérique).",
      "<b>Qui ?</b> Début le plus souvent entre <b>20 et 40 ans</b>, plus de femmes que d'hommes ; 1re cause non traumatique de handicap du sujet jeune ; facteurs génétiques (HLA-DRB1, cas familiaux) et environnementaux.",
      "<b>Formes</b> : avec poussées (bénigne : récupération complète ; récurrente-rémittente : récupération partielle, par paliers) ou progressives (aggravation continue sur 6 à 12 mois : primaire d'emblée, ou secondaire après des poussées).",
      "<b>Poussée</b> : installation aiguë ou subaiguë (heures, jours), déficit maximal en moins de 4 semaines, symptômes qui durent <b>au moins 24 h</b>.",
      "<b>Symptômes selon les plaques</b> : fatigue (75 %, le plus invalidant, pas une contre-indication à l'effort), syndrome pyramidal (spasticité, sans stade flasque), cérébelleux (10 % au début, 70 % à la phase d'état), vestibulaire, sensitif (paresthésies, « cuirasse »), douleur, déglutition, vision (névrite optique rétrobulbaire, diplopie), cognition, sphincters, psychisme (dépression 1/3, anxiété 73 %).",
      "<b>Phénomène d'Uhthoff</b> : la chaleur, l'effort ou la fièvre bloquent la conduction dans les fibres démyélinisées → symptômes aggravés <b>transitoirement</b> ; ce n'est pas une poussée. Éviter bain chaud et sauna, eau fraîche, tenue adaptée ; bilan le matin, pièce fraîche.",
      "<b>EDSS</b> (Kurtzke, 0 à 10) : 0-3 handicap minime ; 3,5-7 marche limitée ; plus de 7 marche impossible. Ne tient pas compte de tous les symptômes (fatigue, douleur, vertiges).",
      "<b>Traitement médical</b> : poussée = corticoïdes IV (raccourcir la poussée) ; fond = interférons β, natalizumab, mitoxantrone, glatiramère (ralentir, moins de poussées) ; symptomatique (spasticité : baclofène, toxine, pompe intrathécale).",
      "<b>PEC kiné : 3 questions</b> : quelle phase (poussée, rémission, stabilisation) ? quel EDSS ? quels syndromes ? Règles : <b>respecter la fatigue</b> (fractionner, exercices fonctionnels), <b>éviter la chaleur</b>, <b>surveiller la spasticité</b> (épine irritative).",
      "<b>Bilans</b> : tout peut être touché → bilan complet mais rapide et ciblé (la fatigue arrive vite). Ordre du cours 3 : constat, douleur, fatigue, psycho-cognitif, morphostatique, cutané, sensibilité, articulaire (passif), tonus postural, tonus (Ashworth, Tardieu), coordination, moteur, marche, transferts, équilibre.",
      "<b>Par EDSS</b> : inférieur à 3 = éducation, renforcement (analytique, Kabat), équilibre, effort ; 3 à 5,5 = marche, équilibre, renforcement ciblé (ischio-jambiers contre le recurvatum, fessiers, triceps sural, fibulaires, tronc), spasticité ; 6 à 7 = aides techniques, fauteuil, domicile ; plus de 7 = transferts, fauteuil, verticalisation, prévention des complications.",
      "<b>Pièges du jury</b> : objectifs <b>spécifiques</b> au patient (pas généraux) ; une difficulté par exercice (pas de préhension si on travaille la station assise) ; articulaire en <b>passif</b> jusqu'aux doigts et orteils ; poser la question des <b>chutes</b> ; ne pas renforcer en analytique un muscle spastique."
    ],
    pro: [
      { id: "def", titre: "1. Définition, physiopathologie, qui est touché", src: ["ns_fsep", "ns_alice", "ns_compl", "ns_lf2", "ns_a_c1", "ns_m2"], html: `
<p><b>Définition</b> : maladie chronique évolutive du système nerveux central (SNC), d'origine auto-immune, caractérisée par des <b>lésions inflammatoires de la substance blanche</b> (cerveau, nerf optique, moelle épinière), <b>disséminées dans l'espace et dans le temps</b>. Le processus détruit :</p>
<ul><li>les <b>oligodendrocytes</b> (cellules qui synthétisent la myéline du SNC) ;</li><li>la <b>gaine de myéline</b> → la conduction nerveuse est altérée ;</li><li>puis l'<b>axone</b> → dommage irréversible qui conduit au handicap neurologique.</li></ul>
<p><b>Cause</b> : inconnue. L'interaction de facteurs <b>génétiques</b> (locus HLA-DRB1 ; d'où la question « quelqu'un a-t-il la SEP dans votre famille ? ») et <b>environnementaux</b> (le condensé cite l'ensoleillement et la carence en vitamine D) serait à l'origine de la réaction auto-immune.</p>
<p><b>Épidémiologie</b> : début le plus souvent entre <b>20 et 40 ans</b> ; plus de femmes que d'hommes ; <b>première cause non traumatique de handicap du sujet jeune</b> (en plein développement professionnel).</p>
<p><b>Voies touchées</b> : nerf optique, voies pyramidales, sensitives, cérébelleuses, vestibulaires, oculomotrices. Les tableaux cliniques sont donc très variés et <b>imprévisibles dans le temps et dans le lieu</b> : c'est ce qui fait varier le traitement et ce qui angoisse le patient (« quand ? quels symptômes ? sous quelle forme ? »).</p>
${T([["SEP", "Centrale", "Myéline du SNC (cerveau, moelle, nerf optique)", "Syndrome pyramidal possible (spasticité), cérébelleux, sensitif…"], ["Guillain-Barré", "Périphérique", "Myéline des nerfs périphériques", "Faiblesse, réflexes diminués, jamais de spasticité"]], ["Pathologie", "Atteinte", "Myéline détruite", "Conséquence"])}
<p><b>Syndrome pyramidal de la SEP</b> : la lésion peut siéger dans un hémisphère, le tronc cérébral ou la moelle, et donner un syndrome <b>bilatéral</b>. Comme l'atteinte est <b>progressive</b>, il n'y a <b>pas de stade flasque</b> (pas de choc spinal) : la spasticité s'installe d'emblée, insidieusement (différence avec l'AVC).</p>
${H("Renvois : spasticité, Ashworth, Tardieu → fiches « Syndrome pyramidal » et « Bilans neuro » ; syndrome cérébelleux de la SEP → fiche « Cérébelleux (ataxie) » ; vestibulaire → fiche « Vestibulaire ».")}` },

      { id: "formes", titre: "2. Formes évolutives, poussées, phases et diagnostic", src: ["ns_fsep", "ns_alice", "ns_compl", "ns_lf2", "ns_a_c1", "ns_dsep", "ns_otr1212"], html: `
${T([["Bénigne (avec poussées)", "Poussée, plateau, récupération complète ; rare ; parfois 10 à 15 ans avant la poussée suivante"], ["Récurrente-rémittente (avec poussées)", "Poussées avec récupération partielle : le handicap monte par paliers ; « la plus courante en kiné » (fiche de Lise)"], ["Progressive primaire", "Aggravation d'emblée, sans poussée ; plateaux possibles, récupérations minimes, jamais totales ; début plus tardif (au-delà de 40 ans) ; diagnostic sur plusieurs années"], ["Secondairement progressive", "D'abord des poussées (récupération complète ou partielle), puis aggravation progressive continue"]], ["Forme", "Évolution"])}
<p><b>Forme progressive</b> = aggravation continue sur 6 à 12 mois (le condensé : symptômes installés en plus de 6 à 12 mois ; en moins de 6 mois, on parle de poussées).</p>
<p><b>Poussée</b> (cours 1, 2026-27) : installation <b>aiguë ou subaiguë</b> (en quelques heures ou quelques jours), déficit maximal atteint en <b>moins de 4 semaines</b> ; les symptômes doivent durer <b>au moins 24 h</b> pour évoquer une poussée. Après la 1re poussée, on ne sait pas comment la maladie évoluera.</p>
<p><b>Exemple de forme secondairement progressive</b> (CR OTR 12/12/2024) : homme jeune, jambes qui lâchent → diagnostic, traitement et récupération de la force ; 2 ans plus tard, poussée à l'œil, récupérée ; 7 ans plus tard, fourmillements des deux pieds puis perte de force progressive des jambes qui s'aggrave.</p>
${T([["Poussée", "Apparition de nouveaux symptômes", "Kiné pas toujours nécessaire (on peut le laisser se reposer) ; si poussée sévère : kiné de l'alité"], ["Rémission", "Récupération, plusieurs semaines à plusieurs mois", "Rééducation intensive pour revenir au plus près de l'état antérieur ; compensations si récupération incomplète"], ["Stabilisation", "Ne récupère plus ; plusieurs mois à plusieurs années", "Entretenir, reconditionner à l'effort, prévenir les complications"]], ["Phase", "Ce qui se passe", "Rôle du kiné"])}
<p><b>Diagnostic</b> :</p><ul>
<li><b>Signes cliniques initiaux</b> : fatigue, baisse de l'acuité visuelle, déficits moteurs, perte d'équilibre ; la névrite optique est « assez spécifique ».</li>
<li><b>IRM</b> encéphalique et médullaire (avec injection de gadolinium) : met en évidence les plaques (foyers de démyélinisation).</li>
<li><b>Ponction lombaire</b> : met en évidence une inflammation (aide au diagnostic, pas systématique).</li>
<li><b>Potentiels évoqués</b> : enregistrent la vitesse de conduction (ralentie, mais pas spécifique de la SEP), par exemple une atteinte des voies visuelles.</li></ul>` },

      { id: "clin", titre: "3. Symptômes selon la localisation des plaques", src: ["ns_fsep", "ns_alice", "ns_compl", "ns_lf2", "ns_lf3", "ns_dsep", "ns_marie"], html: `
<p>La symptomatologie dépend de la localisation des plaques. La synthèse le dit bien : rien à retenir par cœur, il faut <b>comprendre que tout est possible</b> selon les structures touchées → le bilan doit être <b>complet</b>.</p>
${T([["Fatigue (asthénie)", "Très fréquente (75 % ; la moitié la classe parmi ses 3 symptômes les plus sévères) ; mécanisme mal connu (le condensé : le cerveau construit de nouveaux circuits, ce qui consomme de l'énergie) ; indépendante de la forme clinique et non proportionnelle au handicap ; principal symptôme invalidant ; <b>pas une contre-indication à l'effort</b> (au contraire)"], ["Syndrome pyramidal", "Troubles moteurs et spasticité (hypertonie élastique) ; installation insidieuse ; monoparésie, paraparésie, hémiplégie, paraplégie, tétraparésie ; difficultés de station debout et de marche"], ["Syndrome cérébelleux", "10 % des patients à la phase initiale, 70 % à la phase d'état : troubles de l'équilibre, de l'exécution des mouvements, hypotonie"], ["Syndrome vestibulaire", "Vertiges, nausées, troubles de l'équilibre"], ["Troubles sensitifs", "Superficiels et profonds : paresthésies (fourmillements, picotements), sensation d'étau ou de « cuirasse » ; ils altèrent les performances motrices (sans les empêcher)"], ["Douleur", "Liée à la spasticité, neuropathique, positionnelle (fauteuil roulant)"], ["Déglutition", "Fausses routes (risque d'infection, de pneumonie) ; s'installent insidieusement, le patient ne fait pas le lien avec la maladie ; logopède"], ["Vision", "<b>Névrite optique rétrobulbaire</b> (NORB) : baisse rapide de l'acuité visuelle avec dyschromatopsie (trouble de la vision des couleurs), uni ou bilatérale, asymétrique ; <b>diplopie</b> (vision double)"], ["Cognition", "Mémoire à court terme et de travail, fonctions exécutives (planification, organisation, logique, jugement : patients « frontaux »), attention ; elles s'améliorent avec l'entraînement"], ["Vésico-sphinctériens et sexuels", "À demander en anamnèse : ils se traitent et se rééduquent"], ["Psychiques", "Dépression (1/3 des patients ; 35 à 40 % selon la fiche de Lise), anxiété (73 % : peur de l'évolution), troubles émotionnels (incontinence affective : du rire aux larmes) selon la phase"]], ["Atteinte", "Ce qu'il faut savoir"])}
${W("Premier symptôme : le condensé présente la névrite optique comme « le 1er symptôme », une synthèse écrit « ataxie / fatigue (premier symptôme) ». Retiens que les signes initiaux sont variés (fatigue, baisse visuelle, déficit moteur, perte d'équilibre) ; voir Remarques.")}` },

      { id: "uhthoff", titre: "4. Phénomène d'Uhthoff, fatigue et chaleur", src: ["ns_fsep", "ns_alice", "ns_compl", "ns_lf3", "ns_a_c3", "ns_a_c1"], html: `
<p><b>Phénomène d'Uhthoff</b> = blocage de la conduction de l'influx nerveux dans les fibres démyélinisées quand la <b>température corporelle augmente</b> (effort physique, fortes chaleurs, fièvre, bain ou douche chaude) → <b>apparition ou aggravation</b> d'un symptôme de la SEP (trouble visuel, paresthésies…).</p>
<ul><li>Il <b>disparaît ou s'estompe</b> à la fin de l'effort ou de l'exposition à la chaleur, quand la température redescend.</li>
<li>Le seuil de déclenchement est <b>différent d'un patient à l'autre</b> ; il pourrait être un signe « prédictif » de la maladie.</li>
<li><b>Ce n'est ni une poussée ni une aggravation de la maladie</b> : il faut l'expliquer au patient et le rassurer.</li>
<li><b>Conseils</b> : éviter bains chauds, sauna, exposition aux chaleurs excessives ; privilégier glace, bain tiède, eau fraîche bue régulièrement, tenue adaptée à l'effort. Si le patient veut une activité, la <b>natation</b> est conseillée (l'eau limite l'excès de chaleur, moins de contraintes, renforcement global).</li></ul>
<p><b>Pour le bilan</b> (cours 3, 2026-27) : la fatigue et la chaleur aggravent transitoirement les symptômes → évaluer de préférence <b>le matin</b>, dans une <b>pièce fraîche</b>, en dehors d'une poussée, et <b>noter le moment du bilan</b> pour comparer. La fatigue arrive vite : être efficace et bien cibler les bilans.</p>
<p><b>Fatigue en séance</b> : si le patient arrive fatigué dès le lundi matin, faire un bilan de fatigue et chercher la cause (sommeil, médicaments, week-end) ; soit on le renvoie se reposer (risque de chute, séance inefficace), soit on le remotive et on <b>adapte</b> la séance à sa fatigue du moment.</p>
<p><b>Fatigue centrale</b> (SEP, AVC, Parkinson) : épuisement généralisé, endurance limitée, non améliorée par le repos ; à distinguer de la fatigue <b>périphérique</b> (impossibilité de maintenir la contraction : myopathie, myasthénie). L'activité physique adaptée diminue la fatigue. Échelles : EVA de 0 à 10, FSS, MFIS (citée).</p>
${H("Question piège : « Votre patiente voit plus flou après 20 minutes de vélo : poussée ? » → Non, pensez Uhthoff : arrêter, rafraîchir, rassurer ; des symptômes qui durent au moins 24 h évoquent plutôt une poussée.")}` },

      { id: "edss", titre: "5. EDSS et stades : du début au fauteuil", src: ["ns_lf3", "ns_alice", "ns_compl", "ns_fsep", "ns_a_c1", "ns_a_c3", "ns_plan"], html: `
<p><b>EDSS</b> (Expanded Disability Status Scale, Kurtzke 1983) : mesure l'évolution du handicap du patient SEP, de <b>0 à 10</b>. Utilisée par les neurologues, elle évalue plusieurs fonctions (pyramidale, cérébelleuse, sensitive, sphinctérienne, visuelle…) mais reflète surtout les capacités motrices et la <b>marche</b>. Le kiné la trouve dans le dossier médical ; en anamnèse, elle n'est pas obligatoire (regarder sa date).</p>
${T([["1", "Absence de handicap"], ["2", "Handicap minime"], ["3", "Handicap modéré, pleine capacité ambulatoire"], ["4", "Handicap relativement important ; marche d'environ 500 m sans aide"], ["5", "Incapacité de travailler la journée entière ; marche d'environ 200 m sans aide"], ["6", "Aide unilatérale nécessaire pour parcourir environ 100 m"], ["7", "Ne peut marcher plus de 5 m avec aide ; essentiellement confiné au fauteuil roulant"], ["8", "Essentiellement confiné au fauteuil roulant, à une chaise ou au lit"], ["9", "Grabataire, confiné au lit"]], ["EDSS", "Repère (fiche de Lise, d'après Kurtzke)"])}
${T([["Niveau 1 : 0 à 3", "Déficiences retrouvées à l'examen clinique ; handicap minime, pleine capacité ambulatoire (marche non altérée)"], ["Niveau 2 : 3,5 à 7", "Limitation de la marche à différents degrés (altération progressive)"], ["Niveau 3 : plus de 7", "Marche impossible : patient au fauteuil puis alité"]], ["Niveau", "Signification"])}
<p><b>Limites</b> : l'EDSS ne tient pas compte de tous les symptômes (fatigue, douleur, vertiges, fonction des membres supérieurs, cognition). L'objectif de la prise en charge est d'<b>éviter ou de retarder le passage au stade suivant</b>.</p>
<p><b>À l'examen</b>, les « cas possibles » listent la <b>SEP début</b> et la <b>SEP chronique (fauteuil)</b> : situe toujours ton patient (phase + EDSS + syndromes) avant de choisir tes objectifs (chapitre 11).</p>` },

      { id: "med", titre: "6. Traitements médicaux : ce que le kiné doit savoir", src: ["ns_alice", "ns_compl", "ns_lf3", "ns_dsep", "ns_fsep", "ns_sep2404", "ns_lf4"], html: `
${T([["Poussée", "Corticoïdes par voie intraveineuse", "Réduire la durée (et les dégâts) de la poussée"], ["Traitement de fond (hors poussée)", "Interférons β (Avonex, Rebif, Betaferon), natalizumab (Tysabri, à l'hôpital), mitoxantrone, acétate de glatiramère", "Ralentir la progression du handicap et réduire le nombre de poussées ; n'empêche pas une poussée ; effets secondaires"], ["Symptomatique", "Selon le symptôme : spasticité, douleur, troubles vésico-sphinctériens, dépression…", "Améliorer le quotidien"]], ["Situation", "Traitement", "But"])}
<p><b>Spasticité</b> (cours Kiné neurologique 1) : antispastiques oraux (baclofène = Liorésal, dantrolène) ; <b>toxine botulique</b> (paralysie temporaire, effet de 2 à 3 mois) ; <b>pompe intrathécale à baclofène</b> (indiquée sur la spasticité médullaire, par exemple la SEP, et la spasticité sévère, diffuse, douloureuse ; complication : déplacement du cathéter lors des transferts → surveiller une augmentation rapide de la spasticité).</p>
<p><b>Après une injection de toxine</b>, la rééducation vise à : allonger les muscles rétractés ou à risque (étirements, postures) ; stimuler et renforcer les antagonistes (pour qu'ils deviennent plus forts que la spasticité des agonistes) ; obtenir un gain fonctionnel (ex. passage du pas avec contrôle du recurvatum).</p>
<p><b>Pourquoi demander la médication ?</b> Pour savoir si le patient est en poussée, s'il a des antécédents de poussées et quels effets secondaires attendre. Dans le cas du 17/04/2025, la patiente a arrêté le baclofène : « moins de spasticité = moins de mouvement pour elle » (la spasticité l'aidait à se tenir).</p>
<p><b>Prise en charge pluridisciplinaire</b> : neurologue, kiné, ergothérapeute, neuropsychologue, logopède, psychologue.</p>` }
    ],
    qcm: [], patients: [], cas: []
  };
  NEWF.push(sep);
  sep.pro.push(
      { id: "anam", titre: "7. Anamnèse spécifique de la SEP", src: ["ns_a_c1", "ns_a_delobel", "ns_a_c3", "ns_fsep", "ns_lf3", "ns_sep2404"], html: `
<p>À l'examen, une bonne partie de l'anamnèse est donnée : chaque question doit être justifiée. Le cours 1 (2026-27) insiste : <b>rester accessible au patient</b> (certaines questions sont trop précises pour lui : c'est à toi de faire le lien).</p>
${T([["Identité", "Âge, sexe, latéralité, taille, poids, IMC et <b>variation de poids</b>", "SEP entre 20 et 40 ans, plus de femmes ; obésité → complications ; poids qui baisse (dénutrition) = possible signe de dépression"], ["Histoire de la maladie", "« Racontez-moi comment c'est arrivé » ; date du diagnostic et des 1ers symptômes ; mode d'installation ; durée des symptômes ; <b>poussées</b> (nombre, fréquence, date de la dernière, symptômes, traitements, récupération complète ou partielle, séquelles) ; type de SEP ; évolution récente (nouveaux signes, périmètre de marche qui diminue, fatigue majorée, troubles urinaires, chutes) ; hospitalisations ; passage aux soins intensifs (fatigue, amyotrophie, équin, polyneuropathie) ; EDSS s'il est connu (dossier)", "Situer la forme, la phase et le stade ; voir si l'état s'aggrave"], ["Ce qui gêne le plus", "Chutes, équilibre, attention, vue, sensibilité…", "Repérer les dangers et le syndrome dominant"], ["Antécédents", "Médicaux, chirurgicaux (dates, séquelles), <b>familiaux</b> (« quelqu'un a-t-il la SEP dans votre famille ? »), examens complémentaires (IRM)", "Facteurs génétiques (HLA-DRB1) ; risques pendant la séance"], ["Médication", "Traitement de fond, traitement des poussées, traitements symptomatiques et pour d'autres pathologies ; effets secondaires ; changement récent", "Savoir si le patient est en poussée ou en a eu ; expliquer certains symptômes"], ["Hygiène de vie", "<b>Fatigue</b> (intensité, fatigabilité à l'effort, fluctuations dans la journée, temps de récupération, retentissement sur les AVJ) ; sommeil (réveils, siestes, sentiment au réveil) ; alimentation et <b>déglutition</b> (fausses routes, dénutrition, constipation) ; hydratation (environ 1,5 L par jour, pollakiurie ?) ; troubles <b>vésico-sphinctériens</b> (urgences, fuites) et du transit ; <b>chaleur</b> (bain chaud, sauna, douche chaude) et stratégies de refroidissement ; tabac, alcool", "Fatigue = symptôme qui invalide le plus ; tabac et alcool : progression plus rapide et atrophie cérébrale (surtout avec l'obésité), tabac → respiration, alcool → équilibre"], ["Contexte de vie", "Habitat (escaliers, marches, chambre et salle de bain au rez-de-chaussée, douche ou baignoire, tapis, animaux, chaussons) ; entourage (famille, aide-ménagère, repas, courses) ; AVJ ; moyens de transport (bus et accessibilité, voiture automatique ou aménagée, vélo, à pied et sur quels sols) ; profession (manuelle ou de bureau, horaires adaptés à la fatigue ?) ; loisirs et sport", "Autonomie, risque de chute, objectifs concrets"], ["Prise en charge antérieure", "Kiné antérieure (depuis quand, fréquence, nombre de séances) ; prise en charge pluridisciplinaire ; aides techniques (avant / maintenant, type, évolution, utilisation, réglages, dedans et dehors) ; état antérieur ; <b>chutes</b> (avant / maintenant, contexte, nombre, relevé seul ou aidé)", "Ce qui a marché ; niveau fonctionnel antérieur"], ["Objectifs, vécu", "Objectifs du patient à court, moyen et long terme ; « comment vous sentez-vous ? » (humeur, fatigue, somnolence, nausées, vertiges)", "Motivation et acceptation de la maladie"]], ["Thème", "Questions", "Pourquoi"])}
<p><b>Corrections du 17/04/2025</b> (questions oubliées) : les <b>chutes</b> (et si elle s'est relevée seule), depuis quand elle vit au rez-de-chaussée, le <b>type de SEP</b>, la prise en charge pluridisciplinaire (ergo 2 fois par semaine), la profession, l'autonomie détaillée. « On peut poser des questions larges, mais le but est de <b>visualiser</b> le patient. »</p>` },

      { id: "bilans", titre: "8. Bilans (1/2) : ordre, constat, douleur, fatigue, cognition, peau, sensibilité, articulaire, tonus", src: ["ns_a_c3", "ns_fsep", "ns_sep2404", "ns_lf3", "ns_l2504", "ns_a_delobel", "ns_g1505"], html: `
<p><b>Remarques du cours 3 (2026-27)</b> : les bilans dépendent du tableau clinique et des zones touchées → <b>tous les bilans sont potentiellement faisables</b> ; le patient ne pense pas à tous ses symptômes → bilanter aussi en <b>prévention</b> ; certains bilans sont obligatoires (certains patients ne conscientisent pas leur maladie) ; <b>quantifier</b> pour suivre l'évolution ; la fatigue arrive vite → être efficace et cibler.</p>
<p><b>Ordre du cours 3</b> : 1 constat d'attitude · 2 douleur · 3 fatigue · 4 psycho-cognitif · 5 morphostatique · 6 cutané-trophique · 7 sensibilité · 8 articulaire · 9 tonus postural · 10 tonus musculaire · 11 coordination · 12 moteur · 13 marche · 14 transferts · 15 équilibre.</p>
${T([["Constat d'attitude", "Comment il arrive ou est installé (fauteuil, béquille, orthèse, chaussures, écharpe ; eau, photos, perfusion) ; tête (fatigué ? triste ? lunettes ?) ; tronc (déjeté, hypotonie axiale) ; MS en triple flexion (schéma spastique) ; MI en extension et varus équin, clonus", "Spasticité, faciès fatigué, aides techniques, troubles de l'équilibre"], ["Douleur", "Où, quand, depuis quand, type, évolution, EVA (repos, nuit) ; distinguer douleur neuropathique (DN4), spasmes douloureux, douleur mécanique", "Neuropathique, liée à la spasticité, positionnelle"], ["Fatigue", "Au réveil, dans la journée, heures de sommeil, après une activité, siestes, fatigabilité à l'effort ; EVA 0 à 10 ; FSS ou MFIS", "Fatigue fréquente, à quantifier pour adapter la séance"], ["Psycho-cognitif", "Patient collaborant ? MMSE sur 30 (27 à 30 : pas de trouble ; 24 à 26 : bilan neuropsychologique ; 23 ou moins : démence plus ou moins importante) ; dépression (Hamilton ou mini GDS) ; anxiété (Covi) ; moral", "Mémoire, attention, fonctions exécutives ; anxiété liée à l'évolution"], ["Morphostatique", "Alignement, courbures, posture (ex. recurvatum du genou)", "Selon les syndromes"], ["Cutané-trophique", "Surtout si EDSS supérieur à 7 (fauteuil, lit) : rougeurs et escarres (sacrum, talons), amyotrophie, hématomes (chutes, chocs), chaleur, cicatrices, œdème (cheville ou main = retour veineux ; mollet = TVP ; avant-bras ou coude = algoneurodystrophie)", "Peu de signes chez le patient qui marche ; plus si sédentaire ou alité"], ["Sensibilité", "Superficielle (toucher, pic-touche, thermique, douloureuse), profonde (sens des positions, vibratoire), discrimination de 2 points, stéréognosie ; <b>préciser la zone</b> et « zoomer » sur les erreurs", "« La SEP peut tout avoir » : tester les 4 membres, de la hanche aux orteils"], ["Articulaire", "En <b>passif</b>, au goniomètre ; course, sensation de fin de course ; jusqu'aux doigts et orteils", "Limitations par rétraction (positions vicieuses), douleur, œdème ou spasticité"], ["Tonus postural", "Station assise (0 à 3) puis debout (0 à 4)", "Instabilité selon les syndromes"], ["Tonus musculaire", "Ashworth (vitesse anti-gravitaire) puis Tardieu (vitesse rapide si Ashworth faible) ; clonus", "Spasticité selon les schémas"]], ["Bilan", "Comment", "Ce qu'on attend"])}
<p><b>Sensibilité en pratique</b> (CR 17/04/2025 et fiches) : pic-touche sur le bras ; si rien d'anormal, l'avant-bras, puis la paume (« zoom » sur la zone en erreur). Un score imparfait ne veut pas forcément dire trouble sensitif : la consigne a pu être mal comprise. Sensibilité profonde : un score sur 10, sur des zones de plus en plus petites (hanche, puis genou, cheville, orteils). La SEP étant <b>évolutive</b>, coter aussi les membres inférieurs même si la plainte est au membre supérieur (remarque de Mme Mahieu). La sensibilité peut fausser le testing : la faire <b>avant le bilan moteur</b>.</p>
<p><b>Articulaire en pratique</b> : <b>passif</b>, car l'actif teste ce que le patient sait faire (c'est du moteur) ; on peut le coupler au tonus (deux bilans distincts, mais pertinents ensemble). Limitations attendues : épaule en abduction, rétropulsion, rotation externe (spasticité des « 3 grands » : grand pectoral, grand rond, grand dorsal) ; coude en extension et supination (biceps, rond pronateur) ; poignet en extension et inclinaison radiale (fléchisseurs) ; hanche en abduction et rotation externe (spasticité) ou en extension (psoas rétracté au fauteuil) ; genou en flexion (quadriceps) ou en extension (ischio-jambiers) ; cheville en flexion dorsale et éversion (triceps sural). Cas du 17/04/2025 : MS passif normal, 0° de flexion dorsale à gauche.</p>
<p><b>Tonus en pratique</b> : connaître les schémas de spasticité ; à l'examen, demander la cotation d'un <b>muscle</b>, pas d'un mouvement ; une cotation de 2/4 laisse prévoir des amplitudes incomplètes. Muscles souvent spastiques : MS = grand pectoral, grand rond, grand dorsal, biceps, rond pronateur, fléchisseurs du poignet et des doigts ; MI = grand et moyen fessiers, psoas, ischio-jambiers, quadriceps, adducteurs, triceps sural, fléchisseurs des orteils. Chez un patient spastique, commencer par mobiliser la scapula en décubitus latéral et étirer les rhomboïdes.</p>
${W("Ordre douleur / sensibilité : le cours 3 (2026-27) place la douleur en 2e position ; dans la correction du 17/04/2025, un étudiant justifie de faire la sensibilité <b>avant</b> la douleur pour ne pas biaiser les résultats. Les deux se défendent si tu justifies (voir Remarques).")}` },

      { id: "bilans2", titre: "9. Bilans (2/2) : coordination, moteur, marche, transferts, équilibre ; ce qui est inutile", src: ["ns_a_c3", "ns_fsep", "ns_sep2404", "ns_lf4", "ns_lf3", "ns_marie", "ns_synth", "ns_tgn"], html: `
${T([["Coordination", "Doigt-nez (assis, coude sans appui) ; marionnettes ; talon-genou yeux fermés ; Romberg (debout, yeux fermés)", "Tremblement et dépassement de cible = atteinte cérébelleuse ; adiadococinésie = cérébelleux ; dépassement au talon-genou ou chute au Romberg yeux fermés = sensibilité profonde"], ["Moteur", "Bilan Bobath MS et MI (0-1-2) ; s'il est à 2/2, compléter par l'échelle de Held (testing en précisant la position) ; motricité globale puis fine ; Nine Hole Peg Test ; préhension (Box and Block, Jamar)", "Le testing universel n'est pas représentatif en pathologie centrale (spasticité, praxies, sensibilité, cognition)"], ["Marche (important)", "Défauts : fauchage, steppage, éversion, croisement de la ligne médiane, contrôle du genou, longueur de pas, dissociation des ceintures (0-1-2) ; 10 m ou 14 m (nombre de pas et temps, 3 essais, garder le meilleur) ; 2MWT ou 6MWT (noter les conditions : aides, orthèse, chaussures, intérieur ou extérieur, arrêts et leurs causes) ; double tâche ; T25FW et MSWS-12 cités", "Défauts liés aux syndromes (ex. fauchage sans steppage), périmètre limité par la fatigue"], ["Transferts", "Couché ↔ assis, assis ↔ assis, assis ↔ debout ; relevé du sol ; dire <b>en quoi consiste l'aide</b> (ex. porter les jambes sur la table)", "Se représenter le patient"], ["Équilibre et fonctionnel", "Romberg ; TUG ; Berg (14 items, sur 56) ou Tinetti ; escaliers (marches par minute, rampe, enjambement, jambe d'initiation, aide) ; répartition du poids sur deux balances", "Risque de chute à quantifier"]], ["Bilan", "Comment", "Ce qu'on attend"])}
<p><b>TUG</b> (fiche SEP) : patient assis, se lever, marcher 3 m, demi-tour, se rasseoir : moins de 10 s = indépendance complète ; moins de 20 s = indépendance pour les principaux transferts ; plus de 30 s = assistance requise. Il n'a de sens que si le patient marche au moins 10 m (CR 17/04/2025) ; il renseigne aussi sur l'aide technique, les transferts et les défauts de marche.</p>
<p><b>Marche</b> : « doit être spécifique à notre cas » : c'est la représentation fonctionnelle des bilans précédents. Exemple : chercher un bon déroulé du pas est illogique si on a trouvé une spasticité du triceps sural. Demander le périmètre de marche, faire le 14 m <b>si réalisable</b>.</p>
<p><b>Respiratoire</b> : absent de la liste du cours 3 ; à envisager chez le patient très atteint (alité, fauteuil), puisque l'entretien respiratoire fait partie du traitement au-delà de l'EDSS 6.</p>
${T([["Cutané-trophique chez un patient qui marche bien", "Peu de signes attendus ; surtout utile si EDSS supérieur à 7, sédentarité, alitement"], ["TUG chez un patient qui ne marche pas 10 m", "Non réalisable : décrire les transferts et la station debout"], ["Tinetti", "Accepté, mais une synthèse le juge « moins représentatif » que le Berg"], ["Testing analytique pur", "Pas représentatif en central : Bobath d'abord, Held pour compléter"]], ["Bilan peu utile ou à adapter", "Pourquoi"])}
${H("Cas du 17/04/2025 : la professeure demande de « bilanter » la motricité spontanée pour vérifier que la patiente comprend les consignes (justification acceptée).")}` },

      { id: "diag", titre: "10. Diagnostic kiné et problèmes (CIF)", src: ["ns_a_c3", "ns_sep2404", "ns_compl", "ns_otr1212"], html: `
<p>Le cours 3 (2026-27) demande de <b>classer les problèmes selon la CIF</b> : déficiences, limitations d'activité, restrictions de participation, facteurs contextuels ; puis des objectifs <b>SMART</b> à court, moyen et long terme fixés avec le patient.</p>
<p><b>Toujours chercher POURQUOI</b> la fonction est limitée (condensé) : fatigue ? chaleur ? équilibre ? spasticité ? commande motrice ? sensibilité ? impossibilité d'utiliser 2 aides techniques à cause d'un membre supérieur ?</p>
${T([["Déficiences", "Déficit moteur prédominant à gauche (élévation antérieure des 2 bras avec gros déficit à gauche ; aux MI, noté tel quel : « ne sait rien faire » en actif), 0° de flexion dorsale de cheville gauche, instabilité assise par <b>manque de tonus du tronc</b>, paresthésies, fatigue"], ["Limitations d'activité", "Équilibre assis tenu peu de temps ; transfert assis → couché avec aide ; marche de 20 m (arrêt pour fatigue) avec petits pas et fauchage ; préhension du MS gauche"], ["Restrictions de participation", "Reste chez elle, cuisine, fait le ménage qu'elle peut (poussières) ; ne travaille plus (hôtellerie)"], ["Facteurs contextuels", "Vit au rez-de-chaussée aménagé, mari et 3 filles (16, 13 et 9 ans), refuse l'aide à domicile ; anxieuse (se voit se dégrader) ; mange peu, saute des repas, boit 0,5 L par jour, dort mal ; transports adaptés ; fauteuil et béquille"]], ["CIF", "Exemple : patiente du 17/04/2025"])}
<p><b>Lombalgie sur SEP</b> (CR OTR 12/12/2024) : la douleur entretient un <b>cercle vicieux</b> : il a mal → il prend son fauteuil → il ne bouge plus → il a encore plus mal. Le problème principal n'est pas seulement le dos mais la sédentarité.</p>` }
  );
  sep.pro.push(
      { id: "obj", titre: "11. Objectifs par phase et par EDSS", src: ["ns_fsep", "ns_alice", "ns_compl", "ns_lf4", "ns_sep2404", "ns_a_c3", "ns_a_oral", "ns_otr1212"], html: `
<p><b>Principes</b> : partir d'abord des <b>attentes du patient</b>, puis des bilans ; objectifs <b>SMART</b>, à court, moyen et long terme, fixés avec lui ; <b>spécifiques</b> à ce patient (« il ne faut pas faire des objectifs généraux qui pourraient être présents chez tous les patients ») ; classés par priorité (à l'oral, on peut d'abord les lister puis les classer). Les objectifs dépendent de la <b>phase</b>, de l'<b>EDSS</b> et des <b>syndromes</b>.</p>
${T([["EDSS inférieur à 3 (marche non altérée, symptômes minimes)", "Éducation (éviter chaleur et fatigue excessive, auto-étirements, activité physique régulière) ; maintenir les capacités fonctionnelles le plus longtemps possible ; renforcement ; équilibre ; entraînement à l'effort"], ["EDSS de 3 à 5,5 (marche qui commence à s'altérer, distance qui diminue)", "Entretenir l'équilibre et la marche (« entretenir ces 500 m de marche ») ; renforcement ciblé ; étirements et prise en charge de la spasticité ; endurance à l'effort ; proprioception ; chercher ce qui altère la marche (fatigue, chaleur, équilibre…)"], ["EDSS de 6 à 7 (marche limitée, besoin d'aides techniques)", "Retarder le passage au fauteuil ; apprentissage des aides à la marche et du fauteuil en sécurité ; aménagement du domicile ; entretien des capacités fonctionnelles (marche, transferts) ; entretien des amplitudes et des capacités respiratoires"], ["EDSS supérieur à 7 (fauteuil ou lit)", "Entretenir les transferts (autonomie puis participation) et l'autonomie en fauteuil ; verticalisation ; prévenir les complications (escarres, TVP, respiratoire, déformations, spasticité)"]], ["Stade", "Objectifs"])}
<p><b>Exemple de formulation</b> (patient en début de maladie, EDSS inférieur à 3) : court terme = comprendre et appliquer les règles (fatigue, chaleur, auto-étirements) ; moyen terme = augmenter la force et l'équilibre, reprendre une activité d'endurance ; long terme = maintenir l'autonomie et l'activité professionnelle le plus longtemps possible, retarder le passage au stade suivant.</p>
<p><b>Exemple de formulation</b> (patient au fauteuil, EDSS supérieur à 7) : court terme = prévenir escarres, TVP et encombrement, sécuriser les transferts ; moyen terme = maintenir les amplitudes, la participation aux transferts, la verticalisation quotidienne ; long terme = maintenir l'autonomie en fauteuil et la qualité de vie, limiter les déformations.</p>
<p><b>Cas du 17/04/2025</b> : objectifs proposés : éduquer et rassurer la patiente (dont l'aide à domicile), renforcer les MI et le moyen fessier (renforcement global), améliorer l'équilibre assis puis debout, les transferts, la qualité et l'endurance de la marche, diminuer le fauchage. <b>Choix de la prof : améliorer l'équilibre assis.</b></p>
<p><b>Cas « lombalgie sur SEP »</b> : objectif = <b>auto-exercices</b> qui désensibilisent la zone lombaire (le patient ne veut venir qu'une fois tous les 15 jours) + éducation : moins utiliser le fauteuil.</p>` },

      { id: "ttt", titre: "12. Plan de traitement et exercices concrets", src: ["ns_sep2404", "ns_otr1212", "ns_compl", "ns_fsep", "ns_lf4", "ns_alice", "ns_m3t", "ns_transf"], html: `
<p><b>Principes</b> : tout commence par les <b>mobilisations et étirements</b> pour récupérer et entretenir les amplitudes ; <b>fractionner</b> les efforts, pauses, exercices à <b>intérêt fonctionnel</b> ; pas de chaleur ; surveiller la spasticité. On ne renforce pas en analytique un muscle spastique (en global, c'est possible : la spasticité augmente seulement momentanément et c'est réversible, mais il faut absolument étirer). Le Kabat n'est pas indispensable, mais possible dans la SEP si le tonus est normal (renforce beaucoup de muscles en même temps).</p>
${T([["EDSS inférieur à 3", "Renforcement analytique (isocinétisme) et global (Kabat) ; équilibre (plateau de Freeman, swiss ball, trampoline, ballon de Klein) ; effort (tapis de marche, rameur, cycloergomètre) ; sports d'endurance (marche, vélo d'appartement, natation) ; auto-étirements à domicile"], ["EDSS de 3 à 5,5", "Renforcement analytique : ischio-jambiers (contre le recurvatum) et quadriceps, moyens et grands fessiers, triceps suraux et fibulaires, abdominaux et spinaux ; global : step, pont fessier, auto-agrandissement, 4 pattes, chevalier servant ; étirements et spasticité ; endurance ; proprioception"], ["EDSS de 6 à 7", "Apprendre les aides techniques et le fauteuil (en avoir le moins besoin possible) ; marche et transferts (ne pas trop aider, le laisser faire seul) ; amplitudes ; respiratoire ; domicile avec l'ergo"], ["EDSS supérieur à 7", "Transferts (lit ↔ fauteuil, retournements, assis ↔ couché) : tout ce qu'il sait partiellement faire, le lui faire faire (c'est son renforcement) ; déplacements en fauteuil, MS et endurance ; verticalisation ; respiratoire (volumes et débits expiratoires, ampliation par mobilisation des MS, ateliers du souffle) ; postures contre les déformations ; spasticité (pompe à baclofène)"]], ["Stade", "Exercices"])}
<p><b>Station assise</b> (traitement validé le 17/04/2025) : installation sur la <b>table de kiné</b> (pas dans le fauteuil roulant), dos décollé, <b>sans accoudoirs</b>, <b>sans appui sur la table</b> (pour éviter les compensations). Si la préhension est déficitaire, ne pas mettre de préhension dans un exercice dont le but est la station assise : <b>une difficulté à la fois</b>.</p><ol>
<li><b>Travail avec point fixe</b> : perturber le polygone de sustentation : garder un appui sur la table, puis bras en croix et taper avec la tête dans un ballon de baudruche, puis lever un pied.</li>
<li><b>Renforcement du tronc</b> (la cause de l'instabilité est un manque de tonus du tronc) : répétitions, en stimulant la respiration pour les muscles profonds : tirage avec élastique ; bâton tenu en l'air, le kiné pousse sur le bâton et la patiente maintient (isométrique) ; à 4 pattes, redresser le tronc ; mousses de chaque côté des épaules (« laquelle est la plus dense ? »).</li></ol>
<p><b>Lombalgie sur SEP</b> (OTR 12/12/2024), auto-exercices :</p><ol>
<li>Assis (souvent au fauteuil) : travailler d'abord le schéma corporel (antéversion, rétroversion du bassin) ; puis lever un bâton en inspirant et le redescendre en expirant (ampliation thoracique, extension du tronc jusqu'à l'extension lombaire), avec activation du transverse et contraction du périnée ; variantes : inclinaisons, se pencher en avant pour faire travailler les érecteurs.</li>
<li>Dos rond, dos creux (à 4 pattes) avec transverse et périnée ; pause en posture de l'enfant.</li>
<li>Sur ballon : flexion totale vertèbre par vertèbre en soufflant, puis extension totale en levant les 2 bras en inspirant.</li></ol>
<p><b>Fauteuil roulant</b> : inconvénients (rétractions des ischio-jambiers et du psoas, baisse de l'endurance et des amplitudes, amyotrophie, rougeurs) ; le passage aux aides techniques est souvent difficile psychologiquement. Le fauteuil électrique est « super » pour la SEP et les myopathies (alors qu'il est déconseillé après un AVC, où il supprime l'effort).</p>
<p><b>Verticalisation</b> (dès qu'on peut) : active la circulation (moins de thromboses), stimule vestibule, équilibre et proprioception, conserve la densité osseuse, décharge les points d'appui, facilite la respiration, favorise le transit, entretient le schéma corporel et le moral.</p>
<p><b>Sensibilité</b> : exercices de textures, languettes sous les doigts, statesthésie avec repères : voir la fiche « Sensibilité : bilan et rééducation ».</p>
<p><b>Passage debout → à genoux</b> (synthèse « Transferts », patient IMC ou SEP) : kiné derrière le patient, petit coup dans les creux poplités pour déclencher la flexion des genoux, accompagner la descente en faisant soi-même un squat (protéger son dos), puis l'asseoir sur le côté.</p>` },

      { id: "precau", titre: "13. Précautions et contre-indications", src: ["ns_fsep", "ns_compl", "ns_alice", "ns_lf4", "ns_a_c3", "ns_synth"], html: `
<ul>
<li><b>Chaleur</b> (Uhthoff) : pas de chaleur importante pendant la séance (sauna, bains chauds, salle surchauffée) ; prévoir de l'eau fraîche.</li>
<li><b>Fatigue</b> : fractionner, pauses, alterner ; un patient épuisé chute plus et la séance est inefficace.</li>
<li><b>Spasticité qui augmente</b> : chercher la cause : effort excessif, fatigue, <b>épine irritative</b> (infection urinaire, escarre, ongle incarné…) ; avec une pompe à baclofène, une hausse rapide peut traduire un déplacement du cathéter.</li>
<li><b>En poussée</b> : la kiné n'est pas toujours nécessaire (repos) ; si la poussée est sévère, kiné de l'alité (amplitudes, respiration, complications).</li>
<li><b>Chutes</b> : fréquentes chez le patient SEP ou cérébelleux ; sécuriser les exercices d'équilibre, apprendre le relevé du sol.</li>
<li><b>Troubles sensitifs</b> : risque de brûlure ou d'escarre non senties.</li>
<li><b>Déglutition</b> : fausses routes possibles.</li>
<li><b>Renforcement</b> : pas d'analytique sur un muscle spastique ; toujours étirer.</li></ul>
<p>On ne meurt pas de la SEP mais de ses <b>complications</b> (alitement) : d'où l'importance de la prévention au stade avancé.</p>` },

      { id: "jury", titre: "14. Questions et pièges du jury", src: ["ns_sep2404", "ns_a_c3", "ns_a_c1", "ns_l2504", "ns_compl", "ns_m3t", "ns_otr1212"], html: `
<ul>
<li>En 2025, la SEP faisait partie des <b>3 situations d'examen</b> possibles (avec Parkinson et le syndrome cérébelleux).</li>
<li>« Pourquoi un bilan articulaire passif ? » → l'actif teste ce que le patient sait faire (moteur) ; le passif objective les amplitudes, à suivre dans le temps.</li>
<li>« Peut-on combiner deux bilans ? » → ce sont deux bilans distincts, mais combiner articulaire et tonus est pertinent.</li>
<li>« Pourquoi la motricité spontanée ? » → vérifier que le patient comprend les consignes.</li>
<li>« Qu'est-ce qu'une poussée ? » → installation aiguë ou subaiguë, déficit maximal en moins de 4 semaines, symptômes d'au moins 24 h.</li>
<li>« Votre patiente voit flou à l'effort : que se passe-t-il ? » → phénomène d'Uhthoff : transitoire, pas une poussée ; rafraîchir, rassurer.</li>
<li>« Quel EDSS pour une patiente qui marche 200 m sans aide ? » → environ 5 ; « au fauteuil ? » → 7 et plus.</li>
<li>« Pourquoi pas de stade flasque ? » → atteinte progressive, pas de choc spinal.</li>
<li>« Peut-on renforcer un muscle spastique ? » → pas en analytique ; en global, oui, en étirant ensuite.</li>
<li>« Fauteuil électrique : pour qui ? » → ton cours le juge « super » pour la SEP et les myopathies, mais le déconseille après un AVC (le patient ne ferait plus aucun effort pour sortir de la chaise).</li>
<li>Objectifs <b>spécifiques</b>, une difficulté par exercice, kiné qui sécurise, consignes claires.</li>
<li>Sensibilité (Mmes Mahieu et Weenen) : savoir <b>où</b> le patient perd ses points ; « noyer le poisson » entre les positions ; SEP évolutive → tester aussi les MI.</li>
<li>Lombalgie sur SEP : expliquer le <b>cercle vicieux</b> du fauteuil et donner des auto-exercices.</li></ul>` }
  );
  sep.patients.push(
    { id: "ns_sp1", nom: "Femme 50 ans · SEP depuis 2006, fauteuil et béquille, déficit gauche (situation d'examen du 17/04/2025)", origine: "cours", src: "ns_sep2404",
      desc: "Consultation externe 3 fois par semaine ; arrêt du baclofène ; rez-de-chaussée aménagé, mari et 3 filles ; anxieuse, mange peu, boit 0,5 L par jour, dort mal ; marche 20 m puis s'arrête (fatigue), fauchage ; objectif : équilibre et mieux bouger le bras gauche.",
      attrs: { aide: "fauteuil", anxiete: true, fatigue: true } },
    { id: "ns_sp2", nom: "Homme d'environ 45 ans · lombalgie sur SEP secondairement progressive (CR OTR 12/12/2024)", origine: "cours", src: "ns_otr1212",
      desc: "Agent immobilier en télétravail complet ; 10 à 15 m sans aide, rollator à la maison, de plus en plus le fauteuil ; testing 3/5 aux MI ; pic-touche 4/10 à la plante des pieds ; pas de spasticité ; base élargie ; fatigue 6/10 ; 12 kg pris en un an.",
      attrs: { aide: "deamb", polygone: true, fatigue: true } },
    { id: "ns_sp3", nom: "Femme 32 ans · SEP récurrente-rémittente en rémission, EDSS 2 (cas d'entraînement)", origine: "invente", src: "ns_fsep",
      desc: "Construit avec les données du cours : névrite optique récupérée, fatigue, symptômes majorés à la chaleur et à l'effort, employée de bureau, marche normale.",
      attrs: { fatigue: true, anxiete: true } },
    { id: "ns_sp4", nom: "Homme 58 ans · SEP secondairement progressive au fauteuil, EDSS 8 (cas d'entraînement)", origine: "invente", src: "ns_compl",
      desc: "Construit avec les données du cours : au fauteuil, transferts avec aide, spasticité des MI, rougeur sacrée, toux faible, épouse aidante.",
      attrs: { aide: "fauteuil", escarre: ["sacrum"], toux: true, fatigue: true } },
    { id: "ns_sp5", nom: "Femme 41 ans · poussée sévère, alitée (cas d'entraînement)", origine: "invente", src: "ns_alice",
      desc: "Construit avec les données du cours : paraparésie apparue en quelques jours, diplopie, alitée sous corticoïdes ; SEP connue depuis 8 ans.",
      attrs: { diplopie: true, fatigue: true } }
  );
  sep.cas.push(
    { id: "ns_cs1", origine: "cours", src: ["ns_sep2404", "ns_a_c3", "ns_fsep"], patient: "ns_sp1", titre: "SEP depuis 2006, femme de 50 ans au fauteuil : de l'anamnèse à la station assise (17/04/2025)",
      fiche: "Femme de 50 ans, SEP depuis 2006, vue en consultation externe 3 fois par semaine. Traitement revu plusieurs fois, arrêt du baclofène. IRM d'août 2024 : stabilisation des symptômes. Rez-de-chaussée aménagé d'une maison à étage, mariée, 3 filles. Arrive seule en fauteuil roulant. Objectif : maintenir l'équilibre et mieux bouger le bras gauche.",
      etapes: [
        { type: "anamnese", titre: "Anamnèse", consigne: "Choisis tes questions dans l'ordre (les réponses sont celles du CR).", items: [
          A("Avez-vous fait des poussées ? Combien ? Avez-vous bien récupéré ?", 1, "Pas de réponse précise ; beaucoup de détérioration depuis 2006 ; elle sait qu'elle est en rémission."),
          A("Savez-vous quel type de SEP vous avez ?", 1, "Elle sait seulement qu'elle est en rémission, avec un déficit de force surtout à gauche (question oubliée par les étudiants)."),
          A("Pourquoi votre traitement a-t-il été changé ? Pourquoi avez-vous arrêté le baclofène ?", 1, "Dégradation (changement en 2020) ; sans baclofène elle a moins de spasticité, mais « moins de mouvement » pour elle."),
          A("Êtes-vous déjà tombée ? Vous êtes-vous relevée seule ?", 1, "Oui, il y a un moment ; on ne sait pas si elle s'est relevée seule (question oubliée)."),
          A("Comment vous déplacez-vous ? Avec quelles aides ?", 1, "Transports adaptés ; fauteuil roulant et béquille."),
          A("Où vivez-vous, avec qui, depuis quand au rez-de-chaussée ?", 1, "Rez-de-chaussée totalement aménagé ; mari et filles de 16, 13 et 9 ans ; « depuis quand » n'a pas été demandé."),
          A("Que faites-vous seule dans la journée ?", 2, "Toilette au lavabo seule, cuisine, ménage qu'elle peut (poussières)."),
          A("Avez-vous une aide à domicile ?", 2, "Refus : elle s'occupe de la maison avec son mari."),
          A("Comment mangez-vous, buvez-vous, dormez-vous ? Fumez-vous ?", 1, "Mange peu, saute des repas, boit 0,5 L par jour, dort mal (réveils fréquents), anxieuse, ne fume pas."),
          A("Avez-vous eu de la kiné, voyez-vous d'autres soignants ?", 2, "Kiné antérieure ; ergothérapie 2 fois par semaine."),
          A("Travaillez-vous ?", 2, "Plus depuis 10 ans (hôtellerie)."),
          A("Quel est votre poids, votre taille, avez-vous changé de poids ?", 2, "1,64 m, 67,5 kg, ni perte ni prise de poids."),
          A("Quel est votre objectif ?", 1, "Maintenir son équilibre et mieux bouger le bras gauche."),
          A("Quel est votre groupe sanguin ?", 3, "Sans intérêt pour la kiné.")] },
        { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Constat d'attitude", "Motricité spontanée", "Douleur", "Fatigue", "Psycho-cognitif", "Cutané-trophique", "Sensibilité", "Articulaire passif", "Postural et équilibre", "Tonus (Ashworth)", "Moteur (Bobath, Held)", "Préhension", "Marche", "Transferts", "Risque de chute"], items: [
          B("Constat d'attitude", "Arrive seule en fauteuil ; pas de signe de spasticité visible ; souriante.", true),
          B("Motricité spontanée", "Élévation antérieure des 2 bras, gros déficit à gauche. Sert à vérifier qu'elle comprend les consignes.", true),
          B("Douleur", "Paresthésies : à localiser, coter et typer.", true, ["nx_dn4"]),
          B("Fatigue", "À ne pas oublier (correction) : EVA et retentissement ; elle s'arrête après 20 m de marche.", true, ["nx_fatigue", "ns_fss"]),
          B("Psycho-cognitif", "Orientée dans le temps et l'espace, humour, anxieuse (se voit se dégrader). Penser aussi mémoire et planification, pas seulement démence.", true, ["mmse", "ns_minigds", "gb_covi"]),
          B("Cutané-trophique", "RAS ; à faire plus complètement : œdème, rougeurs, escarres, signes de TVP, algodystrophie.", true),
          B("Sensibilité", "Pic-touche du bras, puis avant-bras, puis paume (zoom sur les erreurs) ; profonde : score sur 10, de la hanche aux orteils.", true, ["picTouche", "sensPos", "ns_hallux"]),
          B("Articulaire passif", "MS droit et gauche : RAS ; MI gauche : 0° de flexion dorsale. En passif, jusqu'aux doigts et orteils.", true),
          B("Postural et équilibre", "Assise : OK mais peu de temps. Debout : se tient avec 2 mains, 1 main, puis sans les mains quelques secondes ; largeur des pieds OK.", true, ["postural"]),
          B("Tonus (Ashworth)", "Connaître les schémas de spasticité ; demander la cotation d'un muscle, pas d'un mouvement.", true, ["mas", "tardieu"]),
          B("Moteur (Bobath, Held)", "Bobath si pas de spasticité ; Held si spasticité ou syncinésies ; motricité globale puis fine.", true, ["moteur", "nx_held"]),
          B("Préhension", "Box and Block, Jamar : utiles vu son objectif pour le bras gauche.", true, ["bbt", "nx_jamar"]),
          B("Marche", "Petits pas, dépasse à peine l'autre pied ; fauchage sans steppage ; pieds de part et d'autre de la ligne médiane ; 20 m puis arrêt (fatigue).", true, ["nx_marche02"]),
          B("Transferts", "Assis ↔ assis possible mais très penchée en avant ; assis → couché avec aide ; couché → assis OK.", true),
          B("Risque de chute", "TUG si elle marche au moins 10 m ; Berg ou Tinetti pour quantifier.", true, ["tug", "berg", "nx_tinetti"]),
          B("Testing analytique de tous les muscles d'emblée", "Non : pathologie centrale, testing peu représentatif ; Bobath puis Held si besoin.", false, ["tu"]),
          B("Bilan articulaire uniquement actif", "Insuffisant : l'actif teste ce qu'elle sait faire (moteur) ; il faut le passif.", false)] },
        { type: "choix", titre: "Problèmes et causes", consigne: "Coche les affirmations justes.", src: "ns_sep2404", items: [
          C("L'instabilité assise vient surtout d'un manque de tonus du tronc", true, "C'est la cause retenue en correction."),
          C("La marche est limitée à 20 m par la fatigue", true),
          C("Chercher un bon déroulé du pas serait logique malgré une spasticité du triceps sural", false, "Illogique : la marche doit refléter les bilans précédents."),
          C("Son anxiété (se voit se dégrader) fait partie du tableau", true),
          C("Elle a un syndrome cérébelleux certain", false, "Rien dans le CR ne l'indique : il faudrait le bilanter (coordination).")] },
        { type: "choix", titre: "Objectifs", consigne: "Coche les objectifs validés pour cette patiente.", src: "ns_sep2404", items: [
          C("Améliorer l'équilibre assis (choix de la prof)", true),
          C("Renforcer les MI et le moyen fessier (renforcement global)", true),
          C("Éduquer, rassurer et rediscuter l'aide à domicile", true),
          C("Améliorer les transferts", true),
          C("Améliorer la qualité et l'endurance de la marche, diminuer le fauchage", true),
          C("Des objectifs généraux valables pour tous les patients SEP", false, "Les objectifs doivent représenter les bilans et la patiente."),
          C("Travailler en même temps la station assise et une préhension difficile", false, "Une difficulté à la fois.")] },
        { type: "choix", titre: "Traitement de la station assise", consigne: "Coche les propositions validées.", src: "ns_sep2404", items: [
          C("Assise sur la table de kiné, pas dans le fauteuil roulant", true),
          C("Dos décollé, sans accoudoirs, sans appui sur la table", true, "Pour éviter les compensations."),
          C("Point fixe puis perturbation du polygone : appui sur la table, bras en croix et ballon de baudruche frappé de la tête, lever un pied", true),
          C("Renforcement du tronc : tirage élastique, bâton tenu contre les poussées du kiné, redressement à 4 pattes", true),
          C("Mousses de chaque côté des épaules : dire laquelle est la plus dense", true),
          C("Lancer et rattraper une balle lourde dès la première séance", false, "Ajoute une préhension difficile : une difficulté à la fois."),
          C("Séance dans une salle chaude pour détendre la spasticité", false, "Chaleur = phénomène d'Uhthoff.")] },
        { type: "lecture", titre: "Corrigé et messages des profs", html: `<p><b>Bilans</b> : faire l'articulaire en <b>passif</b> jusqu'aux doigts et orteils ; être plus complet en cutané-trophique ; ne pas oublier la fatigue ; justifier chaque bilan et relier la marche aux bilans précédents.</p><p><b>Objectifs</b> : spécifiques, prioritaires : la prof choisit d'<b>améliorer l'équilibre assis</b>.</p><p><b>Traitement</b> : sur table, dos décollé, sans accoudoirs ni appui ; point fixe puis perturbations ; renforcement du tronc (élastique, bâton en isométrique, 4 pattes) avec respiration ; mousses pour la sensibilité. Une difficulté par exercice.</p>` }] },

    { id: "ns_cs2", origine: "cours", src: ["ns_otr1212", "ns_fsep"], patient: "ns_sp2", titre: "Lombalgie sur SEP secondairement progressive : auto-exercices (OTR 12/12/2024)",
      fiche: "Homme d'environ 45 ans, déjà suivi à 35 ans pour une lombalgie sur maladie de Marfan. Agent immobilier, passé en télétravail complet. SEP : jambes qui lâchent, diagnostic, récupération sous traitement ; 2 ans plus tard poussée à l'œil, récupérée ; 7 ans plus tard fourmillements des deux pieds puis perte de force progressive. Lombalgie depuis qu'il utilise le fauteuil. Il veut des exercices pour ne venir qu'une fois tous les 15 jours.",
      etapes: [
        { type: "anamnese", titre: "Anamnèse", consigne: "Choisis tes questions.", items: [
          A("Comment la maladie a-t-elle évolué depuis le début ?", 1, "Poussées récupérées au début, puis aggravation progressive depuis les fourmillements des pieds : forme secondairement progressive."),
          A("Comment vous déplacez-vous ?", 1, "10 à 15 m sans aide depuis 6 mois, rollator à la maison, de plus en plus le fauteuil (moins fatigant, plus rapide)."),
          A("Depuis quand avez-vous mal au dos ?", 1, "Depuis l'usage du fauteuil."),
          A("Votre poids a-t-il changé ?", 2, "12 kg pris en un an ; il est devenu sédentaire."),
          A("Avez-vous eu de la kiné ?", 2, "Non, pas le temps à cause du travail, « mais là ça se dégrade »."),
          A("Que voulez-vous ?", 1, "Des exercices pour venir une fois tous les 15 jours."),
          A("Votre travail ?", 2, "Agent immobilier, télétravail complet : assis toute la journée."),
          A("Votre couleur préférée ?", 3, "Sans intérêt.")] },
        { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles.", ordre: ["Douleur", "Fatigue", "Sensibilité", "Tonus", "Moteur", "Marche", "Équilibre debout"], items: [
          B("Douleur", "Lombalgie depuis le fauteuil : localiser, typer, coter, chercher ce qui aggrave et soulage.", true),
          B("Fatigue", "6/10.", true, ["nx_fatigue"]),
          B("Sensibilité", "Pic-touche 4/10 à la plante des pieds.", true, ["picTouche"]),
          B("Tonus", "Pas de spasticité.", true, ["mas"]),
          B("Moteur", "Testing 3/5 aux MI, MS sans problème (pas de spasticité : testing possible).", true, ["tu"]),
          B("Marche", "10 à 15 m sans aide.", true),
          B("Équilibre debout", "Tient debout avec une base de sustentation élargie.", true, ["romberg"]),
          B("Glasgow", "Inutile : patient conscient et orienté.", false, ["glasgow"])] },
        { type: "choix", titre: "Compréhension", consigne: "Coche les affirmations justes.", src: "ns_otr1212", items: [
          C("Il s'agit d'une forme secondairement progressive", true, "Poussées puis aggravation continue."),
          C("Un cercle vicieux entretient la douleur : mal → fauteuil → immobilité → encore plus mal", true),
          C("Il faut l'éduquer à moins utiliser son fauteuil", true),
          C("Le repos complet au fauteuil est le traitement de la lombalgie", false, "C'est justement ce qui entretient le cercle vicieux."),
          C("L'objectif est un programme d'auto-exercices qui désensibilise la zone lombaire", true)] },
        { type: "choix", titre: "Exercices", consigne: "Coche les exercices proposés en cours.", src: "ns_otr1212", items: [
          C("Travailler d'abord le schéma corporel : antéversion et rétroversion du bassin en assis", true),
          C("Assis, lever un bâton en inspirant puis le redescendre en expirant, transverse et périnée activés (inclinaisons possibles)", true),
          C("Dos rond, dos creux à 4 pattes ; posture de l'enfant pour la pause", true),
          C("Sur ballon : flexion vertèbre par vertèbre en soufflant, puis extension avec les 2 bras levés en inspirant", true),
          C("Sauna après chaque séance pour détendre le dos", false, "Chaleur : phénomène d'Uhthoff.")] },
        { type: "lecture", titre: "À retenir", html: `<p>Le dos est la plainte, mais le vrai problème est la <b>sédentarité au fauteuil</b>. On donne des <b>auto-exercices</b> (schéma corporel du bassin, ampliation-extension du tronc avec bâton, dos rond / dos creux, enroulement-déroulement sur ballon) et on explique le cercle vicieux. Penser à la fatigue (6/10), au poids et aux troubles sensitifs des pieds.</p>` }] },

    { id: "ns_cs3", origine: "invente", src: ["ns_fsep", "ns_compl", "ns_alice", "ns_a_c1"], patient: "ns_sp3", titre: "SEP récurrente-rémittente, EDSS 2, femme de 32 ans : éduquer et entraîner (cas d'entraînement)",
      fiche: "Femme de 32 ans, employée de bureau. SEP diagnostiquée il y a 3 ans après une névrite optique récupérée ; 2e poussée (fourmillements des jambes) il y a 4 mois, récupérée. EDSS 2 dans le dossier. Fatigue en fin de journée ; elle voit plus flou après le sport par temps chaud. Elle veut reprendre une activité physique.",
      etapes: [
        { type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions prioritaires.", items: [
          A("Combien de poussées, quand, quels symptômes, quelle récupération ?", 1, "2 poussées (œil puis jambes), récupérées complètement ; la dernière il y a 4 mois."),
          A("Les symptômes de vos poussées ont-ils duré plus de 24 h ?", 1, "Oui, plusieurs jours."),
          A("Les symptômes augmentent-ils avec la chaleur, l'effort, une douche chaude ?", 1, "Oui : vision plus floue après le sport par temps chaud, qui passe au repos : phénomène d'Uhthoff."),
          A("Votre fatigue : quand, combien, que vous empêche-t-elle de faire ?", 1, "En fin de journée, 5/10, diminue ses sorties."),
          A("Quel traitement prenez-vous ?", 1, "Un traitement de fond (interféron)."),
          A("Quelqu'un a-t-il la SEP dans votre famille ?", 2, "Non."),
          A("Avez-vous des fuites urinaires ou des urgences ?", 2, "Quelques urgences."),
          A("Fumez-vous ?", 2, "Non."),
          A("Quel sport pratiquiez-vous ?", 2, "Course à pied ; elle aimerait reprendre."),
          A("Avez-vous déjà eu la varicelle ?", 3, "Sans intérêt ici.")] },
        { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles, dans l'ordre du cours 3.", ordre: ["Constat d'attitude", "Douleur", "Fatigue", "Psycho-cognitif", "Sensibilité", "Tonus", "Coordination", "Moteur", "Marche", "Équilibre"], items: [
          B("Constat d'attitude", "Arrive en marchant sans aide, faciès un peu fatigué.", true),
          B("Douleur", "Pas de douleur.", true),
          B("Fatigue", "EVA 5/10 en fin de journée ; FSS pour l'impact.", true, ["ns_fss"]),
          B("Psycho-cognitif", "Orientée ; un peu anxieuse face à l'évolution.", true, ["gb_covi"]),
          B("Sensibilité", "Superficielle et profonde normales aux 4 membres (à tester quand même : maladie évolutive).", true, ["picTouche", "sensPos"]),
          B("Tonus", "Pas de spasticité.", true, ["mas"]),
          B("Coordination", "Doigt-nez et talon-genou normaux.", true, ["doigtNez", "talonGenou"]),
          B("Moteur", "Pas de déficit de commande ; endurance musculaire diminuée des MI.", true, ["moteur"]),
          B("Marche", "Normale sur 10 m ; 6MWT réalisé dans une pièce fraîche, le matin.", true, ["gb_6mwt"]),
          B("Équilibre", "Unipodal un peu instable yeux fermés.", true, ["gb_unipodal", "romberg"]),
          B("Bilan cutané-trophique détaillé avec recherche d'escarres", "Peu utile : elle marche et n'est pas alitée (surtout si EDSS supérieur à 7).", false)] },
        { type: "choix", titre: "Objectifs (EDSS inférieur à 3)", consigne: "Coche les objectifs adaptés.", src: "ns_fsep", items: [
          C("Éduquer : éviter la chaleur et la fatigue excessive, auto-étirements, activité physique régulière", true),
          C("Renforcement analytique et global (Kabat possible)", true),
          C("Améliorer l'équilibre (Freeman, swiss ball, trampoline, ballon de Klein)", true),
          C("Entraînement à l'effort (tapis, rameur, cycloergomètre), sport d'endurance comme la natation", true),
          C("Apprendre à utiliser un fauteuil roulant", false, "C'est pour un EDSS de 6 à 7."),
          C("Lui interdire tout effort à cause de la fatigue", false, "La fatigue n'est pas une contre-indication à l'effort.")] },
        { type: "lecture", titre: "Plan type", html: `<p><b>Éducation</b> : expliquer Uhthoff (transitoire, pas une poussée ; eau fraîche, tenue adaptée, éviter sauna et bains chauds), fractionner l'effort, auto-étirements 2 fois par semaine à domicile. <b>Séance</b> : échauffement, renforcement analytique et global (Kabat si tonus normal), équilibre sur plans instables, endurance sur cycloergomètre ou tapis dans une salle fraîche, pauses. <b>Activité</b> : natation conseillée. Objectif long terme : rester au niveau actuel le plus longtemps possible.</p>` }] },

    { id: "ns_cs4", origine: "invente", src: ["ns_compl", "ns_fsep", "ns_alice", "ns_lf4"], patient: "ns_sp4", titre: "SEP au fauteuil, EDSS 8, homme de 58 ans : prévenir les complications (cas d'entraînement)",
      fiche: "Homme de 58 ans, SEP secondairement progressive depuis 20 ans, EDSS 8. Vit avec son épouse qui l'aide pour les transferts. Spasticité des MI, rougeur au sacrum, toux faible, peu d'exercice depuis un an.",
      etapes: [
        { type: "bilans", titre: "Bilans", consigne: "Choisis les bilans utiles, dans l'ordre.", ordre: ["Constat d'attitude", "Douleur", "Fatigue", "Cutané-trophique", "Respiratoire", "Articulaire passif", "Tonus", "Postural", "Transferts"], items: [
          B("Constat d'attitude", "Au fauteuil, MI en extension, tronc qui glisse.", true),
          B("Douleur", "Spasmes douloureux la nuit.", true),
          B("Fatigue", "8/10 en fin de journée.", true, ["nx_fatigue"]),
          B("Cutané-trophique", "Rougeur sacrée : prioritaire (EDSS supérieur à 7).", true, ["gb_norton", "gb_braden"]),
          B("Respiratoire", "Toux faible : entretien des volumes et débits expiratoires nécessaire.", true, ["rb_pcf", "rb_ampli"]),
          B("Articulaire passif", "Flexion dorsale de cheville limitée, extension de hanche limitée (fauteuil).", true),
          B("Tonus", "Spasticité des triceps suraux et des adducteurs.", true, ["mas", "nx_clonus"]),
          B("Postural", "Assis : tient seul mais instable.", true, ["postural"]),
          B("Transferts", "Lit ↔ fauteuil avec l'aide de son épouse ; participe à la poussée des bras.", true),
          B("Test de marche de 6 minutes", "Impossible : il ne marche plus.", false, ["gb_6mwt"])] },
        { type: "choix", titre: "Objectifs (EDSS supérieur à 7)", consigne: "Coche les objectifs adaptés.", src: "ns_compl", items: [
          C("Entretenir les transferts : tout ce qu'il sait partiellement faire, le lui faire faire", true),
          C("Entretenir l'autonomie de déplacement en fauteuil et l'endurance des MS", true),
          C("Verticaliser dès que possible", true, "Circulation, os, points d'appui, respiration, transit, schéma corporel, moral."),
          C("Prévenir escarres et TVP", true),
          C("Entretien respiratoire : volumes et débits expiratoires, ampliation par mobilisation des MS", true),
          C("Lutter contre les déformations et la spasticité (pompe à baclofène si prescrite)", true),
          C("Renforcement analytique intensif des adducteurs spastiques", false, "On ne renforce pas analytiquement un muscle spastique.")] },
        { type: "lecture", titre: "Séance type", html: `<p>Installation et décharge du sacrum ; mobilisations passives et étirements (triceps suraux, adducteurs, fléchisseurs de hanche) ; exercices respiratoires (expirations, ampliation avec mobilisation des MS) ; transferts répétés avec sa participation et conseils à l'épouse ; verticalisation progressive ; renforcement fonctionnel des MS pour les transferts et la propulsion. Surveiller la peau et toute hausse de spasticité (épine irritative : escarre, infection urinaire).</p>` }] },

    { id: "ns_cs5", origine: "invente", src: ["ns_alice", "ns_compl", "ns_fsep", "ns_a_c1"], patient: "ns_sp5", titre: "Poussée sévère, femme de 41 ans alitée : que fait le kiné ? (cas d'entraînement)",
      fiche: "Femme de 41 ans, SEP récurrente-rémittente connue depuis 8 ans. Depuis 5 jours, faiblesse des deux jambes et vision double ; hospitalisée, corticoïdes intraveineux. Alitée.",
      etapes: [
        { type: "choix", titre: "Compréhension", consigne: "Coche les affirmations justes.", src: "ns_alice", items: [
          C("C'est une poussée : installation en quelques jours, symptômes de plus de 24 h", true),
          C("Les corticoïdes IV visent à réduire la durée de la poussée", true),
          C("La kiné n'est pas toujours nécessaire en poussée ; si elle est sévère : kiné de l'alité", true),
          C("C'est le moment idéal pour un entraînement intensif à l'effort", false, "La rééducation intensive se fait en phase de rémission."),
          C("Kiné de l'alité : entretien des amplitudes, de la respiration, prévention des complications", true)] },
        { type: "lecture", titre: "Et après ?", html: `<p>En <b>rémission</b> : rééducation intensive pour retrouver l'état le plus proche de l'état antérieur, puis compensations si la récupération est incomplète. Refaire le bilan (l'EDSS peut avoir changé) et adapter les objectifs.</p>` }] }
  );
  // @@SEP_SUITE@@

  // @@FICHES@@

  // ======================= ENREGISTREMENT =======================
  for (const p of NEWF) M.PATHOS[p.id] = p;
  const NC0 = M.CELLS.find(c => c.id === "neuro");
  if (NC0) {
    for (const p of NEWF) if (!NC0.pathos.includes(p.id)) NC0.pathos.push(p.id);
    const done = NEWF.map(p => p.id);
    NC0.bientot = (NC0.bientot || []).filter(x => !((/Guillain/i.test(x) && done.includes("ns_gb")) || (/Scl[ée]rose en plaques/i.test(x) && done.includes("ns_sep")) || (/Polyneuropathie/i.test(x) && done.includes("ns_periph"))));
  }

  // ======================= REMARQUES =======================
  (M.REMARQUES = M.REMARQUES || []).push(
    // @@REMARQUES@@
  );
})();
