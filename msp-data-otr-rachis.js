"use strict";
// MSP OTR (rachis) : examen du rachis et drapeaux, lombalgies, radiculalgies, spondylolyse, cervicalgie, céphalées,
// rachis thoracique et posture, scoliose, Scheuermann, SPA. Sources : CR MSP OTR 2026-27 (cours de Mme De Smet),
// CR 2024-25, notes de Lise, fiches de cours « Rachis », séminaires 3.6.12, synthèses d'étudiants, rapports de stage,
// CR sport et gériatrie 2024-27 (liens). Préfixe or_.
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  const OTR = LIB + "04_OTR (ortho - rachis - membres) › ";
  const OA = OTR + "A_Comptes rendus MSP 2026-27 (cette annee) › ", OB = OTR + "B_Comptes rendus MSP annees precedentes › ";
  const OC = OTR + "C_Cours de base et fiches de cours › ", OD = OTR + "D_Syntheses et fiches d'etudiants › Rachis › ", OE = OTR + "E_Rapports de stage (exemples) › ";
  const S = (k, t, kind, f) => { if (!M.SRC[k]) M.SRC[k] = { t, k: kind, f }; };

  // ===================== 1) SOURCES =====================
  // CR 2026-27
  S("or_a2409", "CR MSP OTR 24/09/2026 : scoliose (13 ans), prothèse discale L5-S1 (50 ans), céphalée de tension (33 ans)", "CR 2026-27", OA + "2026-09-24 - OTR - Scoliose, prothese discale, cephalees.pdf");
  S("or_a3009", "CR MSP OTR 30/09/2026 (rapporteur) : céphalées de tension, conseils d'examen du rachis, exercices", "CR 2026-27", OA + "2026-09-30 - OTR - Cephalees de tension (rapporteur).pdf");
  S("or_a1510", "CR MSP OTR 15/10/2026 : lombalgie chronique de Chloé (20 ans, ancienne gymnaste)", "CR 2026-27", OA + "2026-10-15 - OTR - Lombalgie chronique Chloe 20 ans.pdf");
  S("or_a0511", "CR MSP OTR 05/11/2026 : cervicalgie aiguë (et lombalgie) d'un homme de 29 ans", "CR 2026-27", OA + "2026-11-05 - OTR - Cervicalgie + lombalgie homme 29 ans.pdf");
  S("or_a1911", "CR MSP OTR 19/11/2026 : plan de traitement de la cervicalgie (court et moyen terme)", "CR 2026-27", OA + "2026-11-19 - OTR - Plan de traitement cervicalgie.pdf");
  S("or_noah", "CR MSP OTR 2026 : cas Noah, douleur du trapèze supérieur droit (24 ans)", "CR 2026-27", OA + "2026 - OTR - Cas Noah trapeze superieur.pdf");
  S("or_jonas", "CR MSP Sport 08/10/2026 : lombalgie de Jonas (25 ans, protrusions L4-L5/L5-S1, spondylolyse débutante)", "CR 2026-27", LIB + "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-10-08 - Sport - Lombalgie Jonas.pdf");
  S("or_ketty", "CR MSP Sport 19/11/2026 : cas Ketty, douleur lombo-fessière d'une powerlifteuse", "CR 2026-27", LIB + "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-11-19 - Sport - Cas Ketty powerlifting lombo-fessier.pdf");
  S("or_geria26", "CR MSP Gériatrie 01/10/2026 (cours 1 + 2) : patient avec canal lombaire étroit", "CR 2026-27", LIB + "06_GERIATRIE › A_Comptes rendus MSP 2026-27 (cette annee) › 2026-10-01 - Geria - Cours 1 + 2.pdf");
  // CR 2024-25 et notes
  S("or_b0310", "MSP OTR 03/10/2024 : douleurs diffuses du dos (jeune fille de 19 ans)", "CR 2024-25", OB + "Notes de cours MSP 2024-25 › 24.10.03_Douleurs Diffuses Dos.pdf");
  S("or_b2811", "MSP OTR 28/11/2024 : lombalgie commune d'une gymnaste de 17 ans", "CR 2024-25", OB + "Notes de cours MSP 2024-25 › 24.11.28_ Lombalgie commune. pdf.pdf");
  S("or_b0512", "MSP OTR 05/12/2024 : suite de la gymnaste (exercices) + cervicalgie commune (femme de 45 ans)", "CR 2024-25", OB + "Notes de cours MSP 2024-25 › 24.12.05_suite lombalgie + cervicalgie.pdf");
  S("or_b1411", "MSP OTR 14/11/2024 : pathologies vasculaires (claudication du canal lombaire étroit)", "CR 2024-25", OB + "Notes de cours MSP 2024-25 › 24.11.14_Pathologies vasculaires.pdf");
  S("or_b0404", "MSP ortho 03-04/04/2025 : sciatalgie d'une patiente de 70 ans (Lasègue, SLUMP, réflexes)", "CR 2024-25", OB + "Notes de cours MSP 2024-25 › 25.04.04_Sciatalgie.pdf");
  S("or_b1704", "MSP ortho 17/04/2025 : cervicalgies (cas Papalia, 41 ans ; cas Gontier, BMX, 26 ans)", "CR 2024-25", OB + "Notes de cours MSP 2024-25 › 25.04.17_Cervicalgie.pdf");
  S("or_b2404", "MSP ortho 24/04/2025 : suite du cas BMX (exercices, laser, Stabilizer)", "CR 2024-25", OB + "Notes de cours MSP 2024-25 › 25.04.24_suite cervicalgie et douleur épaule.pdf");
  S("or_lise1412", "Notes de Lise (2023-24), 14/12 : jeu de rôle « lombalgie sacro-iliaque » (paddle)", "Notes d'une étudiante (année antérieure)", OB + "Notes de cours MSP de Lise (annee anterieure) › 1412 lombalgie.docx");
  S("or_lise2610", "Notes de Lise (2023-24), 26/10 : cas de lombalgie aiguë (homme de 33 ans) et liste des bilans", "Notes d'une étudiante (année antérieure)", OB + "Notes de cours MSP de Lise (annee anterieure) › 2610 lombalgie.docx");
  S("or_lise0404", "Notes de Lise (2023-24), 04/04 : cas gériatriques (nuque, coude, canal lombaire étroit)", "Notes d'une étudiante (année antérieure)", OB + "Notes de cours MSP de Lise (annee anterieure) › 0404 cervicalgie + chute + entorse LLE genou.docx");
  S("or_infos", "Mes notes 2024-25 : « INFOS IMP MSP OTR » (cervicalgie, lombalgie)", "Notes personnelles 2024-25", OB + "Mes notes 2024-25 › INFOS IMP MSP OTR.docx");
  S("or_mesotr", "Mes notes 2024-25 : « MSP OTR » (claudication neurologique du canal lombaire étroit)", "Notes personnelles 2024-25", OB + "Mes notes 2024-25 › MSP OTR.docx");
  S("or_g2609", "MSP Gériatrie 26/09/2024 : lombosciatalgie gauche (homme de 67 ans, canal lombaire étroit)", "CR 2024-25", LIB + "06_GERIATRIE › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.09.26_Lombosciatalgie.pdf");
  S("or_g0310", "MSP Gériatrie 03/10/2024 : suite de la lombosciatalgie (objectifs, traitements critiqués)", "CR 2024-25", LIB + "06_GERIATRIE › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 24.10.03_Lombosciatalgie .pdf");
  S("or_g2702", "MSP Gériatrie 27/02/2025 : cervicalgie avec névralgie chez une dame de 85 ans", "CR 2024-25", LIB + "06_GERIATRIE › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 25.02.27_groupe A_PTG-Cervicalgie-infection pulmonaire .pdf");
  S("or_g1505", "MSP Gériatrie 15/05/2025 : conseils d'examen + notes du webinaire « migraine et céphalées »", "CR 2024-25", LIB + "06_GERIATRIE › B_Comptes rendus MSP annees precedentes › Notes de cours MSP 2024-25 › 25.05.15_Résumé MSP final + Notes sur webinaire céphalées.pdf");
  // Cours et fiches de cours
  S("or_lomb", "Fiche de cours « Lombalgie » (définitions, drapeaux, pathologies du rachis, examen neurologique)", "Fiche de cours", OC + "Rachis › LOMBALGIE.pdf");
  S("or_lomb3", "Fiche de cours « Lombalgie » (3e) : lombalgie commune, système de drapeaux, prise en charge aiguë, subaiguë, chronique (même texte dans « OTR M5 »)", "Fiche de cours", OC + "Rachis › LOMBALGIE 3ÈME.pdf");
  S("or_drap", "C. De Smet, séminaires 3.6.12 (2025-26) : « drapeaux » du rachis (d'après la HAS)", "Cours de prof", OC + "Rachis › Drapeaux_rachis.pdf");
  S("or_cerv", "Fiche de cours « Cervicalgie » (bilans, cervicalgie commune, Arnold, radiculalgies, défilé thoracique)", "Fiche de cours", OC + "Rachis › CERVICALGIE.pdf");
  S("or_scol", "Fiche de cours « Scoliose idiopathique » (même texte dans « OTR M5 »)", "Fiche de cours", OC + "Rachis › SCOLIOSE.pdf");
  S("or_scheu", "Fiche de cours « Maladie de Scheuermann » (même texte dans « OTR M5 »)", "Fiche de cours", OC + "Rachis › SCHEUERMANN.pdf");
  S("or_spa", "Fiche de cours « Spondylarthrite ankylosante » (même texte dans « OTR M5 »)", "Fiche de cours", OC + "Rachis › SPONDYLARTHRITE ANKYLOSANTE.pdf");
  S("or_lyse", "Fiche de cours « Spondylolyse et spondylolisthésis » (même texte dans « OTR M5 »)", "Fiche de cours", OC + "Rachis › SPONDYLOLYSE & SPONDYLOLISTHÉSIS.pdf");
  S("or_semlomb", "C. De Smet, séminaires 3.6.12 « Mobilisations du rachis » (2025-26) : introduction et rachis lombaire", "Cours de prof", OC + "Rachis › Séminaires 3.6 25-26 lombaire.pdf");
  S("or_semthor", "C. De Smet, séminaires (2025-26) : colonne thoracique (mobilisations et auto-mobilisations)", "Cours de prof", OC + "Rachis › Colonne thoracique_25_26.pdf");
  S("or_semcerv", "C. De Smet, séminaires (2025-26) : rachis cervical inférieur et supérieur (mobilisations)", "Cours de prof", OC + "Rachis › Séminaires - cervicales25-26.pdf");
  S("or_semcompl", "C. De Smet (2023-24) : compléments des séminaires 3.6.12 (exercices Pilates, De Gasquet)", "Cours de prof", OC + "Rachis › Compléments Cours de Séminaires 3.pdf");
  S("or_multi", "Cours « approche multi » (08_BASES) : examen debout, assis, couché ; tests du rachis et du bassin, fiabilité", "Cours de base", LIB + "08_BASES - anatomie, biomecanique, generalites › a partir page 12-approche multi.pdf");
  S("or_augustin", "« PATHO OTR AUGUSTIN » : synthèse d'étudiant (cervicalgie, sciatalgie, lombalgie crurale, hernie, Scheuermann, scoliose, spondylolyse)", "Synthèse d'étudiant", OC + "General › PATHO OTR AUGUSTIN.docx");
  S("or_supp", "« PATHO OTR SUPP » : anamnèse et bilans (spondylolyse, Scheuermann, SPA), synthèse d'étudiant", "Synthèse d'étudiant", OC + "General › PATHO OTR SUPP.docx");
  S("or_grille", "Fiche d'évaluation « cas MSP – OTR » (45 min, /100)", "Grille d'examen", LIB + "01_EXAMEN - fonctionnement, grilles, planning › Fiche évaluation MSP.-OTR.pdf");
  S("or_planning", "Planning de révision : « cas possibles en MSP » (OTR lombalgie, bassin…)", "Document d'organisation", LIB + "01_EXAMEN - fonctionnement, grilles, planning › PLANNING RÉVISION.pdf");
  S("or_roland", "Questionnaire de Roland-Morris, version française EIFEL (Coste et al., 1993)", "Échelle", LIB + "07_TRANSVERSAL - bilans, tests et echelles › Roland Morris.pdf");
  // Synthèses d'étudiants et rapports
  S("or_dbilan", "« Bilan lombalgie » : classification, drapeaux, McKenzie, règles de prédiction de Cleland 2016 (synthèse d'étudiant)", "Synthèse d'étudiant", OD + "Bilan Lombalgie (2).pdf");
  S("or_dpostchir", "« Bilan post-chirurgie décompressive lombaire » (synthèse d'étudiant)", "Synthèse d'étudiant", OD + "Bilan post chirurgie décompressive lombaire.pdf");
  S("or_dtableau", "« Tableau des pathologies lombaires » (synthèse d'étudiant)", "Synthèse d'étudiant", OD + "tableau patho lombaire.pdf");
  S("or_dlomb", "« La lombalgie MSP » (synthèse d'étudiant)", "Synthèse d'étudiant", OD + "La lombalgie_MSP.pdf");
  S("or_dcerv", "« MSP OTR1, cas n°8 : cervicalgie » (homme de 52 ans, photographe), document d'étudiant", "Synthèse d'étudiant", OD + "Cervicalgie.docx");
  S("or_dlisth", "Rapport MSP ortho « Lombalgie anté-listhésis de L5/S1 » (patiente de 39 ans, arthrodèse)", "Synthèse d'étudiant", OD + "Lombalgie anté-listhésis de L5S1.docx");
  S("or_dposture", "« MSP ortho : anomalie posturale du rachis » (synthèse d'étudiant)", "Synthèse d'étudiant", OD + "MSP ortho anomalie posturale.pdf");
  S("or_dlyse", "« La spondylolyse » et « Résumé spondylolyse MSP » (synthèses d'étudiants)", "Synthèse d'étudiant", OD + "La spondylolyse.docx ; Résumé spondylolyse_MSP.pdf");
  S("or_dscol", "« Scoliose idiopathique MSP » et « Scoliose » (synthèses d'étudiants)", "Synthèse d'étudiant", OD + "Scoliose idiopathique_MSP.pdf ; Scoliose.pdf");
  S("or_erapport", "Rapport de stage corrigé : lombalgie chronique sur arthrose L4-L5 (homme de 88 ans)", "Rapport de stage (exemple)", OE + "rapport corrigé lombalgie chronique.docx");

  // ===================== 2) TESTS (clés nouvelles seulement) =====================
  const addT = (k, o) => { if (!M.TESTS[k]) M.TESTS[k] = { video: yt(o.vq || (o.nom + " test kiné")), ...o }; delete M.TESTS[k].vq; };
  addT("or_maigne", { nom: "Étoile de Maigne (bilan actif global du rachis)", cat: "Rachis", vq: "étoile de Maigne rachis bilan kiné",
    but: "Noter pour chaque mouvement actif du rachis l'amplitude, la douleur et la raideur, et trouver le ou les mouvements « marqueurs ».",
    deroul: "Lombaire : patient debout (ou assis), torse et pieds nus, kiné derrière lui ; flexion (aller vers le sol), extension (mains sur les hanches), inclinaisons (main qui glisse le long de la cuisse), rotations (bras croisés sur les épaules, mains du kiné sur les crêtes iliaques pour bloquer le bassin), puis mouvements combinés. Cervical : patient assis, flexion, extension, inclinaisons, rotations. On montre le mouvement avant et on reste proche du patient.",
    faux: ["Mesure goniométrique passive de chaque étage vertébral, patient couché.", "Pression postéro-antérieure sur chaque épineuse en procubitus.", "Élévation passive de la jambe tendue en décubitus dorsal jusqu'à la douleur."],
    cot: "Schéma en étoile : barre = limitation, croix = limitation douloureuse, croix cerclée = passage douloureux ; compléter si utile par des mesures (distance doigts-sol, sternum-mur, acromion-EIPS).",
    positif: "Mouvement douloureux ou limité = marqueur à re-tester après chaque technique. Douleur en fin d'extension + inclinaison homolatérale = convergence facettaire ; tiraillement du côté opposé à l'inclinaison = plutôt musculaire.",
    diag: "Mobilité globale du rachis et mouvements provocateurs (facettaire, discal, musculaire).",
    incl: "Toujours en actif d'abord (« hyper important ») ; passif seulement si l'actif est limité. Chez la personne âgée : assis (équilibre, compensations). « L'amplitude en elle-même, on s'en fiche dans le rachis » : c'est le ressenti qui compte.",
    src: ["or_b0310", "or_b2811", "or_noah", "or_lomb", "or_erapport", "or_dlisth"] });
  addT("or_lasegue", { nom: "Manœuvre de Lasègue (SLR, élévation de la jambe tendue)", cat: "Neurologique (rachis)", vq: "Lasègue SLR test straight leg raise",
    but: "Mettre en tension le nerf sciatique pour rechercher une compression ou une irritation radiculaire (hernie discale L4-S1).",
    deroul: "Décubitus dorsal relâché, nuque neutre ; le kiné élève passivement le membre inférieur genou tendu, pied relâché ; le patient dit « stop » quand sa douleur apparaît ; on note l'angle et la topographie, puis on compare avec l'autre jambe (commencer par le côté sain).",
    faux: ["Procubitus, genou fléchi à 90°, puis extension de hanche.", "Assis avachi, flexion de nuque puis extension active du genou.", "Décubitus latéral, abduction-extension de hanche puis on laisse descendre la jambe."],
    cot: "Angle d'apparition, topographie de la douleur, comparaison droite-gauche.",
    positif: "Reproduction de la douleur radiculaire familière dans la jambe, classiquement entre 30 et 70° (fiche de cours : 20 à 70°). Douleur seulement lombaire = plutôt irritation de la dure-mère. Douleur reproduite en levant la jambe saine (Lasègue croisé) = hernie volumineuse. Au-delà de 70°, il n'y a plus de traction sur la racine (ischio-jambiers).",
    diag: "Atteinte radiculaire du nerf sciatique (hernie discale L4-L5, L5-S1).",
    incl: "Sensibilisation : Bragard (flexion dorsale) et Néri (flexion de nuque). Variantes du CR 21/11/2024 : en rétroversion puis en lordose, avec adduction et rotation interne de hanche. Inutile sans irradiation dans le membre inférieur.",
    se: "0,91 (cours « approche multi »)", sp: "0,26 (cours « approche multi »)", src: ["or_lomb", "or_b0404", "or_multi", "o2111"] });
  addT("or_bragard", { nom: "Signe de Bragard (sensibilisation du Lasègue)", cat: "Neurologique (rachis)", vq: "Bragard sign sciatic",
    but: "Confirmer que la douleur du Lasègue vient du nerf (et pas d'une raideur des ischio-jambiers) en le tendant en distal.",
    deroul: "Au Lasègue, redescendre d'environ 10° sous l'angle douloureux, puis ajouter une flexion dorsale passive de la cheville.",
    faux: ["Au Lasègue, ajouter une flexion plantaire et une inversion de cheville.", "Assis, le patient tend le genou pendant que le kiné fléchit la nuque.", "Procubitus, flexion du genou au-delà de 90°."],
    cot: "Douleur reproduite ou non.", positif: "Réapparition de la douleur radiculaire = atteinte radiculaire.",
    diag: "Mécanosensibilité du nerf sciatique (partie distale).", incl: "À faire seulement si le Lasègue est positif.", src: ["or_lomb", "or_b0404", "or_multi"] });
  addT("or_neri", { nom: "Signe de Néri (flexion de nuque)", cat: "Neurologique (rachis)", vq: "Neri sign neck flexion SLR",
    but: "Sensibiliser le Lasègue en mettant en tension les structures nerveuses en proximal.",
    deroul: "Au Lasègue, redescendre d'environ 10° sous l'angle douloureux, puis ajouter une flexion de la nuque.",
    faux: ["Au Lasègue, ajouter une flexion dorsale de cheville.", "Debout, flexion du tronc genoux tendus.", "Décubitus dorsal, compression axiale sur la tête."],
    cot: "Douleur reproduite ou non.", positif: "Réapparition de la douleur radiculaire = atteinte radiculaire.",
    diag: "Mécanosensibilité des structures neuro-méningées (partie proximale).", incl: "Le cours « approche multi » rattache aussi la flexion de nuque au signe de Kernig.", src: ["or_lomb", "or_b0404", "or_multi"] });
  addT("or_slump", { nom: "SLUMP test", cat: "Neurologique (rachis)", vq: "slump test Butler",
    but: "Mettre en tension tout le système neuro-méningé (fourreau dural, racines, nerf sciatique) : complément du Lasègue.",
    deroul: "Assis au bord de la table, creux poplités au contact, mains dans le dos ; délordose maximale (dos avachi), flexion cervicale maximale, puis flexion de hanche, extension du genou et flexion dorsale de cheville ; si rien : ajouter une rotation interne de hanche et faire tousser. On relâche la flexion de nuque pour voir si les symptômes diminuent. On s'arrête dès que les symptômes sont reproduits.",
    faux: ["Décubitus dorsal, élévation de la jambe tendue jusqu'à la douleur.", "Procubitus, flexion du genou avec extension de hanche.", "Debout, extension lombaire maintenue 60 secondes."],
    cot: "Étape à laquelle les symptômes apparaissent ; douleur familière ou non.",
    positif: "Reproduction de la douleur familière dans le territoire sciatique, soulagée quand on relâche la flexion de nuque. Une sensation de tiraillement non familière ne compte pas (CR 21/11/2024 : fréquente).",
    diag: "Mécanosensibilité neuro-méningée, atteinte radiculaire.",
    incl: "Négatif = pas d'atteinte radiculaire (CR 04/04/2025). Kappa inter-examinateur 0,83-0,89 (cours « approche multi »).", src: ["or_lomb", "or_b0404", "or_multi", "or_a1510", "o2111"] });
  addT("or_leri", { nom: "Test de Léri (Prone Knee Bend, nerf fémoral)", cat: "Neurologique (rachis)", vq: "prone knee bend test femoral nerve",
    but: "Mettre en tension le nerf fémoral (crural) pour rechercher une cruralgie (racines L3-L4).",
    deroul: "Procubitus ; le kiné fléchit progressivement le genou (à partir de 90°) avec une extension de cuisse d'environ 15°. Variante en décubitus latéral, avec ou sans flexion de nuque (« slump knee bend »).",
    faux: ["Décubitus dorsal, élévation de la jambe tendue.", "Assis avachi, extension du genou et flexion dorsale.", "Décubitus dorsal, flexion-abduction-rotation externe de hanche."],
    cot: "Douleur et localisation.",
    positif: "Douleur vive à la face antérieure de la cuisse (± lombaire ou fessière). Aine et face antéro-interne de la cuisse = L3 ; douleur jusqu'au tibia = L4 (Fransoo, cité dans le cours). Si la flexion de nuque majore la douleur : origine radiculaire plutôt que musculaire.",
    diag: "Cruralgie, radiculopathie L3-L4.", incl: "Cité dans la fiche « Lombalgie (3e) » et les notes de Lise (« Léri = nerf fémoral »). Ne pas confondre avec l'extensibilité du droit fémoral, testée dans la même position.", src: ["or_lomb3", "or_lise2610", "or_multi", "or_augustin"] });
  addT("or_reflexesmi", { nom: "Réflexes ostéotendineux des membres inférieurs (rotulien, achilléen)", cat: "Neurologique (rachis)", vq: "réflexe rotulien achilléen examen",
    but: "Rechercher une atteinte radiculaire (réflexe diminué) ou centrale (réflexe vif, clonus).",
    deroul: "Patient relâché, membre hors de son champ visuel ; percussion du tendon rotulien puis du tendon d'Achille ; manœuvre de Jendrassik si besoin (serrer les mains et/ou les dents) ; toujours comparer droite et gauche.",
    faux: ["Frotter la plante du pied du talon vers les orteils.", "Pincer la peau du dermatome et demander s'il sent.", "Percuter le tendon pendant que le patient contracte fort le muscle."],
    cot: "Présent, diminué, aboli ou vif ; symétrie.",
    positif: "Diminution d'un côté = possible compression de racine (rotulien : L3-L4 ; achilléen : S1). Clonus ou exagération d'un côté = piste centrale. Absent des deux côtés = a priori pas grave.",
    diag: "Racines L3-L4 (rotulien) et S1 (achilléen).", incl: "Pas de réflexe classique pour L5 selon la fiche de cours ; le CR du 04/04/2025 cite deux réflexes pour L5 (ischio-jambiers, tibial antérieur) : voir remarques.", src: ["or_lomb", "or_b0404"] });
  addT("or_myotomesmi", { nom: "Testing des myotomes L3 à S1", cat: "Neurologique (rachis)", vq: "lumbar myotomes testing L3 L4 L5 S1",
    but: "Rechercher une perte de force d'origine radiculaire.",
    deroul: "L3 (quadriceps) : se relever d'une chaise en unipodal ; L4 (tibial antérieur) : flexion dorsale contre résistance ou marche sur les talons ; L5 (long extenseur de l'hallux) : relever l'hallux contre la résistance du kiné ; S1 (triceps sural) : marche sur la pointe des pieds ou montées sur pointe répétées.",
    faux: ["L5 = triceps sural, S1 = quadriceps.", "Un testing de force maximale de la hanche suffit pour toutes les racines.", "On teste uniquement le côté douloureux, sans comparer."],
    cot: "Comparaison droite-gauche, nombre de répétitions, cotation de 0 à 5 si testing.",
    positif: "Faiblesse unilatérale dans un myotome = atteinte de la racine ; une perte de force est un drapeau rouge à référer.",
    diag: "Atteinte radiculaire motrice (L3, L4, L5, S1).", incl: "Chez un patient qui marche, faire au moins 10 montées sur pointe pour révéler une perte minime (CR 04/04/2025).", src: ["or_lomb", "or_b0404", "or_lise1412"] });
  addT("or_dermatomesmi", { nom: "Sensibilité par dermatomes (L3 à S1)", cat: "Neurologique (rachis)", vq: "lumbar dermatomes sensory testing",
    but: "Rechercher un trouble sensitif d'origine radiculaire.",
    deroul: "Toucher les dermatomes et les zones douloureuses hors du champ visuel du patient, en comparant droite et gauche : L3 face antérieure de cuisse et genou ; L4 face latérale de cuisse et face médiale de jambe jusqu'à la malléole interne ; L5 face latérale de jambe et dos du pied ; S1 face postérieure de cuisse et de jambe, plante du pied.",
    faux: ["L5 = plante du pied, S1 = dos du pied.", "Tester seulement la sensibilité profonde (sens de position) du gros orteil.", "Tester les yeux ouverts pour aller plus vite."],
    cot: "Normale, diminuée, absente ; comparaison bilatérale (ex. pic-touche 6/10 à gauche, 9/10 à droite).",
    positif: "Hypoesthésie dans un dermatome = atteinte de la racine correspondante.", diag: "Atteinte radiculaire sensitive.",
    incl: "Souvent, c'est en testant que le patient se rend compte qu'il ne sent plus certaines zones (CR 04/04/2025).", src: ["or_lomb", "or_b0404", "or_augustin"] });
  addT("or_toux", { nom: "Toux et manœuvre de Valsalva", cat: "Rachis", vq: "Valsalva maneuver disc herniation test",
    but: "Augmenter la pression intradiscale et intrarachidienne pour orienter vers une origine discale.",
    deroul: "Demander au patient de tousser, ou de pousser en bloquant sa respiration (Valsalva), et noter si la douleur lombaire ou radiculaire est reproduite.",
    faux: ["Compression des deux crêtes iliaques en décubitus latéral.", "Pression sur l'épineuse douloureuse en procubitus.", "Extension maintenue 60 secondes debout."],
    cot: "Douleur reproduite ou non.", positif: "Douleur reproduite = argument pour une atteinte discale (hernie). Négatif dans la douleur facettaire et l'arthrose.",
    diag: "Origine discale (lombaire ou cervicale).", incl: "Dans le rachis cervical aussi (hernie : toux positive). Le cours cite la manœuvre de Milgram parmi les tests de pression intrarachidienne, sans la détailler.", src: ["or_lomb", "or_cerv", "or_dlisth"] });
  addT("or_schober", { nom: "Indice de Schöber modifié", cat: "Rachis (mesure)", vq: "modified Schober test lumbar flexion",
    but: "Mesurer la mobilité de la région lombo-sacrée en flexion (suivi de la raideur).",
    deroul: "Debout : un trait au niveau de S2 et un autre 15 cm plus haut (autre repérage : 10 cm au-dessus et 5 cm en dessous de l'interligne L5-S1) ; le patient se penche au maximum en avant ; on mesure le nouvel écart entre les traits.",
    faux: ["Mesurer la distance entre le bout du médius et le sol en flexion.", "Mesurer la distance entre l'acromion et l'EIPS opposée en rotation.", "Mesurer la distance entre la fourchette sternale et le mur en extension."],
    cot: "Écart entre les deux traits en fin de flexion (cm).", positif: "Écart réduit = raideur lombaire (processus dégénératif ou inflammatoire, SPA). Valeurs normales : chiffres différents selon les supports (voir remarques).",
    diag: "Raideur de la flexion lombaire ; suivi de la SPA et des lombalgies.", incl: "Fiable en intra-observateur, faible reproductibilité inter-observateur. Ce n'est PAS la distance doigts-sol (confusion écrite dans un CR de gériatrie).", src: ["or_multi", "or_spa", "or_lomb3"] });
  addT("or_mesurestronc", { nom: "Mesures globales du tronc (doigts-sol, sternum-mur, acromion-EIPS)", cat: "Rachis (mesure)", vq: "fingertip to floor distance test",
    but: "Objectiver la mobilité globale du tronc pour suivre l'évolution.",
    deroul: "Flexion : distance médius-sol ; extension : distance fourchette sternale-mur (début et fin du mouvement) ; inclinaisons : distance doigts-sol de chaque côté (ou trait sur la cuisse) ; rotations : distance entre le bord postérieur de l'acromion et l'EIPS opposée. Toujours dans les mêmes conditions.",
    faux: ["Rapporter seulement l'impression visuelle, sans repère.", "Mesurer l'écart entre deux traits cutanés posés sur le sacrum et 15 cm au-dessus.", "Mesurer les amplitudes au goniomètre en décubitus."],
    cot: "Centimètres, comparaison droite-gauche.", positif: "Diminution ou asymétrie = déficit (ex. inclinaison doigts-sol 42 cm à droite, 58 cm à gauche).",
    diag: "Mobilité globale ; la distance doigts-sol reflète aussi les hanches et les ischio-jambiers.",
    incl: "La distance doigts-sol est reproductible et sensible au changement chez le lombalgique, mais ce n'est pas un bon indicateur de la souplesse lombaire seule ; supérieure à 25 cm chez un patient sciatique, elle rend plus probable une compression radiculaire à l'IRM (cours « approche multi »). Mesurer seulement si cela sert le suivi (CR 03/10/2024).",
    src: ["or_multi", "or_lise2610", "or_erapport", "or_dlisth", "or_b0310"] });
  addT("or_rebond", { nom: "Test du rebond (pression segmentaire sur les épineuses)", cat: "Rachis", vq: "spring test lumbar PA pressure",
    but: "Cibler l'étage vertébral douloureux ou dysfonctionnel.",
    deroul: "Patient en procubitus : pression sur l'épineuse de chaque étage pour sentir le « rebond » et rechercher la douleur ; comparer les étages. Le sphinx sert aussi à provoquer la convergence facettaire.",
    faux: ["Élévation de la jambe tendue en décubitus.", "Compression axiale sur la tête, patient assis.", "Flexion du tronc debout, pouces sous les EIPS."],
    cot: "Étage douloureux ou sans rebond.", positif: "Douleur ou absence de rebond à un étage = étage à mobiliser ou à investiguer.",
    diag: "Dysfonction segmentaire, convergence facettaire.", incl: "Procédure peu détaillée dans tes cours. Les tests segmentaires sont « examinateur-dépendants » : à mettre de côté à l'examen selon le CR 30/09/2026.", src: ["or_b2811", "or_lise2610", "or_dlomb", "or_a3009"] });
  addT("or_sorensen", { nom: "Test de Sorensen (endurance des extenseurs du tronc)", cat: "Rachis (endurance)", vq: "Sorensen test Biering-Sorensen",
    but: "Mesurer l'endurance des extenseurs du tronc.",
    deroul: "Procubitus, EIAS au bord de la table, bassin, genoux et chevilles sanglés ; bras croisés sur la poitrine ; tenir le tronc à l'horizontale dans le vide le plus longtemps possible. Arrêt si perte de l'horizontalité, bras décroisés, douleur lombaire, ou temps de base dépassé.",
    faux: ["Décubitus dorsal, hanches et genoux à 90°, décoller les scapulas et tenir.", "Gainage ventral sur les coudes et la pointe des pieds.", "Dos au mur, genoux et hanches à 90°, tenir le plus longtemps possible."],
    cot: "Temps (s). Temps de base (cours « approche multi ») : femme 128 s, homme 200 s.",
    positif: "Temps diminué = endurance des extenseurs faible (facteur de risque de lombalgie et de chronicité). Tremblements = mauvais contrôle moteur (CR 15/10/2026).",
    diag: "Endurance des extenseurs du tronc.", incl: "Débattu : « obsolète » chez le patient obèse, sédentaire, âgé ou douloureux (noter « non réalisable » et justifier) ; utile chez le jeune sportif. Alternative : prone bridge test.", src: ["or_multi", "or_lomb", "or_b0310", "or_b2811", "or_a1510"] });
  addT("or_shirado", { nom: "Test de Shirado (Mc Quade-Shirado-Ito, fléchisseurs du tronc)", cat: "Rachis (endurance)", vq: "Shirado test trunk flexor endurance",
    but: "Mesurer l'endurance des fléchisseurs du tronc (abdominaux).",
    deroul: "Décubitus dorsal, hanches et genoux à 90°, mollets sur un tabouret, bras croisés sur le buste ; décoller le tronc jusqu'à la pointe des scapulas et tenir.",
    faux: ["Procubitus, tronc à l'horizontale dans le vide.", "Debout, toucher le sol jambes tendues.", "Assis sur un ballon, alterner antéversion et rétroversion."],
    cot: "Temps (s). Temps de base (Fransoo, cité dans le cours) : femme 136 s, homme 183 s.",
    positif: "Temps diminué = endurance des fléchisseurs faible.", diag: "Endurance des fléchisseurs du tronc.",
    incl: "À faire avant le Sorensen ; limite l'activité du psoas et la compression discale. Même débat que le Sorensen (patient douloureux, sédentaire).", src: ["or_multi", "or_lomb", "or_lomb3"] });
  addT("or_bridges", { nom: "Prone bridge test, supine bridge test et pont latéral", cat: "Rachis (endurance)", vq: "prone bridge test supine bridge test",
    but: "Mesurer l'endurance du tronc avec des positions moins contraignantes que Sorensen-Shirado.",
    deroul: "Prone bridge : gainage ventral sur les avant-bras et la pointe des pieds (sur les genoux si trop dur). Supine bridge : décubitus dorsal, hanches fléchies, pont en alignant épaules, bassin et genoux. Pont latéral des deux côtés. On chronomètre.",
    faux: ["Tronc dans le vide à l'horizontale, bassin sanglé.", "Décoller les scapulas, mollets sur un tabouret.", "Squat contre le mur à 90°."],
    cot: "Temps (s), comparaison droite-gauche pour le latéral.", positif: "Temps faible ou asymétrique = déficit d'endurance.",
    diag: "Endurance des muscles du tronc.", incl: "Préférés au Sorensen-Shirado chez un patient douloureux ou fragile (rapport « anté-listhésis »).", src: ["or_dlisth", "or_dlomb", "or_augustin"] });
  addT("or_transverse", { nom: "Test d'activation du transverse de l'abdomen", cat: "Rachis (contrôle moteur)", vq: "transversus abdominis activation test",
    but: "Vérifier que le patient sait recruter le transverse (contrôle moteur profond lombo-pelvien).",
    deroul: "Décubitus dorsal, genoux fléchis (détend les abdominaux superficiels) : « inspirez par le nez, expirez par la bouche, serrez le périnée comme pour vous retenir d'uriner et rentrez le nombril du bas vers le haut, comme une tirette » ; le kiné palpe (main sur le ventre). Puis assis, puis à 4 pattes ; variante : MI à 90°, tendre une jambe pendant l'expiration.",
    faux: ["Faire un relevé de buste rapide et compter les répétitions.", "Bloquer la respiration et pousser le ventre vers l'extérieur.", "Tenir le tronc dans le vide en procubitus."],
    cot: "Activation acquise ou non acquise, et dans quelle position.", positif: "Non acquise : rien sous les doigts, les grands droits prennent le dessus, apnée, bascule du bassin.",
    diag: "Déficit de contrôle moteur lombo-pelvien.", incl: "Peut se contrôler au Stabilizer. À faire dans toute lombalgie (et dans la cervicalgie : « transverse / multifide / schéma corporel »).", src: ["or_b2811", "or_b0512", "or_a1510", "or_lomb", "or_lise1412"] });
  addT("or_multifides", { nom: "Test d'activation des multifides", cat: "Rachis (contrôle moteur)", vq: "multifidus activation test prone",
    but: "Vérifier que le patient sait recruter les multifides.",
    deroul: "Procubitus, membres supérieurs vers l'avant ; le kiné palpe les multifides et demande de « penser à lever le bras » ; si rien n'est palpable, demander de lever réellement le bras.",
    faux: ["Décubitus dorsal, rentrer le nombril en expirant.", "Debout, toucher le sol jambes tendues.", "Assis, serrer les omoplates."],
    cot: "Activation acquise ou non (en pensant, puis en levant le bras) ; côté.", positif: "Pas de contraction palpable = activation non acquise (normalement, le côté opposé au bras s'active).",
    diag: "Déficit de contrôle moteur lombaire profond.", incl: "Si transverse et multifides s'activent seuls, tester leur activation simultanée en chaîne fermée (gainage), puis en chaîne ouverte (notes de Lise).", src: ["or_b2811", "or_a1510", "or_lise2610"] });
  addT("or_stabilizer", { nom: "Stabilizer (biofeedback de pression) cervical et lombaire", cat: "Rachis (contrôle moteur)", vq: "pressure biofeedback stabilizer craniocervical flexion test",
    but: "Objectiver le contrôle moteur des fléchisseurs profonds du cou ou du transverse.",
    deroul: "Cervical : décubitus dorsal, coussin sous la nuque gonflé à 20 mmHg ; rentrer le menton pour passer à 22 mmHg, tenir (5 à 10 s), revenir à 20, puis 24, puis 26… sans pousser avec les extenseurs. Lombaire en procubitus : coussin sous le ventre (70 mmHg dans le cours de Papalia, 100 mmHg dans un CR), rentrer le ventre fait baisser la pression. En décubitus dorsal : coussin sous les lombaires à 40 mmHg, lever un pied sans bouger l'aiguille.",
    faux: ["Gonfler le coussin à 200 mmHg et pousser le plus fort possible.", "Le patient regarde un laser sur une cible.", "On chronomètre le temps de maintien tête hors de la table."],
    cot: "Capacité à atteindre et tenir chaque palier.", positif: "Incapacité à contrôler l'aiguille = déficit de contrôle moteur.",
    diag: "Contrôle moteur cervical (fléchisseurs profonds) ou lombo-pelvien (transverse).", incl: "Utile dans les premières phases d'une lombalgie chronique (bon feed-back, CR 24/04/2025).", src: ["or_a0511", "or_b0512", "or_b2404", "sijmk"] });
  addT("or_flexprof", { nom: "Endurance des fléchisseurs profonds du cou", cat: "Rachis cervical", vq: "deep neck flexor endurance test",
    but: "Mesurer l'endurance des fléchisseurs profonds du cou.",
    deroul: "Décubitus dorsal : faire un petit « oui » (rentrer le menton), puis décoller la tête de 1 à 2 cm, pas plus (sinon les superficiels prennent le relais) ; chronométrer.",
    faux: ["Procubitus, tête hors de la table, tenir la position neutre.", "Assis, pousser le front contre la main du kiné le plus fort possible.", "Décubitus dorsal, lever la tête le plus haut possible et compter les répétitions."],
    cot: "Temps (s) ; observer tremblements, compensation en flexion, douleur reproduite. Normes du document d'étudiant : 39 ± 26 s (sujet sain), 24 ± 13 s (cervicalgique).",
    positif: "On arrête le chrono dès que la position change ; les tremblements sont un signe positif.", diag: "Déficit d'endurance des fléchisseurs profonds.",
    incl: "Plutôt chez le patient chronique (CR 05/11/2026).", src: ["or_a0511", "or_noah", "or_dcerv"] });
  addT("or_extcerv", { nom: "Endurance des extenseurs du cou (et latéraux)", cat: "Rachis cervical", vq: "neck extensor endurance test prone",
    but: "Mesurer l'endurance des extenseurs (sous-occipitaux compris) et des muscles latéraux du cou.",
    deroul: "Procubitus, tête hors de la table, occiput postériorisé (léger menton rentré), tête neutre ; le kiné vérifie que les extenseurs thoraciques ne compensent pas ; on chronomètre ; on peut charger (kettlebell de 2 kg). Couché latéral des deux côtés : garder le cou dans le prolongement du front.",
    faux: ["Décubitus dorsal, décoller la tête de 1 à 2 cm.", "Assis, tourner la tête vers une cible les yeux fermés.", "Debout, haussements d'épaules avec des haltères."],
    cot: "Temps (s), comparaison des côtés. Repères contradictoires selon les supports (voir remarques).", positif: "Temps faible, douleur ou compensation thoracique.",
    diag: "Déficit d'endurance des extenseurs du cou.", incl: "Seulement si la douleur le permet (pas si elle est à 7-8/10, cas Noah).", src: ["or_a0511", "or_noah", "or_dcerv"] });
  addT("or_reposit", { nom: "Test de repositionnement céphalique (laser)", cat: "Rachis cervical", vq: "cervical joint position error test laser",
    but: "Évaluer la proprioception cervicale.",
    deroul: "Patient assis, laser sur le front, cible à une distance standardisée (90 cm) ; il mémorise la position neutre yeux ouverts, ferme les yeux, tourne lentement la tête au maximum (ex. à droite), reste 2 s et revient au neutre ; on mesure l'écart à la cible ; 3 essais et moyenne (CR 05/11/2026) ou 10 essais avec gommettes (CR 05/12/2024) ; puis les autres directions.",
    faux: ["Le patient tourne la tête le plus vite possible yeux ouverts.", "Le kiné compte le nombre de rotations en 30 s.", "Le patient fixe la cible pendant que le kiné tourne le fauteuil."],
    cot: "Écart moyen à la cible (cm ou degrés).", positif: "Écart important = déficit de proprioception. Repère : moins de 6 cm (ou 6° en inclinaison) selon le CR 24/04/2025 ; « défaut si différence de 2° » selon le CR 19/11/2026 (voir remarques).",
    diag: "Déficit de proprioception cervicale (fréquent chez le chronique, après une minerve).", incl: "Aller lentement (sinon l'oreille interne intervient). Sert aussi d'exercice de rééducation.", src: ["or_a0511", "or_b0512", "or_b2404", "or_a1911", "or_noah"] });
  addT("or_forcecerv", { nom: "Force cervicale contre résistance (et marqueurs musculaires)", cat: "Rachis cervical", vq: "cervical isometric strength testing",
    but: "Chercher un déficit de force et savoir si la contraction réveille la douleur habituelle.",
    deroul: "Assis (ou en couché latéral pour l'inclinaison) : main du kiné sur l'occiput, le front ou l'oreille ; résister à la rétropulsion, à l'extension, à la flexion, aux inclinaisons et rotations, en comparant les côtés ; demander « est-ce que ça réveille votre douleur habituelle ? ». Trapèze : empaumer l'épaule et résister à l'élévation.",
    faux: ["Mobiliser passivement chaque étage en décubitus.", "Palper uniquement les épineuses.", "Mesurer la distance menton-sternum."],
    cot: "Force comparée droite-gauche, douleur provoquée.", positif: "Moins de force d'un côté, douleur familière à la contraction = piste musculaire.",
    diag: "Origine musculaire d'une cervicalgie (trapèze, sous-occipitaux, élévateur de la scapula).", incl: "Chez un patient musclé, la force est difficile à objectiver : tester en endurance et comparer (cas Noah). Bien expliquer et demander s'il accepte la main sur l'oreille.", src: ["or_a0511", "or_noah"] });
  addT("or_spurling", { nom: "Test de Spurling", cat: "Rachis cervical", vq: "Spurling test cervical radiculopathy",
    but: "Reproduire une douleur radiculaire cervicale par fermeture du foramen.",
    deroul: "Patient assis : extension + inclinaison du côté douloureux (parfois + rotation du même côté) ; si pas de douleur, ajouter une compression dans l'axe sur la tête.",
    faux: ["Main du patient posée sur sa tête pour voir si la douleur diminue.", "Flexion cervicale maximale puis traction.", "Ouvrir et fermer les poings pendant 3 minutes."],
    cot: "Douleur reproduite ou non, localisation.", positif: "Reproduit ou aggrave la douleur du patient dans le bras. Ne permet pas de savoir si c'est une hernie ou de l'arthrose.",
    diag: "Radiculalgie cervicale (névralgie cervico-brachiale).", incl: "Positif dans la hernie ET dans l'arthrose (Bakody et toux les distinguent).",
    se: "0,50 (cours « approche multi »)", sp: "0,83 (cours « approche multi »)", src: ["or_cerv", "or_multi", "or_dcerv"] });
  addT("or_bakody", { nom: "Signe de Bakody (main sur la tête)", cat: "Rachis cervical", vq: "shoulder abduction relief sign Bakody",
    but: "Distinguer une radiculalgie par hernie discale d'une radiculalgie arthrosique.",
    deroul: "Le patient pose la main du côté douloureux sur le sommet de sa tête.",
    faux: ["Extension + inclinaison + compression axiale.", "Traction cervicale dans l'axe en décubitus.", "Hyperabduction du bras en prenant le pouls radial."],
    cot: "Soulagement ou non.", positif: "Soulagement de la douleur = en faveur d'une hernie discale cervicale ; pas de soulagement dans l'arthrose.",
    diag: "Hernie discale cervicale.", incl: "À associer au Spurling et à la toux.", src: ["or_cerv", "or_multi"] });
  addT("or_compcerv", { nom: "Compression cervicale axiale (test du disque)", cat: "Rachis cervical", vq: "cervical compression test",
    but: "Rechercher une douleur d'origine discale cervicale.",
    deroul: "Patient assis : légère flexion de la tête puis compression douce dans l'axe (document d'étudiant) ; on cherche une dorsalgie haute ou une radiculalgie.",
    faux: ["Rotation maximale tête fléchie.", "Laser sur le front et cible à 90 cm.", "Pouls radial en hyperabduction."],
    cot: "Douleur reproduite ou non.", positif: "Douleur (dorsalgie haute latéralisée, douleur dans le bras) = argument discal. Négative dans la cervicalgie commune et l'arthrose.",
    diag: "Discopathie, hernie cervicale.", incl: "La fiche de cours range la compression parmi les signes de hernie (avec toux et flexion maximale).", src: ["or_cerv", "or_dcerv"] });
  addT("or_roos", { nom: "Test de Roos", cat: "Rachis cervical (défilé)", vq: "Roos test thoracic outlet",
    but: "Rechercher un syndrome du défilé thoraco-brachial.",
    deroul: "Le patient ouvre et ferme les poings de façon répétée pendant 3 minutes (position des bras non précisée dans ta fiche).",
    faux: ["Prise du pouls radial tête en extension-rotation et inspiration profonde.", "Rétropulsion et abaissement des épaules pendant 1 minute.", "Main posée sur la tête."],
    cot: "Temps d'apparition des symptômes.", positif: "Symptômes avant 3 minutes (diminution de la perfusion, fermeture des poings ralentie).",
    diag: "Syndrome du défilé thoracique.", incl: "Diagnostic différentiel d'une radiculalgie cervicale.", src: ["or_cerv"] });
  addT("or_adson", { nom: "Test d'Adson", cat: "Rachis cervical (défilé)", vq: "Adson test",
    but: "Rechercher une compression au niveau des scalènes (défilé thoracique).",
    deroul: "Le kiné prend le pouls radial (la fiche écrit d'abord « brachial ») ; extension et rotation de la tête du côté testé ; inspiration profonde.",
    faux: ["Ouvrir et fermer les poings pendant 3 minutes.", "Hyperabduction du bras, coude fléchi.", "Compression axiale sur la tête."],
    cot: "Pouls et symptômes.", positif: "Abolition du pouls radial ou symptômes à l'inspiration profonde = scalènes incriminés.",
    diag: "Syndrome du défilé (scalènes).", incl: "Voir remarques (pouls brachial ou radial).", src: ["or_cerv"] });
  addT("or_eden", { nom: "Test d'Eden", cat: "Rachis cervical (défilé)", vq: "Eden test costoclavicular",
    but: "Rechercher un syndrome du défilé thoracique.",
    deroul: "Rétropulsion et abaissement des épaules en palpant le pouls radial pendant 1 minute.",
    faux: ["Extension-rotation de la tête et inspiration profonde.", "Ouvrir et fermer les poings 3 minutes.", "Hyperabduction du bras."],
    cot: "Pouls, symptômes.", positif: "Symptômes reproduits, pouls aboli ou diminué.", diag: "Syndrome du défilé thoracique.", incl: "Avec Roos, Adson et Wright.", src: ["or_cerv"] });
  addT("or_wright", { nom: "Test de Wright", cat: "Rachis cervical (défilé)", vq: "Wright hyperabduction test",
    but: "Rechercher un syndrome de la traversée thoraco-brachiale.",
    deroul: "Prise du pouls radial bras en abduction, coude fléchi à 90°, puis en hyperabduction.",
    faux: ["Rétropulsion et abaissement des épaules.", "Extension-rotation de la tête.", "Compression axiale sur la tête."],
    cot: "Pouls, symptômes.", positif: "Abolition ou diminution du pouls, ou symptômes reproduits.", diag: "Syndrome du défilé thoracique.", incl: "Avec Roos, Adson et Eden.", src: ["or_cerv"] });
  addT("or_adam", { nom: "Test d'Adam (flexion antérieure) et mesure de la gibbosité", cat: "Rachis (déformations)", vq: "Adam forward bend test scoliosis",
    but: "Distinguer une scoliose structurale d'une attitude scoliotique.",
    deroul: "Debout, bassin équilibré (cale sous le pied court si besoin) ; le patient se penche en avant ; le kiné observe le dos ; mesure de la gibbosité au niveau à bulle : différence de hauteur entre le point le plus saillant et le point symétrique.",
    faux: ["Inclinaison latérale debout, main le long de la cuisse.", "Décubitus dorsal, on regarde si la courbure persiste.", "Rotation assise, bras croisés."],
    cot: "Présence et hauteur de la gibbosité.", positif: "Gibbosité = rotation vertébrale = scoliose structurale ; pas de gibbosité = attitude scoliotique.",
    diag: "Scoliose structurale (idiopathique).", incl: "La gibbosité thoracique est plus marquée que la lombaire (côtes).", src: ["or_scol", "or_dscol", "or_dposture"] });
  addT("or_cobb", { nom: "Angle de Cobb (radiographie)", cat: "Rachis (imagerie)", vq: "Cobb angle measurement",
    but: "Quantifier une courbure scoliotique dans le plan frontal.",
    deroul: "Sur la radio de face : angle entre la tangente au plateau supérieur de la vertèbre limite supérieure et la tangente au plateau inférieur de la vertèbre limite inférieure (vertèbres limites = les plus inclinées).",
    faux: ["Angle entre deux traits cutanés en flexion.", "Mesure de l'ossification des crêtes iliaques.", "Distance entre le fil à plomb et le pli interfessier."],
    cot: "Degrés.", positif: "Courbure au-delà de 10° = scoliose (synthèse) ; 10-25° = scoliose mineure (kiné) ; corset au-delà de 20° (synthèses).",
    diag: "Sévérité de la scoliose et suivi.", incl: "Mesure du médecin ; on demande le dernier angle et son évolution.", src: ["or_scol", "or_dscol", "or_augustin"] });
  addT("or_risser", { nom: "Indice de Risser", cat: "Rachis (imagerie)", vq: "Risser sign",
    but: "Situer la croissance restante (risque d'évolution d'une scoliose).",
    deroul: "Lecture radiographique de l'ossification des crêtes iliaques, en 6 stades (0 à 5).",
    faux: ["Angle entre les plateaux des vertèbres limites.", "Stades pubertaires cliniques (seins, pilosité).", "Cunéiformisation de 3 vertèbres de 5°."],
    cot: "Stade 0 à 5.", positif: "Évolution d'une scoliose très rapide pendant la puberté jusqu'à Risser 4 ; plus lente ensuite.",
    diag: "Fin de croissance (pas la maturité osseuse).", incl: "À compléter par Tanner et la vitesse de croissance (cm/an).", src: ["or_scol", "or_dscol"] });
  addT("or_filplomb", { nom: "Fil à plomb (équilibre sagittal et frontal)", cat: "Rachis (morphostatique)", vq: "plumb line posture assessment",
    but: "Objectiver l'équilibre global du rachis.",
    deroul: "De dos : le fil part de C7 et doit passer par S2 / le pli interfessier ; sinon on mesure l'écart (scoliose déséquilibrée). De profil : tragus, acromion, grand trochanter, malléole externe (ou Chopart).",
    faux: ["Mesurer la distance doigts-sol.", "Mesurer l'angle de Cobb.", "Mesurer la distance sternum-mur."],
    cot: "Écart en cm, repères alignés ou non.", positif: "Décalage frontal = déséquilibre de la scoliose ; tronc projeté en avant (déséquilibre gravitaire antérieur) dans le spondylolisthésis.",
    diag: "Équilibre global du tronc.", incl: "Important dans la scoliose, le Scheuermann, le spondylolisthésis.", src: ["or_scol", "or_dscol", "or_supp", "or_dlisth"] });
  addT("or_morpho", { nom: "Bilan morphostatique du rachis (3 plans)", cat: "Rachis (morphostatique)", vq: "postural assessment spine physiotherapy",
    but: "Repérer les déformations ou attitudes qui orientent les autres bilans.",
    deroul: "Debout, torse nu, pieds nus. De dos : ligne des épaules, scapulas, zone d'air bras-tronc (« lucarne »), pli de taille, crêtes iliaques et EIPS, plis fessiers, axe des MI. De profil : courbures (accentuation, effacement, cassure), antéprojection de la tête (alignement tragus-acromion), enroulement des épaules, anté/rétroversion du bassin, flessums. Du dessus : rotation du thorax.",
    faux: ["Habillé, assis, en regardant seulement la tête.", "En décubitus, en mesurant les amplitudes.", "En marchant, en comptant les pas."],
    cot: "Description par plan ; ne noter que ce qui est flagrant.", positif: "Ex. antéprojection de la tête = surcharge des sous-occipitaux ; hyperlordose = penser au psoas (Thomas).",
    diag: "Anomalies posturales, déformations.", incl: "Ne pas confondre avec le constat d'attitude (faciès, façon de s'asseoir, de se déshabiller, aides).", src: ["or_noah", "or_lise2610", "or_lomb", "or_b2811", "or_dposture"] });
  addT("or_schema", { nom: "Schéma corporel lombo-pelvien (antéversion / rétroversion)", cat: "Rachis (proprioception)", vq: "pelvic tilt awareness test",
    but: "Évaluer la perception et le contrôle du bassin.",
    deroul: "Assis (ballon, chaise ou table) : demander une antéversion puis une rétroversion, ou dos rond / dos creux ; variante : le kiné place lui-même le bassin (anté, rétro, neutre) et le patient dit où il est.",
    faux: ["Mesurer l'angle de Cobb.", "Faire tenir le tronc dans le vide.", "Lever la jambe tendue et noter l'angle."],
    cot: "Mouvement possible, dissocié ou non ; position bien perçue ou non.", positif: "Mouvement impossible ou mal perçu = schéma corporel altéré (fréquent chez le lombalgique chronique et la gymnaste « bloquée » en antéversion).",
    diag: "Déficit proprioceptif lombo-pelvien.", incl: "Toujours demander ce que le patient ressent.", src: ["or_b2811", "or_lomb", "or_dlisth", "o1212"] });
  addT("or_rolandmorris", { nom: "Questionnaire de Roland-Morris (EIFEL)", cat: "Questionnaire (rachis)", vq: "Roland Morris disability questionnaire",
    but: "Mesurer l'incapacité fonctionnelle due à la lombalgie.",
    deroul: "Le patient coche, parmi 24 phrases (« à cause de mon dos, je… »), celles qui s'appliquent à lui aujourd'hui.",
    faux: ["10 sections de 6 réponses notées de 0 à 5.", "18 points du corps palpés.", "4 questions sur la peur du mouvement."],
    cot: "Score sur 24 (1 point par phrase cochée).", positif: "Plus le score est élevé, plus l'incapacité est grande ; on suit l'évolution.",
    diag: "Incapacité liée au dos.", incl: "Questionnaire validé cité dans les fiches lombalgie (avec Oswestry, Québec, Dallas).", src: ["or_roland", "or_lomb", "or_lomb3"] });
  addT("or_oswestry", { nom: "Oswestry Disability Index (ODI)", cat: "Questionnaire (rachis)", vq: "Oswestry disability index",
    but: "Mesurer l'incapacité liée à la lombalgie.",
    deroul: "Questionnaire rempli par le patient (contenu non détaillé dans tes cours).",
    faux: ["24 phrases à cocher, score sur 24.", "Test chronométré de gainage.", "Palpation de 18 points."],
    cot: "Noté sur 50 dans tes notes, ou en % (ex. 26/50 ; 52 %).", positif: "Score élevé = incapacité importante (52 % = « limitation majeure » dans une synthèse).",
    diag: "Incapacité fonctionnelle lombaire.", incl: "Recommandé dans la spondylolyse (synthèse) ; cité par la fiche lombalgie.", src: ["or_lomb", "or_lomb3", "or_lise2610", "or_dlisth", "or_augustin"] });
  addT("or_quebecdallas", { nom: "Échelle d'incapacité de Québec et questionnaire de Dallas", cat: "Questionnaire (rachis)", vq: "Quebec back pain disability scale Dallas pain questionnaire",
    but: "Québec : incapacité ; Dallas : retentissement sur la qualité de vie (lombalgie).",
    deroul: "Auto-questionnaires remplis par le patient (contenu non détaillé dans tes cours).",
    faux: ["Mesure de la distance doigts-sol.", "Test de 6 minutes de marche.", "Échelle de dépression en 21 items."],
    cot: "Score selon le questionnaire.", positif: "Score élevé = retentissement important.", diag: "Incapacité (Québec) ; qualité de vie (Dallas).",
    incl: "Cités dans « Lombalgie (3e) » et les CR de la gymnaste.", src: ["or_lomb3", "or_lomb", "or_b2811"] });
  addT("or_ndi", { nom: "Neck Disability Index (NDI)", cat: "Questionnaire (rachis)", vq: "neck disability index questionnaire",
    but: "Mesurer l'incapacité liée à la cervicalgie.", deroul: "Auto-questionnaire (contenu non détaillé dans tes cours).",
    faux: ["Laser sur le front et cible.", "Tenir la tête hors de la table.", "Ouvrir et fermer les poings 3 minutes."],
    cot: "Score selon le questionnaire.", positif: "Score élevé = incapacité importante.", diag: "Incapacité cervicale.",
    incl: "Proposé dans le cas de céphalées de tension (CR 24/09/2026).", src: ["or_a2409"] });
  addT("or_tampa", { nom: "Échelle de kinésiophobie de Tampa (TSK)", cat: "Questionnaire (psychosocial)", vq: "Tampa scale kinesiophobia",
    but: "Évaluer la peur du mouvement (drapeau jaune).", deroul: "Auto-questionnaire (contenu non détaillé dans tes cours).",
    faux: ["Évaluer l'endurance des extenseurs.", "Évaluer la force du quadriceps.", "Évaluer la sensibilité au pic-touche."],
    cot: "Score total.", positif: "Score élevé = kinésiophobie.", diag: "Kinésiophobie.", incl: "Utile dès qu'on suspecte un évitement (BMX, douleurs diffuses, lombalgie chronique).", src: ["or_dlomb", "or_dbilan"] });
  addT("or_fabq", { nom: "FABQ (Fear-Avoidance Beliefs Questionnaire)", cat: "Questionnaire (psychosocial)", vq: "FABQ fear avoidance beliefs questionnaire",
    but: "Évaluer les croyances de peur-évitement (activité physique, travail).", deroul: "Auto-questionnaire (contenu non détaillé dans tes cours).",
    faux: ["Mesurer la proprioception cervicale.", "Mesurer la mobilité lombaire.", "Mesurer la force des myotomes."],
    cot: "Score total.", positif: "Score élevé = croyances de peur-évitement ; un score faible fait partie des critères de Cleland pour la manipulation et la traction.",
    diag: "Drapeaux jaunes.", incl: "Prévu pour la lombalgie mais utilisable pour la cervicalgie en remplaçant le mot (CR 17/04/2025).", src: ["or_b1704", "or_dbilan"] });
  addT("or_pcs", { nom: "Échelle de catastrophisme (PCS-CF)", cat: "Questionnaire (psychosocial)", vq: "pain catastrophizing scale",
    but: "Évaluer les pensées catastrophiques liées à la douleur.", deroul: "Auto-questionnaire (contenu non détaillé dans tes cours).",
    faux: ["Évaluer la dépression du sujet âgé.", "Évaluer la dyspnée.", "Évaluer les troubles cognitifs."],
    cot: "Score total.", positif: "Score élevé = catastrophisme (drapeau jaune).", diag: "Catastrophisme.", incl: "Cité dans « La lombalgie MSP ».", src: ["or_dlomb"] });
  addT("or_csi", { nom: "Questionnaire de sensibilisation centrale (CSI)", cat: "Questionnaire (psychosocial)", vq: "central sensitization inventory",
    but: "Repérer une sensibilisation centrale.", deroul: "Auto-questionnaire (contenu non détaillé dans tes cours).",
    faux: ["Repérer une hernie discale.", "Repérer une instabilité sacro-iliaque.", "Repérer une scoliose."],
    cot: "Score total.", positif: "Score élevé = sensibilisation centrale probable.", diag: "Douleur de sensibilisation centrale.", incl: "Cité avec Roland-Morris, DN4 et Tampa dans « Bilan lombalgie ».", src: ["or_dbilan"] });
  addT("or_psfs", { nom: "Échelle fonctionnelle personnelle (3 activités, PSFS)", cat: "Questionnaire (rachis)", vq: "patient specific functional scale",
    but: "Suivre l'évolution sur les activités qui comptent pour le patient.",
    deroul: "Le patient cite 3 activités de la vie quotidienne gênées par la douleur et donne pour chacune un pourcentage de facilité (ou de gêne) ; on les réévalue au fil des séances.",
    faux: ["24 phrases à cocher.", "Chronométrer un gainage.", "Mesurer la distance doigts-sol."],
    cot: "Pourcentage par activité.", positif: "Amélioration des pourcentages = progrès fonctionnel.", diag: "Retentissement fonctionnel individualisé.",
    incl: "« Bonne idée pour voir comment la douleur évolue dans les activités de la patiente » (CR 28/11/2024).", src: ["or_b0310", "or_b2811", "or_b2404"] });
  addT("or_mckenzie", { nom: "Examen McKenzie (mouvements répétés, préférence directionnelle)", cat: "Rachis", vq: "McKenzie repeated movements centralization",
    but: "Chercher une préférence directionnelle et une centralisation des symptômes.",
    deroul: "Mouvements répétés : flexion debout, extension debout, flexion en décubitus, extension en procubitus (sphinx), avec surpression si besoin, puis mouvements combinés, glissement latéral debout et rotation ; on observe si la douleur se centralise (revient vers le dos) ou se périphérise (descend dans la jambe).",
    faux: ["Une seule extension, sans répétition, sans regarder la douleur.", "Compression des ailes iliaques en décubitus latéral.", "Élévation de la jambe tendue jusqu'à 70°."],
    cot: "Direction qui centralise ou soulage ; direction qui périphérise.", positif: "Centralisation = argument très spécifique d'une douleur discogénique mécanique (environ 43 % des lombalgies) ; son absence ne l'exclut pas. Une douleur sacro-iliaque ne se centralise pas.",
    diag: "Préférence directionnelle (extension, flexion, translation).", incl: "Utilisé dans le traitement de la cervicalgie aussi (« McKenzie, Mulligan » cités dans le CR 17/04/2025).", src: ["or_dbilan", "or_multi", "or_dpostchir", "or_b1704"] });
  addT("or_extrot", { nom: "Mouvements combinés en extension (convergence facettaire)", cat: "Rachis", vq: "lumbar extension rotation test facet",
    but: "Provoquer une douleur facettaire (fermeture des articulaires postérieures).",
    deroul: "Debout (lombaire) ou assis (cervical) : extension associée à une inclinaison homolatérale et une rotation controlatérale, du côté douloureux.",
    faux: ["Flexion du tronc genoux tendus.", "Compression des crêtes iliaques.", "Élévation de la jambe tendue."],
    cot: "Douleur reproduite et son côté.", positif: "Douleur du même côté = convergence facettaire (facettaire, arthrose) ; douleur du côté opposé = plutôt musculaire ou ligamentaire.",
    diag: "Syndrome facettaire, arthrose zygapophysaire.", incl: "Positif aussi chez certains patients discaux ou sacro-iliaques (synthèse « Bilan lombalgie »).", src: ["or_lomb", "or_cerv", "or_dbilan", "or_infos"] });
  addT("or_passext", { nom: "Passive lumbar extension test", cat: "Rachis", vq: "passive lumbar extension test instability",
    but: "Rechercher une instabilité lombaire (spondylolisthésis).",
    deroul: "Procubitus : le kiné élève les deux membres inférieurs tendus pour amener le rachis lombaire en extension passive.",
    faux: ["Pression sur les épineuses, pieds au sol puis jambes levées.", "Gainage ventral chronométré.", "Flexion du tronc assis."],
    cot: "Douleur ou appréhension.", positif: "Douleur lombaire ou appréhension = instabilité.", diag: "Instabilité lombaire, spondylolisthésis.",
    incl: "Avec le prone instability test.", src: ["or_dbilan"] });
  addT("or_flexretour", { nom: "Flexion du tronc : douleur au retour et compression des crêtes iliaques", cat: "Rachis", vq: "lumbar flexion painful return instability",
    but: "Repérer une instabilité (douleur au retour de flexion) et tester une modification de symptôme.",
    deroul: "Debout, flexion jambes tendues (ou Jefferson curl) puis retour ; refaire le mouvement en accompagnant avec les mains sur les crêtes iliaques ou en les comprimant.",
    faux: ["Extension maintenue 60 secondes.", "Rotation assise bras croisés.", "Lever la jambe tendue en décubitus."],
    cot: "Douleur au retour, avec et sans compression.", positif: "Douleur au retour = possible instabilité (sacro-iliaque ou lombaire) ; diminution avec la compression des crêtes = modification de symptôme positive.",
    diag: "Instabilité lombo-pelvienne.", incl: "Idée proche du pelvic belt test (ASLR).", src: ["or_b0310"] });
  addT("or_phalen", { nom: "Signe de Phalen-Dickson (attitude du spondylolisthésis)", cat: "Rachis (morphostatique)", vq: "Phalen Dickson sign spondylolisthesis",
    but: "Reconnaître l'attitude d'un spondylolisthésis important.",
    deroul: "Observation debout et à la marche : base de sustentation élargie, hanches et genoux fléchis, lordose lombaire marquée au-dessus d'une cyphose lombo-sacrée avec sacrum vertical, pli abdominal, tronc déjeté vers l'avant.",
    faux: ["Gibbosité à la flexion antérieure.", "Cou de vautour et hypercyphose raide.", "Bassin qui tombe du côté opposé à l'appui."],
    cot: "Présent ou absent.", positif: "Présent = déséquilibre gravitaire antérieur d'un spondylolisthésis (ischio-jambiers rétractés).",
    diag: "Spondylolisthésis.", incl: "À regarder dans le constat d'attitude et le morphostatique.", src: ["or_dlyse", "or_supp"] });
  addT("or_occmur", { nom: "Mesures de suivi de la SPA (occiput-mur, C7-mur, menton-sternum, ampliation)", cat: "Rachis (mesure)", vq: "occiput to wall distance ankylosing spondylitis",
    but: "Suivre la raideur et la cyphose dans la spondylarthrite ankylosante.",
    deroul: "Dos au mur : distance occiput-mur ou C7-mur (dorsal) ; distance menton-sternum et menton-acromion (cervical) ; Schöber (lombaire) ; périmètre thoracique en inspiration et expiration (ampliation).",
    faux: ["Angle de Cobb.", "Test d'Adam.", "Distance talon-fesse."],
    cot: "Centimètres, mesures régulières (annuelles).", positif: "Augmentation de l'occiput-mur, baisse du Schöber ou de l'ampliation = progression de l'ankylose.",
    diag: "Raideur rachidienne, cyphose, atteinte thoracique.", incl: "Normaux aux stades précoces.", src: ["or_spa", "or_supp"] });
  addT("or_basdai", { nom: "BASDAI et ASDAS (activité de la SPA)", cat: "Questionnaire (rachis)", vq: "BASDAI ASDAS ankylosing spondylitis",
    but: "Évaluer l'activité de la spondylarthrite ankylosante.", deroul: "BASDAI : auto-questionnaire ; ASDAS : score d'activité (contenus non détaillés dans tes cours).",
    faux: ["Évaluer la scoliose.", "Évaluer la force du quadriceps.", "Évaluer l'équilibre unipodal."],
    cot: "Score.", positif: "Score élevé = maladie active.", diag: "Activité de la SPA.", incl: "Suivi tous les 3-6 mois selon l'évolutivité.", src: ["or_spa", "or_supp"] });
  addT("or_ij", { nom: "Extensibilité des ischio-jambiers (élévation passive, angle poplité)", cat: "Rachis (extensibilité)", vq: "hamstring flexibility test popliteal angle",
    but: "Mesurer l'extensibilité des ischio-jambiers (chaîne postérieure).",
    deroul: "Décubitus dorsal : élévation passive de la jambe tendue en notant l'angle de flexion de hanche, ou hanche à 90° et extension du genou (angle poplité) ; comparer.",
    faux: ["Procubitus, flexion du genou.", "Debout, toucher le sol (distance doigts-sol).", "Décubitus latéral, adduction de la jambe."],
    cot: "Angle (ex. 87° à droite, 90° à gauche).", positif: "Angle diminué = hypo-extensibilité.", diag: "Raideur des ischio-jambiers.",
    incl: "Ne PAS étirer ni tester agressivement en cas de sciatalgie (risque d'irriter le nerf, CR gériatrie 26/09/2024).", src: ["or_dlisth", "or_erapport", "or_multi", "or_g2609"] });
  addT("or_ely", { nom: "Extensibilité du droit fémoral en procubitus (écrit « test d'Illy »)", cat: "Rachis (extensibilité)", vq: "Ely test rectus femoris",
    but: "Mesurer l'extensibilité du droit fémoral (et du quadriceps).",
    deroul: "Procubitus : flexion passive du genou, on mesure la distance talon-fesse et on compare.",
    faux: ["Décubitus dorsal, un genou contre la poitrine.", "Debout, fente avant.", "Décubitus latéral, adduction."],
    cot: "Distance talon-fesse (ex. 4 cm à droite, 5 cm à gauche).", positif: "Distance augmentée ou bassin qui décolle = hypo-extensibilité.",
    diag: "Raideur du droit fémoral (bassin en antéversion, hyperlordose).", incl: "Le test de Thomas modifié l'objective aussi. En procubitus, mieux pour comparer (rapport « anté-listhésis »).", src: ["or_lise2610", "or_erapport", "or_dlisth"] });
  addT("or_hipcluster", { nom: "Cluster de la hanche dans la lombalgie (coxo-fémorale « cachée »)", cat: "Hanche", vq: "hip examination cluster low back pain",
    but: "Savoir si une douleur « lombaire » vient en partie de la hanche.",
    deroul: "5 critères : douleur au squat ; douleur latérale à la flexion de hanche ; douleur à l'extension passive de hanche ; rotation médiale inférieure à 25° ; douleur au FADIR (« Scour ») ou au FABER.",
    faux: ["Thigh thrust, distraction, compression, sacral thrust.", "Lasègue, Bragard, Néri.", "Spurling, Bakody, toux."],
    cot: "Nombre de critères positifs.", positif: "La fiche indique : « si 1/5 négatif = exclusion ; si 3/5 ou plus = inclusion » (formulation ambiguë, voir remarques).",
    diag: "Composante coxo-fémorale d'une douleur lombo-pelvienne.", incl: "« Toujours avoir à l'œil la hanche + sacro-iliaque + lombaire dès qu'un patient vient avec une lombalgie » (fiche hanche).", src: ["or_dbilan", "hanche"] });

  // ===================== 3) FICHES =====================
  const add = p => { M.PATHOS[p.id] = p; };
  const A = (q, p, r) => ({ q, p, r }), B = (b, ok, r, tests) => tests ? { b, ok, r, tests } : { b, ok, r }, C = (t, ok, why) => ({ t, ok, why });

  // ----- Fiche 1 : examen du rachis -----
  add({ id: "or_examen", cell: "otr", titre: "Examen du rachis en OTR : triage, drapeaux, anamnèse, bilans, questionnaires", court: "Examen du rachis",
    statut: "Fiche transversale du rachis (cours de Mme De Smet et CR OTR 2026-27, fiches « Lombalgie », « Cervicalgie », « Drapeaux », cours « approche multi », synthèses d'étudiants). Les pathologies ont chacune leur fiche : Lombalgie, Sciatalgie / canal étroit, Spondylolyse, Cervicalgie, Céphalées, Thoracique / posture, Scoliose, Scheuermann, SPA.",
    resume: [
      "<b>Épreuve OTR</b> (45 min, /100) : anamnèse /20 (5-10 min), bilans /30 (15 min : ordre, pertinence, outils), objectifs /15 (court, moyen, long terme, 5 min), traitement /35 = <b>3 manœuvres pratiques dont une issue du bilan</b> (prises de main, installation, modalités, consignes claires). Rachis : Mme De Smet.",
      "<b>Trier d'abord</b> : douleur <b>commune</b> (mécanique, ni compression radiculaire ni pathologie grave), <b>symptomatique / spécifique</b> (drapeaux rouges → médecin) ou <b>radiculaire</b> (douleur sous le genou ou dans le bras, signes neurologiques).",
      "<b>Drapeaux rouges</b> : douleur non mécanique (au repos, nocturne, progressive), signes neurologiques étendus (sphincters, paresthésies du périnée = queue de cheval), traumatisme important, perte de poids inexpliquée, antécédent de cancer, fièvre, drogue IV ou corticoïdes au long cours, âge &lt; 20 ou &gt; 55 ans, AEG, déformation importante, douleur thoracique.",
      "<b>Jaunes</b> = facteurs psychologiques et comportementaux (dépression, anxiété, peur-évitement, attentes passives) ; <b>bleus</b> = perception du travail ; <b>noirs</b> = employeur, système de soins et d'assurance. Ils prédisent la chronicité : éducation, TCC, ergonomie. (Pas de drapeaux « oranges » dans tes cours.)",
      "<b>Anamnèse</b> : histoire (depuis quand, comment, premier épisode, ce qui a déjà été tenté), antécédents, imagerie, médicaments ET leur effet, profession (bleus/noirs), sport, hygiène de vie (sommeil, hydratation, alimentation : « hyper important dans toutes les pathos »), entourage, objectifs.",
      "<b>Ordre des bilans</b> : constat d'attitude (≠ morphostatique), douleur, morphostatique 3 plans (déshabillé, pieds nus), articulaire ACTIF (étoile de Maigne), passif seulement si déficit, musculaire, neuro seulement s'il y a irradiation, tests spécifiques (sacro-iliaque, hanche), fonctionnel, proprioception.",
      "<b>Méthode De Smet</b> : 1-2 <b>marqueurs</b> (douleur et/ou perte de mobilité), chercher « quel mouvement soulage » plutôt que la structure, re-tester après chaque technique (modification de symptômes ; −30 % de douleur = technique validée). Un exercice avec des variantes vaut mieux que 10 exercices.",
      "<b>Neuro MI</b> : L3 (face antérieure de cuisse, quadriceps, rotulien) · L4 (face médiale de jambe, tibial antérieur, rotulien) · L5 (dos du pied, long extenseur de l'hallux, pas de réflexe classique) · S1 (plante, triceps sural, achilléen) ; Lasègue, Bragard, Néri, SLUMP, Léri, toux.",
      "<b>Neuro MS</b> : C5 (deltoïde, V deltoïdien, bicipital) · C6 (biceps, pouce-index, stylo-radial) · C7 (triceps, majeur, tricipital) · C8 (interosseux, auriculaire, pas de réflexe) ; Spurling, Bakody, toux.",
      "<b>Musculaire</b> : activation du transverse et des multifides (acquise / non acquise et position), endurance (Sorensen-Shirado débattus ; bridges), extensibilité (Thomas, ischio-jambiers, droit fémoral, piriforme). Pas de palpation des paravertébraux lombaires « pour rien » (tout le monde est contracturé).",
      "<b>Questionnaires</b> : Roland-Morris (24 items), Oswestry, Québec, Dallas ; NDI (cou) ; Tampa, FABQ, PCS, CSI, DN4 ; échelle fonctionnelle personnelle (3 activités en %).",
      "<b>Pièges du jury</b> : dire POURQUOI on choisit un test ; ne pas prononcer « trigger » (il demandera la définition) ; si l'énoncé dit « cervicales », rester sur les cervicales ; l'histoire n'est pas un piège mais il faut signaler une incohérence (racine L4 droite comprimée et douleur à gauche)."
    ],
    pro: [
      { id: "epreuve", titre: "1. L'épreuve OTR rachis : grille, timing, méthode attendue", src: ["or_grille", "or_a3009", "or_noah", "or_planning", "or_g1505"], html: `
<table class="mt"><tr><th>Partie</th><th>Temps</th><th>Points</th><th>Ce qui est évalué</th></tr>
<tr><td>Anamnèse</td><td>5 à 10 min</td><td>/20</td><td>Questions pertinentes, ordonnées, recherche des drapeaux</td></tr>
<tr><td>Bilans</td><td>15 min</td><td>/30</td><td>Ordre, pertinence, complet / incomplet, outils utilisés</td></tr>
<tr><td>Objectifs</td><td>5 min</td><td>/15</td><td>Court, moyen, long terme, par priorité</td></tr>
<tr><td>Traitement</td><td>15 à 20 min</td><td>/35</td><td>3 manœuvres pratiques dont 1 issue du bilan : précision des prises de main, installation adaptée, modalités pratiques, consignes verbalisées clairement</td></tr></table>
<p>Critères transversaux : raisonnement clinique, attitude, gestion du patient dans sa globalité. En 2026-27, l'examen OTR « rachis » (cervicalgie, lombalgie…) est mené avec Mme De Smet ; les membres avec M. Gonthier.</p>
<p><b>Ce que les profs attendent (CR 30/09/2026)</b> :</p><ul>
<li>Privilégier le <b>bilan articulaire actif</b> et identifier <b>1 ou 2 marqueurs</b> : une douleur et/ou une restriction de mobilité.</li>
<li>Le passif sert à voir si une technique améliore les symptômes ; les <b>mobilisations segmentaires</b> sont mises de côté au bilan car « examinateur-dépendantes ».</li>
<li>Ne pas chercher à tout prix la structure responsable : chercher <b>quel mouvement soulage</b>. Pas de déficit de mobilité = pas de mobilité passive.</li>
<li>La palpation « c'est bien mais peu fiable ». Douleur par manque de force, d'endurance, de proprioception ? C'est ce que les bilans doivent dire.</li>
<li>Si le renforcement diminue les symptômes, « bingo » ; si le patient est raide et que le passif lui fait du bien, continuer le passif et ajouter de l'actif au fil du traitement.</li>
<li>« Il y a un problème, on cherche une solution, pas s'éparpiller » : mieux vaut <b>un exercice avec plein de variantes que 10 exercices</b>.</li></ul>
<p><b>Conseils du cas Noah</b> : à l'examen, tu reçois une fiche patient (identité, âge, profession, loisirs, latéralité, motif, histoire…) ; ne pas rester bloqué sur sa première idée ; être précis sur la structure du bilan ; <b>ne pas parler de « trigger »</b> (le jury demandera la définition) ; si l'énoncé parle des cervicales, rester sur les cervicales.</p>
<p><b>Conseils généraux (gériatrie 15/05/2025)</b> : ne pas se lancer dans ce qui n'est pas notre compétence ; préparer ses questions pendant le quart d'heure de préparation ; au traitement, « jouer le jeu » comme avec un vrai patient (toucher, sécuriser, résister, voix claire) ; on n'aura pas de matériel : une table, une chaise, nos mains.</p>` },
      { id: "triage", titre: "2. Trier : commune, spécifique, radiculaire (et causes non rachidiennes)", src: ["or_lomb", "or_lomb3", "or_cerv", "or_dlomb", "or_dtableau", "or_b0310", "or_dbilan"], html: `
<table class="mt"><tr><th></th><th>Lombalgie / cervicalgie commune</th><th>Spécifique (symptomatique)</th><th>Radiculaire</th></tr>
<tr><td>Définition</td><td>Douleur mécanique, d'origine microtraumatique ou dégénérative, sans compression de racine ni pathologie grave</td><td>Cause identifiable : pathologie systémique, infection, inflammation, tumeur, traumatisme, déformation structurale</td><td>Compression ou irritation d'une racine (hernie, sténose, arthrose)</td></tr>
<tr><td>Irradiation</td><td>Lombaire : fesse et face postérieure de cuisse, <b>sans dépasser le genou</b> ; cervicale : douleurs projetées <b>proximales</b></td><td>Variable, avec drapeaux rouges</td><td>Symptômes <b>distaux</b> : sous le genou (MI), dans le bras et la main (MS)</td></tr>
<tr><td>Conduite</td><td>Kiné, rester actif</td><td>Référer au médecin (examens)</td><td>Bilan neurologique ; perte de force = drapeau rouge</td></tr></table>
<p><b>Lombalgie</b> = douleur entre la 12e côte et le pli fessier ; aiguë &lt; 1 mois, subaiguë 1-3 mois, chronique &gt; 3 mois. Environ 15 % des patients qui consultent ont une lombalgie spécifique (synthèse). Une irradiation fessière jusqu'au genou est « moins inquiétante » : ce n'est pas une compression radiculaire.</p>
<p><b>Douleur mécanique ou inflammatoire ?</b> Mécanique : déclenchée par le mouvement ou l'activité, soulagée par le repos. Inflammatoire : ne dure pas que 10 minutes, nocturne, le patient se lève pour prendre un médicament, raideur matinale &gt; 30 min. Une tumeur donne plutôt une douleur à un endroit précis, presque permanente (CR 03/10/2024).</p>
<p><b>Classification des douleurs lombaires (synthèse « Bilan lombalgie »)</b> : fracture, queue de cheval, infection, cancer ; douleur radiculaire (hernie), sténose foraminale, syndrome radiculaire sans hernie, racine nerveuse adhérente ; douleur discale mécanique ou non mécanique ; facettaire ; douleur de hanche ou de fesse projetée en lombaire ; sensibilisation centrale ; instabilité / spondylolisthésis ; spondylarthrite ; maladie vasculaire périphérique ; douleur sacro-iliaque. Répartition approximative : colonne antérieure (disque, corps, plateaux) 40 à 60 % ; racine 10 % ; colonne postérieure (facettes, fracture de stress) 10 % ; sacro-iliaque 5 à 10 % ; sténose 2 à 5 %.</p>
<p><b>Causes non rachidiennes</b> : colique néphrétique (lithiase : douleur latéralisée en crampes, non améliorée par un changement de position, besoin de bouger, pas soulagée par les AINS, contexte de déshydratation) ; viscères (palpation abdominale, défense) ; claudication artérielle (voir la fiche « Sciatalgie / canal étroit ») ; hanche et sacro-iliaque (« cachées », voir la fiche « Lombalgie »).</p>` },
      { id: "drapeaux", titre: "3. Les drapeaux : rouges, jaunes, bleus, noirs", src: ["or_drap", "or_lomb", "or_lomb3", "or_dlomb", "or_dbilan", "or_cerv", "or_multi", "or_infos"], html: `
<p><b>Drapeaux rouges</b> (séminaires De Smet, d'après la HAS) : douleur non mécanique (aggravation progressive, présente au repos, surtout la nuit) ; symptômes neurologiques étendus (sphincters vésicaux ou anaux, déficit moteur des jambes, syndrome de la queue-de-cheval) ; paresthésies du pubis ou du périnée ; traumatisme important (chute de hauteur) ; perte de poids inexpliquée ; antécédent de cancer, syndrome fébrile ; drogue intraveineuse ou corticoïdes au long cours (asthme) ; déformation structurale importante ; douleur thoracique (rachialgie dorsale) ; âge d'apparition &lt; 20 ans ou &gt; 55 ans ; fièvre ; altération de l'état général. La fiche « Lombalgie » ajoute : douleur non améliorée par le repos ou par les AINS, raideur matinale &gt; 30 min. Moyen mnémotechnique d'une synthèse : <b>« 4A, RCT »</b> (Âge, AEG, Absence de réponse aux antalgiques, Antécédent de cancer ; Recrudescence nocturne, Contexte fébrile, Traumatisme).</p>
<table class="mt"><tr><th>Suspicion</th><th>À rechercher (synthèse « Bilan lombalgie »)</th></tr>
<tr><td>Fracture</td><td>Sujet âgé, ostéoporose, myélome, corticothérapie, femme, IMC bas, traumatisme, douleur thoraco-lombaire avec cyphose accrue après un traumatisme à faible impact</td></tr>
<tr><td>Queue de cheval</td><td>Engourdissement autour des fesses ou entre les jambes (en selle), difficultés à uriner ou rétention, incontinence fécale, troubles sexuels, signes neurologiques diffus, marche anormale, sphincter anal relâché → <b>urgence</b></td></tr>
<tr><td>Infection</td><td>Triade douleur dorsale + fièvre + trouble neurologique ; enfant avec mal de dos, douleur sévère, raideur et spasme, sueurs, VIH, diabète, chirurgie du rachis, drogues ; spondylodiscite après infiltration ou chirurgie</td></tr>
<tr><td>Cancer</td><td>Antécédent (sein, rein, prostate, poumon, thyroïde), perte de poids, AEG, douleur progressive et nocturne ; métastases : thoracique 70 % &gt; lombaire 20 % &gt; cervical 10 %</td></tr></table>
<p><b>Cervical</b> : rechercher un traumatisme et des signes neurologiques ; après un traumatisme, nausées, vomissements, vertiges ou céphalées → scanner / IRM directement. Le cours « approche multi » donne un cluster de la <b>myélopathie cervicale</b> : âge &gt; 45 ans, signe de Hoffmann, signe du supinateur inversé, Babinski, anomalie de la marche. Perte de force = drapeau rouge (référer).</p>
<p><b>Drapeaux jaunes</b> (facteurs psychosociaux, risque de chronicité) : dépression, anxiété, stress, retrait social ; idée que la douleur est dangereuse ou va rendre handicapé ; comportement passif qui attend tout des traitements ; évitement de l'activité par peur ; problèmes au travail ou liés à l'indemnisation. Les yellow flags ne sont pas formellement validés pour la cervicalgie mais le principe est le même.</p>
<p><b>Drapeaux bleus</b> (perception du travail) : charge physique élevée, forte demande et faible contrôle, impossibilité d'adapter le poste, manque de soutien social, pression temporelle, insatisfaction, stress, faible espoir de reprise, peur de la rechute.</p>
<p><b>Drapeaux noirs</b> (employeur, système de soins et d'assurance) : politique empêchant une reprise progressive ou un changement de poste, insécurité financière, critères d'indemnisation, incitants financiers, manque de contact avec le travail, durée de l'arrêt maladie.</p>
<table class="mt"><tr><th>Système de drapeaux (fiche « Lombalgie 3e »)</th><th>Conduite</th></tr><tr><td>Rouges : pathologie vertébrale sévère sous-jacente</td><td>Consultation spécialisée, examens</td></tr><tr><td>Jaunes : facteurs psychologiques / comportementaux</td><td>Ajouter un traitement cognitif et comportemental</td></tr><tr><td>Bleus : socio-économiques et travail</td><td>TCC, éducation, ergonomie</td></tr><tr><td>Noirs : facteurs occupationnels et sociétaux</td><td>TCC, éducation, ergonomie</td></tr></table>
<p><b>Questions ouvertes pour les drapeaux jaunes et bleus</b> : arrêt de travail dans le passé à cause du dos ? Selon vous, quelle est la cause de votre douleur ? Qu'est-ce qui va vous aider ? Comment réagissent votre employeur, vos collègues, votre famille ? Que faites-vous pour faire face ? Pensez-vous reprendre le travail, et quand ?</p>
<p class="small warn">⚠️ Tes cours ne parlent pas de drapeaux « oranges » : voir remarques (manque).</p>` },
      { id: "anam", titre: "4. Anamnèse du rachis : questions, ordre, pourquoi", src: ["or_a3009", "or_a1510", "or_a0511", "or_noah", "or_lise2610", "or_b0310", "or_lomb", "or_lomb3", "or_cerv", "or_dlomb", "anam-papalia"].filter(k => M.SRC[k] || k === "anam-papalia").filter(k => M.SRC[k]), html: `
<ol><li><b>Question ouverte</b> : « Qu'est-ce qui vous amène ? » (laisser parler, puis resynthétiser).</li>
<li><b>Histoire</b> : depuis quand ? comment est-ce arrivé (traumatisme, faux mouvement, rien) ? premier épisode ? « Rachis : important de savoir si déjà eu avant » ; ce que le patient a mis en place et si ça a marché ; évolution (diminue, stable, augmente) ; pourquoi consulter maintenant ?</li>
<li><b>Douleur</b> (souvent dans le bilan) : où (body chart), irradiation (jusqu'où : genou ? main ?), type, intensité au repos et à l'effort, horaire (matin, fin de journée, nuit), facteurs aggravants et soulageants.</li>
<li><b>Antécédents</b> : rachis (scoliose, lumbago, cervicalgie à l'adolescence), chirurgies (arthrodèse, bypass), cancer, maladies inflammatoires.</li>
<li><b>Examens complémentaires</b> : radio, IRM (bombement discal fréquent et souvent sans lien avec la douleur : rassurer). Sans drapeau rouge, pas d'imagerie les 7 premières semaines (synthèse) ; le médecin en demande surtout si la douleur devient chronique (&gt; 3 mois). Demander tôt si doute : les délais sont longs (CR 28/11/2024).</li>
<li><b>Médicaments</b> et leur <b>effet</b> (« quel effet le Dafalgan a-t-il eu ? ») ; une douleur qui n'est pas soulagée par les médicaments doit inquiéter. AINS sur une radiculalgie arthrosique : efficaces ; sur une hernie : non (corticoïdes, infiltration oui).</li>
<li><b>Profession</b> (posture, port de charges, écran → conseils ergonomiques ; arrêt de travail → drapeaux bleus/noirs), <b>sport</b> (fréquence, changement récent de charge, de matériel, d'entraîneur), <b>loisirs</b>.</li>
<li><b>Hygiène de vie</b> : sommeil (« le manque de sommeil fait qu'on supporte moins la douleur »), hydratation, alimentation, tabac, alcool.</li>
<li><b>Entourage</b> (soutien, douleur prise au sérieux ?), <b>AVJ</b> gênées, <b>kiné antérieure</b> (quoi, combien, résultat), <b>objectifs</b> du patient.</li></ol>
<p><b>Ne pas oublier</b> : demander comment le patient a réagi (bouger, s'étirer, Dafalgan) ; dans une cervicalgie au réveil : position, oreiller, journée précédente ; chez la jeune fille aux douleurs diffuses : harcèlement, kinésiophobie, peur pour son métier.</p>` },
      { id: "bilans", titre: "5. Les bilans du rachis : ordre et pratique", src: ["or_lomb", "or_cerv", "or_a3009", "or_noah", "or_b0310", "or_b2811", "or_lise2610", "or_infos", "or_dposture", "or_dlisth"], html: `
<table class="mt"><tr><th>Bilan</th><th>Pratique</th><th>Pourquoi / pièges</th></tr>
<tr><td>Constat d'attitude</td><td>Faciès, façon de s'asseoir, de se lever, d'enlever son manteau, de se déshabiller ; position antalgique (flexion, extension, inclinaison, shift) ; minerve, écharpe, ceinture, corset, aides techniques</td><td>≠ morphostatique. Cervicalgie commune : normalement pas de position antalgique ni de minerve (sauf trauma). La ceinture lombaire a « plus d'effets négatifs que positifs » : on ne la donne plus.</td></tr>
<tr><td>Douleur</td><td>Où, quand, type, intensité (repos, effort, fin de journée), irradiation, aggravants, soulageants, évolution, nuit</td><td>Différencier mécanique / inflammatoire / neuropathique</td></tr>
<tr><td>Morphostatique</td><td>Debout, torse nu, pieds nus ; 3 plans ; fil à plomb ; tragus-acromion</td><td>« Si une déformation ne saute pas aux yeux, inutile de la noter » ; prendre une photo pour comparer après traitement</td></tr>
<tr><td>Articulaire</td><td>Actif : étoile de Maigne (+ mouvements combinés) ; mesures si utiles ; passif seulement des mouvements limités en actif ; segmentaire (rebond) si déficit global</td><td>Patient assis avachi : refaire en se redressant ; si c'est mieux, travailler l'extension thoracique</td></tr>
<tr><td>Musculaire</td><td>Transverse, multifides ; endurance (Sorensen, Shirado, bridges ; cervical : fléchisseurs profonds, extenseurs) ; extensibilité (Thomas, ischio-jambiers, droit fémoral, piriforme) ; palpation ciblée</td><td>Ne pas tester le tonus des paravertébraux et du carré des lombes « car tout le monde peut avoir une hypertonie » ; palpation utile au cou (trapèze) et pour le piriforme</td></tr>
<tr><td>Neurologique</td><td>Réflexes, myotomes, dermatomes ; Lasègue, Bragard, Néri, SLUMP, Léri ; toux ; MS : Spurling, Bakody</td><td>Seulement s'il y a irradiation (« s'il n'y a pas d'irradiation, on ne fait pas ce bilan »)</td></tr>
<tr><td>Tests spécifiques</td><td>Sacro-iliaque (Laslett), hanche (cluster), instabilité (prone instability, ASLR)</td><td>Si douleur latéralisée → bilan sacro-iliaque</td></tr>
<tr><td>Fonctionnel</td><td>Questionnaires, 3 activités en %, transferts, marche, Jefferson curl</td><td>Ce qui suivra l'évolution</td></tr>
<tr><td>Proprioceptif</td><td>Anté/rétroversion, dos rond-dos creux ; cervical : laser</td><td>Laser plutôt chez le chronique</td></tr></table>
<p><b>Bilan articulaire cervical</b> : patient assis ; on peut écarter l'épaule (main à la nuque, bras fléchi) ; serrer les dents peut reproduire des douleurs cervicales (bruxisme, ATM). <b>Lombaire</b> : rotation bras croisés et bassin bloqué ; flexion jambes tendues (douleur au retour = instabilité possible) ; inclinaison main le long de la cuisse.</p>
<p><b>Sensibilité</b> : inutile sans irradiation ; dans la cervicalgie, « le patient dira vite s'il a un problème de sensibilité ».</p>` },
      { id: "neuro", titre: "6. Examen neurologique : racines lombaires et cervicales", src: ["or_lomb", "or_cerv", "or_b0404", "or_multi", "or_augustin"], html: `
<table class="mt"><tr><th>Racine</th><th>Hernie en cause (fiche)</th><th>Dermatome</th><th>Myotome</th><th>Réflexe</th></tr>
<tr><td>L3</td><td>Postéro-latérale L2-L3, foraminale L3-L4</td><td>Face antérieure de la cuisse et du genou</td><td>Quadriceps (se relever d'une chaise en unipodal)</td><td>Rotulien</td></tr>
<tr><td>L4</td><td>Postéro-latérale L3-L4, foraminale L4-L5</td><td>Face latérale de la cuisse, face médiale de la jambe jusqu'à la malléole interne</td><td>Tibial antérieur (talons)</td><td>Rotulien</td></tr>
<tr><td>L5</td><td>Postéro-latérale L4-L5, foraminale L5-S1</td><td>Face latérale de la jambe, dos du pied</td><td>Long extenseur de l'hallux</td><td>Aucun (fiche) ; ischio-jambiers ou tibial antérieur (CR 04/04/2025)</td></tr>
<tr><td>S1</td><td>Postéro-latérale L5-S1</td><td>Face postérieure de cuisse et de jambe, plante du pied</td><td>Triceps sural (pointes)</td><td>Achilléen</td></tr></table>
<p>Les racines les plus touchées sont L5 et S1 ; la hernie discale est la cause la plus fréquente de radiculalgie lombaire. Réflexes : patient relâché, hors du champ visuel, Jendrassik si besoin, COMPARER ; diminution = possible compression ; clonus ou exagération d'un côté = piste centrale.</p>
<table class="mt"><tr><th>Racine cervicale</th><th>Hernie</th><th>Douleur</th><th>Sensibilité</th><th>Motricité</th><th>Réflexe</th></tr>
<tr><td>C5</td><td>C4-C5</td><td>Face latérale de l'épaule et du bras (pas sous le coude)</td><td>V deltoïdien</td><td>Deltoïde</td><td>Bicipital (C5-C6)</td></tr>
<tr><td>C6</td><td>C5-C6</td><td>Face postéro-latérale du bras, bord radial de l'avant-bras</td><td>Pouce, index, éminence thénar</td><td>Fléchisseurs du coude (biceps) et des doigts</td><td>Stylo-radial (et bicipital)</td></tr>
<tr><td>C7</td><td>C6-C7</td><td>Face postérieure du bras et dorsale de l'avant-bras</td><td>Majeur</td><td>Triceps, extenseurs des doigts</td><td>Tricipital</td></tr>
<tr><td>C8</td><td>C7-D1</td><td>Face postéro-interne du bras, bord cubital de l'avant-bras</td><td>Annulaire, auriculaire, éminence hypothénar</td><td>Interosseux</td><td>Aucun</td></tr></table>
<p><b>Tests de tension</b> : Lasègue (nerf sciatique) ± Bragard, Néri ; SLUMP ; Léri (nerf fémoral) ; au MS, le cours « approche multi » cite aussi le test de Roger-Bikelas (Lasègue du membre supérieur) et les ULNT (médian, radial, ulnaire).</p>` },
      { id: "quest", titre: "7. Questionnaires et échelles du rachis", src: ["or_roland", "or_lomb", "or_lomb3", "or_dlomb", "or_dbilan", "or_b1704", "or_a2409", "or_b0310"], html: `
<table class="mt"><tr><th>Outil</th><th>Ce qu'il mesure</th><th>À retenir</th></tr>
<tr><td>Roland-Morris (EIFEL)</td><td>Incapacité due à la lombalgie</td><td>24 phrases « à cause de mon dos… » cochées si elles s'appliquent aujourd'hui ; score /24</td></tr>
<tr><td>Oswestry (ODI)</td><td>Incapacité</td><td>Noté /50 dans tes notes (ou en %)</td></tr>
<tr><td>Québec</td><td>Incapacité</td><td>Cité dans la fiche « Lombalgie 3e »</td></tr>
<tr><td>Dallas</td><td>Qualité de vie</td><td>Cité avec Roland-Morris et Oswestry</td></tr>
<tr><td>NDI</td><td>Incapacité cervicale</td><td>Cas de céphalées (CR 24/09/2026)</td></tr>
<tr><td>Tampa (TSK)</td><td>Kinésiophobie</td><td>Drapeau jaune</td></tr>
<tr><td>FABQ</td><td>Croyances de peur-évitement</td><td>Prévu pour la lombalgie ; adaptable au cou (CR 17/04/2025)</td></tr>
<tr><td>PCS-CF</td><td>Catastrophisme</td><td>Drapeau jaune</td></tr>
<tr><td>CSI</td><td>Sensibilisation centrale</td><td>Douleurs diffuses, chroniques</td></tr>
<tr><td>DN4</td><td>Douleur neuropathique</td><td>Radiculalgie</td></tr>
<tr><td>Échelle fonctionnelle personnelle (PSFS)</td><td>3 activités gênées, en %</td><td>Suivi simple et parlant pour le patient</td></tr></table>
<p>Ne pas « dresser une liste » d'échelles : en choisir une ou deux qui servent le raisonnement, et dire pourquoi. Pour un patient anxieux, on peut lui dire qu'on remplira des questionnaires ensemble, sans l'embêter davantage avec ses drapeaux (CR 17/04/2025).</p>` },
      { id: "raison", titre: "8. Raisonner : modification de symptômes, McKenzie, règles de Cleland", src: ["or_a3009", "or_a1510", "or_b1704", "or_ketty", "or_dbilan", "or_multi", "o1212"], html: `
<p><b>Modification de symptômes</b> : on choisit un marqueur (mouvement douloureux), on applique une technique ou un exercice, puis on re-teste. Exemples des cours : shrugs (5 kg) puis rotation gauche moins douloureuse (cas Papalia) ; flexion-extension du tronc avec un poids lourd chez Chloé (douleur diminuée en flexion) ; squat de Ketty de 6/10 à 0/10 avec une légère rétroversion ; glide de hanche 20 fois puis re-test (Marfan) : <b>une diminution d'environ 30 % de la douleur pour la même amplitude valide la technique</b>.</p>
<p><b>McKenzie</b> : mouvements répétés (flexion et extension debout, flexion en décubitus, extension en procubitus, surpression, glissement latéral) à la recherche d'une <b>préférence directionnelle</b> et d'une <b>centralisation</b>. La centralisation est très spécifique d'une douleur discogénique mécanique (environ 43 % des lombalgies) ; son absence ne l'exclut pas ; une douleur sacro-iliaque ne se centralise pas.</p>
<table class="mt"><tr><th>Règles de prédiction (Cleland 2016, synthèse)</th><th>Signes</th></tr>
<tr><td>Manipulation lombo-pelvienne + exercices actifs (intervention précoce)</td><td>Pas de douleur sous le genou, symptômes de moins de 16 jours, FABQ faible, hypomobilité lombaire, rotation médiale de hanche &gt; 35° d'au moins un côté</td></tr>
<tr><td>Stabilisation (si échec de la manipulation)</td><td>Moins de 40 ans, hyperlaxité (post-partum, Lasègue au-delà de 90°), mouvements aberrants en flexion-extension, prone instability test positif</td></tr>
<tr><td>Exercices en extension</td><td>Symptômes distaux à la fesse qui se centralisent en extension et se périphérisent en flexion</td></tr>
<tr><td>Exercices en flexion, mobilisations, mobilisations neurales, tapis roulant</td><td>Plus de 50 ans, préférence en flexion, canal lombaire étroit à l'imagerie</td></tr>
<tr><td>Translation latérale, auto-traction</td><td>Shift des épaules par rapport au bassin, préférence en translation (souvent lumbago aigu)</td></tr>
<tr><td>Traction mécanique</td><td>Signes de compression radiculaire, aucun mouvement qui centralise</td></tr></table>
<p><b>Approche intégrative (synthèse)</b> : douleur +++ → moduler les symptômes (préférence directionnelle ± Mulligan, mobilisation, traction, repos actif) ; douleur ++ → contrôle du mouvement (contrôle moteur, mobilité des hanches, stabilité) ; douleur + → optimisation fonctionnelle (force, endurance, sport ou travail spécifique).</p>
<p class="small">Mulligan, McKenzie et trigger points font partie du traitement conservateur cité dans le CR 17/04/2025 ; Kaltenborn grade I et Maitland sont cités comme techniques de désensibilisation (formation nécessaire).</p>` },
      { id: "mobs", titre: "9. Mobilisations du rachis : principes des séminaires De Smet", src: ["or_semlomb", "or_semthor", "or_semcerv", "or_b2811", "or_b0512"], html: `
<ul><li><b>Mobilisation globale</b> : mobilise toute la région sans distinguer d'étage ; moins précise ; redonne qualité de mouvement et mobilité globale. <b>Segmentaire</b> : un étage par rapport à l'autre ; plus précise.</li>
<li>Toutes les mobilisations : <b>petite amplitude, rythme de 1 Hz</b>, à la barrière motrice (BM).</li>
<li><b>Repères palpatoires</b> : bord inférieur des EIPS = S2 ; sommet des crêtes iliaques = interligne L4-L5 (ou épineuse de L4) ; différencier L5 des autres épineuses, D12 de L1 ; C7 : flexion cervicale, retour au neutre puis rotation pour la différencier de D1 ; manœuvre à 3 doigts C6-C7-D1 : C6 disparaît en extension.</li>
<li><b>Flexion lombaire</b> : étire les structures capsulo-ligamentaires postérieures et les muscles antagonistes, divergence et décompression facettaires. <b>Contre-indication</b> : hernies et protrusions sévères qui reproduiraient les symptômes.</li>
<li><b>Extension lombaire</b> : étire les structures antérieures, convergence et compression facettaires, décompression discale et avancée du noyau pulpeux.</li>
<li><b>Kaltenborn grade I</b> sur l'étage douloureux : technique de désensibilisation qui marche bien (Maitland), mais demande une formation (CR 28/11/2024 et 05/12/2024).</li></ul>
<p>Le détail des prises par région est dans les fiches Lombalgie (lombaire), Thoracique / posture (thoracique) et Cervicalgie (cervical).</p>` },
      { id: "jury", titre: "10. Questions et pièges du jury", src: ["or_a3009", "or_noah", "or_g0310", "or_g1505", "or_b2811", "or_dlisth"], html: `
<ul><li><b>« Pourquoi ce test ? Pourquoi commencer par celui-ci ? »</b> : toujours justifier (CR 19/11/2026).</li>
<li><b>« Qu'est-ce qu'un trigger ? »</b> : éviter le mot si tu ne sais pas le définir (cas Noah).</li>
<li><b>Constat d'attitude ≠ morphostatique</b> : le constat observe le patient qui arrive (faciès, aides, façon de bouger) ; le morphostatique analyse la posture déshabillée.</li>
<li><b>Mesurer ou non ?</b> On quantifie ou non, mais on le justifie : une mesure n'a d'intérêt que si elle suivra une amélioration.</li>
<li><b>Incohérence dans le cas</b> : la signaler dès qu'on la voit (scanner : sténose L4-L5 droite ; lombosciatalgie gauche) : « ce n'est pas fait pour nous piéger ».</li>
<li><b>Imagerie</b> : demander tôt si on a un doute sérieux (délais) ; mais « une lombalgie commune ne nécessite pas d'imagerie ».</li>
<li><b>Sorensen-Shirado</b> : savoir dire pourquoi tu les fais (jeune sportive) ou pas (patient douloureux, âgé : « non réalisable, justifié »).</li>
<li><b>Question possible en finale</b> : effet d'un spondylolisthésis sur les racines (voir la fiche Spondylolyse).</li></ul>` }
    ],
    qcm: [
      { id: "e1", part: "epreuve", q: "Combien de manœuvres pratiques sont évaluées au traitement de l'épreuve OTR ?", a: ["3, dont une issue du bilan"], d: ["1 seule, au choix", "5, toutes de renforcement", "Aucune : on ne fait que citer"], src: "or_grille", expl: "Fiche d'évaluation OTR : « évaluation de 3 manœuvres pratiques dont une provenant du bilan » (/35)." },
      { id: "e2", part: "epreuve", q: "Sur combien de points sont notés les bilans à l'épreuve OTR ?", a: ["/30"], d: ["/20", "/15", "/35"], src: "or_grille", expl: "Anamnèse /20, bilans /30, objectifs /15, traitement /35, total /100." },
      { id: "e3", part: "epreuve", q: "Quel temps la grille OTR prévoit-elle pour l'anamnèse ?", a: ["5 à 10 minutes"], d: ["20 minutes", "1 minute", "30 minutes"], src: "or_grille", expl: "Timing indicatif : anamnèse 5-10 min, bilans 15 min, objectifs 5 min, traitement 15-20 min." },
      { id: "e4", part: "epreuve", q: "Selon le CR du 30/09/2026, que faut-il privilégier au bilan articulaire du rachis ?", a: ["L'actif, pour trouver 1 ou 2 marqueurs (douleur et/ou restriction)"], d: ["Les mobilisations segmentaires passives de chaque étage", "La palpation de tous les paravertébraux", "Les mesures au goniomètre de chaque mouvement"], src: "or_a3009", expl: "« Privilégier le bilan articulaire actif, identifier 1 ou 2 marqueurs » ; le segmentaire est mis de côté car examinateur-dépendant." },
      { id: "e5", part: "epreuve", q: "Pourquoi les mobilisations segmentaires sont-elles mises de côté au bilan, selon le CR du 30/09/2026 ?", a: ["Elles sont examinateur-dépendantes"], d: ["Elles sont dangereuses", "Elles sont interdites par la loi", "Elles prennent trop de matériel"], src: "or_a3009", expl: "« Les mobs segmentaires qu'on va mettre de côté au niveau du passif car examinateur-dépendant »." },
      { id: "e6", part: "epreuve", q: "Que conseille le CR du 30/09/2026 : chercher la structure responsable ou le mouvement qui soulage ?", a: ["Le mouvement qui soulage"], d: ["La structure responsable, à tout prix", "Ni l'un ni l'autre : on traite au hasard", "Seulement l'imagerie"], src: "or_a3009", expl: "« On ne va pas chercher la structure responsable mais plutôt quel mouvement soulage »." },
      { id: "e7", part: "epreuve", q: "« Un exercice avec plein de variantes » ou « 10 exercices » : que recommande le CR du 30/09/2026 ?", a: ["Un exercice avec plein de variantes"], d: ["10 exercices différents par séance", "Aucun exercice au début", "Uniquement des étirements"], src: "or_a3009", expl: "Avec un seul exercice et ses variantes, on voit s'il fonctionne ou pas." },
      { id: "e8", part: "epreuve", q: "Pourquoi éviter de dire « trigger » devant le jury (cas Noah) ?", a: ["Le jury demandera la définition"], d: ["C'est un mot interdit en kiné", "Ça n'existe pas au cou", "Le jury ne parle pas anglais"], src: "or_noah", expl: "« Ne pas parler de trigger à l'examen sinon il demande la définition »." },
      { id: "e9", part: "epreuve", q: "L'énoncé de l'examen parle des cervicales : que conseille le cas Noah ?", a: ["Rester sur les cervicales"], d: ["Chercher absolument une origine à l'épaule", "Faire un bilan complet de la hanche", "Refuser le cas"], src: "or_noah", expl: "« À l'examen, s'ils disent que c'est les cervicales, rester sur les cervicales parce que c'est ça »." },
      { id: "e10", part: "triage", q: "Une lombalgie commune peut irradier jusqu'où ?", a: ["Fesse et face postérieure de la cuisse, sans dépasser le genou"], d: ["Jusqu'au pied", "Uniquement dans l'aine", "Jamais au-delà de la 12e côte"], src: "or_lomb3", expl: "Définition : douleur entre la 12e côte et le pli fessier, avec ou sans irradiation, sans descendre sous les genoux." },
      { id: "e11", part: "triage", q: "Une douleur sous le genou, devant ou derrière, chez un lombalgique fait penser à :", a: ["Une compression radiculaire"], d: ["Une lombalgie commune", "Une contracture des paravertébraux", "Une dysfonction de l'ATM"], src: "or_lomb", expl: "« Si c'est sous le genou devant ou derrière = compression radiculaire (tumeur, hernie…) »." },
      { id: "e12", part: "triage", q: "Lombalgie subaiguë : quelle durée d'évolution ?", a: ["Entre 1 et 3 mois"], d: ["Moins d'une semaine", "Plus de 3 mois", "Plus d'un an"], src: "or_lomb", expl: "Aiguë < 1 mois, subaiguë 1-3 mois, chronique > 3 mois." },
      { id: "e13", part: "triage", q: "Lombalgie commune ou symptomatique : laquelle a une cause identifiable (infection, tumeur, trauma…) ?", a: ["La lombalgie symptomatique (spécifique)"], d: ["La lombalgie commune", "Les deux", "Aucune"], src: "or_lomb3", expl: "La lombalgie commune n'a ni compression radiculaire ni pathologie sévère sous-jacente." },
      { id: "e14", part: "triage", q: "Douleur mécanique : laquelle de ces descriptions convient ?", a: ["Déclenchée par le mouvement, soulagée par le repos"], d: ["Nocturne, le patient se lève pour prendre un médicament", "Permanente, non influencée par la position", "Raideur matinale de plus d'une heure"], src: "or_b0310", expl: "Mécanique = soulagée au repos ; inflammatoire = lancinante, nocturne, raideur matinale > 30 min." },
      { id: "e15", part: "triage", q: "Lithiase rénale : quel signe la distingue d'une lombalgie mécanique ?", a: ["Douleur en crampes non soulagée par un changement de position, besoin de bouger"], d: ["Douleur soulagée par le repos allongé", "Douleur seulement en flexion", "Douleur reproduite par la palpation de L5"], src: "or_lomb", expl: "Fiche Lombalgie : pas de douleur mécanique, latéralisée, en crampes, besoin de bouger, pas soulagée par les AINS, contexte de déshydratation." },
      { id: "e16", part: "triage", q: "Selon la synthèse « Bilan lombalgie », quelle origine est la plus fréquente parmi les douleurs lombaires ?", a: ["La colonne antérieure (disque, corps et plateaux vertébraux) : 40 à 60 %"], d: ["La sacro-iliaque : 50 %", "La sténose : 30 %", "Le cancer : 10 %"], src: "or_dtableau", expl: "Colonne antérieure 40-60 %, racine 10 %, colonne postérieure 10 %, SI 5-10 %, sténose 2-5 %." },
      { id: "e17", part: "drapeaux", q: "Parmi ces éléments, lesquels sont des drapeaux rouges du rachis ? (plusieurs réponses)", a: ["Douleur nocturne qui s'aggrave progressivement", "Paresthésies du périnée", "Antécédent de cancer"], d: ["Douleur soulagée par le repos", "Travail jugé stressant"], src: "or_drap", expl: "Liste des séminaires De Smet (HAS). Le stress au travail est un drapeau bleu." },
      { id: "e18", part: "drapeaux", q: "Âge d'apparition considéré comme drapeau rouge dans la fiche des séminaires :", a: ["Moins de 20 ans ou plus de 55 ans"], d: ["Entre 20 et 55 ans", "Plus de 80 ans seulement", "Moins de 5 ans seulement"], src: "or_drap", expl: "« Âge d'apparition inférieur à 20 ans ou supérieur à 55 ans » (la synthèse « 4A » dit > 65 ou < 20 : voir remarques)." },
      { id: "e19", part: "drapeaux", q: "La peur que la douleur soit dangereuse et l'évitement de l'activité sont des drapeaux :", a: ["Jaunes"], d: ["Rouges", "Bleus", "Noirs"], src: "or_drap", expl: "Drapeaux jaunes = facteurs psychologiques et comportementaux de chronicité." },
      { id: "e20", part: "drapeaux", q: "« Forte demande au travail et faible contrôle sur le travail » est un drapeau :", a: ["Bleu"], d: ["Jaune", "Rouge", "Noir"], src: "or_drap", expl: "Drapeaux bleus : perception du travail et de l'environnement par le travailleur." },
      { id: "e21", part: "drapeaux", q: "« Politique de l'employeur empêchant une reprise progressive » est un drapeau :", a: ["Noir"], d: ["Bleu", "Jaune", "Rouge"], src: "or_drap", expl: "Drapeaux noirs : politique de l'entreprise, système de soins et d'assurance." },
      { id: "e22", part: "drapeaux", q: "Que propose la fiche « Lombalgie 3e » face à des drapeaux jaunes ?", a: ["Ajouter un traitement cognitif et comportemental"], d: ["Envoyer aux urgences", "Arrêter la kiné", "Prescrire une IRM"], src: "or_lomb3", expl: "Rouges → spécialiste ; jaunes → TCC ; bleus et noirs → TCC, éducation, ergonomie." },
      { id: "e23", part: "drapeaux", q: "Anesthésie en selle, rétention urinaire et faiblesse des jambes : que suspecter ?", a: ["Un syndrome de la queue de cheval (urgence)"], d: ["Une lombalgie commune aiguë", "Une contracture du piriforme", "Une sacro-iliite"], src: "or_lomb", expl: "Urgence neurochirurgicale ; causes les plus fréquentes : hernie discale et canal lombaire étroit ; diagnostic par IRM." },
      { id: "e24", part: "drapeaux", q: "Selon la synthèse « Bilan lombalgie », où les métastases rachidiennes sont-elles les plus fréquentes ?", a: ["Au rachis thoracique (70 %)"], d: ["Au rachis cervical (70 %)", "Au rachis lombaire (90 %)", "Au sacrum uniquement"], src: "or_dbilan", expl: "Thoracique 70 % > lombaire 20 % > cervical 10 %." },
      { id: "e25", part: "drapeaux", q: "Triade évocatrice d'une infection rachidienne (synthèse) :", a: ["Douleur dorsale + fièvre + trouble neurologique"], d: ["Douleur + raideur matinale + psoriasis", "Douleur + toux + Lasègue positif", "Douleur + gibbosité + Cobb > 10°"], src: "or_dbilan", expl: "Triade infectieuse : douleur dorsale, fièvre, dysfonctionnement neurologique." },
      { id: "e26", part: "drapeaux", q: "Cervicalgie après un traumatisme avec nausées, vomissements, vertiges ou céphalées : quelle conduite selon la fiche ?", a: ["Imagerie directe (scanner / IRM)"], d: ["Mobilisations segmentaires immédiates", "Shrugs avec 5 kg", "Aucune : c'est banal"], src: "or_cerv", expl: "Colonne cervicale haute : ces signes → scanner / IRM ; une lésion ligamentaire du rachis cervical haut est un danger imminent." },
      { id: "e27", part: "drapeaux", q: "Quels éléments font partie du cluster de myélopathie cervicale du cours « approche multi » ? (plusieurs réponses)", a: ["Âge supérieur à 45 ans", "Signe de Hoffmann positif", "Anomalie de la marche"], d: ["Lasègue positif", "Douleur soulagée par les AINS"], src: "or_multi", expl: "Âge > 45 ans, Hoffmann, supinateur inversé, Babinski, anomalie de la marche." },
      { id: "e28", part: "drapeaux", q: "Les drapeaux « oranges » sont-ils définis dans tes cours de rachis ?", a: ["Non : seuls rouges, jaunes, bleus et noirs y sont décrits"], d: ["Oui : ce sont les facteurs vasculaires", "Oui : ce sont les facteurs familiaux", "Oui : ce sont les signes d'arthrose"], src: "or_drap", expl: "Les documents « Drapeaux » et « Lombalgie » ne décrivent que 4 couleurs : voir remarques." },
      { id: "e29", part: "anam", q: "Première question conseillée de l'anamnèse :", a: ["Une question ouverte (« qu'est-ce qui vous amène ? »)"], d: ["« Vous avez un cancer ? »", "« Combien pesez-vous ? »", "« Quel est votre groupe sanguin ? »"], src: "or_noah", expl: "Histoire de la pathologie : « pourquoi vous venez ? » ; laisser parler (conseils de Papalia)." },
      { id: "e30", part: "anam", q: "Pourquoi demander l'effet du Dafalgan pris par un patient cervicalgique ?", a: ["Une douleur non soulagée par les médicaments doit inquiéter, et l'effet renseigne le type de douleur"], d: ["Pour savoir s'il est allergique au kiné", "Pour lui en prescrire un autre", "Ce n'est pas utile"], src: "or_a0511", expl: "CR 05/11/2026 : « Quel effet le Dafalgan a-t-il eu sur vous ? » ; notes de Lise : « une douleur qui n'est pas soulagée par les médicaments, il faut s'inquiéter »." },
      { id: "e31", part: "anam", q: "Sans drapeau rouge, quand une imagerie est-elle utile dans une lombalgie selon la synthèse « La lombalgie MSP » ?", a: ["Pas dans les 7 premières semaines"], d: ["Dès le premier jour", "Toujours avant la première séance", "Uniquement chez l'enfant"], src: "or_dlomb", expl: "« Si absence de red flag, pas d'imagerie dans les 7 premières semaines » ; un diagnostic précoce de lésion augmente le risque de chronicité." },
      { id: "e32", part: "anam", q: "Pourquoi l'hygiène de vie (sommeil, hydratation, alimentation) est-elle demandée dans toute pathologie du rachis ?", a: ["Le manque de sommeil fait mieux ressentir la douleur et ces éléments influencent la récupération"], d: ["Pour remplir la grille", "Parce que le jury aime les questions longues", "Ce n'est jamais utile"], src: "or_b0310", expl: "CR 03/10/2024 : « ces 3 éléments sont hyper importants dans toutes les pathos » ; « le manque de sommeil fait que nous supportons moins la douleur »." },
      { id: "e33", part: "anam", q: "Un bombement discal à l'IRM chez un lombalgique : comment en parler au patient ?", a: ["Le rassurer : ces images sont fréquentes et souvent sans lien direct avec la douleur"], d: ["Lui dire qu'il doit être opéré", "Lui interdire tout sport", "L'ignorer complètement sans rien dire"], src: "or_dlomb", expl: "Dégénérescence discale, rupture de l'annulus, ostéophytose : « c'est normal et fréquemment retrouvé » (synthèse)." },
      { id: "e34", part: "bilans", q: "Quelle différence entre constat d'attitude et morphostatique ?", a: ["Le constat observe le patient qui arrive (faciès, aides, façon de bouger) ; le morphostatique analyse la posture déshabillée en 3 plans"], d: ["Ce sont deux noms pour le même bilan", "Le constat se fait couché, le morphostatique assis", "Le morphostatique ne concerne que les pieds"], src: "or_noah", expl: "« Constat d'attitude : ⚠ pas confondre avec morphostatique »." },
      { id: "e35", part: "bilans", q: "Quand faire le bilan neurologique chez un lombalgique ?", a: ["S'il y a une irradiation dans le membre inférieur"], d: ["Toujours, même sans irradiation", "Jamais en kiné", "Seulement chez l'enfant"], src: "or_lise2610", expl: "« Attention s'il n'y a pas d'irradiation on ne fait pas ce bilan » (notes de Lise)." },
      { id: "e36", part: "bilans", q: "Pourquoi ne pas palper « pour rien » les paravertébraux lombaires ?", a: ["On trouvera des contractures chez presque tout le monde : ça n'apporte rien"], d: ["C'est dangereux", "Ils ne sont pas palpables", "C'est interdit sans prescription"], src: "or_b0310", expl: "Bilan palpatoire peu utile pour les paravertébraux, utile pour la cervicalgie (trapèze) et le piriforme." },
      { id: "e37", part: "bilans", q: "Patient assis avachi qui a moins mal au bilan cervical quand il se redresse : quelle piste de traitement ?", a: ["Travailler l'extension thoracique (et les extenseurs)"], d: ["Lui mettre une minerve", "Travailler la flexion lombaire", "Ne rien changer"], src: "or_a3009", expl: "Refaire le bilan en auto-agrandissement : si c'est mieux, on a intérêt à travailler en extension thoracique." },
      { id: "e38", part: "bilans", q: "Faut-il faire le bilan articulaire passif de tous les mouvements du rachis ?", a: ["Non, seulement des mouvements limités en actif"], d: ["Oui, toujours tous", "Non, jamais de passif", "Seulement en flexion"], src: "or_a0511", expl: "« Passif : tester que les mouvements limités en actif »." },
      { id: "e39", part: "bilans", q: "La ceinture lombaire est-elle encore conseillée selon le CR du 30/09/2026 ?", a: ["Non : elle a plus d'effets négatifs que positifs"], d: ["Oui, systématiquement", "Oui, la nuit", "Oui, chez tous les sportifs"], src: "or_a3009", expl: "« Ceinture lombaire a plus d'effets négatifs que positifs donc on ne la donne plus au patient »." },
      { id: "e40", part: "neuro", q: "Racine S1 : quel myotome et quel réflexe ?", a: ["Triceps sural ; réflexe achilléen"], d: ["Quadriceps ; rotulien", "Tibial antérieur ; rotulien", "Long extenseur de l'hallux ; achilléen"], src: "or_lomb", expl: "S1 : marche sur pointes, réflexe achilléen, dermatome plante et face postérieure." },
      { id: "e41", part: "neuro", q: "Racine L5 : quel muscle tester ?", a: ["Le long extenseur de l'hallux"], d: ["Le quadriceps", "Le triceps sural", "Le deltoïde"], src: "or_lomb", expl: "L5 : relever l'hallux contre résistance ; dermatome : face latérale de la jambe, dos du pied." },
      { id: "e42", part: "neuro", q: "Une hernie postéro-latérale L4-L5 comprime habituellement la racine :", a: ["L5"], d: ["L4", "S1", "L3"], src: "or_lomb", expl: "Fiche : L5 = hernie postéro-latérale L4-L5 ou foraminale L5-S1." },
      { id: "e43", part: "neuro", q: "Dermatome de L4 :", a: ["Face latérale de la cuisse et face médiale de la jambe jusqu'à la malléole interne"], d: ["Plante du pied", "Dos du pied et face latérale de la jambe", "Face postérieure de la cuisse"], src: "or_lomb", expl: "L4 : tibial antérieur, réflexe rotulien." },
      { id: "e44", part: "neuro", q: "Réflexe diminué d'un côté chez un lombalgique irradiant :", a: ["Possible compression de la racine"], d: ["Signe d'atteinte centrale", "Toujours normal", "Signe d'arthrose de hanche"], src: "or_lomb", expl: "Diminution = compression possible ; clonus ou exagération d'un côté = piste centrale." },
      { id: "e45", part: "neuro", q: "Pourquoi faire la manœuvre de Jendrassik ?", a: ["Pour faciliter un réflexe difficile à obtenir (serrer les mains ou les dents)"], d: ["Pour tester la racine L5", "Pour tendre le nerf fémoral", "Pour tester l'équilibre"], src: "or_lomb", expl: "Consignes : patient relâché, hors du champ visuel, Jendrassik si nécessaire, comparer." },
      { id: "e46", part: "neuro", q: "Racine C7 : quel réflexe et quelle zone sensitive ?", a: ["Tricipital ; le majeur"], d: ["Bicipital ; le pouce", "Stylo-radial ; l'auriculaire", "Aucun ; le V deltoïdien"], src: "or_cerv", expl: "C7 : triceps et extenseurs des doigts, majeur, réflexe tricipital." },
      { id: "e47", part: "neuro", q: "Quelle racine cervicale n'a pas de réflexe propre selon la fiche ?", a: ["C8"], d: ["C5", "C6", "C7"], src: "or_cerv", expl: "C8 : interosseux, bord cubital, annulaire et auriculaire, réflexe : aucun." },
      { id: "e48", part: "quest", q: "Le Roland-Morris (EIFEL) comporte :", a: ["24 phrases, score sur 24"], d: ["10 sections notées de 0 à 5", "18 points palpés", "4 questions"], src: "or_roland", expl: "Le patient coche les phrases qui s'appliquent à lui aujourd'hui à cause de son dos." },
      { id: "e49", part: "quest", q: "Que mesure le questionnaire de Dallas selon la fiche « Lombalgie 3e » ?", a: ["La qualité de vie"], d: ["La force des extenseurs", "La proprioception", "Le risque de chute"], src: "or_lomb3", expl: "Incapacité : Roland-Morris, Oswestry, Québec ; qualité de vie : Dallas." },
      { id: "e50", part: "quest", q: "Peut-on utiliser le FABQ chez un cervicalgique ?", a: ["Oui, en remplaçant « lombalgie » par « cervicalgie » (CR 17/04/2025)"], d: ["Non, jamais", "Seulement chez l'enfant", "Seulement après chirurgie"], src: "or_b1704", expl: "« FABQ, normalement c'est pour les lombalgies mais on peut mettre cervicalgies à la place »." },
      { id: "e51", part: "quest", q: "Quel outil simple permet de suivre 3 activités gênées en pourcentage ?", a: ["L'échelle fonctionnelle personnelle (PSFS)"], d: ["Le Tinetti", "L'angle de Cobb", "Le Roos"], src: "or_b0310", expl: "« Citer 3 éléments / activités qui vous gênent (pourcentage de facilité) »." },
      { id: "e52", part: "quest", q: "La Tampa (TSK) mesure :", a: ["La kinésiophobie"], d: ["La dépression", "L'incapacité lombaire", "La douleur neuropathique"], src: "or_dlomb", expl: "Échelle de kinésiophobie (drapeau jaune)." },
      { id: "e53", part: "raison", q: "Après une technique, quelle baisse de douleur pour la même amplitude valide la technique (CR 12/12/2024) ?", a: ["Environ 30 %"], d: ["100 %", "5 %", "Aucune baisse n'est nécessaire"], src: "o1212", expl: "« Si pour la même amplitude il a moins de douleur → 30 % de diminution, la technique est validée »." },
      { id: "e54", part: "raison", q: "Que signifie une centralisation de la douleur lors des mouvements répétés (McKenzie) ?", a: ["Un argument très spécifique d'une douleur discogénique mécanique"], d: ["Une atteinte sacro-iliaque certaine", "Un cancer", "Une instabilité de hanche"], src: "or_multi", expl: "Elle aide à inclure une origine discale ; son absence ne l'exclut pas ; une douleur SI ne se centralise pas." },
      { id: "e55", part: "raison", q: "Selon les règles de Cleland (synthèse), quels patients profitent le plus d'une manipulation précoce ? (plusieurs réponses)", a: ["Symptômes depuis moins de 16 jours", "Pas de douleur sous le genou", "Faible score au FABQ"], d: ["Patient de plus de 50 ans avec canal étroit", "Prone instability test positif"], src: "or_dbilan", expl: "Les deux distracteurs relèvent d'autres groupes (flexion/canal étroit ; stabilisation)." },
      { id: "e56", part: "raison", q: "Dans l'approche intégrative (synthèse), que fait-on quand la douleur est très forte (+++) ?", a: ["Moduler les symptômes (préférence directionnelle, mobilisation, traction, repos actif)"], d: ["Exercices de force maximale", "Reprise du sport spécifique", "Rien, on attend"], src: "or_dbilan", expl: "+++ : modulation ; ++ : contrôle du mouvement ; + : optimisation fonctionnelle." },
      { id: "e57", part: "mobs", q: "À quel rythme se font les mobilisations du rachis des séminaires De Smet ?", a: ["Petite amplitude, environ 1 Hz"], d: ["Grande amplitude, très lente", "Thrust à haute vitesse", "Mobilisation continue de 10 minutes"], src: "or_semlomb", expl: "« Toutes les mobilisations s'effectuent sur une petite amplitude, sur le rythme de 1 Hz »." },
      { id: "e58", part: "mobs", q: "Le bord inférieur des EIPS correspond à :", a: ["S2"], d: ["L4", "L1", "D12"], src: "or_semlomb", expl: "Et le sommet des crêtes iliaques correspond à l'interligne L4-L5 (ou épineuse de L4)." },
      { id: "e59", part: "mobs", q: "Contre-indication de la mobilisation globale en flexion lombaire :", a: ["Hernie ou protrusion discale sévère qui reproduit les symptômes"], d: ["Lombalgie commune", "Syndrome facettaire", "Raideur en flexion"], src: "or_semlomb", expl: "Séminaire lombaire : contre-indications de la flexion." },
      { id: "e60", part: "mobs", q: "Comment différencier C7 de D1 à la palpation (séminaires) ?", a: ["Flexion cervicale pour trouver C7, retour au neutre puis rotation : C7 bouge, D1 peu"], d: ["En palpant la mandibule", "En demandant une flexion de hanche", "C'est impossible"], src: "or_semlomb", expl: "Autre technique : 3 doigts sur C6-C7-D1, C6 disparaît en extension." },
      { id: "e61", part: "jury", q: "Le cas indique une sténose L4-L5 droite mais une lombosciatalgie gauche. Que faire ?", a: ["Signaler l'incohérence au jury dès qu'on la voit"], d: ["L'ignorer", "Inventer une deuxième hernie", "Refuser de bilanter"], src: "or_g0310", expl: "« Important de le dire à l'examen dès qu'on le constate » ; « ce n'est pas fait pour nous piéger »." },
      { id: "e62", part: "jury", q: "Doit-on toujours chiffrer (mesurer) un mouvement du rachis ?", a: ["Non, on quantifie ou non mais on le justifie"], d: ["Oui, au millimètre près", "Non, il est interdit de mesurer", "Seulement la rotation"], src: "or_b2811", expl: "CR 2024-25 : « On quantifie ou non, le justifier » ; pas besoin de mesurer s'il n'y aura pas d'amélioration à suivre." }
    ],
    patients: [
      { id: "or_pex1", nom: "Illustration : homme de 62 ans, lombalgie nocturne avec perte de poids (drapeaux rouges)", origine: "invente", src: "or_drap", desc: "Douleur lombaire permanente, pire la nuit, perte de 6 kg sans régime, antécédent de cancer de la prostate.", attrs: { fatigue: true, douleurs: [{ zone: "lombaire", type: "inflammatoire", eva: 7 }] } },
      { id: "or_pex2", nom: "Illustration : femme de 45 ans, lombosciatique avec troubles sphinctériens (queue de cheval)", origine: "invente", src: "or_lomb", desc: "Hernie discale connue ; depuis la veille, engourdissement du périnée et difficulté à uriner.", attrs: { anxiete: true, douleurs: [{ zone: "lombaire", type: "mecanique", eva: 8 }, { zone: "cuisseG", type: "neuropathique" }, { zone: "molletG", type: "neuropathique" }] } }
    ],
    cas: [
      { id: "or_cex1", origine: "invente", src: ["or_drap", "or_lomb", "or_dbilan"], patient: "or_pex1", titre: "Lombalgie et drapeaux rouges : trier avant de traiter (homme de 62 ans)", fiche: "Homme de 62 ans, prescription « lombalgie, 9 séances ». Douleur lombaire depuis 2 mois. Cas construit avec les drapeaux de tes cours.",
        etapes: [
          { type: "anamnese", titre: "Anamnèse ciblée", consigne: "Choisis tes questions dans l'ordre : lesquelles servent à trier ?", items: [
            A("Qu'est-ce qui vous amène ? Depuis quand ?", 1, "Mal en bas du dos depuis 2 mois, sans faux mouvement ni chute."),
            A("La douleur est-elle soulagée par le repos ? La nuit ?", 1, "Non : elle est là tout le temps et le réveille la nuit ; elle augmente doucement."),
            A("Avez-vous perdu du poids sans le vouloir ? Fatigue ?", 1, "6 kg en 2 mois, très fatigué."),
            A("Antécédents ?", 1, "Cancer de la prostate traité il y a 5 ans."),
            A("Les médicaments (antidouleurs, anti-inflammatoires) vous soulagent-ils ?", 1, "Pas vraiment."),
            A("Fièvre, troubles urinaires, perte de force ?", 1, "Pas de fièvre ; pas de trouble urinaire ; pas de perte de force."),
            A("Quel est votre sport préféré à la télé ?", 3, "Hors sujet.")] },
          { type: "choix", titre: "Triage", consigne: "Coche les affirmations justes.", src: "or_drap", items: [
            C("Douleur non mécanique, nocturne et progressive = drapeau rouge", true, "Liste des séminaires (HAS)."),
            C("Perte de poids inexpliquée + antécédent de cancer = drapeaux rouges majeurs", true, "Cancer : antécédent, perte de poids, AEG, douleur progressive et nocturne."),
            C("Il faut référer au médecin avant de commencer un traitement de lombalgie commune", true, "Rouges → consultation spécialisée et examens."),
            C("C'est une lombalgie commune : on commence les mobilisations en flexion", false, "Pas de lombalgie commune tant qu'une pathologie grave n'est pas écartée."),
            C("L'âge de plus de 55 ans au début des symptômes est lui aussi un drapeau rouge", true, "« Âge d'apparition inférieur à 20 ans ou supérieur à 55 ans »."),
            C("L'absence de fièvre suffit à exclure toute cause grave", false, "Le tableau néoplasique ne donne pas forcément de fièvre.")] },
          { type: "lecture", titre: "Corrigé", html: `<p>Plusieurs <b>drapeaux rouges</b> convergent : âge, douleur non mécanique (permanente, nocturne, progressive), perte de poids, AEG, antécédent de cancer (la prostate fait partie des cancers qui métastasent à l'os), pas de réponse aux médicaments. Le kiné ne fait pas le diagnostic : il <b>réfère au médecin</b> (examens) en l'expliquant calmement au patient, sans l'affoler. Les métastases rachidiennes sont surtout thoraciques (70 %), puis lombaires (20 %).</p><p class="small">Cas inventé à partir des listes de drapeaux de tes cours (séminaires De Smet, fiche « Lombalgie », synthèse « Bilan lombalgie »).</p>` }] },
      { id: "or_cex2", origine: "invente", src: ["or_lomb", "or_dbilan", "or_drap"], patient: "or_pex2", titre: "Lombosciatique et troubles sphinctériens : l'urgence (femme de 45 ans)", fiche: "Femme de 45 ans, hernie discale L5-S1 connue, en kiné pour une sciatique gauche. Elle arrive inquiète à la 3e séance. Cas construit avec tes cours.",
        etapes: [
          { type: "anamnese", titre: "Que demander aujourd'hui ?", consigne: "Choisis les questions indispensables.", items: [
            A("Qu'est-ce qui a changé depuis la dernière séance ?", 1, "Depuis hier soir, « des fourmis » entre les jambes et autour des fesses."),
            A("Urinez-vous normalement ? Selles ?", 1, "Elle a du mal à uriner depuis ce matin."),
            A("Avez-vous perdu de la force dans les jambes ?", 1, "La jambe gauche « lâche » en montant l'escalier."),
            A("Et la douleur dans la jambe ?", 2, "Toujours présente, 8/10."),
            A("Voulez-vous essayer un nouvel exercice de gainage ?", 3, "Pas maintenant : priorité au triage.")] },
          { type: "choix", titre: "Conduite à tenir", consigne: "Coche les propositions justes.", src: "or_lomb", items: [
            C("Anesthésie en selle + trouble urinaire + déficit moteur = syndrome de la queue de cheval", true, "Signes sensitifs, moteurs et sphinctériens marqués."),
            C("C'est une urgence neurochirurgicale : orientation immédiate vers les urgences", true, "Pour éviter des séquelles ; diagnostic confirmé par IRM."),
            C("On fait la séance prévue et on réévalue dans 15 jours", false, "Retarder expose à des séquelles définitives."),
            C("La hernie discale et le canal lombaire étroit en sont les causes les plus fréquentes", true, "Fiche « Lombalgie »."),
            C("Une incontinence est un signe d'urgence pour l'opération", true, "« Incontinence = signe d'urgence médicale pour opération ».")] },
          { type: "lecture", titre: "Corrigé", html: `<p>Le tableau associe des <b>troubles sensitifs en selle</b>, un <b>trouble sphinctérien</b> (rétention) et un <b>déficit moteur</b> : c'est un syndrome de la queue de cheval jusqu'à preuve du contraire. On arrête la séance et on oriente <b>immédiatement</b> aux urgences (IRM, décision neurochirurgicale). Questions à poser systématiquement chez un patient radiculaire : engourdissement autour des fesses ou entre les jambes ? vessie, selles, fonction sexuelle ?</p><p class="small">Cas inventé à partir de la fiche « Lombalgie » et de la synthèse « Bilan lombalgie ».</p>` }] }
    ] });
  // @@FICHES1@@

  // ===================== 4) CELLULE, REMARQUES =====================
  const CELL = M.CELLS.find(c => c.id === "otr");
  if (CELL) {
    for (const id of ["or_examen"]) if (M.PATHOS[id] && !CELL.pathos.includes(id)) CELL.pathos.push(id);
    CELL.bientot = (CELL.bientot || []).filter(x => !/Cervicalgie|Lombalgie|Céphalées|Scoliose/i.test(typeof x === "string" ? x : ""));
  }
  (M.REMARQUES ||= []).push(
    { g: "Manques dans les cours", t: "Drapeaux « oranges » absents des cours", s: "or_drap", txt: "Les documents du rachis (séminaires De Smet « Drapeaux », fiches « Lombalgie » et « Lombalgie 3e », synthèses) décrivent seulement les drapeaux rouges, jaunes, bleus et noirs. Aucun ne définit de drapeaux « oranges ». Je ne les ai pas inventés : demande à Mme De Smet si elle les utilise et ce qu'elle y met." },
    { g: "Contradictions entre supports", t: "Âge drapeau rouge : 55 ou 65 ans ?", s: "or_drap", txt: "Séminaires De Smet et fiche « Lombalgie » : âge d'apparition < 20 ans ou > 55 ans. Synthèse « La lombalgie MSP » (4A, RCT) : > 65 ans ou < 20 ans. Retenu dans l'appli : < 20 ou > 55 ans (support du prof, d'après la HAS)." },
    { g: "Contradictions entre supports", t: "Réflexe de la racine L5", s: "or_lomb", txt: "Fiche « Lombalgie » : « PAS de réflexe pour L5 ». CR du 04/04/2025 (sciatalgie) : « il existe 2 réflexes pour tester la racine L5 : les ischio-jambiers et le tibial antérieur ». Retenu : pas de réflexe ostéotendineux classique pour L5 (rotulien = L3-L4, achilléen = S1), en citant les deux réflexes du CR comme possibles. Fais préciser par ton prof ce qu'il attend." },
    { g: "Contradictions entre supports", t: "Angle de positivité du Lasègue", s: "or_lomb", txt: "Fiche « Lombalgie » : douleur normalement entre 20 et 70°. CR du 04/04/2025 : entre 30 et 70°. Cours « approche multi » : au-delà de 70° (ou de 60° selon un autre passage du même cours) il n'y a plus de traction sur la racine. Retenu : 30 à 70° (le plus souvent cité), en signalant les variantes." },
    { g: "Contradictions entre supports", t: "Lasègue : commencer par quelle jambe ?", s: "or_b0404", txt: "CR 04/04/2025 : « on commence toujours par le côté hétérolatéral » (si la douleur familière est reproduite : hernie massive). CR 21/11/2024 : « pas forcément nécessaire de commencer par la bonne jambe ». Retenu : commencer par le côté sain (cela permet aussi de repérer un Lasègue croisé)." },
    { g: "Contradictions entre supports", t: "Sorensen et Shirado : obsolètes ou utiles ?", s: "or_lomb", txt: "Fiche « Lombalgie » et CR 03/10/2024 : « obsolètes », à noter « non réalisable » chez le patient obèse, sédentaire, âgé ou douloureux. CR 28/11/2024, CR 15/10/2026 (Chloé) et CR sport (Jonas) : utilisés chez le jeune sportif. Synthèse « anomalie posturale » : « ne servent à rien ». Retenu : à justifier selon le patient (jeune sportif peu douloureux : oui ; patient douloureux, âgé, déconditionné : non, préférer les bridges ou le contrôle moteur)." },
    { g: "Contradictions entre supports", t: "Norme du test de repositionnement céphalique", s: "or_a1911", txt: "CR 24/04/2025 : norme < 6 cm (ou 6° pour l'inclinaison). CR 19/11/2026 : « défaut de proprioception si différence de 2° ». Protocole : 3 essais et moyenne (CR 05/11/2026) ou 10 essais avec gommettes (CR 05/12/2024). Retenu : les deux repères sont présentés, la version 2026-27 étant prioritaire ; demande à ton prof la valeur qu'il attend." },
    { g: "À vérifier avec tes profs", t: "Valeurs normales du Schöber modifié", s: "or_multi", txt: "Cours « approche multi » : traits sur S2 et 15 cm au-dessus, « écartement de 14 à 15 cm considéré comme normal » (formulation ambiguë). Synthèse d'Augustin : « Schöber modifié : 20 cm (norme basse) » et 17 cm pour un Scheuermann. Ces chiffres ne décrivent visiblement pas la même chose (écart final ou gain). Aucune norme n'a été retenue dans l'appli : fais-toi donner la norme attendue." },
    { g: "Erreurs repérées", t: "« Test de Schober = distance doigts-sol » (CR gériatrie)", s: "or_g2609", txt: "Le CR de gériatrie du 26/09/2024 écrit « Test de Schober = distance doigts-sol, 15 cm ». Ce sont deux mesures différentes : le Schöber mesure l'écart entre deux traits cutanés lombo-sacrés en flexion ; la distance doigts-sol mesure le médius au sol (elle inclut hanches et ischio-jambiers). Dans l'appli, les deux tests sont séparés." },
    { g: "À vérifier avec tes profs", t: "Cluster de la hanche : « 1/5 négatif = exclusion »", s: "or_dbilan", txt: "La synthèse « Bilan lombalgie » écrit : « Si 1/5 négatif = exclusion ; si ≥ 3/5 = inclusion » pour les 5 critères de hanche (squat, flexion, extension passive, RM < 25°, FADIR/FABER). La formulation est ambiguë (probablement « 1 critère positif ou moins »). Je l'ai citée telle quelle : à faire préciser." },
    { g: "Contradictions entre supports", t: "Pression du Stabilizer en procubitus (lombaire)", s: "or_b2404", txt: "Cours de Papalia (SIJ, fiche sacro-iliaque) : coussin à 70 mmHg en procubitus, transverse correct quand l'aiguille descend à 64-60 mmHg. CR 24/04/2025 : coussin gonflé à 100 mmHg. Retenu : 70 mmHg (cours de prof), en citant la variante." },
    { g: "Documents non exploités en détail", t: "Grosses synthèses générales", s: "or_augustin", txt: "« Synthèse complète d'OTR Rousseau » (465 000 caractères), « OTR M4 DBX Q1 », « Bloc 1 Appareil locomoteur », « Synthèse de bilan OTR » : seules leurs parties rachis ont été recherchées (mots-clés) ; elles reprennent surtout des notions déjà présentes dans les fiches de cours. « OTR M5 » contient exactement le texte des fiches Scheuermann, spondylolyse, scoliose, SPA et lombalgie 3e (doublon)." }
  );
})();
