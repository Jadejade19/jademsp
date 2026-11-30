"use strict";
// MSP Sport (pack « sport-plus », cellule Sport, prof B. Papalia, 2026-27).
// Fiches sp_* : méthode d'examen et principes du sport (charge, douleur, retour au sport), MTSS (périostite), syndrome des loges chronique d'effort,
// syndrome de la bandelette ilio-tibiale, pubalgie, genou du sportif, lombalgie et douleur lombo-fessière du sportif, épaule (acromio-claviculaire),
// tendinopathies ; enrichissement des fiches sport existantes (dechirure, achille, cheville, lca, sfp) et OTR (sacro-iliaque, anam-papalia).
// Sources : CR MSP Sport 2026-27 (05_SPORT › A), CR et notes OTR des années précédentes (04_OTR › B), cours (C), synthèses (D), rapports (E).
(function () {
  const M = window.MSPDATA; if (!M) return;
  const LIB = "Bibliothèque MSP › ";
  const yt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  const S = (k, t, f, kind) => { if (!M.SRC[k]) M.SRC[k] = { t, k: kind, f: f ? LIB + f : undefined }; };
  const SP = "05_SPORT › A_Comptes rendus MSP 2026-27 (cette annee) › ";
  const OB = "04_OTR (ortho - rachis - membres) › B_Comptes rendus MSP annees precedentes › ";
  const OL = OB + "Notes de cours MSP de Lise (annee anterieure) › ";

  // =====================================================================================
  // 1) SOURCES
  // =====================================================================================
  S("sp_0110", "CR MSP Sport 01/10/2026 : genou douloureux 4 ans après une fracture du plateau tibial et une méniscectomie (footballeur) ; présentation de la pubalgie (3 entités)", SP + "2026-10-01 - Sport - Genou post fracture plateau tibial.pdf", "CR 2026-27");
  S("sp_0810", "CR MSP Sport 08/10/2026 : cas 1 Jonas (lombalgie, protrusions, spondylolyse, ordre des tests) ; cas 2 Noé (choc sur l'épaule, acromio-claviculaire)", SP + "2026-10-08 - Sport - Lombalgie Jonas.pdf", "CR 2026-27");
  S("sp_1510", "CR MSP Sport 15/10/2026 : syndrome de la bandelette ilio-tibiale ; cas des sous-groupes (Janelle, ténosynovite du FUC ; Manon, instabilité de genou)", SP + "2026-10-15 - Sport - Syndrome bandelette ilio-tibiale.pdf", "CR 2026-27");
  S("sp_2210", "CR MSP Sport 22/10/2026 (cours 5, notes d'Elisa Harvent) : thérapie manuelle (OMT, 3M, niveaux de preuve), types de douleur ; cas Feb (ischio-jambiers) et Théo (genou opéré)", SP + "2026-10-22 - Sport - Therapie manuelle (Papalia).pdf", "CR 2026-27");
  S("sp_0511", "CR MSP Sport 05/11/2026 : déchirure musculaire (bilan, phases, charge optimale, sprint) ; cas Augustin (élongation du long adducteur)", SP + "2026-11-05 - Sport - Dechirure musculaire (CR).pdf", "CR 2026-27");
  S("sp_prepa", "Préparation « Déchirure musculaire » (05/11/2026) : étiologie, facteurs de risque, classification de Munich, bilan complet, signes de gravité, phases, retour au sport", SP + "2026-11-05 - Sport - Prepa dechirure musculaire.pdf", "CR 2026-27 (préparation d'étudiants)");
  S("sp_pres", "Présentation « Déchirure musculaire » (05/11/2026, diaporama ; tableau du consensus de Munich, Wohlfart 2013)", SP + "2026-11-05 - Sport - Presentation dechirure musculaire.pdf", "CR 2026-27 (présentation d'étudiants)");
  S("sp_1211", "CR MSP Sport 12/11/2026 : préparation de la séance, anamnèse de M. Ben Papalia (52 ans, marathon, genou gauche arthrosique, instabilité chronique de cheville), hypothèses et tests", SP + "2026-11-12 - Sport - CR.pdf", "CR 2026-27");
  S("sp_ketty", "Cas clinique Ketty (19/11/2026) : powerlifteuse, douleur lombaire droite projetée vers la fesse, tests sacro-iliaques, modification des symptômes au squat", SP + "2026-11-19 - Sport - Cas Ketty powerlifting lombo-fessier.pdf", "CR 2026-27");
  S("sp_mtssf", "Fiche pratique « Syndrome de stress tibial médial (MTSS) : du diagnostic au retour au sport » (19/11/2026)", SP + "2026-11-19 - Sport - Fiche pratique MTSS (periostite).pdf", "CR 2026-27 (fiche d'étudiants)");
  S("sp_mtssn", "Notes de cours « Périostite » en plus du diaporama (19/11/2026) : MTSS score, Hooper, bilans, repos relatif, technique de course", SP + "2026-11-19 - Sport - Notes periostite.pdf", "CR 2026-27");
  S("sp_mtssp", "Présentation orale « Le syndrome de stress tibial médial » (19/11/2026, 36 diapos avec notes et références)", SP + "2026-11-19 - Sport - Presentation MTSS (oral).pptx", "CR 2026-27 (présentation d'étudiants)");
  S("sp_logf", "Fiche pratique « Syndrome des loges chronique d'effort (SLCE) : du diagnostic au retour au sport » (novembre 2026)", SP + "2026-11 - Sport - Fiche pratique syndrome des loges.pdf", "CR 2026-27 (fiche d'étudiants)");
  S("sp_logd", "Diaporama « Le syndrome des loges chronique à l'effort en kinésithérapie du sport » (novembre 2026, 28 diapos)", SP + "2026-11 - Sport - Presentation syndrome des loges (diapo).pdf", "CR 2026-27 (présentation d'étudiants)");
  S("sp_l2311", "Notes de Lise, MSP OTR du 23/11/2023 : périostite tibiale bilatérale chez un athlète (sprint, fond)", OL + "2311 périostite tibiale bilatérale.docx", "Notes d'une étudiante (année antérieure)");
  S("sp_o1411", "MSP OTR 14/11/2024 : pathologies vasculaires (fasciite et insuffisance veineuse ; « tendinopathie patellaire » d'une traileuse de 26 ans : piste vasculaire, index cheville-bras)", OB + "Notes de cours MSP 2024-25 › 24.11.14_Pathologies vasculaires.pdf", "CR 2024-25");
  S("sp_n2111", "Mes notes 2024-25 : pratique simulée du 21/11/2024 (groupe D), douleur du mollet droit (même cas que le CR, autre version)", OB + "Mes notes 2024-25 › 24.11.21_Groupe D_Douleurs mollet droit.docx", "Notes personnelles (année antérieure)");
  const OD = "04_OTR (ortho - rachis - membres) › D_Syntheses et fiches d'etudiants › ";
  S("sp_itbd1", "Synthèse « Syndrome de la bandelette ilio-tibiale » (tableau clinique, test de Noble, pistes de traitement)", OD + "Genou › Syndrome de la Bandelette Ilio–Tibiale .pdf", "Synthèse d'étudiant");
  S("sp_itbd2", "Synthèse « Syndrome de la bandelette ilio-tibiale chez le coureur » (facteurs, examen, 5 étapes de rééducation)", OD + "Genou › Syndrome de la bandelette ilio tibiale chez le coureur.pdf", "Synthèse d'étudiant");
  S("sp_sfptp", "Synthèse « Différence SFP et tendinopathie patellaire » (tableau comparatif, diagnostics différentiels)", OD + "Genou › Différence SFP et TP.pdf", "Synthèse d'étudiant");
  S("sp_cluedo", "Document « Jade cluedo » (quiz de cas OTR : genou, essuie-glace, LCF, LLI)", "04_OTR (ortho - rachis - membres) › C_Cours de base et fiches de cours › General › Jade cluedo lolilol.docx", "Document personnel (quiz de cas)");
  S("sp_bilmusc", "Fiche transversale « 14. Bilan musculaire » (dont tests de Sorensen et de Shirado, normes)", "07_TRANSVERSAL - bilans, tests et echelles › 14. Bilan musculaire.pdf", "Fiche de cours (transversal)");

  // =====================================================================================
  // 2) OUTILS
  // =====================================================================================
  const T = (rows, head) => `<table class="mt">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>` : ""}${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const W = t => `<p class="small warn">⚠️ ${t}</p>`;
  const q = (id, part, txt, a, d, src, expl) => ({ id, part, q: txt, a, d, src, expl });
  // Constructeur de cas : intro (lecture), anamnèse [q, r, p], bilans [b, r, ok, tests], choix [[titre, consigne, [[t, ok, why]], src]], corrigé
  const CAS = o => {
    const et = [];
    if (o.intro) et.push({ type: "lecture", titre: o.intro[0], html: o.intro[1] });
    if (o.anam) et.push({ type: "anamnese", titre: "Anamnèse", consigne: "Choisis les questions à poser, dans l'ordre (les indispensables d'abord).", items: o.anam.map(([q, r, p]) => ({ q, r, p })) });
    if (o.bil) et.push({ type: "bilans", titre: "Bilans", consigne: "Choisis les bilans à réaliser, dans l'ordre.", ordre: o.bil.filter(x => x[2]).map(x => x[0]), items: o.bil.map(([b, r, ok, tests]) => (tests ? { b, r, ok, tests } : { b, r, ok })) });
    for (const [titre, consigne, items, src] of o.choix || []) et.push({ type: "choix", titre, consigne, src: src || o.src[0], items: items.map(([t, ok, why]) => (why ? { t, ok, why } : { t, ok })) });
    if (o.corr) et.push({ type: "lecture", titre: "Corrigé et remarques", html: o.corr });
    return { id: o.id, origine: o.origine || "cours", src: o.src, patient: o.patient, titre: o.titre, fiche: o.fiche, etapes: et };
  };
  const NT = (k, o) => { if (!M.TESTS[k]) { const { vq, ...r } = o; M.TESTS[k] = { video: yt(vq || o.nom), ...r }; } };
  const FICHES = [];

  // =====================================================================================
  // 3) TESTS (clés nouvelles uniquement)
  // =====================================================================================
  NT("sp_palpmtss", { nom: "Palpation du bord postéro-médial du tibia (règle des 5 cm)", cat: "Sport : jambe", vq: "medial tibial stress syndrome palpation",
    but: "Distinguer un MTSS (douleur diffuse) d'une fracture de fatigue (point précis).",
    deroul: "Palper le bord postéro-médial du tibia sur toute sa longueur, surtout aux tiers moyen et distal, et mesurer la longueur de la zone qui reproduit la douleur connue ; comparer à l'autre jambe. Notes de Lise : ne pas commencer par la palpation (on recrée tout de suite la douleur).",
    faux: ["Percuter le talon vers le haut, genou tendu, et noter la douleur au tiers proximal.", "Comprimer le tibia et la fibula au tiers moyen de la jambe.", "Palper uniquement la crête tibiale antérieure sur 2 cm sous la tubérosité tibiale."],
    cot: "Longueur de la zone douloureuse (cm), localisée ou diffuse.", positif: "Douleur diffuse sur 5 cm ou plus = MTSS ; point très localisé (moins de 5 cm) = fracture de fatigue ? → médecin.",
    diag: "MTSS (syndrome de stress tibial médial) contre fracture de fatigue.", incl: "Test le plus important de l'examen. Nuance (Milgrom 2021) : une fracture peut aussi donner une zone jusqu'à 10 cm ; dans le doute, médecin.", src: ["sp_mtssf", "sp_mtssp", "sp_l2311"] });
  NT("sp_hopimpact", { nom: "Sauts unipodaux sur place (hop test d'impact)", cat: "Sport : retour au sport", vq: "single leg hop test bone stress injury",
    but: "Évaluer la tolérance du tibia à l'impact (critère pour autoriser la course).",
    deroul: "Sauter sur place sur une jambe (côté sain puis atteint) ; noter l'EVA et le nombre de sauts avant la douleur. Chez un gros sportif, on peut aller directement aux sauts unipodaux (Lise) ; observer aussi l'axe du genou.",
    faux: ["Trois sauts en avant le plus loin possible, réception tenue 3 s.", "Dix sauts latéraux chronométrés entre deux lignes à 30 cm.", "Course navette de 20 m avec départ couché."],
    cot: "Possible / impossible, EVA, nombre de sauts.", positif: "Saut possible = MTSS probable (ex. EVA 3/10) ; saut impossible = fracture de fatigue ? → arrêt des impacts et médecin.",
    diag: "Tolérance à l'impact (MTSS, fracture de fatigue).", incl: "Ce n'est PAS un test diagnostique : il mesure la tolérance à l'impact. Sauts unipodaux indolores = porte d'entrée vers la course.", src: ["sp_mtssf", "sp_mtssp", "sp_l2311"] });
  NT("sp_heelraise", { nom: "Heel raise test unipodal (montées sur pointe)", cat: "Sport : force et endurance", vq: "single leg heel raise test",
    but: "Mesurer l'endurance (et la force) du triceps sural, comparée au côté sain.",
    deroul: "Debout sur une jambe, montées sur la pointe du pied répétées au métronome (reproductible), jusqu'à la fatigue ou la douleur ; hauteur de talon symétrique ; comparer avec l'autre jambe.",
    faux: ["Allongé sur le ventre, compter les flexions plantaires contre la main du kiné en 10 s.", "Debout sur deux pieds, rester 30 s sur les talons.", "Mesurer la flexion dorsale genou au mur."],
    cot: "Nombre de répétitions, comparaison gauche / droite (ex. 14 contre 26).", positif: "Moins de répétitions que du côté sain = déficit d'endurance du mollet. Notes de Lise : « ça brûle chez tout le monde au bout de 30-40 répétitions » ; nettement moins = faiblesse.",
    diag: "Déficit d'endurance du triceps sural (MTSS, SLCE, tendinopathie, entorse).", incl: "Critère de progression (heel raise indolore avant les impacts) et de retour au sport.", src: ["sp_mtssf", "sp_mtssp", "sp_l2311", "sp_logd"] });
  NT("sp_mtssscore", { nom: "MTSS score (0 à 10)", cat: "Sport : questionnaires", vq: "MTSS score Winters",
    but: "Quantifier et suivre la douleur et les limitations d'un MTSS.",
    deroul: "Questionnaire rempli par le patient (Winters 2016) : 4 items (activités sportives, repos, marche, sport selon les notes), score total sur 10.",
    faux: ["Le kiné mesure la longueur de la zone douloureuse au mètre ruban.", "Le patient court 6 minutes et note sa dyspnée.", "Questionnaire sur la peur de reprendre le sport (ACL-RSI)."],
    cot: "Score sur 10.", positif: "Sert au suivi : on le compare d'une séance à l'autre (la diminution des symptômes autorise la progression).",
    diag: "Sévérité et évolution du MTSS.", incl: "Outil de suivi, pas de diagnostic.", src: ["sp_mtssn", "sp_mtssp", "sp_mtssf"] });
  NT("sp_navdrop", { nom: "Navicular drop test", cat: "Sport : jambe", vq: "navicular drop test",
    but: "Mesurer l'affaissement de l'arche plantaire (chute naviculaire).",
    deroul: "Le cours le cite sans détailler la mesure : on compare la hauteur du tubercule naviculaire sans charge et en charge.",
    faux: ["Extension passive de l'hallux en charge.", "Compression latérale du calcanéum.", "Montées sur pointe au métronome."],
    cot: "Affaissement (hauteur perdue).", positif: "Chute naviculaire augmentée = facteur de risque prouvé de MTSS.",
    diag: "Affaissement de l'arche (facteur de risque du MTSS).", incl: "Bilan « si besoin » et de réévaluation (avec le WBLT).", src: ["sp_mtssp", "sp_mtssf"] });
  NT("sp_tapis", { nom: "Test de course sur tapis (MTSS)", cat: "Sport : retour au sport", vq: "treadmill running test",
    but: "Chiffrer la tolérance à la course et la comparer d'une séance à l'autre.",
    deroul: "2 min à 7,5 km/h (mise en route), puis la plus longue distance possible à 10 km/h tant que l'EVA reste sous 4/10 ; on note les mètres parcourus à 10 km/h.",
    faux: ["6 minutes de marche le plus vite possible dans un couloir de 30 m.", "Course à vitesse maximale jusqu'à épuisement.", "Paliers de 1 km/h toutes les minutes jusqu'à 20 km/h."],
    cot: "Distance (m) à 10 km/h.", positif: "Distance qui augmente = progression ; distance qui diminue = surcharge, revoir la charge.",
    diag: "Tolérance à la course (MTSS).", incl: "Critère de réévaluation et de progression (avec le MTSS score, le WBLT et le navicular drop).", src: ["sp_mtssp", "sp_mtssf"] });
  NT("sp_hooper", { nom: "Questionnaire de Hooper (risque de surcharge)", cat: "Sport : questionnaires", vq: "Hooper index questionnaire",
    but: "Évaluer le risque de surcharge d'entraînement (et donc de blessure).",
    deroul: "Le sportif note 4 items, chacun sur 7 : sommeil, état psychologique (stress), courbatures, douleur.",
    faux: ["10 questions sur la douleur au genou, cotées de 0 à 100.", "Le kiné chronomètre 3 sauts sur une jambe.", "Le patient marche 6 minutes et note sa fatigue sur Borg."],
    cot: "Total sur 28.", positif: "Notes du cours : à partir de 21/28, c'est dangereux (surcharge, risque de blessure élevé).",
    diag: "Surcharge d'entraînement, mauvaise récupération.", incl: "Utile à l'anamnèse d'une pathologie de surcharge (MTSS, fracture de fatigue).", src: ["sp_mtssn"] });
  NT("sp_charlopain", { nom: "Test de Charlopain (loge antérieure de jambe)", cat: "Sport : jambe", vq: "chronic exertional compartment syndrome test",
    but: "Reproduire les symptômes d'un syndrome des loges de la loge antérieure.",
    deroul: "Le patient enchaîne 150 flexions dorsales / flexions plantaires de cheville ; on note si la douleur, la tension ou les paresthésies habituelles sont reproduites.",
    faux: ["Compression du tibia et de la fibula au tiers moyen.", "Palpation du bord postéro-médial du tibia sur 5 cm.", "Flexion dorsale passive genou tendu pendant 30 s."],
    cot: "Symptômes reproduits ou non.", positif: "Reproduction des symptômes habituels de la loge antérieure.",
    diag: "Syndrome des loges chronique d'effort (loge antérieure).", incl: "Test fonctionnel cité dans le diaporama : le principe est de REPRODUIRE le symptôme, l'examen au repos étant normal.", src: ["sp_logd"] });
  NT("sp_effortsl", { nom: "Test d'effort provocateur standardisé (SLCE)", cat: "Sport : jambe", vq: "chronic exertional compartment syndrome running test",
    but: "Reproduire et mesurer le seuil d'apparition des symptômes d'un syndrome des loges chronique d'effort.",
    deroul: "Course sur tapis à pente et vitesse contrôlées (toujours les mêmes) ; on note le temps ou la distance d'apparition, l'EVA, et on refait le bilan neurologique (sensibilité, force) avant et après l'effort.",
    faux: ["Examen complet au repos (palpation des loges, pouls, sensibilité).", "Course libre en extérieur, sans mesure.", "Mesure de la flexion dorsale genou au mur."],
    cot: "Temps ou distance avant douleur, EVA, signes neurologiques.", positif: "Symptômes au seuil habituel (tension dure, crampe, paresthésies) ; à la reprise : test réussi sans symptôme = critère de retour au sport.",
    diag: "Syndrome des loges chronique d'effort, suivi.", incl: "Indispensable : l'examen au repos est normal. Le gold standard du diagnostic reste la mesure des pressions par cathéter (médecin).", src: ["sp_logf", "sp_logd"] });
  NT("sp_pression", { nom: "Mesure de la pression intracompartimentale (cathéter)", cat: "Sport : jambe", vq: "intracompartmental pressure measurement",
    but: "Confirmer un syndrome des loges (gold standard).",
    deroul: "Réalisée par un MÉDECIN : cathéter dans la loge, critères de Pedowitz (non détaillés dans tes cours).",
    faux: ["Le kiné mesure le périmètre du mollet au mètre ruban.", "Échographie réalisée au cabinet de kiné.", "Le kiné palpe la loge et cote sa dureté de 0 à 4."],
    cot: "Pression (mmHg) selon les critères de Pedowitz.", positif: "Pressions au-delà des critères = syndrome des loges confirmé. Diaporama (syndrome AIGU) : seuil critique quand la différence PAD − PIC est inférieure ou égale à 30 mmHg.",
    diag: "Syndrome des loges (aigu ou chronique).", incl: "Examen médical ; seulement si une récidive est suspectée au retour au sport (diaporama).", src: ["sp_logf", "sp_logd"] });
  NT("sp_abpi", { nom: "Index de pression systolique cheville / bras (ABPI)", cat: "Sport : jambe", vq: "ankle brachial pressure index measurement",
    but: "Rechercher une origine vasculaire (artérielle) à une douleur de jambe à l'effort.",
    deroul: "Patient en décubitus dorsal au repos 2-3 min (au moins 3 min selon le CR du 14/11), tête légèrement relevée, coussins sous la tête, sous le bras et au-dessus des creux poplités ; ne pas parler. Pression systolique aux 2 bras et aux 2 chevilles (en supra-malléolaire), si possible en même temps ; garder la valeur la plus haute. Puis refaire après un effort poussé jusqu'à la douleur (sinon faux négatif).",
    faux: ["Prendre la tension assis, bras pendant, en discutant avec le patient.", "Mesurer seulement la fréquence cardiaque avant et après un squat.", "Comparer le périmètre des deux mollets au mètre ruban."],
    cot: "Rapport TAS cheville ÷ TAS bras.", positif: "CR 2024 : normal entre 0,9 et 1,3 ; au-dessus = artères calcifiées ; en dessous = occlusion ; entre 0,6 et 0,9 = indication chirurgicale recommandée ; sous 0,5 = urgences (seuil pour faire de la kiné : 0,5). Cas du 21/11/2024 : 1 au repos, 0,7 à l'effort → écho-doppler.",
    diag: "Atteinte artérielle (AOMI), origine vasculaire d'une douleur d'effort.", incl: "Mesure fiable surtout en 4 points (2 bras, 2 chevilles). Le CR ajoute : si la prise de tension à la cheville reproduit la douleur, penser aux loges.", src: ["o2111", "sp_o1411"] });
  NT("sp_lasegue", { nom: "Test de Lasègue sensibilisé (irritabilité du nerf sciatique)", cat: "Sport : neurodynamique", vq: "straight leg raise test sensitised",
    but: "Vérifier si une douleur du membre inférieur vient d'une irritabilité du nerf sciatique.",
    deroul: "Couché à plat, coussin sous la tête ; le kiné élève la jambe tendue en ajoutant flexion, adduction et rotation interne de hanche ; refaire avec une rétroversion du bassin puis avec une lordose lombaire. Le patient dit si la sensation est FAMILIÈRE.",
    faux: ["Assis, flexion du tronc puis extension du genou et flexion dorsale.", "Décubitus ventral, flexion du genou au maximum.", "Debout, inclinaison latérale du tronc du côté douloureux."],
    cot: "Douleur familière reproduite ou non.", positif: "Reproduit la douleur FAMILIÈRE (un simple étirement n'est pas un test positif).",
    diag: "Irritabilité du nerf sciatique (origine neurologique d'une douleur de jambe).", incl: "Cas du 21/11/2024 : négatif → pas de piste neurologique. Pas besoin de commencer par la bonne jambe (on teste l'irritabilité du nerf).", src: ["o2111"] });
  NT("sp_slump", { nom: "Slump test", cat: "Sport : neurodynamique", vq: "slump test",
    but: "Tester l'irritabilité du système nerveux (nerf sciatique) en position assise.",
    deroul: "Assis, même principe que le Lasègue (mise en tension progressive du nerf), en position neutre puis en lordose et en délordose ; demander si la douleur est familière.",
    faux: ["Couché, pression postéro-antérieure sur L5.", "Debout, saut sur une jambe.", "Décubitus latéral, abduction-extension de hanche."],
    cot: "Douleur familière ou non.", positif: "Douleur familière reproduite. Une douleur est normale chez environ 90 % des personnes : seule la douleur familière compte.",
    diag: "Irritabilité neurale.", incl: "Cas du 21/11/2024 : douleur ressentie mais non familière = négatif.", src: ["o2111"] });
  NT("sp_intrinseques", { nom: "Tests des muscles intrinsèques du pied", cat: "Sport : jambe", vq: "intrinsic foot muscle test towel curl",
    but: "Vérifier si les muscles intrinsèques du pied sont présents ET utilisés (absorption, voûte).",
    deroul: "1) Gratter un essuie avec les orteils ; 2) idem avec 5-6 kg sur l'essuie ; 3) lever l'hallux, les autres orteils au sol, puis l'inverse ; 4) écarter les orteils ; 5) têtes des métatarsiens au sol, lever tous les orteils ; 6) « resserrer » la voûte sans faire de griffes (elle se creuse). Puis les mêmes sur la pointe des pieds (plus dur, dynamique).",
    faux: ["Extension passive de l'hallux qui tend l'aponévrose.", "Compression latérale du calcanéum.", "Mesure de la flexion dorsale genou au mur."],
    cot: "Réalisé ou non, qualité, comparaison des côtés.", positif: "Échec ou mauvaise qualité, surtout en dynamique. Une voûte affaissée ne veut pas dire que les intrinsèques sont mauvais : il faut les tester.",
    diag: "Déficit d'activation des muscles intrinsèques du pied (absorption des impacts).", incl: "Cas du 21/11/2024 : « ils sont là mais ne servent à rien » ; aucune absorption au side hop. Pistes d'exercices : les mêmes, en répétition, et surtout sur la pointe des pieds.", src: ["o2111"] });
  NT("sp_noble", { nom: "Test de Noble (compression de la bandelette ilio-tibiale)", cat: "Sport : genou", vq: "Noble compression test iliotibial band",
    but: "Reproduire la douleur du syndrome de la bandelette ilio-tibiale.",
    deroul: "Patient sur le dos, hanche et genou fléchis à 90° ; le kiné comprime la bandelette à hauteur de l'interligne (au-dessus de l'épicondyle latéral) et le patient fait activement des flexions-extensions du genou. Variante « modifiée » : en décubitus latéral, hanche en extension.",
    faux: ["Décubitus latéral, abduction-extension de hanche puis on laisse descendre la cuisse.", "Debout sur une jambe, petites flexions du genou à 30°.", "Couché sur le ventre, flexion maximale du genou."],
    cot: "Douleur familière reproduite ou non, angle d'apparition.", positif: "Douleur latérale familière, typiquement vers 20-30° de flexion (angle indicatif).",
    diag: "Syndrome de la bandelette ilio-tibiale (compression).", incl: "Test de provocation cité par le CR du 15/10/2026 et les deux synthèses ; à associer au test de Renne (fonctionnel, en charge).", src: ["sp_1510", "sp_itbd1", "sp_itbd2"] });
  NT("sp_ely", { nom: "Test d'Ely (extensibilité du droit fémoral)", cat: "Sport : extensibilité", vq: "Ely test rectus femoris",
    but: "Évaluer l'extensibilité du droit fémoral (quadriceps bi-articulaire).",
    deroul: "Patient couché sur le ventre ; le kiné fléchit le genou au MAXIMUM et compare gauche et droite (distance talon-fesse ; le CR du 22/10 note « 2 doigts entre chaque »).",
    faux: ["Sur le dos, un genou ramené contre la poitrine, on regarde l'autre cuisse.", "Décubitus latéral, abduction-extension de hanche.", "Assis, extension du genou puis flexion dorsale."],
    cot: "Distance talon-fesse ou angle, comparaison des deux côtés ; décollement du bassin éventuel.", positif: "Flexion du genou moins importante que de l'autre côté = hypo-extensibilité du droit fémoral.",
    diag: "Raideur du quadriceps (droit fémoral).", incl: "Bien aller au maximum. Complète le test de Thomas (psoas) dans le bilan de la bandelette ilio-tibiale.", src: ["sp_1510", "sp_2210"] });
  NT("sp_shirado", { nom: "Test de Shirado (endurance des abdominaux)", cat: "Sport : tronc", vq: "Shirado Ito test trunk flexor endurance",
    but: "Mesurer l'endurance statique des fléchisseurs du tronc (abdominaux).",
    deroul: "Décubitus dorsal, hanches et genoux fléchis ; tenir le plus longtemps possible le tronc en flexion (omoplates décollées, cervicales fléchies) ; chronométrer.",
    faux: ["Couché sur le ventre, tronc dans le vide, tenir le tronc horizontal.", "Debout, toucher le sol mains jambes tendues.", "Planche latérale sur l'avant-bras."],
    cot: "Temps en secondes.", positif: "Fiche transversale : normes des sujets sains 85 s (femmes) et 183 s (hommes) ; lombalgiques : 41 s. Observer aussi les tremblements (mauvais contrôle moteur).",
    diag: "Déficit d'endurance des fléchisseurs du tronc.", incl: "Chez le sportif jeune (Jonas ; bandelette ilio-tibiale si le patient tangue en avant / arrière au test de Renne). Cours OTR : obsolète ou non réalisable chez le patient obèse, sédentaire, âgé ou douloureux (à justifier).", src: ["sp_bilmusc", "sp_0810", "sp_1510"] });
  NT("sp_sorensen", { nom: "Test de Sorensen (endurance des extenseurs du tronc)", cat: "Sport : tronc", vq: "Biering Sorensen test",
    but: "Mesurer l'endurance statique des muscles paravertébraux (extenseurs du tronc).",
    deroul: "Couché sur le ventre, bassin et membres inférieurs sur la table (maintenus), tronc dans le vide ; maintenir le plus longtemps possible le tronc horizontal ; chronométrer.",
    faux: ["Sur le dos, hanches et genoux fléchis, tenir le tronc enroulé.", "Assis, tenir le dos droit sans dossier 5 min.", "Debout, inclinaisons latérales répétées."],
    cot: "Temps en secondes.", positif: "Fiche transversale : normes des sujets sains de 85 à 195 s (femmes) et de 87 à 240 s (hommes).",
    diag: "Déficit d'endurance des extenseurs du tronc.", incl: "Chez le sportif jeune (Jonas, bandelette ilio-tibiale). À ne pas faire si la chaîne « ne fonctionne pas » ou chez le patient douloureux, âgé, sédentaire (risque d'augmenter les douleurs, cours OTR).", src: ["sp_bilmusc", "sp_0810", "sp_1510"] });

  // =====================================================================================
  // 4) FICHES
  // =====================================================================================

  // ---------------------------------------------------------------------------------
  // FICHE : MTSS (« périostite tibiale »)
  // ---------------------------------------------------------------------------------
  const mtss = {
    id: "sp_mtss", cell: "sport", titre: "Syndrome de stress tibial médial (MTSS, « périostite tibiale ») : du diagnostic au retour au sport", court: "MTSS (périostite)",
    statut: "CR sport du 19/11/2026 (fiche pratique, notes de cours et présentation orale), cours 1 (24/09/2026) et notes de Lise (périostite tibiale bilatérale, 23/11/2023). Aucun autre cours de prof sur le MTSS dans ta bibliothèque : les chiffres viennent de la présentation des étudiants et de ses références.",
    resume: [
      "<b>Nom</b> : MTSS (medial tibial stress syndrome, syndrome de stress tibial médial). « Périostite » est l'ancien terme : il suppose une inflammation du périoste, non confirmée. C'est une <b>réaction de stress OSSEUX</b> par surcharge répétée (microlésions non réparées).",
      "<b>Clinique</b> : douleur d'effort, <b>diffuse</b>, sur le <b>bord postéro-médial</b> du tibia, <b>tiers moyen et distal</b>, retrouvée à la palpation sur <b>5 cm ou plus</b>.",
      "<b>Qui</b> : 13,6 à 20 % des coureurs, jusqu'à 35 % des recrues militaires ; 2e blessure du coureur (9,4 %, derrière la tendinopathie d'Achille) ; course, sauts, danse, armée.",
      "<b>Facteurs de risque prouvés</b> : hausse brutale de la charge (<b>levier n°1 du kiné</b>), sexe féminin, antécédent de MTSS (risque × 3,7), IMC élevé, chute naviculaire augmentée, peu d'expérience en course. Discutés : hyperpronation, terrain dur, chaussures.",
      "<b>Continuum</b> (Warden 2014) : os qui s'adapte → réaction de stress (MTSS) → <b>fracture de fatigue</b> si la surcharge continue.",
      "<b>Anamnèse en 5 questions</b> : hausse récente de la charge ? diffuse ou point précis ? douleur la nuit ou au repos ? étau, fourmillements, pied froid ? antécédents, règles, poids (RED-S) ?",
      "<b>4 tests prioritaires</b> : palpation (≥ 5 cm), sauts unipodaux (possibles = MTSS), heel raise unipodal comparé au côté sain, recherche des drapeaux rouges. Suivi : <b>MTSS score</b> (0-10). Si besoin : navicular drop, WBLT, isocinétisme, analyse de course.",
      "<b>Fracture de fatigue ?</b> Point précis (moins de 5 cm), douleur nocturne ou au repos, saut unipodal impossible → arrêt des impacts, médecin, IRM. <b>Pas d'imagerie</b> dans le MTSS typique (diagnostic clinique fiable, κ = 0,89 ; 43 % des coureurs sans douleur ont des signes à l'IRM).",
      "<b>Traitement</b> : gérer la charge = <b>80 %</b> du traitement ; repos RELATIF 4 à 6 semaines (stop vitesse, intervalles, sauts), douleur ≤ 2/10 ; entraînement croisé (vélo, natation, course en piscine) ; renforcement mollet (soléaire), pied et voûte, tibial postérieur, hanche, tronc.",
      "<b>Progression</b> : volume + 10 % maximum par semaine (20-30 % si moins de 20 km/semaine) ; ordre volume → intervalles → vitesse → dénivelé ; jamais volume et intensité la même semaine.",
      "<b>Technique de course</b> : cadence > 170 pas/min (+ 5 pas/min si environ 160), courir « sans bruit », attaque médio- ou avant-pied, chaussures plus légères, toujours progressivement. Changer la technique sans baisser la charge peut créer d'autres douleurs.",
      "<b>Retour au sport sur critères, pas sur délais</b> : 5 portes (décharge relative → marche rapide 30-45 min → sauts unipodaux indolores → 30 min de course, J+1 compris → sport) ; critère n°1 = <b>réponse à 24 h</b> ; LSI ≥ 90 % ; douleur qui revient = étape précédente.",
      "<b>Pronostic</b> : bon mais lent, environ 10 semaines de guérison médiane, 15 à 18 semaines avant une course intense indolore.",
      "<b>Éducation</b> : métaphore du récipient (charge) et du robinet (réparation : sommeil, alimentation) ; la plupart des blessures suivent un changement (chaussures, terrain, volume, technique, vitesse, dénivelé, exercices).",
      "<b>Pièges</b> : ne pas faire la palpation en premier ; penser à la phlébite et au syndrome des loges ; « repos relatif » ne veut pas dire arrêt ; ne pas tout renforcer globalement : tester et renforcer le maillon faible."
    ],
    pro: [
      { id: "def", titre: "1. Définition, mécanisme, épidémiologie, facteurs de risque", src: ["sp_mtssp", "sp_mtssf", "sport1"], html: `
<p><b>MTSS</b> (medial tibial stress syndrome) = <b>syndrome de stress tibial médial</b>. On dit encore « périostite tibiale », mais ce terme suppose une inflammation du périoste, ce que les études n'ont pas confirmé : le problème n'est pas seulement le périoste. C'est une <b>réaction de stress de l'OS</b> liée à une surcharge répétée, avec des microlésions osseuses non réparées.</p>
<p><b>Définition clinique</b> : douleur à l'effort, diffuse, sur le <b>bord postéro-médial du tibia</b>, au <b>tiers moyen et distal</b>, reconnue à la palpation sur <b>au moins 5 cm</b> (chiffre clé pour la distinguer d'une fracture de fatigue).</p>
<p><b>Mécanisme principal : la charge dépasse la capacité de l'os.</b> À chaque impact, l'os subit des microlésions qu'il répare par le remodelage osseux. Si la charge augmente trop vite (ex. un débutant qui double son kilométrage), les microlésions s'accumulent plus vite qu'elles ne sont réparées : réaction de stress osseux, puis douleur.</p>
${T([["Os qui s'adapte", "Charge supportable, remodelage efficace"], ["Réaction de stress = MTSS", "Microlésions accumulées, douleur d'effort diffuse"], ["Fracture de fatigue", "Si la surcharge persiste (même continuum, Warden 2014)"]], ["Étape du continuum", "Ce qui se passe"])}
<p><b>Hypothèse discutée</b> : la traction des muscles <b>tibial postérieur, soléaire et long fléchisseur des orteils</b> sur leur insertion tibiale. Plus ancienne, moins soutenue aujourd'hui.</p>
<p><b>Épidémiologie</b> : 2e blessure la plus fréquente du coureur (9,4 % des blessures, derrière la tendinopathie d'Achille ; Kakouris 2021) ; <b>13,6 à 20 % des coureurs</b> (Lopes 2012) ; <b>jusqu'à 35 % des recrues militaires</b> (Yates 2004). Sports à impacts répétés : course, sauts, danse, milieu militaire.</p>
${T([["Hausse brutale de la charge (volume, intensité, fréquence)", "Déclencheur le plus fréquent en clinique : levier n°1 du kiné"], ["Sexe féminin", "Prouvé (méta-analyses de Newman 2013 et Reinking 2017)"], ["Antécédent de MTSS", "Risque multiplié par environ 3,7"], ["IMC élevé", "Prouvé"], ["Chute naviculaire augmentée", "Prouvé (navicular drop)"], ["Peu d'expérience en course", "Prouvé"], ["Hyperpronation, terrain dur, chaussures", "Souvent cités, preuves faibles (« discutés »)"]], ["Facteur de risque", "Niveau de preuve selon la présentation"])}
<p class="small">Cours 1 (24/09/2026) : la périostite fait partie des pathologies annoncées pour les MSP sport.</p>` },
      { id: "grav", titre: "2. Gravité, imagerie, évolution et pronostic", src: ["sp_mtssp", "sp_mtssf"], html: `
<p><b>Le diagnostic est CLINIQUE</b> : anamnèse + palpation suffisent, avec une concordance presque parfaite entre examinateurs (κ = 0,89 ; Winters 2018). <b>Pas d'imagerie dans le cas typique.</b></p>
<p><b>IRM seulement en cas de doute</b> (surtout si on suspecte une fracture de fatigue) : c'est l'examen de référence. La radio est souvent normale au tout début d'une fracture de fatigue. Classification IRM de <b>Fredericson (1995)</b> :</p>
${T([["0", "Normal"], ["1", "Œdème périosté"], ["2", "+ œdème de la moelle (en T2)"], ["3", "+ œdème de la moelle (en T1 et T2)"], ["4a", "Corticale atteinte"], ["4b", "Fracture"]], ["Grade", "Image"])}
<p class="small">Les grades 4a et 4b viennent de la version modifiée de Kijowski (2012).</p>
<p><b>Attention</b> : 43 % des coureurs SANS douleur ont des signes de stress osseux à l'IRM (Bergman 2004) → une image ne suffit jamais : toujours la confronter à la clinique. L'œdème IRM disparaît souvent APRÈS les symptômes : la décision de reprise reste clinique.</p>
<p><b>Évolution</b> : bon pronostic, mais lent. Guérison médiane d'environ <b>10 semaines</b> (la blessure du coureur la plus longue à guérir, Mulvad 2018) ; <b>15 à 18 semaines</b> avant une course intense sans douleur (Moen 2012) ; récupération complète en 3 à 4 mois dans l'étude de Moen.</p>
<p><b>Ce qui freine la guérison</b> : surtout la reprise trop rapide des impacts ; aussi un antécédent de MTSS, un IMC élevé, un mauvais sommeil ou un déficit énergétique (<b>RED-S</b> : relative energy deficiency in sport, déficit énergétique relatif dans le sport), un calendrier sportif chargé et le manque d'adhésion du patient.</p>
${W("Ne cloisonne pas trop vite : un MTSS sévère à l'IRM et une fracture débutante font partie du même continuum (Warden 2014). Une fracture peut aussi donner une zone douloureuse jusqu'à 10 cm (Milgrom 2021) : dans le doute, médecin.")}` },
      { id: "anam", titre: "3. Anamnèse : patient type et questions clés", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn", "sp_l2311"], html: `
<p><b>Le patient type, reconnu dès l'anamnèse</b> :</p>
${T([["QUI ?", "Coureur(se) débutant ou en reprise, ou sport à impacts ; plus souvent une femme ; souvent un antécédent de MTSS."], ["POURQUOI MAINTENANT ?", "Hausse récente et brutale du volume, de l'intensité ou de la fréquence (ex. prépare un semi-marathon, a doublé ses kilomètres, passé de 2 à 4 séances par semaine) ; parfois changement de chaussures ou de terrain."], ["OÙ ET QUAND ?", "Douleur DIFFUSE (≥ 5 cm), bord postéro-médial du tibia, tiers moyen et distal ; à l'effort, peut persister après."], ["ALERTE", "Point douloureux précis (moins de 5 cm), douleur au repos ou la nuit → penser fracture de fatigue → réorientation médicale."]])}
<p><b>Les 5 questions clés</b> :</p>
${T([["Hausse récente de la charge ?", "Le déclencheur : sport, depuis quand, volume habituel, puis augmentation de volume, d'intensité, de fréquence ?"], ["Où ? Diffuse ou point précis ?", "MTSS ou fracture"], ["Douleur la nuit ou au repos ?", "Fracture de fatigue"], ["Étau, fourmillements, pied froid ?", "Syndrome des loges, atteinte vasculaire ou nerveuse"], ["Antécédents, règles, poids ?", "Récidive, RED-S (déficit énergétique)"]], ["Question", "Ce qu'elle oriente"])}
<p><b>Autres points</b> : EVA et évolution de la douleur pendant et après l'effort ; examens déjà faits (théoriquement aucun) ; traitements ; sommeil, alimentation, hydratation ; objectifs et calendrier sportif.</p>
<p><b>Poids</b> (notes du cours) : la <b>perte</b> de poids n'est pas forcément à rechercher, sauf dénutrition (perte de qualité osseuse, moindre résistance aux contraintes) ; la <b>prise</b> de poids est plus intéressante (plus de contraintes sur l'os).</p>
<p><b>Questionnaire de Hooper</b> (notes du cours) : risque de surcharge ; sommeil, état psychologique, courbatures, douleur, chacun noté sur 7 ; à partir de 21/28, c'est dangereux (surcharge, risque de blessure élevé).</p>
<p><b>Exemple (Lise, 2023)</b> : athlète (sprint, musculation, fond) qui a mal depuis 2-3 mois, progressivement, pendant la course ; il a changé d'entraîneur, les entraînements sont plus durs, il est fatigué jusqu'au lendemain et continue malgré la douleur qui empire : « concept biomécanique, on est dans une surcharge ».</p>` },
      { id: "bilans", titre: "4. Bilans : lesquels, comment, dans quel ordre", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn", "sp_l2311"], html: `
<p><b>4 tests prioritaires</b> (présentation) : palpation, saut unipodal, heel raise unipodal, drapeaux rouges. <b>Si besoin</b> : navicular drop, flexion dorsale (WBLT), isocinétisme, analyse de course, MTSS score pour le suivi.</p>
${T([
["Constat d'attitude", "Arrive en marchant, souvent motivé (Lise).", "Inspection : pas de rougeur ni d'œdème majeur (la norme) ; parfois un léger œdème en godet."],
["Douleur", "Localisation précise, irradiation, ce qui soulage ou aggrave, évolution, intensité, nuit. Typiquement : douleur au début de l'effort, qui diminue après l'échauffement et revient après le sport ; mécanique, calmée par le repos.", "Indispensable ; une douleur nocturne ou focale = drapeau rouge."],
["Palpation du bord postéro-médial", "Mesurer l'étendue de la zone qui reproduit la douleur connue (≥ 5 cm = MTSS). Muscles (tibial antérieur, postérieur) : toniques mais en principe non douloureux.", "Test n°1, mais pas en premier (on recrée la douleur d'emblée, Lise)."],
["Sauts unipodaux sur place", "Côté sain puis atteint ; noter l'EVA et le nombre de sauts (Lise : sa douleur au bout de 15 sauts) ; observer l'axe du genou.", "Possible = MTSS ; impossible = fracture ? Mesure la tolérance à l'impact, ce n'est pas un test diagnostique."],
["Heel raise unipodal", "Au métronome (reproductible), jusqu'à la fatigue ; comparer au côté sain.", "Cible du traitement (endurance du mollet) ; ex. 14 contre 26 répétitions."],
["Musculaire au dynamomètre", "Triceps sural, tibial antérieur, muscles intrinsèques du pied ; répéter les mesures pour tester aussi l'endurance ; tibial antérieur et postérieur en endurance avec un kettlebell (Lise).", "Être précis : tester et renforcer le maillon faible, pas « tout renforcer »."],
["Extensibilité", "Tibial postérieur (un peu douloureux chez le patient de Lise), chaîne postérieure, quadriceps, adducteurs pour une idée globale.", "Utile."],
["WBLT, navicular drop", "Flexion dorsale en charge ; affaissement de l'arche.", "Si besoin, et en réévaluation."],
["Analyse de la course (vidéo)", "Cadence, attaque du pied, overstriding (pied posé trop loin devant), bassin.", "Pour la technique de course et la reprise."],
["MTSS score", "Questionnaire de suivi sur 10.", "Suivi d'une séance à l'autre."]
], ["Bilan", "Comment / quoi chercher", "Intérêt"])}
<p><b>Peu utiles</b> dans le cas de Lise (jeune athlète, surcharge) : bilan morpho-statique, cutané-trophique et articulaire ; contraction isométrique « pas forcément utile ici (plutôt pour une tendinopathie) ».</p>
<p><b>Isocinétisme</b> : plus objectif que le dynamomètre, cité « si besoin ».</p>` },
      { id: "diff", titre: "5. Diagnostic différentiel, drapeaux rouges et décision (3 scénarios)", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn"], html: `
${T([["MTSS", "Douleur diffuse ≥ 5 cm, à l'effort, saut unipodal possible"], ["Fracture de fatigue", "Point précis, douleur au repos et la nuit, saut unipodal impossible"], ["Syndrome des loges (chronique d'effort)", "Crampe ou tension à seuil fixe, cède à l'arrêt en 10-15 min"], ["Artère poplitée piégée", "Pouls diminués ou abolis en flexion plantaire forcée"], ["Tendinopathie, atteinte nerveuse", "Douleur du tendon ou brûlure ; l'os est indolore"], ["Phlébite", "À évoquer (notes du cours)"]], ["Pathologie", "Ce qui oriente"])}
<p><b>32 % des MTSS ont une autre atteinte associée</b> (Winters 2018) : par exemple MTSS + syndrome des loges ou tendinopathie.</p>
<p><b>Drapeaux rouges → médecin</b> : douleur nocturne ou focale ; marche impossible ; signes neurologiques ou vasculaires ; fièvre ou perte de poids.</p>
${T([["A. MTSS", "Diffuse, saut possible, pas de drapeau rouge", "On traite tout de suite, sans imagerie : éducation, gestion de la charge d'impact, renforcement du complexe suro-achilléo-plantaire."], ["B. Fracture ?", "Focale, nocturne, saut impossible", "Arrêt STRICT des impacts, décharge partielle si la marche est douloureuse, orientation médicale pour IRM."], ["C. Autre", "Crampe, fourmillements, tendon", "Traiter ou réorienter selon le diagnostic différentiel."]], ["Scénario", "Éléments", "Conduite"])}` },
      { id: "obj", titre: "6. Diagnostic kiné et objectifs (court, moyen, long terme)", src: ["sp_mtssp", "sp_mtssf", "sp_l2311"], html: `
<p><b>Diagnostic kiné type</b> : MTSS (scénario A) sur surcharge (hausse brutale de la charge), avec déficit d'endurance du triceps sural (heel raise), ± affaissement de l'arche, ± technique de course à risque ; pas de drapeau rouge.</p>
<p><b>Les 4 objectifs de la présentation</b> : 1) moduler la douleur (quantifier le stress mécanique avec l'EVA) ; 2) sécuriser la reprise (réintroduire l'impact sans risque, prévenir les récidives) ; 3) corriger les déficits (contrôle moteur, proprioception, mobilité articulaire, stabilité de hanche) ; 4) renforcer (absorption des chocs, répartition des contraintes sur le tibia).</p>
${T([["Court terme", "Diminuer la douleur : vie quotidienne indolore, douleur à l'effort ≤ 2/10 ; éduquer (charge, récipient et robinet) ; maintenir la condition physique (entraînement croisé) ; commencer le renforcement du mollet et du pied."], ["Moyen terme", "Améliorer l'endurance du triceps sural (heel raise symétrique), la force du pied et de la hanche ; tolérer la marche rapide 30-45 min, puis les sauts unipodaux ; reprendre la course progressivement (alternance marche / course)."], ["Long terme", "Retour au sport au niveau antérieur sur critères (30 min de course indolore J+1 compris, LSI ≥ 90 %, entraînement complet toléré, pas d'appréhension) ; prévenir la récidive (charge progressive, renforcement continué, patient autonome)."]], ["Terme", "Objectifs"])}` },
      { id: "ttt", titre: "7. Plan de traitement : charge, renforcement, technique", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn", "sp_l2311"], html: `
<p><b>Repos RELATIF</b> (Johnson et Stephen) : stop temporaire de la vitesse, des intervalles et des sauts, souvent <b>4 à 6 semaines</b> ; douleur maximale tolérée <b>≤ 2/10</b>. Notes du cours : c'est relatif à la douleur ; la plupart du temps on <b>diminue la charge sans arrêter</b> l'entraînement (ex. séances d'intervalles pour revenir progressivement). <b>Entraînement croisé</b> : vélo, natation, course en piscine (moins de stress sur le tibia, condition physique maintenue). Un exercice fréquent entretient un état anti-inflammatoire général.</p>
<p><b>Dosage : ni trop, ni trop peu</b> (Winters 2019) : stress insuffisant = déconditionnement ; stress excessif = douleur, œdème ; entre les deux, zone d'adaptation (les activités en charge favorisent le remodelage osseux). « Une bonne quantification du stress mécanique représente <b>80 %</b> du traitement des blessures chez le coureur » (Blaise et Dubois 2019). Ordre de progression : <b>volume quotidien → intervalles → vitesse → dénivelé positif</b>.</p>
<p><b>Si la douleur persiste</b> : volume + 10 % maximum par semaine (jusqu'à 20-30 % si moins de 20 km/semaine ou reprise à moins de 40 % du volume habituel, Damsted 2018) ; mise en charge graduelle du tibia avec des exercices de flexion plantaire ; application de course pour suivre le volume ; patient autonome après quelques séances (suivi par le MTSS score).</p>
<p><b>Progression en 6 étapes</b> (tolérance à la charge) :</p>
${T([["1", "Renforcement du triceps sural, du soléaire et du pied SANS charge"], ["2", "Idem AVEC charge"], ["3", "Impacts : rebonds, sauts bipodaux → unipodaux"], ["4", "Course + marche sur terrain plat (métronome)"], ["5", "Durée, distance, puis vitesse"], ["6", "Accélérations, appuis, côtes, fractionné, sport"]], ["Étape", "Contenu"])}
<p>À chaque séance : douleur pendant, après et le lendemain ; si elle augmente → étape précédente.</p>
<p><b>Exercices concrets</b> :</p>
${UL(["<b>Montées sur pointe</b> (heel raise) bipodales puis unipodales, genou tendu (gastrocnémiens) et fléchi (soléaire), au métronome ; progression sans charge → avec charge.",
"<b>Pied et voûte plantaire</b> (Lise, peu de matériel) : ramener un essuie sous le pied avec les orteils ; marcher en supination ; marcher sur la pointe des pieds ; fentes sur la pointe des pieds.",
"<b>Tibial postérieur</b>, <b>hanche et tronc</b> (stabilité) : selon le bilan, le maillon faible d'abord.",
"<b>« Clapping foot »</b> (notes) : remettre du rythme sans charge, garder l'impact avec le sol et le contrôle neuromusculaire même en phase très irritable.",
"<b>Piéger le cerveau</b> (notes) : si le patient court avec un mauvais schéma douloureux, le faire courir en arrière ou ajouter une double tâche : le cerveau se concentre sur autre chose et la douleur diminue."])}
<p><b>Technique de course plus protectrice</b> : cadence <b>&gt; 170 pas/min</b> (+ 5 pas/min si environ 160, à vitesse égale) ; <b>courir sans bruit</b> ; chaussures plus simples et plus légères (indice minimaliste plus élevé) ; attaque médio- ou avant-pied plutôt qu'une attaque talon marquée ; changements <b>progressifs</b>. Muscles intrinsèques du pied : piste intéressante, preuves limitées.</p>
${W("Notes du cours : si on modifie la technique de course et que la charge reste la même, d'autres douleurs peuvent apparaître ; la technique n'est pas forcément la cause. Les seules variables à changer directement chez un coureur : la cadence et courir « avec moins de bruit » ; si les symptômes diminuent, on continue.")}
<p><b>Lise (athlète)</b> : éducation (en parler à son coach : séances plus courtes, moins de répétitions, moins de séances : 4 → 3 par semaine pendant 2 semaines, idéalement 2 ; arrêter le sport à l'école), remise en charge progressive, renforcement (« tout va l'aider »).</p>` },
      { id: "rts", titre: "8. Retour au sport : 5 portes, critères, tests", src: ["sp_mtssp", "sp_mtssf"], html: `
<p><b>Sur critères, pas sur délais.</b> Chaque phase est une porte franchie seulement si les critères sont validés ; si la douleur revient, on redescend. Logique osseuse (Warden 2014) : séances courtes, répétées et espacées → course <b>un jour sur deux</b> au début.</p>
${T([["1. Décharge relative", "Réduire course et sauts, cross-training sans impact, renfo mollet, pied, tibial postérieur, hanche, tronc", "Pas de douleur au repos ni au quotidien"], ["2. Tolérance à la marche", "Marche progressive jusqu'à 30-45 min, puis marche rapide, escaliers, pentes ; sauts légers bipodaux → alternés → unipodaux", "30-45 min de marche rapide indolore"], ["3. Test d'impact", "Sauts unipodaux sur place", "Sauts indolores → course autorisée (critère le plus utilisé)"], ["4. Course", "Alternance marche / course jusqu'à 25-30 min continues en environ 6 semaines ; 1 jour sur 2 ; + 1 palier après 2 séances sans symptômes ; ordre volume → fréquence → intensité → terrain (côtes et descentes en dernier) ; jamais volume et intensité la même semaine", "30 min de course indolore, J+1 compris"], ["5. Sport", "Gammes, accélérations, changements de direction, sauts du sport → collectif partiel → complet → match", "Entraînement complet toléré → RTS"]], ["Phase", "Contenu", "Porte (critère pour passer)"])}
${T([["1 → 2 (marche)", "Pas de douleur au repos ni la nuit", "—", "Vie quotidienne indolore"], ["2 → 3 (impact)", "Palpation peu douloureuse", "Heel raise unipodal indolore", "30-45 min de marche rapide"], ["3 → 4 (course)", "Pas de réaction le lendemain", "Force du mollet ≈ côté sain", "Sauts unipodaux indolores"], ["4 → 5 (sport)", "Pas de douleur après la course", "LSI ≥ 90 %", "30 min de course, J+1 compris"], ["RTS final", "Asymptomatique en charge complète", "LSI ≥ 90 % partout", "Entraînement complet toléré"]], ["Transition", "Clinique", "Physique", "Fonctionnel"])}
<p><b>LSI</b> (limb symmetry index, indice de symétrie) = côté atteint ÷ côté sain × 100. <b>Critère clinique n°1</b> : la réponse à la charge à 24 h (pas de douleur accrue le lendemain matin). Douleur nocturne → fracture de stress ? → médecin, IRM.</p>
<p><b>Tests selon le sport</b> : course = vidéo de la foulée (cadence, overstriding, bassin ; cadence + 5-10 % = moins de charge tibiale) ; sports de saut = CMJ, drop jump, sauts horizontaux (LSI ≥ 90 %) ; sports pivots = tests d'agilité, sprints répétés.</p>
<p><b>Décider le retour</b> (4 familles de critères) : clinique (pas de douleur au quotidien, marche prolongée indolore, rien pendant, après, le lendemain) ; musculaire (force : flexion plantaire unipodale en charge ; endurance : pointes de pied répétées en unipodal) ; fonctionnel (sauts unipodaux, pliométrie et impacts répétés indolores, course progressive indolore) ; psychologique (pas d'appréhension, comprend la progression et la gestion de la charge).</p>
<p><b>Limites des tests</b> : aucun test validé spécifiquement pour le retour au sport du MTSS (seuils issus du LCA ou de consensus d'experts) ; le LSI peut tromper si le côté sain s'est aussi affaibli ; salle ≠ terrain : suivi à J+1.</p>
<p><b>Confiance du sportif</b> : évaluer la confiance à courir sans douleur, la peur de la récidive, l'appréhension des séances intensives, la perception de son niveau, la motivation. Rôle du kiné : expliquer, fixer des objectifs progressifs, valoriser les progrès, patient acteur. Attention aux deux extrêmes : le <b>trop confiant</b> (reprend trop vite, récidive) et le <b>trop craintif</b> (se freine).</p>
<p><b>Limites résiduelles possibles</b> : déficit de force ou d'endurance du triceps sural, appréhension, tolérance limitée à haute intensité.</p>` },
      { id: "edu", titre: "9. Éducation, autonomie et prévention des récidives", src: ["sp_mtssp", "sp_mtssf"], html: `
<p><b>Métaphore du récipient et du robinet</b> : la charge (entraînement, impacts) remplit le récipient, la réparation (sommeil, alimentation) le vide. Charge > capacité : le MTSS survient, revient ou s'aggrave. On <b>réduit le robinet</b> (activité irritante) et on <b>ouvre la réparation</b> (bon sommeil, bonne alimentation). Processus réversible : le patient agit sur les deux leviers.</p>
<p><b>La plupart des blessures suivent un changement</b> : chaussures, terrain, volume, technique, vitesse, dénivelé, exercices.</p>
<p><b>Autonomie</b> : après quelques séances, le patient poursuit seul ; le kiné suit et ajuste (MTSS score, application de course).</p>
<p><b>Prévenir la récidive</b> : charge progressive (volume, intensité, fréquence) ; continuer le renforcement même après le retour ; vérifier les chaussures ; adapter le terrain ; récupération entre les séances ; hygiène de vie (hydratation, sommeil).</p>
<p><b>À retenir</b> : 1) diagnostic clinique (palpation ≥ 5 cm + saut possible = MTSS, sans imagerie ; point précis ou nuit = fracture ?, médecin) ; 2) doser la charge, ni trop ni trop peu (80 % du traitement) ; 3) des critères, pas des délais ; 4) réponse à J+1 ; 5) prévenir la récidive, patient acteur.</p>` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(mtss);
  mtss.qcm.push(
    q("m01", "def", "Le terme actuel pour la « périostite tibiale » est :", ["Syndrome de stress tibial médial (MTSS)"], ["Syndrome des loges antérieur", "Tendinopathie du tibial antérieur", "Ostéochondrose tibiale"], "sp_mtssp", "La présentation explique que « périostite » suppose une inflammation du périoste, non confirmée : on parle de MTSS."),
    q("m02", "def", "Le MTSS est avant tout :", ["Une réaction de stress OSSEUX liée à une surcharge répétée"], ["Une inflammation isolée du périoste", "Une rupture musculaire du soléaire", "Une compression nerveuse"], "sp_mtssf", "Fiche pratique : réaction de stress osseux par surcharge répétée (microlésions non réparées), et non une simple périostite."),
    q("m03", "def", "Localisation typique de la douleur du MTSS :", ["Bord postéro-médial du tibia, tiers moyen et distal"], ["Crête tibiale antérieure, tiers proximal", "Face latérale de la jambe, sur la fibula", "Tubérosité tibiale antérieure"], "sp_mtssf", "Définition du cours : douleur d'effort diffuse sur le bord postéro-médial du tibia, tiers moyen et distal."),
    q("m04", "def", "Étendue de la douleur à la palpation qui signe un MTSS :", ["5 cm ou plus"], ["Moins de 1 cm", "Exactement 2 cm", "Toute la jambe du genou à la cheville obligatoirement"], "sp_mtssp", "Chiffre clé : douleur diffuse sur au moins 5 cm ; un point précis de moins de 5 cm fait penser à une fracture."),
    q("m05", "def", "Fréquence du MTSS chez les coureurs selon la fiche :", ["13,6 à 20 %"], ["1 à 2 %", "50 à 60 %", "Moins de 0,5 %"], "sp_mtssf", "Fiche pratique : 13,6 à 20 % des coureurs, jusqu'à 35 % des recrues militaires."),
    q("m06", "def", "Population où le MTSS peut atteindre 35 % :", ["Les recrues militaires"], ["Les nageurs", "Les cyclistes", "Les personnes âgées sédentaires"], "sp_mtssp", "Yates 2004 : jusqu'à 35 % des recrues militaires."),
    q("m07", "def", "Rang du MTSS parmi les blessures du coureur (Kakouris 2021) :", ["2e, derrière la tendinopathie d'Achille"], ["1re de toutes", "10e", "Il n'est jamais cité chez le coureur"], "sp_mtssp", "9,4 % des blessures, juste derrière la tendinopathie d'Achille."),
    q("m08", "def", "Facteur de risque n°1 et principal levier du kiné :", ["La hausse brutale de la charge d'entraînement"], ["La couleur des chaussures", "L'âge de plus de 60 ans", "La pratique de la natation"], "sp_mtssf", "La hausse brutale de volume, d'intensité ou de fréquence est le déclencheur le plus fréquent et le levier n°1."),
    q("m09", "def", "Facteurs de risque PROUVÉS du MTSS (plusieurs réponses) :", ["Sexe féminin", "Antécédent de MTSS", "IMC élevé", "Chute naviculaire augmentée"], ["Terrain dur (prouvé)", "Hyperpronation (prouvée)"], "sp_mtssp", "Méta-analyses de Newman et Reinking : sexe féminin, antécédent, IMC élevé, chute naviculaire, peu d'expérience. L'hyperpronation, le terrain et les chaussures sont seulement discutés."),
    q("m10", "def", "Un antécédent de MTSS multiplie le risque par environ :", ["3,7"], ["1,1", "10", "50"], "sp_mtssf", "Fiche pratique : antécédent de MTSS (× 3,7)."),
    q("m11", "def", "Le continuum de la blessure osseuse de stress (Warden 2014) :", ["Os qui s'adapte → réaction de stress (MTSS) → fracture de fatigue"], ["Fracture de fatigue → MTSS → guérison spontanée", "Tendinopathie → MTSS → syndrome des loges", "Contusion → hématome → MTSS"], "sp_mtssp", "Si la surcharge persiste, le MTSS peut évoluer vers la fracture de fatigue."),
    q("m12", "def", "Muscles impliqués dans l'hypothèse ancienne de la « traction » :", ["Tibial postérieur, soléaire, long fléchisseur des orteils"], ["Quadriceps, sartorius, gracile", "Fibulaires seulement", "Tibial antérieur et extenseurs des orteils seulement"], "sp_mtssp", "Hypothèse plus ancienne, moins soutenue aujourd'hui."),
    q("m13", "grav", "Imagerie dans un MTSS typique :", ["Aucune : le diagnostic est clinique"], ["IRM systématique", "Scanner systématique", "Radiographie obligatoire avant toute kiné"], "sp_mtssf", "Diagnostic clinique fiable (κ = 0,89) ; IRM seulement si doute de fracture."),
    q("m14", "grav", "Fiabilité du diagnostic clinique du MTSS (Winters 2018) :", ["κ = 0,89 (presque parfaite)"], ["κ = 0,10 (nulle)", "κ = 0,40 (faible)", "Elle n'a jamais été étudiée"], "sp_mtssp", "Anamnèse + palpation : concordance presque parfaite entre examinateurs."),
    q("m15", "grav", "Proportion de coureurs SANS douleur qui ont des signes de stress osseux à l'IRM :", ["43 %"], ["0 %", "5 %", "95 %"], "sp_mtssp", "Bergman 2004 : d'où la règle de toujours confronter l'image à la clinique."),
    q("m16", "grav", "Classification IRM citée pour le stress tibial :", ["Fredericson (1995), modifiée par Kijowski pour 4a / 4b"], ["Kellgren-Lawrence", "Munich", "Garden"], "sp_mtssp", "Grades 0 à 4b, du normal à la fracture."),
    q("m17", "grav", "Fredericson grade 1 :", ["Œdème périosté"], ["Fracture", "Corticale atteinte", "IRM normale"], "sp_mtssp", "0 normal, 1 œdème périosté, 2 et 3 œdème de la moelle, 4a corticale, 4b fracture."),
    q("m18", "grav", "Fredericson grade 4b :", ["Fracture"], ["Œdème périosté isolé", "Œdème de la moelle en T2 seulement", "IRM normale"], "sp_mtssp", "Le grade 4b correspond au trait de fracture."),
    q("m19", "grav", "Guérison médiane d'un MTSS (Mulvad 2018) :", ["Environ 10 semaines"], ["3 jours", "1 an", "2 semaines"], "sp_mtssf", "Bon pronostic mais lent : la blessure du coureur la plus longue à guérir dans cette étude."),
    q("m20", "grav", "Délai avant une course intense sans douleur (Moen 2012) :", ["15 à 18 semaines"], ["1 semaine", "6 mois minimum obligatoire", "2 ans"], "sp_mtssf", "Fiche pratique : 15-18 semaines avant la course intense sans douleur."),
    q("m21", "grav", "Ce qui ralentit la guérison (plusieurs réponses) :", ["Reprise trop rapide des impacts", "Antécédent de MTSS", "Mauvais sommeil ou déficit énergétique (RED-S)"], ["Un entraînement croisé à vélo"], "sp_mtssp", "Freins cités : reprise trop rapide, antécédent, IMC élevé, sommeil / déficit énergétique, calendrier sportif, adhésion."),
    q("m22", "grav", "Pourquoi la décision de reprise reste-t-elle clinique plutôt qu'IRM ?", ["L'œdème à l'IRM disparaît souvent après les symptômes"], ["L'IRM est interdite chez le sportif", "L'IRM montre toujours une fracture", "Le kiné ne peut pas lire une IRM"], "sp_mtssp", "Diapo 27 : décision clinique, l'œdème IRM disparaît souvent après les symptômes."),
    q("m23", "anam", "Les 5 questions clés de l'anamnèse (plusieurs réponses) :", ["Hausse récente de la charge ?", "Douleur la nuit ou au repos ?", "Étau, fourmillements, pied froid ?", "Antécédents, règles, poids ?"], ["Groupe sanguin ?"], "sp_mtssf", "La 5e : douleur diffuse ou point précis ? Chacune oriente : déclencheur, fracture, loges / vaisseaux / nerfs, récidive / RED-S."),
    q("m24", "anam", "« Sensation d'étau, fourmillements, pied froid ? » sert à écarter :", ["Un syndrome des loges, une atteinte vasculaire ou nerveuse"], ["Une tendinopathie d'Achille", "Une entorse de cheville", "Une lombalgie"], "sp_mtssp", "Ces questions orientent vers les loges, les vaisseaux et les nerfs."),
    q("m25", "anam", "Questionner les règles et le poids sert à repérer :", ["Un déficit énergétique (RED-S) et le risque de récidive"], ["Une grossesse uniquement", "Une tendinopathie", "Rien d'utile"], "sp_mtssf", "Antécédents, règles, perte de poids : récidive, RED-S (Mountjoy 2023)."),
    q("m26", "anam", "Selon les notes du cours, quelle variation de poids est la plus intéressante à rechercher ?", ["La prise de poids (plus de contraintes sur l'os)"], ["La perte de poids dans tous les cas", "Aucune", "Le poids n'a aucun lien avec l'os"], "sp_mtssn", "La perte de poids n'est à chercher qu'en cas de dénutrition (qualité osseuse) ; la prise de poids augmente les contraintes."),
    q("m27", "anam", "Questionnaire de Hooper : items évalués (plusieurs réponses) :", ["Sommeil", "État psychologique", "Courbatures", "Douleur"], ["Fréquence cardiaque de repos"], "sp_mtssn", "4 items notés chacun sur 7 (total 28)."),
    q("m28", "anam", "Hooper : seuil jugé dangereux (notes du cours) :", ["À partir de 21 sur 28"], ["À partir de 5 sur 28", "En dessous de 10 sur 28", "Exactement 28 sur 28 seulement"], "sp_mtssn", "À partir de 21/28 : surcharge, risque de blessure élevé."),
    q("m29", "anam", "Le patient type d'un MTSS :", ["Coureur débutant ou en reprise, plus souvent une femme, après une hausse brutale de charge"], ["Sédentaire âgé sans activité", "Nageur de haut niveau sans impact", "Patient alité après une chirurgie"], "sp_mtssp", "Diapo 6 : qui, pourquoi maintenant, où et quand, alerte fracture."),
    q("m30", "bilans", "Les 4 tests prioritaires de l'examen (plusieurs réponses) :", ["Palpation", "Saut unipodal (hop test)", "Heel raise unipodal", "Recherche des drapeaux rouges"], ["Test de Lachman"], "sp_mtssp", "Diapo 9 ; si besoin : navicular drop, WBLT, isocinétisme, analyse de course, MTSS score."),
    q("m31", "bilans", "Saut unipodal possible chez un patient avec douleur de jambe :", ["Plutôt MTSS (saut impossible = fracture ?)"], ["Fracture certaine", "Syndrome des loges certain", "Le test n'a aucun intérêt"], "sp_mtssf", "Hop test unipodal : possible = MTSS ; impossible = fracture ?"),
    q("m32", "bilans", "Le hop test (sauts unipodaux) dans le MTSS est :", ["Un test de tolérance à l'impact, pas un test diagnostique"], ["Le test diagnostique de référence", "Un test de laxité", "Un test réservé au médecin"], "sp_mtssf", "La fiche le précise entre parenthèses."),
    q("m33", "bilans", "Heel raise : 14 répétitions à gauche contre 26 à droite. On conclut :", ["Déficit d'endurance du mollet gauche, cible du traitement"], ["Fracture de fatigue gauche", "Résultat normal", "Syndrome des loges"], "sp_mtssp", "Cas de la présentation : le heel raise chiffre la faiblesse du soléaire ; cible = endurance du mollet."),
    q("m34", "bilans", "Pourquoi faire le heel raise au métronome ?", ["Pour qu'il soit reproductible"], ["Pour le rendre plus douloureux", "Pour mesurer la fréquence cardiaque", "Parce que c'est obligatoire chez l'enfant"], "sp_l2311", "Notes de Lise : faire les mouvements au métronome pour être reproductible."),
    q("m35", "bilans", "Selon Lise, pourquoi ne pas commencer par la palpation ?", ["On risque de recréer tout de suite la douleur"], ["Elle n'apporte rien", "Elle est contre-indiquée", "Elle se fait seulement sous anesthésie"], "sp_l2311", "Palper plus tard dans le bilan."),
    q("m36", "bilans", "Bilans jugés peu utiles chez le jeune athlète de Lise (plusieurs réponses) :", ["Morpho-statique", "Cutané-trophique", "Articulaire"], ["Fonctionnel (sauts, heel raise)"], "sp_l2311", "Le bilan fonctionnel est au contraire indispensable : mettre en condition réelle et reproduire la douleur."),
    q("m37", "bilans", "Dynamomètre dans le MTSS : conseil des notes du cours", ["Tester précisément TS, TA, intrinsèques et renforcer le maillon faible"], ["Tout renforcer globalement sans tester", "Ne jamais mesurer la force", "Tester seulement le quadriceps"], "sp_mtssn", "Répéter les mesures teste aussi l'endurance ; être précis sur les muscles à renforcer."),
    q("m38", "bilans", "Inspection habituelle de la jambe dans un MTSS :", ["Pas de rougeur ni d'œdème majeur (parfois léger œdème en godet)"], ["Rougeur chaude constante", "Gros hématome", "Déformation osseuse visible"], "sp_mtssp", "Notes de la diapo 9."),
    q("m39", "diff", "Point douloureux précis, douleur nocturne, saut unipodal impossible :", ["Fracture de fatigue suspectée : arrêt des impacts, médecin, IRM"], ["MTSS : on traite sans imagerie", "Syndrome des loges", "Tendinopathie"], "sp_mtssf", "Scénario B de la fiche pratique."),
    q("m40", "diff", "Syndrome des loges chronique : ce qui oriente", ["Crampe ou tension à seuil fixe qui cède à l'arrêt en 10-15 min"], ["Douleur nocturne focale", "Pouls abolis en flexion plantaire forcée", "Douleur du tendon d'Achille"], "sp_mtssp", "Tableau du diagnostic différentiel."),
    q("m41", "diff", "Artère poplitée piégée : signe qui oriente", ["Pouls diminués en flexion plantaire forcée"], ["Douleur diffuse sur 5 cm", "Crampe qui cède en 10 min", "Brûlure le long d'un tendon"], "sp_mtssf", "Diagnostic différentiel vasculaire."),
    q("m42", "diff", "Proportion de MTSS avec une autre atteinte associée (Winters 2018) :", ["32 %"], ["0 %", "90 %", "5 %"], "sp_mtssp", "Ex. MTSS + syndrome des loges ou tendinopathie."),
    q("m43", "diff", "Drapeaux rouges qui imposent l'avis du médecin (plusieurs réponses) :", ["Douleur nocturne ou focale", "Marche impossible", "Signes neurologiques ou vasculaires", "Fièvre ou perte de poids"], ["Douleur à l'effort qui cède au repos"], "sp_mtssf", "La douleur d'effort qui cède au repos est typique du MTSS."),
    q("m44", "diff", "Diagnostic différentiel ajouté dans les notes du cours :", ["La phlébite"], ["La pubalgie", "La capsulite", "L'entorse du LLI"], "sp_mtssn", "« Diagnostic différentiel : penser à la phlébite. »"),
    q("m45", "diff", "Scénario A (MTSS typique) : conduite", ["Traiter tout de suite, sans imagerie"], ["Attendre une IRM avant de commencer", "Immobiliser 6 semaines", "Adresser au chirurgien"], "sp_mtssf", "Éducation, gestion de la charge d'impact, renforcement du complexe suro-achilléo-plantaire."),
    q("m46", "obj", "Objectifs de la prise en charge selon la présentation (plusieurs réponses) :", ["Moduler la douleur", "Sécuriser la reprise", "Corriger les déficits", "Renforcer"], ["Supprimer définitivement toute course"], "sp_mtssp", "4 objectifs : douleur, reprise, déficits (contrôle moteur, proprio, mobilité, hanche), renforcement."),
    q("m47", "ttt", "Part du traitement attribuée à la gestion de la charge :", ["80 %"], ["10 %", "50 %", "100 %, rien d'autre ne compte"], "sp_mtssp", "Blaise et Dubois 2019 : une bonne quantification du stress mécanique = 80 % du traitement."),
    q("m48", "ttt", "Repos relatif dans le MTSS (plusieurs réponses) :", ["Stop temporaire de la vitesse, des intervalles et des sauts", "Souvent 4 à 6 semaines", "Douleur tolérée ≤ 2/10"], ["Arrêt total de toute activité physique"], "sp_mtssp", "Repos relatif = diminuer la charge, pas tout arrêter ; entraînement croisé."),
    q("m49", "ttt", "Activités d'entraînement croisé proposées (plusieurs réponses) :", ["Vélo", "Natation", "Course en piscine"], ["Sauts à la corde"], "sp_mtssf", "Moins de stress sur le tibia, condition physique maintenue."),
    q("m50", "ttt", "Ordre de progression de la charge chez le coureur :", ["Volume → intervalles → vitesse → dénivelé"], ["Dénivelé → vitesse → volume", "Vitesse → volume → intervalles", "Intervalles en premier"], "sp_mtssf", "Fiche pratique et diapo 18."),
    q("m51", "ttt", "Augmentation maximale habituelle du volume par semaine :", ["10 %"], ["50 %", "100 %", "1 %"], "sp_mtssf", "Jusqu'à 20-30 % si moins de 20 km/semaine (Damsted 2018)."),
    q("m52", "ttt", "Cadence de course conseillée :", ["Plus de 170 pas/min (+ 5 pas/min si environ 160)"], ["Moins de 120 pas/min", "Exactement 200 pas/min d'emblée", "La cadence n'a aucune importance"], "sp_mtssf", "À vitesse égale, augmenter la cadence diminue le stress mécanique et la force d'impact."),
    q("m53", "ttt", "Éléments d'une technique de course plus protectrice (plusieurs réponses) :", ["Courir sans bruit", "Attaque médio- ou avant-pied", "Changements progressifs"], ["Attaque talon marquée et foulée allongée"], "sp_mtssp", "Plus des chaussures plus légères et une cadence plus haute."),
    q("m54", "ttt", "Notes du cours : seules variables à changer directement chez un coureur :", ["La cadence et courir en faisant « moins de bruit »"], ["La longueur des jambes", "Le sexe et l'âge", "La marque des chaussettes"], "sp_mtssn", "Si les symptômes diminuent, on continue."),
    q("m55", "ttt", "Technique « clapping foot » :", ["Remettre du rythme sans charge en gardant l'impact avec le sol"], ["Taper dans les mains pendant la course", "Applaudir le patient pour le motiver", "Masser la voûte plantaire"], "sp_mtssn", "Intéressant même en phase très irritable (contrôle neuromusculaire)."),
    q("m56", "ttt", "« Piéger le cerveau » chez un coureur douloureux :", ["Le faire courir en arrière ou ajouter une double tâche"], ["Lui interdire de penser à sa douleur", "Augmenter fortement la vitesse", "Lui bander les yeux en sprint"], "sp_mtssn", "Le cerveau se concentre sur autre chose et la douleur diminue."),
    q("m57", "ttt", "Exercices simples de Lise pour la voûte plantaire (plusieurs réponses) :", ["Ramener un essuie avec les orteils", "Marcher en supination", "Fentes sur la pointe des pieds"], ["Course en descente rapide"], "sp_l2311", "Peu de matériel ; renforcer la voûte et le mollet."),
    q("m58", "ttt", "Progression en 6 étapes : après le renforcement sans charge puis avec charge, on introduit…", ["Les impacts : rebonds, sauts bipodaux puis unipodaux"], ["Le sprint maximal", "Les côtes et le fractionné", "Le match"], "sp_mtssp", "Puis course + marche, puis durée / distance / vitesse, puis accélérations et sport."),
    q("m59", "rts", "Le retour au sport dans le MTSS se fait :", ["Sur critères, pas sur délais"], ["Toujours à 6 semaines pile", "Dès que l'IRM est normale", "Quand le patient le décide seul"], "sp_mtssf", "Chaque phase est une porte franchie si les critères sont validés."),
    q("m60", "rts", "Porte pour autoriser la course :", ["Sauts unipodaux sur place indolores"], ["Douleur ≤ 8/10 à la marche", "IRM normale", "Avoir attendu 3 semaines"], "sp_mtssf", "C'est le critère le plus utilisé pour autoriser la course."),
    q("m61", "rts", "Porte de la phase 2 (marche) :", ["30 à 45 min de marche rapide indolore"], ["5 min de marche lente", "1 h de course", "Sauts sur une jambe"], "sp_mtssf", "Puis test d'impact."),
    q("m62", "rts", "Critère clinique n°1 du retour au sport :", ["La réponse à 24 h (pas de douleur accrue le lendemain)"], ["La douleur pendant l'échauffement", "Le poids du patient", "La couleur de la peau"], "sp_mtssf", "Douleur accrue le lendemain = retour à l'étape précédente."),
    q("m63", "rts", "Calcul du LSI :", ["Côté atteint ÷ côté sain × 100"], ["Côté sain ÷ côté atteint × 100", "Côté atteint − côté sain", "Moyenne des deux côtés"], "sp_mtssp", "Limb symmetry index ; objectif ≥ 90 %."),
    q("m64", "rts", "Règles de la reprise de la course (plusieurs réponses) :", ["Un jour sur deux au début", "+ 1 palier après 2 séances sans symptômes", "Jamais volume et intensité la même semaine"], ["Commencer par les côtes"], "sp_mtssf", "Ordre : volume → fréquence → intensité → terrain (côtes en dernier)."),
    q("m65", "rts", "Durée approximative pour atteindre 25-30 min de course continue (alternance marche / course) :", ["Environ 6 semaines"], ["2 jours", "1 an", "24 heures"], "sp_mtssp", "Diapo 26."),
    q("m66", "rts", "Limites des tests de retour au sport du MTSS (plusieurs réponses) :", ["Aucun test validé spécifiquement pour le MTSS", "Le LSI peut tromper si le côté sain s'est affaibli", "Réussir en salle ne garantit pas la tolérance sur le terrain"], ["Les tests sont tous parfaitement validés"], "sp_mtssp", "Seuils issus du LCA ou de consensus d'experts ; suivi à J+1."),
    q("m67", "rts", "Test de course sur tapis : protocole", ["2 min à 7,5 km/h puis la plus longue distance à 10 km/h tant que l'EVA reste sous 4/10"], ["6 min à vitesse maximale", "Course jusqu'à 8/10 de douleur", "10 min de marche en pente"], "sp_mtssp", "On note les mètres parcourus à 10 km/h et on compare d'une séance à l'autre."),
    q("m68", "rts", "Tests de retour pour un sport de saut (plusieurs réponses) :", ["CMJ", "Drop jump", "Sauts horizontaux avec LSI ≥ 90 %"], ["Test de Lachman"], "sp_mtssp", "Pour les sports pivots : agilité, sprints répétés."),
    q("m69", "rts", "Sportif « trop confiant » au retour :", ["Risque de reprendre trop vite et de récidiver"], ["Aucun risque", "Il faut l'arrêter définitivement", "Il progresse toujours plus vite sans risque"], "sp_mtssp", "Attention aux deux extrêmes : trop confiant et trop craintif."),
    q("m70", "edu", "Métaphore éducative du MTSS :", ["Le récipient (charge) et le robinet (réparation : sommeil, alimentation)"], ["Le thermostat et le radiateur", "La batterie et le chargeur uniquement", "Le moteur et le frein à main"], "sp_mtssf", "Réduire le robinet (activité irritante), ouvrir la réparation."),
    q("m71", "edu", "Prévention des récidives (plusieurs réponses) :", ["Charge progressive", "Continuer le renforcement après le retour", "Chaussures et surface adaptées", "Récupération, sommeil, hydratation"], ["Arrêter le renforcement dès le retour"], "sp_mtssf", "Patient acteur.")
  );
  mtss.patients.push(
    { id: "sp_p_mtss24", nom: "Coureuse de 24 ans · MTSS gauche, prépare un semi-marathon (cas de la présentation)", origine: "cours", src: "sp_mtssp", desc: "Volume + 40 % en 3 semaines ; douleur diffuse sur 7 cm ; pas de douleur la nuit ; saut unipodal possible (EVA 3/10) ; heel raise 14 contre 26.", attrs: { douleurs: [{ zone: "molletG", type: "mecanique", eva: 3 }] } },
    { id: "sp_p_mtssl", nom: "Athlète (sprint, fond) · « périostite » tibiale bilatérale (notes de Lise, 2023)", origine: "cours", src: "sp_l2311", desc: "Douleur depuis 2-3 mois en course ; nouvel entraîneur, séances plus dures, fatigue ; continue malgré la douleur.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique" }, { zone: "molletG", type: "mecanique" }], fatigue: true } },
    { id: "sp_p_mtssfx", nom: "Coureur de 35 ans · douleur tibiale focale et nocturne (cas d'entraînement)", origine: "invente", src: "sp_mtssf", desc: "Point douloureux de 2 cm au tiers distal du tibia droit, douleur la nuit, saut unipodal impossible.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique", eva: 6 }] } },
    { id: "sp_p_mtssre", nom: "Danseuse de 19 ans · MTSS récidivant, reprise (cas d'entraînement)", origine: "invente", src: "sp_mtssp", desc: "2e épisode ; règles irrégulières et perte de poids ; Hooper 22/28 ; phase de reprise à organiser.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique", eva: 2 }], fatigue: true } }
  );
  mtss.cas.push(
    CAS({ id: "sp_c_mtss24", origine: "cours", src: ["sp_mtssp", "sp_mtssf"], patient: "sp_p_mtss24", titre: "Coureuse de 24 ans qui prépare un semi-marathon (cas de la présentation MTSS)",
      fiche: "Coureuse de 24 ans, prépare un semi-marathon. Douleur à l'effort au bord médial du tibia gauche. Seules les données de la diapo 14 sont connues : les autres réponses sont indiquées « non précisé ».",
      anam: [
        ["Avez-vous changé votre entraînement récemment (volume, intensité, fréquence) ?", "Oui : volume + 40 % depuis 3 semaines (préparation du semi-marathon). C'est le déclencheur.", 1],
        ["Où est la douleur : diffuse ou sur un point précis ?", "Diffuse, le long du bord médial du tibia (palpation douloureuse sur 7 cm).", 1],
        ["Avez-vous mal la nuit ou au repos ?", "Non : pas de douleur la nuit ni au repos.", 1],
        ["Sensation d'étau, fourmillements, pied froid ?", "Non précisé dans le cas : question indispensable (loges, vaisseaux, nerfs).", 1],
        ["Antécédents de MTSS, règles, poids ?", "Non précisé dans le cas : question indispensable (récidive, RED-S).", 1],
        ["Quand la douleur apparaît-elle pendant l'effort, et après ?", "Non précisé (à l'effort) : utile pour suivre l'évolution.", 2],
        ["Sommeil, alimentation, récupération ?", "Non précisé : utile (robinet de la réparation).", 2],
        ["Objectif sportif et date de la course ?", "Le semi-marathon : utile pour la planification (calendrier = frein possible).", 2],
        ["Avez-vous eu une radio ?", "Pas utile pour décider : le diagnostic est clinique.", 3],
        ["Quelle est votre couleur préférée de chaussures ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Douleur (EVA, horaire, évolution)", "Douleur d'effort, pas de douleur nocturne ni au repos.", true],
        ["Sauts unipodaux sur place", "Possibles, EVA 3/10 : tolérance à l'impact partielle, plaide pour un MTSS.", true, ["sp_hopimpact"]],
        ["Heel raise unipodal", "14 répétitions à gauche contre 26 à droite : déficit d'endurance du mollet gauche.", true, ["sp_heelraise"]],
        ["Palpation du bord postéro-médial du tibia", "Douloureuse sur 7 cm (≥ 5 cm) : MTSS.", true, ["sp_palpmtss"]],
        ["MTSS score", "Pour quantifier et suivre (valeur non donnée dans le cas).", true, ["sp_mtssscore"]],
        ["WBLT et navicular drop", "Si besoin (non donnés) : flexion dorsale et affaissement de l'arche.", true, ["lunge", "sp_navdrop"]],
        ["IRM", "Pas indiquée : pas de drapeau rouge, tableau typique.", false],
        ["Test de Lachman", "Hors sujet (genou, LCA).", false, ["lachman"]]
      ],
      choix: [
        ["Hypothèse et décision", "Coche les propositions justes.", [
          ["Scénario A : MTSS, on traite tout de suite sans imagerie", true, "Douleur diffuse ≥ 5 cm, saut possible, pas de drapeau rouge."],
          ["Le déclencheur probable est la hausse de 40 % du volume en 3 semaines", true, "La hausse brutale de charge est le facteur n°1."],
          ["Il faut une IRM avant de commencer la kiné", false, "Diagnostic clinique fiable ; IRM seulement si doute de fracture."],
          ["Fracture de fatigue probable car le saut est un peu douloureux", false, "Le saut est POSSIBLE (3/10) : c'est le saut impossible qui fait suspecter une fracture."],
          ["La cible principale du renforcement est l'endurance du mollet gauche", true, "Heel raise 14 contre 26."]
        ], "sp_mtssp"],
        ["Objectifs", "Coche les objectifs justes.", [
          ["CT : vie quotidienne indolore, douleur à l'effort ≤ 2/10, éducation à la charge", true, "Repos relatif et éducation."],
          ["CT : maintenir la condition physique par l'entraînement croisé", true, "Vélo, natation, course en piscine."],
          ["MT : heel raise symétrique et sauts unipodaux indolores", true, "Portes vers la course."],
          ["LT : courir le semi-marathon prévu coûte que coûte à la date fixée", false, "On reprend sur critères, pas sur délais : la date peut devoir être revue."],
          ["LT : retour à la course intense sur critères et prévention de la récidive", true, "LSI ≥ 90 %, 30 min de course J+1 compris, pas d'appréhension."]
        ], "sp_mtssf"],
        ["Traitement", "Coche les éléments adaptés.", [
          ["Repos relatif : stop vitesse, intervalles et sauts 4 à 6 semaines, douleur ≤ 2/10", true, "Recommandation de la présentation (Johnson et Stephen)."],
          ["Montées sur pointe unipodales au métronome, genou tendu et fléchi, sans puis avec charge", true, "Cible : endurance du triceps sural et du soléaire."],
          ["Renforcement du pied, de la voûte, du tibial postérieur, de la hanche et du tronc", true, "Selon le maillon faible."],
          ["Reprise : volume + 10 % par semaine maximum, puis intervalles, vitesse, dénivelé", true, "Ordre de progression."],
          ["Cadence augmentée progressivement (+ 5 pas/min), courir sans bruit", true, "Technique plus protectrice."],
          ["Arrêt complet de toute activité physique pendant 3 mois", false, "Le repos est relatif ; l'os a besoin d'une charge dosée pour se remodeler."],
          ["Augmenter en même temps le volume et l'intensité pour rattraper le retard", false, "Jamais volume et intensité la même semaine."]
        ], "sp_mtssf"]
      ],
      corr: `<p><b>Conclusion de la présentation</b> : scénario A (MTSS), rééducation sans imagerie ; repérer la hausse brutale de charge (+ 40 %) ; le saut à 3/10 montre une tolérance partielle à l'impact ; le heel raise chiffre objectivement la faiblesse du soléaire (14 à gauche contre 26 à droite) → <b>cible : endurance du mollet</b>.</p>
<p><b>Plan</b> : éducation (récipient et robinet), repos relatif + entraînement croisé, renforcement progressif (6 étapes), puis 5 portes de retour au sport (marche 30-45 min → sauts indolores → course 1 jour sur 2 jusqu'à 30 min, J+1 compris → sport). Réévaluer avec le MTSS score, le test sur tapis, le heel raise et le WBLT.</p>
<p class="small">Les éléments « non précisés » de l'anamnèse ne sont pas dans le cas du cours : ce sont les questions à poser.</p>` }),
    CAS({ id: "sp_c_mtssl", origine: "cours", src: ["sp_l2311"], patient: "sp_p_mtssl", titre: "Athlète avec « périostite » tibiale bilatérale (notes de Lise, 23/11/2023)",
      fiche: "Jeune athlète (sprint, musculation, fond), douleur aux deux tibias depuis 2-3 mois, apparue doucement pendant la course. Données des notes de Lise.",
      anam: [
        ["Comment et quand la douleur est-elle apparue ?", "Il y a 2-3 mois, tout doucement, pendant la course à pied.", 1],
        ["Qu'est-ce qui a changé dans l'entraînement ?", "Nouvel entraîneur, entraînements plus difficiles ; fatigue qui dure jusqu'au lendemain.", 1],
        ["Continuez-vous à vous entraîner ?", "Oui, malgré la douleur, qui ne fait qu'empirer.", 1],
        ["Quels sports et combien de séances ?", "Sprint, musculation, fond, depuis longtemps ; 4 séances par semaine + stages.", 1],
        ["Douleur la nuit ou au repos ?", "Non : douleur au début de l'effort, diminue après l'échauffement, revient après le sport ; calmée par le repos.", 1],
        ["Antécédents, médicaments, première fois ?", "RAS ; première fois et premier passage chez le kiné ; aucun médicament.", 2],
        ["Sommeil, hydratation, tabac, alcool ?", "Dort bien mais fatigué le matin par l'entraînement de la veille ; hydratation correcte ; ni tabac ni alcool.", 2],
        ["Moral et objectifs ?", "Très bon moral ; veut diminuer la douleur pour continuer à s'entraîner (ça le gêne trop dans sa course).", 1],
        ["Avez-vous un jardin ?", "Sans rapport (cette information des notes concerne une autre patiente).", 3]
      ],
      bil: [
        ["Constat d'attitude", "Arrive en marchant, souriant et motivé.", true],
        ["Douleur", "Mécanique, au début de l'effort, diminue à l'échauffement, revient après le sport.", true],
        ["Musculaire : heel raise au métronome", "Reproductible ; normalement ça « brûle » vers 30-40 répétitions ; bien moins = faiblesse.", true, ["sp_heelraise"]],
        ["Endurance des tibiaux antérieur et postérieur (kettlebell)", "Proposé par Lise pour l'endurance.", true],
        ["Extensibilité", "Tibial postérieur un peu douloureux ; chaîne postérieure, quadriceps, adducteurs pour une idée globale.", true],
        ["Palpation (pas en premier)", "Tibial antérieur tonique mais non douloureux ; bord du tibia très douloureux.", true, ["sp_palpmtss"]],
        ["Fonctionnel : sauts unipodaux", "Gros sportif : directement en unipodal ; sa douleur apparaît au bout de 15 sauts ; observer l'axe du genou.", true, ["sp_hopimpact"]],
        ["Bilan morpho-statique", "Pas utile ici.", false],
        ["Bilan articulaire", "Pas utile ici.", false],
        ["Contraction isométrique", "Pas forcément utile ici (plutôt pour une tendinopathie).", false]
      ],
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["Concept biomécanique : on est dans une surcharge", true, "Conclusion des notes."],
          ["La fatigue jusqu'au lendemain et le nouvel entraîneur sont des éléments de surcharge", true, "Récupération insuffisante, charge augmentée."],
          ["Il faut continuer à s'entraîner autant pour « s'habituer »", false, "La douleur empire : il faut diminuer la charge."],
          ["La palpation doit être faite en tout premier", false, "Elle recrée la douleur d'emblée."]
        ], "sp_l2311"],
        ["Traitement", "Coche les propositions des notes.", [
          ["Éducation : en parler à son coach (séances plus courtes, moins de répétitions)", true, "Éducation thérapeutique."],
          ["Passer de 4 à 3 séances par semaine pendant 2 semaines (idéal : 2)", true, "Diminution de la fréquence."],
          ["Remise en charge progressive", true, "Puis reprise sur critères."],
          ["Renforcement de la voûte : ramener un essuie avec les orteils", true, "Exercice simple, peu de matériel."],
          ["Marcher en supination, sur la pointe des pieds, fentes sur la pointe", true, "Renforcement du pied et du mollet."],
          ["Immobilisation plâtrée des deux jambes", false, "Jamais proposé ; le repos est relatif."]
        ], "sp_l2311"]
      ],
      corr: `<p><b>Corrigé (notes de Lise)</b> : surcharge (nouvel entraîneur, fatigue, entraînement maintenu malgré la douleur). Bilan centré sur la douleur, le musculaire en endurance (heel raise au métronome, tibiaux au kettlebell), l'extensibilité et le fonctionnel (sauts unipodaux : douleur au 15e saut). Traitement : éducation (coach), baisse de la fréquence, remise en charge progressive, renforcement de la voûte et du mollet avec peu de matériel.</p>
${W("Les notes de Lise mélangent « il » et « elle » et contiennent un paragraphe d'une autre patiente (conduite après 90° de flexion, jardin) : il n'a pas été repris. Elles parlent aussi de la « crête tibiale », alors que le cours 2026 place la douleur sur le bord postéro-médial (voir Remarques MSP).")}` }),
    CAS({ id: "sp_c_mtssfx", origine: "invente", src: ["sp_mtssf", "sp_mtssp"], patient: "sp_p_mtssfx", titre: "Douleur tibiale focale et nocturne : MTSS ou fracture ? (cas d'entraînement)",
      fiche: "Cas inventé à partir de la fiche pratique : coureur de 35 ans, passé de 2 à 4 sorties par semaine depuis 1 mois ; douleur au tiers distal du tibia droit.",
      anam: [
        ["Hausse récente de la charge ?", "Oui : de 2 à 4 sorties par semaine depuis 1 mois.", 1],
        ["Douleur diffuse ou point précis ?", "Un point précis qu'il montre du doigt.", 1],
        ["Douleur la nuit ou au repos ?", "Oui, elle le réveille.", 1],
        ["Étau, fourmillements, pied froid ?", "Non.", 1],
        ["Fièvre, perte de poids ?", "Non.", 1],
        ["Peut-il marcher normalement ?", "Oui, avec une gêne.", 1],
        ["Musique écoutée en courant ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Douleur", "EVA 6/10, présente la nuit : drapeau rouge.", true],
        ["Palpation du bord du tibia", "Zone de 2 cm très douloureuse (moins de 5 cm).", true, ["sp_palpmtss"]],
        ["Sauts unipodaux sur place", "Impossibles à droite.", true, ["sp_hopimpact"]],
        ["Course sur tapis pour mesurer la distance", "À ne pas faire : on arrête les impacts.", false, ["sp_tapis"]],
        ["Heel raise au maximum jusqu'à la douleur", "Pas prioritaire tant que la fracture n'est pas écartée.", false]
      ],
      choix: [
        ["Décision", "Coche les conduites justes.", [
          ["Scénario B : fracture de fatigue suspectée", true, "Point précis, douleur nocturne, saut impossible."],
          ["Arrêt strict des impacts", true, "Fiche pratique, scénario B."],
          ["Décharge partielle si la marche est douloureuse", true, "Fiche pratique."],
          ["Orientation médicale pour une IRM", true, "Examen de référence ; la radio est souvent normale au début."],
          ["Continuer à courir en diminuant de 10 %", false, "On ne court pas sur une fracture de fatigue suspectée."],
          ["Rassurer : la règle des 5 cm exclut toujours une fracture", false, "Une fracture peut donner une zone jusqu'à 10 cm (Milgrom 2021) ; ici c'est l'inverse : zone focale."]
        ], "sp_mtssf"]
      ],
      corr: `<p>Point précis (moins de 5 cm), douleur nocturne, saut unipodal impossible : <b>fracture de fatigue jusqu'à preuve du contraire</b> → arrêt des impacts, décharge partielle si besoin, médecin et IRM. Le cours 1 rappelle qu'on ne continue pas à courir sur une fracture de fatigue : trouver une autre activité cardio-vasculaire (vélo, natation) et évaluer le vécu psychologique (la course peut être une addiction).</p>` }),
    CAS({ id: "sp_c_mtssre", origine: "invente", src: ["sp_mtssp", "sp_mtssf", "sp_mtssn"], patient: "sp_p_mtssre", titre: "MTSS récidivant chez une danseuse : organiser la reprise (cas d'entraînement)",
      fiche: "Cas inventé à partir du cours : danseuse de 19 ans, 2e MTSS droit ; après 5 semaines de repos relatif, plus de douleur au quotidien ; heel raise 20 contre 25.",
      anam: [
        ["Antécédent de MTSS ?", "Oui, il y a 1 an (risque × 3,7).", 1],
        ["Règles, poids ?", "Règles irrégulières, perte de poids récente : penser au déficit énergétique (RED-S).", 1],
        ["Sommeil, stress, courbatures (Hooper) ?", "Hooper 22/28 : au-dessus du seuil de 21 cité dans le cours.", 1],
        ["Douleur au repos, la nuit, au quotidien ?", "Plus aucune.", 1],
        ["Calendrier : spectacle prévu ?", "Un gala dans 6 semaines.", 2]
      ],
      bil: [
        ["Palpation", "Peu douloureuse.", true, ["sp_palpmtss"]],
        ["Heel raise unipodal", "Indolore ; 20 contre 25 répétitions (LSI 80 %).", true, ["sp_heelraise"]],
        ["Marche rapide 30-45 min", "Indolore.", true],
        ["Sauts unipodaux sur place", "Indolores.", true, ["sp_hopimpact"]],
        ["MTSS score", "En nette baisse.", true, ["sp_mtssscore"]],
        ["Questionnaire de Hooper", "22/28.", true, ["sp_hooper"]]
      ],
      choix: [
        ["Décisions", "Coche les propositions justes.", [
          ["Les portes « marche » et « impact » sont franchies : la course peut commencer", true, "30-45 min de marche rapide et sauts indolores."],
          ["Course un jour sur deux, alternance marche / course, + 1 palier après 2 séances sans symptômes", true, "Phase 4."],
          ["LSI de 80 % au heel raise : le retour au sport complet n'est pas encore validé", true, "Critère : LSI ≥ 90 %."],
          ["Hooper 22/28 et signes de déficit énergétique : en parler et orienter si besoin", true, "Risque de surcharge et frein à la guérison (RED-S)."],
          ["Reprendre la danse complète tout de suite pour le gala", false, "Sur critères, pas sur délais."],
          ["Augmenter le volume et l'intensité la même semaine pour gagner du temps", false, "Jamais en même temps."]
        ], "sp_mtssf"]
      ],
      corr: `<p>On applique les <b>portes</b> : phases 1 à 3 validées → phase 4 (course progressive, 1 jour sur 2, J+1). Le LSI de 80 % au heel raise impose de poursuivre le renforcement avant le retour complet (LSI ≥ 90 %). Antécédent, déficit énergétique et Hooper élevé : facteurs de récidive et de lenteur → éducation (récipient et robinet), dialogue, avis médical si nécessaire. Attention au calendrier (gala) : frein cité dans le cours.</p>` })
  );

  // ---------------------------------------------------------------------------------
  // FICHE : SYNDROME DES LOGES CHRONIQUE D'EFFORT (et douleur de jambe à l'effort)
  // ---------------------------------------------------------------------------------
  const loges = {
    id: "sp_loges", cell: "sport", titre: "Syndrome des loges chronique d'effort (SLCE) et douleur de jambe à l'effort : diagnostic différentiel, traitement, retour au sport", court: "Syndrome des loges",
    statut: "Fiche pratique et diaporama sport de novembre 2026 (présentations d'étudiants), plus deux pratiques simulées OTR 2024-25 sur la douleur de jambe à l'effort (21/11/2024 : étudiant MMA ; 14/11/2024 : traileuse, piste vasculaire). Pas de cas clinique de SLCE dans les CR 2026 : les cas typiques sont des cas d'entraînement.",
    resume: [
      "<b>SLCE</b> (syndrome des loges chronique d'effort) : hyperpression <b>réversible</b> dans une loge musculaire à fascia inextensible, provoquée par l'effort répété, avec ischémie transitoire ; les symptômes <b>disparaissent au repos</b>.",
      "<b>À ne pas confondre avec le syndrome AIGU</b> (traumatisme, fracture, écrasement, plâtre ou bandage serré, troubles de la coagulation) : <b>urgence chirurgicale</b>.",
      "<b>Mécanisme</b> : le muscle gonfle à l'effort (environ + 20 % de volume) → le fascia bloque l'expansion → compression capillaire → chute de la perfusion → hypoxie et douleur.",
      "<b>Profil</b> : 20-30 ans, sport d'endurance (course, trail, ski de fond, patinage, football, hockey) ou militaire ; <b>loge antérieure</b> de la jambe la plus touchée (puis latérale et postérieure profonde), souvent <b>bilatérale</b> ; délai moyen avant diagnostic : <b>28 mois</b>.",
      "<b>Clinique</b> : douleur, tension, paresthésies, perte de force à l'effort, au <b>même seuil</b> (durée, distance, intensité), qui disparaissent au repos ; <b>examen normal au repos</b> → il faut bilanter À L'EFFORT et reproduire le symptôme.",
      "<b>Tests</b> : test d'effort provocateur standardisé (tapis, pente et vitesse contrôlées) avec bilan neurologique avant et après ; test de Charlopain (150 flexions dorsales / plantaires) ; palper APRÈS l'effort. <b>Gold standard</b> : pression intracompartimentale par cathéter (médecin).",
      "<b>Diagnostic différentiel</b> : MTSS (douleur diffuse du bord médial du tibia, sans signe neuro ni vasculaire), artère poplitée piégée (souvent associée : y penser si la fasciotomie échoue), fracture de fatigue (focale, nocturne), tendinopathie, nerf, atteinte artérielle (index cheville / bras).",
      "<b>Urgence</b> : douleur intense au repos, loge très tendue et dure, pied pâle ou froid, déficit neurologique → orientation immédiate, fasciotomie à envisager <b>sous 6 h</b> (au-delà de 6-8 h : risque de nécrose irréversible).",
      "<b>Traitement conservateur d'abord</b> (65-69 % de succès sans chirurgie) : baisser le volume sous le seuil sans arrêt total ; suspendre fractionné, sprints, côtes et descentes ; <b>gait retraining</b> (attaque médio-pied, cadence + 5 à 10 %, foulée raccourcie) ; renforcement du triceps sural, stabilité cheville et bassin, gainage ; cross-training.",
      "<b>Piège du renforcement</b> : PAS d'endurance à haute répétition du tibial antérieur (reproduit la douleur) ; releveurs seulement à l'élastique léger, lentement.",
      "<b>Dosage</b> : + 10 % de volume maximum par semaine ; jamais volume et intensité ensemble ; 3-4 séances par semaine, au moins 48 h entre deux séances d'impact ; douleur ≤ 3/10, disparue en moins de 15 min, nulle à J+1 ; règle des 3 feux (vert, orange, rouge).",
      "<b>Réévaluer à 6-12 semaines</b> ; symptômes inchangés au même seuil après 3 mois bien conduits → discuter l'aponévrotomie (fasciotomie : 84 % de satisfaction, environ 80 % de reprise à 12 mois ; loge postérieure profonde plus lente).",
      "<b>Retour au sport sur critères</b> (aucun critère validé) : clinique, physique, fonctionnel (LSI ≥ 90 %), test d'effort sans symptôme au seuil habituel, psychologique (FAAM Sport, LEFS) ; décision partagée sportif, kiné, médecin du sport, chirurgien.",
      "<b>Cas 2024</b> : douleur de jambe à l'effort = penser tendon, vaisseau (index cheville / bras au repos ET à l'effort), nerf (Lasègue, Slump), loge ; le kiné ne fait ni radio ni mesure de pression, il oriente (écho-doppler dynamique, mesure de pression)."
    ],
    pro: [
      { id: "def", titre: "1. Définition, formes, mécanisme, épidémiologie, facteurs de risque", src: ["sp_logf", "sp_logd"], html: `
${T([["Nature", "Urgence médico-chirurgicale absolue", "Pathologie d'effort répétitif"], ["Déclencheur", "Traumatisme sévère ou effort extrême", "Effort répété"], ["Pression", "Élévation brutale et persistante", "Augmentation réversible à l'exercice"], ["Évolution", "Ischémie et nécrose rapide", "Disparition progressive des symptômes au repos"], ["Cible", "Tout blessé (fracture, écrasement, plâtre serré)", "Sportifs jeunes et actifs"]], ["", "Syndrome AIGU (SLA)", "Syndrome CHRONIQUE d'effort (SLCE)"])}
<p><b>Mécanisme en 4 temps</b> : 1) volume ↑ (afflux sanguin d'environ + 20 % à l'effort, ou hématome) ; 2) butée sur un fascia inextensible ; 3) ischémie (compression capillaire, hypoxie) ; 4) issue : régression au repos (chronique) ou cercle vicieux nécrotique (aigu).</p>
${T([["Aigu traumatique", "Hyperpression brutale après un traumatisme", "Urgence vitale / fonctionnelle"], ["Aigu d'effort", "Apparition aiguë après un effort extrême", "Urgence médico-chirurgicale"], ["Chronique d'effort", "Hyperpression réversible à l'arrêt", "Pathologie chronique invalidante"]], ["Type évolutif", "Caractéristiques", "Gravité"])}
<p><b>Épidémiologie du SLCE</b> : 20-30 ans (hommes et femmes) ; loge antérieure la plus fréquente, puis latérale et postérieure profonde (Campano 2016) ; atteinte bilatérale fréquente ; délai moyen de diagnostic de 28 mois (Davis 2013). Sports exposés : course et trail (impacts répétés), football et hockey (sprints, changements de direction), patinage et ski (sollicitation soutenue), motocross (avant-bras : prise prolongée sur le guidon) ; militaires.</p>
${T([["Entraînement : hausse brutale du volume ou de l'intensité, sollicitations répétées sans récupération", "Traumatisme : fracture, écrasement musculaire, contusion directe"], ["Anatomie : fascia peu compliant, hypertrophie", "Hémorragie : hématome, œdème post-traumatique"], ["Biomécanique : foulée, répartition des contraintes (facteurs POTENTIELS, pas des causes démontrées)", "Compression : plâtre ou bandage trop serré ; coagulation : troubles hémorragiques, anticoagulants"]], ["Facteurs du SLCE (chronique)", "Facteurs du SLA (aigu)"])}` },
      { id: "grav", titre: "2. Gravité, urgence, évolution et pronostic", src: ["sp_logd", "sp_logf"], html: `
<p><b>Syndrome aigu : seuil critique</b> (diaporama) : ΔP = PAD − PIC ≤ 30 mmHg, avec PAD = pression artérielle diastolique et PIC = pression intracompartimentale. Complications : contracture de Volkmann, nécrose, rhabdomyolyse.</p>
<p><b>La gravité dépend</b> de l'importance de l'élévation de la pression, de la durée de l'ischémie, du nombre de loges atteintes, de l'atteinte musculaire et nerveuse, et du délai avant la décompression chirurgicale.</p>
${T([["0 à 3 h", "Perturbations cellulaires réversibles"], ["3 à 6 h", "Progression des lésions neuromusculaires"], ["Au-delà de 6 à 8 h", "Risque majeur de nécrose irréversible"]], ["Syndrome aigu : délai", "Conséquence"])}
<p>Action dans l'aigu : fasciotomie urgente dès la douleur à l'étirement.</p>
<p><b>Évolution du SLCE</b> (en mois) : douleur à seuil d'effort fixe → apparition plus précoce et plus intense → arrêt forcé de l'activité ; 28 mois d'errance diagnostique en moyenne.</p>
${T([["Ancienneté des symptômes", "Une symptomatologie prolongée peut diminuer les chances de succès"], ["Nombre de loges atteintes", "Les atteintes multicompartimentales ont des résultats moins favorables"], ["Localisation", "La loge postérieure profonde a un pronostic moins favorable"], ["Type de sport", "Les contraintes du sport influencent la reprise"], ["Niveau sportif initial", "Le retour au niveau antérieur n'est pas toujours obtenu"], ["Qualité de la rééducation", "Une reprise progressive et adaptée est importante"], ["Complications chirurgicales", "Cicatrices, hématomes, lésions nerveuses ou récidives peuvent limiter la reprise"]], ["Facteur", "Influence sur le pronostic"])}
<p><b>Chiffres</b> : 65-69 % de succès sans chirurgie (fiche) ; après fasciotomie, 84 % de satisfaction et environ 80 % de reprise à 12 mois (Campano 2016 ; plus lent pour la loge postérieure profonde) ; aucun critère objectif de retour validé (Gawel 2024) ; durée moyenne de prise en charge d'environ 145 jours (Zimmermann 2019).</p>
${W("Le diaporama écrit aussi « 66 % de succès clinique global (Campano 2016) » sous le titre « satisfaction post-op », alors que la fiche donne 65-69 % de succès SANS chirurgie : chiffre à préciser avec ton prof (voir Remarques MSP).")}` },
      { id: "anam", titre: "3. Anamnèse : questions clés", src: ["sp_logf", "sp_logd", "o2111", "sp_o1411"], html: `
<p><b>Y penser</b> : jeune sportif intensif d'endurance ; douleur, fourmillements, engourdissements (présentation variée) qui apparaissent et augmentent au fur et à mesure de l'effort et disparaissent à l'arrêt.</p>
${UL(["<b>Charge</b> : hausse récente du volume ou de l'intensité, changement de terrain ou de chaussures ?",
"<b>Seuil</b> : douleur, tension, fourmillements ou perte de force à l'effort, apparaissant toujours au <b>même seuil</b> (durée, distance, intensité) ? Disparition au repos, <b>en combien de temps</b> ? Un ou deux côtés ?",
"<b>Errance diagnostique</b> : traitements et examens déjà faits (fréquente : 28 mois en moyenne) ?",
"<b>Signes d'alerte</b> : douleur au repos ou la nuit, pied froid ou pâle, faiblesse persistante ?",
"<b>Diagnostic différentiel</b> (pratique simulée 2024) : essoufflement, antécédents cardiaques familiaux (piste vasculaire) ; « est-ce que ça ressemble à une crampe ? » ; l'étirement réveille-t-il la douleur ? ; que se passe-t-il pendant les périodes sans entraînement ? ; réveil nocturne ?",
"<b>Hygiène de vie</b> : tabac (lien avec les pathologies vasculaires, CR 14/11/2024), sommeil, hydratation ; chaussures et semelles ; latéralité et pied d'appel."])}` },
      { id: "bilans", titre: "4. Bilans : reproduire le symptôme à l'effort", src: ["sp_logf", "sp_logd", "o2111"], html: `
<p><b>Règle n°1 : l'examen au repos est normal.</b> Ne pas conclure sur un repos normal ; refaire le bilan neurologique (paresthésies, sensibilité, force) <b>avant et après l'effort</b>.</p>
${T([
["Bilan fonctionnel à l'effort", "Reproduire le symptôme en analysant l'effort qui le déclenche (tapis, pente, vitesse) ; noter le temps ou la distance d'apparition et l'EVA.", "Indispensable (test d'effort provocateur standardisé)."],
["Test de Charlopain", "150 flexions dorsales / plantaires : reproduit-on les symptômes de la loge antérieure ?", "Test cité dans le diaporama."],
["Palpation des loges", "APRÈS l'effort (pas au repos, CR 2024) : loge dure ? sensation de crampe ? Variante du CR 2024 : effort avec un manchon de compression (si la douleur arrive plus vite, penser aux loges).", "Oriente."],
["Analyse de la technique", "Foulée, geste sportif (vidéo 2D) ; recherche d'une surcharge musculaire.", "Cible du gait retraining."],
["Force", "Isocinétisme ou dynamomètre, ratio quadriceps / ischio-jambiers, si l'analyse l'oriente ; endurance des fléchisseurs plantaires (montées sur pointe).", "Suivi et retour au sport."],
["Amplitudes", "Flexion dorsale de cheville en fente (WBLT).", "Critère physique du retour."],
["Gold standard (médecin)", "Mesure de la pression intracompartimentale par cathéter (critères de Pedowitz) ; CR 2024 : « PIM » (pression intramusculaire) mesurée à l'effort.", "Pas un bilan kiné : on oriente."]
], ["Bilan", "Comment", "Intérêt"])}
<p><b>Conseils du CR 2024</b> : dès qu'un problème est localisé au membre inférieur, tester debout en appui unilatéral ; sécuriser le patient (face à un mur ou une table, reproductible) ; tester le côté sain d'abord ; pour reproduire une douleur qui n'arrive qu'avec la charge, répéter la contraction en augmentant l'amplitude.</p>` },
      { id: "diff", titre: "5. Diagnostic différentiel et décision (3 scénarios)", src: ["sp_logf", "sp_logd", "sp_o1411", "o2111"], html: `
${T([["MTSS (périostite)", "Douleur diffuse sur le bord médial du tibia, de type mécanique, sans signe neurologique ni vasculaire, parfois persistante après l'effort."], ["Artère poplitée piégée", "Même terrain (athlètes jeunes), douleur d'effort, crampes, paresthésies ; souvent ASSOCIÉE au SLCE : y penser si la fasciotomie est inefficace."], ["Fracture de fatigue", "Douleur focale, nocturne, intolérance aux impacts."], ["Tendinopathie, atteinte nerveuse", "Douleur tendineuse ou brûlure, tableau atypique : avis médical."], ["Atteinte artérielle (AOMI)", "CR 14/11/2024 : crampes, paresthésies, arrêt de l'effort en montée ; mesurer la pression ou les pouls avant et après l'effort (index cheville / bras) ; les symptômes s'estompent vite quand la pression redescend, alors que dans les loges la loge est dure et la récupération plus lente (parfois douleur le lendemain)."], ["Claudication du canal lombaire étroit", "CR 14/11/2024 : symptômes souvent bilatéraux, majorés en extension du tronc, soulagés en flexion."]], ["Pathologie", "Ce qui distingue"])}
${T([["A. SLCE probable", "Sportif jeune, symptômes à seuil reproductible, disparition au repos, examen normal", "Prise en charge conservatrice en 1re intention, réévaluation à 6-12 semaines"], ["B. Doute diagnostique", "Tableau atypique, douleur persistante, signes vasculaires", "Avis médical, reprendre le diagnostic différentiel"], ["C. Urgence", "Douleur intense au repos, loge très tendue et dure, pied pâle ou froid, déficit neurologique", "Orientation immédiate, fasciotomie à envisager sous 6 h"]], ["Hypothèse", "Éléments", "Conduite"])}
<p><b>Orienter</b> (médecin du sport, chirurgien) si les symptômes sont inchangés au même seuil après 6-12 semaines bien conduites, en cas de paresthésies ou d'échec du conservateur.</p>` },
      { id: "obj", titre: "6. Diagnostic kiné et objectifs", src: ["sp_logd", "sp_logf"], html: `
<p><b>Les 5 cibles cliniques mesurables à l'effort</b> (diaporama ; l'examen est normal au repos) :</p>
${T([["1. Reculer les symptômes", "Temps ou distance avant la douleur, EN en test standardisé", "Établi"], ["2. Réduire la contrainte mécanique", "Cadence, attaque du pied, longueur de foulée (vidéo)", "Établi"], ["3. Maintenir la condition physique", "Séances de vélo ou de natation tolérées, force du mollet", "Discuté"], ["4. Décider à temps d'orienter", "Réévaluation à 6 et 12 semaines (65-69 % de succès sans chirurgie)", "Établi"], ["5. Rendre le patient autonome", "Carnet de suivi tenu, règles de gestion comprises", "Discuté"]], ["Objectif", "Indicateur", "Preuve"])}
${T([["Court terme", "Éduquer (comprendre la loge, ne jamais « passer au travers ») ; moduler la charge sous le seuil ; apprendre la nouvelle foulée sur tapis ; maintenir la condition physique (vélo, natation)."], ["Moyen terme", "Reculer le seuil d'apparition (temps ou distance en hausse au test standardisé) ; automatiser la foulée (retrait du métronome) ; renforcer le triceps sural et la stabilité."], ["Long terme", "Retour au sport sur critères (test d'effort sans symptôme au seuil habituel, LSI ≥ 90 %, confiance) ; autonomie (carnet, règle des 3 feux) ; prévention."]], ["Terme", "Objectifs"])}` },
      { id: "ttt", titre: "7. Traitement : charge, gait retraining, renforcement, progression sur 6 semaines", src: ["sp_logd", "sp_logf"], html: `
<p><b>Deux piliers</b> : la charge et la technique de course (séances de 30 à 45 min).</p>
${UL(["<b>Moduler la charge</b> : baisser le volume hebdomadaire sous le seuil d'apparition, SANS arrêt total.",
"<b>Éviter les déclencheurs</b> : suspendre fractionné, sprints, accélérations, côtes et descentes.",
"<b>Gait retraining</b> : réduit la pression après la course (− 51 %, Diebal 2012) et augmente la distance parcourue (+ 43 %, Helmhout 2015).",
"<b>Cross-training toléré</b> : vélo (selle réglée), natation sans palmes intenses, aquajogging.",
"<b>Options médicales</b> : toxine botulique (− 60 % de pression) ou fasciotomie (environ 80 % de reprise)."])}
${T([["Attaque médio-pied", "Réduit le freinage excentrique tibial ; surveiller l'Achille et le mollet"], ["Cadence + 5 à + 10 %", "Métronome ciblant environ 180 pas/min pour réduire l'impact"], ["Foulée raccourcie", "Poser le pied sous le bassin (limiter l'overstriding)"], ["Posture engagée", "Tronc légèrement incliné, bassin stable, bras relâchés"]], ["Levier (sur tapis)", "Consigne"])}
${T([["Montées sur pointes", "3 × 12-15 (2 s de montée, 3 s de descente), genou tendu ET fléchi, 2-3 fois par semaine"], ["Releveurs (tibial antérieur)", "Élastique léger, 2-3 × 10-12, lentement ; STOP si brûlure ou tension de loge"], ["Stabilité cheville et bassin", "Éversion 2-3 × 12, squat unipodal, step-down, fentes, gainage"], ["Règle de sélection", "Pas d'endurance à haute répétition du tibial antérieur (reproduit la douleur)"], ["Mobilité et chaussage", "Traiter les raideurs objectivées ; drop cohérent ; le massage n'est pas curatif"]], ["Exercice", "Paramètres"])}
<p><b>4 règles d'or de dosage</b> : 3 à 4 séances maximum par semaine, au moins 48 h entre deux séances d'impact (protéger mollet et Achille) ; + 10 % de volume maximum, jamais volume et intensité ensemble ; douleur tolérée ≤ 3/10, gêne disparue en moins de 10-15 min après l'arrêt, nulle à J+1 ; 4-6 séances supervisées puis retrait progressif du métronome (Vogels 2022).</p>
${T([["Semaines 1-2 : apprendre", "Tapis 15-20 min : 1 min de foulée / 2-3 min de marche rapide (≤ 2-3/10) ; vélo 2-3 fois par semaine (30-45 min) ; mollet en isométrique et concentrique"], ["Semaines 3-4 : consolider", "20-30 min : 3-4 min de course / 1 min de récupération (+ 10 % par semaine si la récupération prend moins de 15 min) ; triceps sural unipodal excentrique (3 × 10-12) + gainage"], ["Semaines 5-6 et plus : automatiser", "30-45 min en continu, retrait du métronome, fartlek léger puis côtes douces ; pliométrie légère 2 fois par semaine + entretien 1-2 fois par semaine"]], ["Phase", "Contenu"])}
<p><b>Séance type de 40 min</b> : 5 min de carnet, 15 min de tapis et vidéo 2D, 15 min de renforcement, 5 min de consignes pour la maison.</p>
<p><b>Réévaluer sur 2 séances de suite</b> : test sur tapis constant (temps ou distance avant douleur en hausse) ; douleur en baisse d'au moins 2 points (ou ≤ 3/10), souple en moins de 15 min, 0 à J+1 ; scores SANE, GROC et PSFS en hausse, foulée tenue ; heel raise et dynamométrie corrects, aucun signe neurologique.</p>
${T([["Récupération de plus de 15 min ou douleur à J+1", "Réduire le volume de 20 à 30 % (1-2 séances)"], ["Douleur > 3/10 ou précoce", "Vérifier la technique, la fatigue, les chaussures"], ["Douleur du mollet ou de l'Achille", "Adapter l'attaque du pied et renforcer le triceps"], ["Paresthésies ou échec à 6-12 semaines", "Arrêt de la course et avis médical"]], ["Situation", "Ajustement"])}
<p><b>Douleur persistante</b> : 1) revoir le diagnostic (MTSS, fracture de fatigue, tendinopathie, artère poplitée, nerf) ; 2) réduire la charge globale (y compris le renforcement et les activités annexes : sport, travail) ; 3) ajuster la course (ralentir la transition vers l'avant-pied, revenir au médio-pied naturel) ; 4) après 6-12 semaines bien conduites (4-6 séances + domicile), orienter vers le médecin du sport ou le chirurgien ; 5) après fasciotomie : respecter les consignes (cicatrisation, œdème, appui), puis amplitudes, marche, force et course selon la tolérance.</p>` },
      { id: "rts", titre: "8. Retour au sport, confiance et prévention", src: ["sp_logd", "sp_logf"], html: `
<p><b>Sur critères, pas sur délais</b> : aucun critère objectif validé après un SLCE (Gawel 2024) → on valide plusieurs paramètres ENSEMBLE, étape par étape.</p>
${T([["Clinique", "Pas de douleur au repos ni à la palpation des loges, pas de déficit neuro-vasculaire (fourmillements, engourdissements)"], ["Physique", "Amplitudes complètes (flexion dorsale de cheville mesurée en fente en charge), endurance des fléchisseurs plantaires symétrique"], ["Fonctionnel", "Squats, fentes et sauts unipodaux sans compensation ni valgus dynamique, contrôle maintenu en fatigue ; LSI ≥ 90 %"], ["Spécifique", "Test d'effort provocateur standardisé (tapis, pente et vitesse contrôlées) sans tension dure, crampe ni paresthésie au seuil habituel"], ["Psychologique", "Peur de la récidive (kinésiophobie) : FAAM Sport, LEFS ; préparation psychologique : I-PRRS"]], ["Domaine", "Critères pour passer l'étape"])}
<p><b>Tests du sport</b> : sauts unipodaux (single hop, triple hop, crossover hop ; LSI ≥ 90 %), endurance des fléchisseurs plantaires (élévations unipodales jusqu'à la fatigue, hauteur de talon symétrique), analyse vidéo de la foulée ; mesure des pressions seulement si une récidive est suspectée.</p>
<p><b>Gestion de la charge</b> : un seul paramètre modifié par semaine (fréquence → durée → intensité ou dénivelé) ; surveillance après l'effort : raideur disparue en 15-30 min, pas de douleur à 1-2 h, pas de gonflement du mollet à 12-24 h ; récupération active ou sport porté (vélo, natation) dans les 48 h après une séance à fort impact.</p>
<p><b>Kinésiophobie</b> : la peur que la douleur revienne altère le contrôle moteur et favorise les compensations → exposition graduée : dépasser la durée ou le kilométrage où la douleur apparaissait avant le traitement.</p>
<p><b>Décision partagée</b> : sportif, kiné, médecin du sport, chirurgien si besoin. Feu vert : tests réussis sans symptômes, FAAM Sport et LEFS améliorés, pleine intensité tolérée, accord médical. <b>Limite du conservateur</b> : symptômes au même seuil après 3 mois de rééducation bien conduite (fascia trop inextensible) → discuter une aponévrotomie.</p>
<p><b>Prévenir</b> : + 5 à 10 % de cadence, foulée raccourcie, attaque médio- ou avant-pied (moins de sollicitation excentrique du tibial antérieur) ; échauffement progressif et long ; assouplissement régulier ; chaussage adapté.</p>` },
      { id: "edu", titre: "9. Éducation : carnet de suivi et règle des 3 feux", src: ["sp_logd", "sp_logf"], html: `
<p><b>La réussite dépend de l'adhésion à domicile.</b></p>
${T([["Feu VERT", "Gêne ≤ 3/10, disparue en moins de 15 min, 0 douleur à J+1", "Poursuivre le programme"], ["Feu ORANGE", "Douleur > 3/10, précoce, récupération lente ou douleur à J+1", "Réduire la séance (volume − 20 à 30 %), vérifier technique et chaussures, informer le kiné"], ["Feu ROUGE", "Paresthésies, faiblesse, douleur persistante, loge dure, pied froid", "Arrêt et avis médical (urgence)"]], ["Feu", "Signes", "Conduite"])}
${UL(["<b>Comprendre la loge</b> : loge inextensible, gonflement musculaire à l'effort, hausse de pression réversible au repos.",
"<b>Carnet de suivi</b> : durée, distance, allure, EN sur 10, minute d'apparition, récupération, cadence, attaque du pied, douleur à J+1.",
"<b>Règles d'hygiène</b> : ne jamais « passer au travers » ; cross-training toléré ; chaussures confortables et cohérentes ; reprise étalée."])}` },
      { id: "cas24", titre: "10. Deux pratiques simulées 2024 : douleur de jambe à l'effort", src: ["o2111", "sp_n2111", "sp_o1411"], html: `
<p><b>21/11/2024 : Mathis, 21 ans, MMA</b>. Douleur du mollet droit depuis 3-4 ans à la course, aux talons-fesses, montées de genoux, pas chassés, en dénivelé ; <b>pic de douleur à l'arrêt</b> (15-20 s) ; EVA 6/10 ; pas de douleur la nuit. Hypothèses : 1) tendinopathie (triade), 2) vasculaire (index cheville / bras au repos et à l'effort), 3) neurologique (force, sensibilité, Lasègue, Slump) ; bursite peu probable (pas de signe inflammatoire) ; début de syndrome des loges possible (pression intramusculaire à l'effort, palpation après l'effort) ; exostose (radio : pas pour le kiné). Résultats : palpation et étirement non douloureux ; montées sur pointe 60 à gauche contre 39 à droite (douleur 5/10) ; Lasègue et Slump négatifs ; index 1 au repos, <b>0,7 à l'effort</b> → <b>écho-doppler en dynamique</b> + mesure de pression pour ne pas passer à côté d'un syndrome des loges débutant. Plan du prof : contrôle moteur à droite, désensibiliser tibial postérieur et Achille, ischio-jambiers (hyperextension du genou), muscles intrinsèques du pied (sur la pointe des pieds, planche à l'espalier), interval training à 80 %.</p>
<p><b>14/11/2024 : traileuse de 26 ans</b> envoyée pour une « tendinopathie patellaire » : en trail (montées) après 4-5 km, coups de poignard dans le tendon rotulien, crampes du mollet et congestion du quadriceps, soulagés par la marche ; 20 km sur le plat sans douleur. Tendinopathie peu probable (pas de douleur à la palpation, à l'étirement ni à la mise en charge). Piste <b>vasculaire</b> (AOMI) : mesurer la pression ou les pouls avant et après l'effort ; reproduire sur tapis en pente. Rééducation d'une AOMI : aérobie sous-maximal (80 % maximum) en interval training, 6-12 semaines, jamais jusqu'à la claudication.</p>
${W("Le CR de 2024 propose des bas de contention à l'effort pour un « début de syndrome des loges », alors que la même séance utilise un manchon de compression pour PROVOQUER la douleur des loges, et que la fiche 2026 n'en parle pas. Ne cite pas la contention comme traitement du SLCE sans l'avis de ton prof (voir Remarques MSP).")}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(loges);
  loges.qcm.push(
    q("l01", "def", "Le SLCE est :", ["Une hyperpression réversible dans une loge, provoquée par l'effort répété"], ["Une hyperpression brutale après un traumatisme", "Une inflammation du périoste", "Une rupture du fascia"], "sp_logf", "Fiche pratique : hyperpression réversible, ischémie transitoire, symptômes qui disparaissent au repos."),
    q("l02", "def", "Syndrome des loges AIGU (traumatisme, plâtre serré) :", ["Urgence chirurgicale"], ["Pathologie bénigne à traiter en kiné", "Toujours bilatéral et chronique", "Se traite par le gait retraining"], "sp_logf", "À distinguer du chronique : urgence médico-chirurgicale absolue."),
    q("l03", "def", "Augmentation du volume musculaire à l'effort citée dans le cours :", ["Environ + 20 %"], ["+ 2 %", "+ 80 %", "Aucune"], "sp_logf", "Le muscle gonfle d'environ 20 % et le fascia bloque l'expansion."),
    q("l04", "def", "Chaîne du mécanisme du SLCE :", ["Gonflement → butée sur le fascia → compression capillaire → hypoxie et douleur"], ["Inflammation du tendon → rupture → hématome", "Compression nerveuse → paralysie → atrophie", "Fracture → œdème → infection"], "sp_logd", "4 temps : volume, butée, ischémie, issue (réversible ou nécrose)."),
    q("l05", "def", "Loge la plus touchée dans le SLCE :", ["La loge antérieure de la jambe"], ["La loge postérieure superficielle", "La loge de la cuisse", "La loge de l'avant-bras"], "sp_logd", "Puis la latérale et la postérieure profonde (Campano 2016)."),
    q("l06", "def", "Âge moyen des sportifs atteints de SLCE :", ["20-30 ans"], ["5-10 ans", "50-60 ans", "Plus de 75 ans"], "sp_logd", "Sujet jeune, sportif d'endurance ou militaire."),
    q("l07", "def", "Délai moyen avant le diagnostic d'un SLCE (Davis 2013) :", ["28 mois"], ["28 jours", "2 semaines", "10 ans"], "sp_logd", "L'errance diagnostique est fréquente."),
    q("l08", "def", "Sport cité pour un SLCE de l'avant-bras :", ["Le motocross"], ["La natation", "Le football", "Le ski de fond"], "sp_logd", "Maintien prolongé de la prise sur le guidon."),
    q("l09", "def", "Facteurs de risque du SLCE (plusieurs réponses) :", ["Hausse brutale du volume ou de l'intensité", "Fascia peu compliant", "Hypertrophie"], ["Plâtre trop serré"], "sp_logf", "Le plâtre serré est un facteur du syndrome AIGU."),
    q("l10", "def", "Les facteurs biomécaniques (foulée) dans le SLCE sont :", ["Des facteurs potentiels, pas des causes démontrées"], ["La cause prouvée dans tous les cas", "Sans aucun lien", "Des contre-indications au gait retraining"], "sp_logf", "Le diaporama le précise."),
    q("l11", "def", "Facteurs du syndrome des loges AIGU (plusieurs réponses) :", ["Fracture ou écrasement", "Hématome post-traumatique", "Bandage trop serré", "Anticoagulants"], ["Course de fond progressive"], "sp_logd", "Diapo 6."),
    q("l12", "grav", "Seuil critique du syndrome aigu dans le diaporama :", ["PAD − PIC ≤ 30 mmHg"], ["PAD − PIC ≥ 100 mmHg", "Fréquence cardiaque > 180", "Saturation < 90 %"], "sp_logd", "PAD : pression artérielle diastolique ; PIC : pression intracompartimentale."),
    q("l13", "grav", "Complications du syndrome des loges aigu (plusieurs réponses) :", ["Contracture de Volkmann", "Nécrose", "Rhabdomyolyse"], ["Syndrome fémoro-patellaire"], "sp_logd", "Diapo 8."),
    q("l14", "grav", "Au-delà de combien d'heures le risque de nécrose irréversible devient majeur (aigu) ?", ["6 à 8 h"], ["30 min", "48 h", "1 semaine"], "sp_logd", "0-3 h réversible, 3-6 h progression des lésions, au-delà de 6-8 h nécrose."),
    q("l15", "grav", "Taux de succès SANS chirurgie selon la fiche :", ["65-69 %"], ["5 %", "100 %", "20 %"], "sp_logf", "D'où le conservateur en 1re intention."),
    q("l16", "grav", "Après fasciotomie (fiche) :", ["84 % de satisfaction et environ 80 % de reprise à 12 mois"], ["10 % de reprise", "100 % de reprise à 1 mois", "Aucune reprise possible"], "sp_logf", "Plus lent pour la loge postérieure profonde."),
    q("l17", "grav", "Facteurs de moins bon pronostic (plusieurs réponses) :", ["Ancienneté des symptômes", "Plusieurs loges atteintes", "Loge postérieure profonde"], ["Atteinte d'une seule loge antérieure récente"], "sp_logd", "Tableau des facteurs limitatifs."),
    q("l18", "grav", "Critères objectifs validés de retour au sport après SLCE (Gawel 2024) :", ["Aucun"], ["Un seul : IRM normale", "Trois critères stricts universels", "Le LSI seul"], "sp_logd", "On valide plusieurs paramètres ensemble."),
    q("l19", "anam", "Signe d'anamnèse le plus évocateur d'un SLCE :", ["Symptômes qui apparaissent toujours au même seuil d'effort et disparaissent au repos"], ["Douleur nocturne focale", "Douleur au premier pas du matin", "Blocage du genou"], "sp_logf", "Seuil reproductible (durée, distance, intensité)."),
    q("l20", "anam", "Questions de diagnostic différentiel posées en 2024 (plusieurs réponses) :", ["Essoufflement, antécédents cardiaques familiaux ?", "Est-ce que ça ressemble à une crampe ?", "L'étirement réveille-t-il la douleur ?"], ["Quelle est ta couleur préférée ?"], "o2111", "Pistes vasculaire, musculaire, tendineuse."),
    q("l21", "bilans", "Examen clinique au repos dans un SLCE :", ["Normal : il faut bilanter à l'effort"], ["Toujours très anormal", "Diagnostique à lui seul", "Inutile de faire un bilan"], "sp_logd", "« Examen clinique non significatif au repos ! »"),
    q("l22", "bilans", "Test de Charlopain :", ["150 flexions dorsales / plantaires pour reproduire les symptômes de la loge antérieure"], ["Compression tibia-fibula au tiers moyen", "Palpation du bord médial du tibia", "Lever de jambe tendue"], "sp_logd", "Bilan fonctionnel : reproduire le symptôme."),
    q("l23", "bilans", "Gold standard du diagnostic de syndrome des loges :", ["Mesure de la pression intracompartimentale par cathéter, par un médecin"], ["Radiographie", "Palpation au repos", "Test de Lachman"], "sp_logf", "Critères de Pedowitz."),
    q("l24", "bilans", "Quand palper les loges selon le CR 2024 ?", ["Après l'effort, pas au repos"], ["Uniquement au repos", "Jamais", "Pendant le sommeil"], "o2111", "Au repos, l'examen est normal."),
    q("l25", "bilans", "Bilan neurologique dans le SLCE :", ["Avant ET après l'effort"], ["Uniquement au repos", "Jamais", "Seulement après chirurgie"], "sp_logf", "Paresthésies, sensibilité, force."),
    q("l26", "bilans", "Pourquoi tester d'abord le côté sain ?", ["Pour avoir une référence et rassurer le patient"], ["Parce que le côté atteint est toujours normal", "Pour fatiguer le patient", "C'est sans importance"], "o2111", "CR 2024 : tester d'abord le côté sain, de façon reproductible."),
    q("l27", "diff", "SLCE et artère poplitée piégée :", ["Souvent associés : y penser si la fasciotomie est inefficace"], ["Jamais associés", "L'artère piégée n'existe que chez l'enfant", "Même traitement chirurgical systématique"], "sp_logd", "Diapo 13."),
    q("l28", "diff", "MTSS par rapport au SLCE :", ["Douleur diffuse du bord médial du tibia, sans signe neurologique ni vasculaire"], ["Paresthésies et pied froid", "Douleur seulement au repos", "Loge dure à la palpation"], "sp_logf", "Tableau du diagnostic différentiel."),
    q("l29", "diff", "Signes de l'urgence (scénario C) (plusieurs réponses) :", ["Douleur intense au repos", "Loge très tendue et dure", "Pied pâle ou froid", "Déficit neurologique"], ["Douleur à seuil fixe qui cède au repos"], "sp_logf", "Orientation immédiate, fasciotomie à envisager sous 6 h."),
    q("l30", "diff", "SLCE probable (scénario A) : conduite", ["Conservateur en 1re intention, réévaluation à 6-12 semaines"], ["Fasciotomie d'emblée", "Arrêt définitif du sport", "Immobilisation plâtrée"], "sp_logf", "65-69 % de succès sans chirurgie."),
    q("l31", "diff", "AOMI contre syndrome des loges (CR 2024) :", ["Dans les loges, la loge est dure et la récupération plus lente ; dans l'AOMI, les symptômes s'estompent vite"], ["Aucune différence", "L'AOMI ne touche que les enfants", "Les loges n'existent qu'au bras"], "sp_o1411", "Diagnostic différentiel du CR 14/11/2024."),
    q("l32", "diff", "Claudication du canal lombaire étroit (CR 2024) :", ["Symptômes bilatéraux, majorés en extension du tronc, soulagés en flexion"], ["Symptômes unilatéraux soulagés en extension", "Douleur de la loge antérieure seule", "Pouls abolis au repos"], "sp_o1411", "À différencier de la claudication vasculaire."),
    q("l33", "diff", "Index cheville / bras normal selon le CR 2024 :", ["Entre 0,9 et 1,3"], ["Entre 0,1 et 0,3", "Exactement 2", "Au-dessus de 1,5"], "sp_o1411", "Au-dessus : calcification ; en dessous : occlusion."),
    q("l34", "diff", "Index cheville / bras sous 0,5 :", ["Orientation immédiate aux urgences"], ["Kiné intensive", "Résultat normal", "Signe de calcification"], "sp_o1411", "Le CR donne 0,5 comme seuil pour faire de la kiné."),
    q("l35", "diff", "Cas MMA : index 1 au repos et 0,7 à l'effort. Conseil :", ["Écho-doppler en dynamique (et mesure de pression)"], ["Rien, c'est normal", "Fasciotomie immédiate", "Arrêt du sport à vie"], "o2111", "La douleur apparaît à l'effort : l'examen doit être dynamique."),
    q("l36", "obj", "Les 5 cibles cliniques du SLCE (plusieurs réponses) :", ["Reculer les symptômes", "Réduire la contrainte mécanique", "Décider à temps d'orienter", "Rendre le patient autonome"], ["Supprimer toute activité"], "sp_logd", "La 5e : maintenir la condition physique."),
    q("l37", "obj", "Indicateur de « reculer les symptômes » :", ["Temps ou distance avant la douleur au test standardisé"], ["Couleur de la peau au repos", "Taille de la loge à l'IRM", "Poids du patient"], "sp_logd", "Mesure à l'effort, puisque l'examen au repos est normal."),
    q("l38", "ttt", "Les deux piliers du traitement conservateur :", ["La charge et la technique de course"], ["Le massage et les ultrasons", "Le repos strict et la glace", "Les étirements passifs et le TENS"], "sp_logd", "Diapo 16."),
    q("l39", "ttt", "Moduler la charge dans le SLCE :", ["Baisser le volume sous le seuil d'apparition, sans arrêt total"], ["Arrêt total de 6 mois", "Augmenter le volume pour habituer la loge", "Courir jusqu'à 8/10"], "sp_logf", "Et suspendre fractionné, sprints, côtes et descentes."),
    q("l40", "ttt", "Effets du gait retraining rapportés (plusieurs réponses) :", ["Pression après la course − 51 % (Diebal 2012)", "Distance parcourue + 43 % (Helmhout 2015)"], ["Disparition de la loge", "Allongement de la foulée"], "sp_logd", "La foulée est RACCOURCIE."),
    q("l41", "ttt", "Les 4 leviers du gait retraining (plusieurs réponses) :", ["Attaque médio-pied", "Cadence + 5 à + 10 %", "Foulée raccourcie", "Posture engagée"], ["Attaque talon marquée"], "sp_logd", "Diapo 17."),
    q("l42", "ttt", "Exercice à NE PAS proposer dans un SLCE de la loge antérieure :", ["Endurance à haute répétition du tibial antérieur"], ["Montées sur pointes 3 × 12-15", "Gainage", "Step-down"], "sp_logf", "Il reproduit la douleur."),
    q("l43", "ttt", "Montées sur pointes (diaporama) :", ["3 × 12-15, 2 s de montée et 3 s de descente, genou tendu et fléchi"], ["1 × 100 le plus vite possible", "10 × 50 jambe tendue seulement", "Isométrique 5 min"], "sp_logd", "2-3 fois par semaine."),
    q("l44", "ttt", "Releveurs à l'élastique léger : consigne", ["2-3 × 10-12 lentement, stop si brûlure ou tension de loge"], ["Jusqu'à l'épuisement", "Avec charge lourde", "Jamais d'arrêt"], "sp_logd", "Précaution clinique."),
    q("l45", "ttt", "Douleur tolérée pendant la reprise dans le SLCE :", ["≤ 3/10, disparue en moins de 15 min, nulle à J+1"], ["≤ 8/10", "0/10 obligatoire à chaque instant", "Peu importe"], "sp_logf", "Règle de dosage."),
    q("l46", "ttt", "Écart minimal entre deux séances d'impact :", ["48 h"], ["6 h", "1 semaine", "Aucun"], "sp_logd", "Pour protéger le mollet et l'Achille."),
    q("l47", "ttt", "Retrait du métronome :", ["Après 4-6 séances supervisées, progressivement"], ["Dès la 1re séance", "Jamais", "Après 1 an"], "sp_logd", "Vogels 2022 : estompage du guidage."),
    q("l48", "ttt", "Récupération de plus de 15 min ou douleur à J+1 :", ["Réduire le volume de 20 à 30 % pendant 1-2 séances"], ["Doubler le volume", "Arrêter définitivement", "Ignorer"], "sp_logf", "Feu orange."),
    q("l49", "ttt", "Paresthésies ou échec après 6-12 semaines :", ["Arrêt de la course et avis médical"], ["Augmenter la cadence", "Masser plus longtemps", "Continuer sans changement"], "sp_logd", "Diapo 21."),
    q("l50", "ttt", "Options médicales citées (plusieurs réponses) :", ["Toxine botulique (− 60 % de pression)", "Fasciotomie (environ 80 % de reprise)"], ["Plâtre de 6 semaines"], "sp_logd", "Diapo 16."),
    q("l51", "ttt", "Séance type de 40 min (diaporama) :", ["5 min de carnet, 15 min de tapis et vidéo, 15 min de renforcement, 5 min de consignes"], ["40 min de massage", "40 min de course libre", "20 min de TENS et 20 min de glace"], "sp_logd", "Proposition de progression sur 6 semaines."),
    q("l52", "ttt", "Semaines 1-2 de la progression :", ["Tapis : 1 min de foulée / 2-3 min de marche rapide, vélo, mollet isométrique et concentrique"], ["Fartlek et côtes", "30-45 min continu sans métronome", "Pliométrie intense"], "sp_logd", "Phase « apprendre »."),
    q("l53", "rts", "Critère fonctionnel de retour au sport après SLCE :", ["LSI ≥ 90 %, sans compensation ni valgus dynamique"], ["LSI ≥ 50 %", "Pas de critère fonctionnel", "Saut à 2 m"], "sp_logf", "Plus le contrôle maintenu en fatigue."),
    q("l54", "rts", "Surveillance après l'effort à la reprise (plusieurs réponses) :", ["Raideur disparue en 15-30 min", "Pas de douleur à 1-2 h", "Pas de gonflement du mollet à 12-24 h"], ["Douleur à 7/10 le lendemain acceptée"], "sp_logd", "Diapo 27."),
    q("l55", "rts", "Questionnaires cités pour la kinésiophobie et la fonction (plusieurs réponses) :", ["FAAM (Sport)", "LEFS", "I-PRRS"], ["MMSE"], "sp_logd", "I-PRRS : préparation psychologique au retour."),
    q("l56", "rts", "Un seul paramètre modifié par semaine, dans l'ordre :", ["Fréquence → durée → intensité ou dénivelé"], ["Intensité → dénivelé → fréquence", "Tous en même temps", "Durée → vitesse maximale"], "sp_logf", "Éviter toute élévation brutale de la pression dans la loge."),
    q("l57", "rts", "Symptômes au même seuil après 3 mois de rééducation bien conduite :", ["Discuter une aponévrotomie (fascia trop inextensible)"], ["Continuer 2 ans de plus", "Augmenter les impacts", "Rien, c'est normal"], "sp_logd", "Limite du traitement conservateur."),
    q("l58", "edu", "Règle des 3 feux : feu ORANGE", ["Douleur > 3/10, précoce, récupération lente ou douleur à J+1 : réduire et informer"], ["Gêne ≤ 3/10 disparue en 15 min : continuer", "Paresthésies et pied froid : urgence", "Aucune douleur : arrêter"], "sp_logd", "Vert = continuer ; rouge = urgence."),
    q("l59", "edu", "Contenu du carnet de suivi (plusieurs réponses) :", ["Minute d'apparition de la douleur", "Douleur à J+1", "Cadence et attaque du pied"], ["Couleur des chaussettes"], "sp_logd", "Durée, distance, allure, EN, récupération…"),
    q("l60", "cas24", "Cas MMA : montées sur pointe 60 à gauche, 39 à droite avec la douleur familière. Interprétation :", ["Déficit d'endurance du mollet droit qui réveille la douleur"], ["Résultat normal", "Fracture de fatigue certaine", "Lésion du LCA"], "o2111", "Le test se fait d'abord du côté sain, face à un mur."),
    q("l61", "cas24", "Cas MMA : Lasègue et Slump avec douleur non familière :", ["Tests négatifs : pas de piste neurologique"], ["Tests positifs", "Sciatique certaine", "Test à refaire 20 fois"], "o2111", "Seule la douleur familière rend le test positif."),
    q("l62", "cas24", "Traileuse adressée pour « tendinopathie patellaire », 20 km sans douleur sur le plat, symptômes en montée :", ["Penser à une piste vasculaire et mesurer avant / après l'effort"], ["Renforcer en excentrique sans réfléchir", "Infiltration immédiate", "Arrêter tout sport"], "sp_o1411", "Pas de douleur à la palpation, à l'étirement ni à la mise en charge."),
    q("l63", "cas24", "Rééducation d'une AOMI (CR 14/11/2024) :", ["Aérobie sous-maximal (80 % maximum) en interval training, sans aller jusqu'à la claudication"], ["Effort maximal jusqu'à la claudication à chaque séance", "Repos strict", "Uniquement des étirements"], "sp_o1411", "6-12 semaines pour voir des résultats.")
  );
  loges.patients.push(
    { id: "sp_p_mma", nom: "Mathis, 21 ans · douleur du mollet droit à l'effort (MMA, pratique simulée 21/11/2024)", origine: "cours", src: "o2111", desc: "Depuis 3-4 ans ; pic de douleur à l'arrêt (15-20 s) ; EVA 6/10 ; pas de douleur la nuit ; index cheville / bras 0,7 à l'effort.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique", eva: 6 }] } },
    { id: "sp_p_trail", nom: "Traileuse de 26 ans · « tendinopathie patellaire » à l'effort en montée (CR 14/11/2024)", origine: "cours", src: "sp_o1411", desc: "Coups de poignard au tendon rotulien et crampes du mollet après 4-5 km de trail ; 20 km sur le plat sans douleur.", attrs: { douleurs: [{ zone: "genouD", type: "mecanique" }, { zone: "molletD", type: "mecanique" }] } },
    { id: "sp_p_slce", nom: "Coureur de trail de 24 ans · SLCE antérieur bilatéral (cas d'entraînement)", origine: "invente", src: "sp_logf", desc: "Tension et fourmillements des deux jambes après 25 min de course, toujours au même seuil ; disparaît en 10 min ; examen normal au repos.", attrs: { douleurs: [{ zone: "molletD", type: "mecanique", eva: 5 }, { zone: "molletG", type: "mecanique", eva: 5 }] } },
    { id: "sp_p_sla", nom: "Footballeur de 19 ans · coup de pied sur la jambe, douleur intense (cas d'entraînement)", origine: "invente", src: "sp_logd", desc: "Contusion il y a 5 h ; douleur intense au repos, loge très dure, pied froid, fourmillements.", attrs: { oedeme: ["molletD"], douleurs: [{ zone: "molletD", type: "inflammatoire", eva: 9 }], anxiete: true } }
  );
  loges.cas.push(
    CAS({ id: "sp_c_mma", origine: "cours", src: ["o2111", "sp_n2111"], patient: "sp_p_mma", titre: "Douleur du mollet droit à l'effort chez un étudiant pratiquant le MMA (pratique simulée 21/11/2024, cas complet)",
      fiche: "Mathis, 21 ans, étudiant en 2e année de kiné, MMA 2 fois par semaine, musculation, course à l'école ; douleur du mollet droit à l'effort depuis 3-4 ans, avec un pic à l'arrêt. (L'anamnèse seule est aussi dans la fiche « Déchirure musculaire ».)",
      anam: [
        ["Pourquoi viens-tu ?", "Douleurs fortes du mollet droit quand il court, trottine, fait des talons-fesses ou des montées de genoux ; le pic arrive au moment où il s'arrête.", 1],
        ["Depuis quand ? Qu'avais-tu changé à l'époque ?", "Au moins 3-4 ans (entre la boxe et le MMA) ; rien de spécial. Semelles orthopédiques vers 10-12 ans.", 1],
        ["Peux-tu décrire la douleur et son évolution pendant l'effort ?", "Comme une forte contraction, progressive ; plus forte en dénivelé ; pic de 15-20 s à l'arrêt puis plus rien ; EVA 6/10.", 1],
        ["Où exactement ? Ça descend ?", "Bas du mollet, postéro-interne, vers la voûte plantaire ; un peu à la cheville.", 1],
        ["Essoufflement ? Antécédents cardiaques dans la famille ?", "Non (piste vasculaire à garder en tête).", 1],
        ["Ça ressemble à une crampe ? L'étirement réveille-t-il la douleur ?", "Presque une crampe ; l'étirement tire sur l'Achille mais ne réveille pas la douleur.", 1],
        ["La douleur te réveille-t-elle la nuit ?", "Non, jamais.", 1],
        ["Examens et traitements déjà faits ?", "Aucun examen ; kiné (électrodes, massages) sans avis médical, sans résultat.", 1],
        ["Volume de sport par semaine ?", "Environ 10 h (MMA, course, musculation) ; avant : basket, judo, boxe sans blessure.", 2],
        ["Chaussures, semelles ?", "Conseillé en magasin (attaque talon) ; semelles de course portées 1 an il y a 5 ans.", 2],
        ["Sommeil, tabac, alcool, hydratation ?", "Dort 5-6 h ; ni tabac ni alcool ; au moins 1,5 L d'eau.", 2],
        ["Que se passe-t-il quand tu ne t'entraînes pas ?", "Rien, sauf en promenant son chien en dénivelé.", 2],
        ["Consommes-tu beaucoup de produits laitiers ?", "Question posée en 2024 avec une affirmation fausse (« pro-inflammatoires ») : inutile ici.", 3]
      ],
      bil: [
        ["Morpho-statique (après 5-6 pas, arrêt net)", "Affaissement de la voûte, hyperextension du genou droit, calcanéum droit en valgus, jambe droite en rotation externe.", true],
        ["Douleur", "Progressive à l'effort, pic à l'arrêt, 6/10, pas nocturne.", true],
        ["Palpation au repos (Achille, côtés, sous la malléole médiale)", "Non douloureuse (dans les loges, on palpe après l'effort).", true],
        ["Contraction résistée et répétée en flexion plantaire", "Réveille peu la douleur familière.", true],
        ["Étirement du mollet (couché puis debout)", "Ne réveille pas la douleur familière.", true],
        ["Montées sur pointe unipodales (côté sain d'abord)", "60 à gauche (fatigue) contre 39 à droite (douleur familière 5/10).", true, ["sp_heelraise"]],
        ["Lasègue et Slump", "Négatifs (douleur non familière) : pas de piste neurologique.", true, ["sp_lasegue", "sp_slump"]],
        ["Index cheville / bras au repos puis à l'effort", "1 au repos ; à l'effort (escaliers, footing sur la pointe des pieds, 6/10) : 10/14 = 0,7.", true, ["sp_abpi"]],
        ["Équilibre sur pointes et arches", "Tremble en bipodal ; unipodal droit impossible sans appui ; mieux sur l'arche externe que sur l'arche interne.", true],
        ["Side hop et SEBT modifié", "Side hop : 5,53 s à gauche, 7,50 s à droite, aucune absorption (bruit à chaque impact) ; SEBT : qualité globalement bonne.", true, ["sidehop", "sebt"]],
        ["Muscles intrinsèques du pied", "Présents mais « ne servent à rien » en dynamique.", true, ["sp_intrinseques"]],
        ["Radiographie (exostose ?)", "Pas possible en tant que kiné : on oriente si besoin.", false],
        ["Mesure de la pression dans la loge", "Acte médical : on la conseille, on ne la fait pas.", false, ["sp_pression"]]
      ],
      choix: [
        ["Hypothèses", "Coche les hypothèses retenues dans le cours, par ordre de probabilité.", [
          ["1. Tendinopathie (même sans triade complète : une tendinopathie de surcharge peut ne pas faire mal à la palpation ni à l'étirement)", true, "Synthèse du cours."],
          ["2. Origine vasculaire (index 0,7 à l'effort)", true, "D'où l'écho-doppler en dynamique."],
          ["3. Origine neurologique", true, "Écartée par le Lasègue et le Slump négatifs."],
          ["Début de syndrome des loges possible", true, "Conseil : mesure de pression à l'effort."],
          ["Bursite", false, "Aucun signe inflammatoire, impossible de faire 10 h de sport par semaine avec une vraie bursite."],
          ["Rupture du tendon d'Achille", false, "Pas de traumatisme, douleur d'effort ancienne."]
        ], "o2111"],
        ["Conduite et traitement", "Coche les propositions du cours.", [
          ["Conseiller une écho-doppler en dynamique et une mesure de pression", true, "La douleur n'apparaît qu'à l'effort."],
          ["Travailler le contrôle moteur du membre inférieur droit, dans les gestes de SON sport", true, "Plan de M. Gontier."],
          ["Désensibiliser le tibial postérieur et le tendon d'Achille", true, "Plan de M. Gontier."],
          ["Ischio-jambiers pour diminuer l'hyperextension du genou", true, "Plan de M. Gontier."],
          ["Muscles intrinsèques du pied, surtout sur la pointe des pieds (planche à l'espalier)", true, "Meilleure solution selon le cours."],
          ["Interval training à 80 %", true, "Proposition du CR."],
          ["Électrodes et massages seuls, comme avant", false, "Sans résultat depuis 3-4 ans."]
        ], "o2111"]
      ],
      corr: `<p><b>Raisonnement du cours</b> : douleur d'effort avec pic à l'arrêt, sans douleur nocturne. On teste successivement le tendon (palpation, contraction, étirement, endurance), le nerf (Lasègue, Slump), le vaisseau (index cheville / bras au repos puis à l'effort poussé jusqu'à la douleur). L'index passe de 1 à 0,7 à l'effort → <b>écho-doppler dynamique</b>, et une mesure de pression pour ne pas rater un syndrome des loges débutant.</p>
<p>En parallèle : contrôle moteur (pointes, arches, side hop sans absorption), muscles intrinsèques, ischio-jambiers, désensibilisation tibial postérieur et Achille.</p>
${W("Remarques du cours à retenir : palper les loges APRÈS l'effort ; tester debout en appui unilatéral ; côté sain d'abord. La question sur les produits laitiers « pro-inflammatoires » et les bas de contention pour un syndrome des loges ne sont pas des recommandations validées (voir Remarques MSP).")}` }),
    CAS({ id: "sp_c_trail", origine: "cours", src: ["sp_o1411"], patient: "sp_p_trail", titre: "Traileuse de 26 ans envoyée pour une « tendinopathie patellaire » (CR OTR 14/11/2024)",
      fiche: "Femme de 26 ans (BMI 20), bonne coureuse (semi-marathons), sans antécédent ; 18 séances prescrites pour une tendinopathie patellaire.",
      anam: [
        ["Quand les douleurs apparaissent-elles exactement ?", "En trail en Guadeloupe : après 4-5 km, coups de poignard dans le tendon rotulien, crampes du mollet et du quadriceps qui se « congestionne » ; besoin de marcher, ce qui soulage ; idem les jours suivants.", 1],
        ["Et sur le plat ?", "En Belgique, 20 km sur le plat sans aucune douleur ; symptômes revenus dans un trail en terrils (montées).", 1],
        ["Depuis quand courez-vous, à quelle fréquence ?", "Bonne coureuse, semi-marathons sans problème.", 1],
        ["Antécédents, tabac, hygiène de vie ?", "Aucun antécédent, hygiène de vie « parfaite ».", 1],
        ["Douleur à la palpation, à l'étirement, à la mise en charge ?", "Non : peu compatible avec une tendinopathie.", 1],
        ["Animal de compagnie ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Reproduire les symptômes sur tapis en pente", "Au bout de quelques kilomètres, elle doit arrêter.", true, ["sp_effortsl"]],
        ["Triade tendineuse (palpation, étirement, contraction en charge)", "Négative.", true],
        ["Pression artérielle ou pouls périphériques avant et après l'effort", "Pour objectiver une atteinte artérielle (index cheville / bras).", true, ["sp_abpi"]],
        ["Palpation de la loge après l'effort", "Diagnostic différentiel des loges (loge dure, récupération lente).", true],
        ["Renforcement excentrique du tendon rotulien d'emblée", "Pas avant d'avoir revu le diagnostic.", false]
      ],
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["La tendinopathie patellaire est peu probable", true, "Pas de douleur à l'examen et 20 km sans douleur sur le plat."],
          ["Piste vasculaire : la demande en oxygène en montée dépasse ce que les vaisseaux apportent", true, "Explication du CR."],
          ["Dans les loges, la loge est dure et la récupération plus lente", true, "Différence avec l'AOMI donnée par le CR."],
          ["Il faut appliquer la prescription sans la discuter", false, "Regard critique : le diagnostic posé ne colle pas à la clinique."]
        ], "sp_o1411"],
        ["Si une atteinte artérielle est confirmée", "Coche la rééducation proposée dans le CR.", [
          ["Travail aérobie sous-maximal (80 % maximum) en interval training", true, "Rééducation de l'AOMI."],
          ["6 à 12 semaines pour voir des résultats", true, "Délai donné."],
          ["Aller jusqu'à la claudication à chaque séance", false, "Jamais : stress oxydatif, œdème inflammatoire."],
          ["Le ressenti du patient guide l'adaptation de l'exercice", true, "Excellent marqueur selon le CR."]
        ], "sp_o1411"]
      ],
      corr: `<p><b>Leçon du cas</b> : un diagnostic de prescription (« tendinopathie patellaire ») doit être confronté à la clinique. Pas de douleur à la palpation, à l'étirement ni à la mise en charge, et 20 km sans douleur sur le plat : la piste tendineuse ne tient pas. Les symptômes d'effort en montée (crampes, congestion, arrêt obligé) font chercher une cause <b>vasculaire</b> (mesures avant et après l'effort, index cheville / bras) et faire le diagnostic différentiel avec un <b>syndrome des loges</b>.</p>
${W("Le CR écrit « Arthropathie » oblitérante des membres inférieurs : il s'agit de l'ARTÉRIOPATHIE oblitérante (AOMI). Ses chiffres (un fumeur sur deux, 20 % de décès à 5 ans) ne sont pas sourcés (voir Remarques MSP).")}` }),
    CAS({ id: "sp_c_slce", origine: "invente", src: ["sp_logf", "sp_logd"], patient: "sp_p_slce", titre: "SLCE antérieur bilatéral chez un coureur de trail (cas d'entraînement)",
      fiche: "Cas inventé à partir de la fiche pratique : 24 ans, trail ; a doublé son volume avant une course ; tension et fourmillements du dos des deux pieds après 25 min, toujours au même moment ; disparaît en 10 min à l'arrêt ; examen au repos normal ; déjà vu 3 thérapeutes.",
      anam: [
        ["Hausse de charge, terrain, chaussures ?", "Volume doublé en 6 semaines, nouvelles chaussures.", 1],
        ["Apparition au même seuil ?", "Toujours vers 25 min, même allure.", 1],
        ["Disparition au repos, en combien de temps ?", "En une dizaine de minutes.", 1],
        ["Un ou deux côtés ?", "Les deux jambes, devant.", 1],
        ["Douleur au repos, la nuit, pied froid, faiblesse persistante ?", "Non.", 1],
        ["Examens et traitements déjà faits ?", "Massages et étirements sans effet (errance diagnostique).", 2]
      ],
      bil: [
        ["Examen au repos (palpation, amplitudes, force, neuro)", "Normal : on ne conclut pas sur un repos normal.", true],
        ["Test d'effort provocateur standardisé sur tapis", "Tension et fourmillements à 24 min, EVA 5/10, disparition en 10 min.", true, ["sp_effortsl"]],
        ["Bilan neurologique avant et après l'effort", "Hypoesthésie transitoire du dos du pied après l'effort.", true],
        ["Analyse vidéo de la foulée", "Attaque talon, foulée longue (overstriding), cadence basse.", true],
        ["Montées sur pointe unipodales", "Endurance symétrique.", true, ["sp_heelraise"]],
        ["Test de Charlopain", "Reproduit une tension antérieure.", true, ["sp_charlopain"]],
        ["Mesure de pression par cathéter au cabinet", "Acte médical, pas un bilan kiné.", false, ["sp_pression"]]
      ],
      choix: [
        ["Décision", "Coche les propositions justes.", [
          ["Scénario A : SLCE probable, conservateur en 1re intention", true, "Seuil reproductible, disparition au repos, examen normal."],
          ["Baisser le volume sous le seuil, sans arrêt total ; suspendre fractionné, côtes, descentes", true, "Moduler la charge."],
          ["Gait retraining : médio-pied, cadence + 5 à 10 %, foulée raccourcie, métronome", true, "Pilier du traitement."],
          ["Endurance du tibial antérieur à haute répétition", false, "Reproduit la douleur."],
          ["Réévaluer à 6-12 semaines et orienter si inchangé", true, "Décider à temps."],
          ["Fasciotomie d'emblée", false, "Seulement après échec du conservateur bien conduit."]
        ], "sp_logf"]
      ],
      corr: `<p>Tableau typique de SLCE de la loge antérieure : seuil fixe, disparition au repos, examen normal au repos, sportif d'endurance, hausse de charge. Plan : éducation (comprendre la loge, carnet de suivi, 3 feux), charge sous le seuil, gait retraining sur tapis (6 semaines : apprendre, consolider, automatiser), renforcement du triceps sural et stabilité, cross-training ; dosage + 10 %/semaine, ≤ 3/10, 0 à J+1 ; réévaluation sur 2 séances de suite ; retour sur critères (test d'effort sans symptôme, LSI ≥ 90 %, FAAM Sport, LEFS).</p>` }),
    CAS({ id: "sp_c_sla", origine: "invente", src: ["sp_logd", "sp_logf"], patient: "sp_p_sla", titre: "Coup de pied sur la jambe : syndrome des loges AIGU ? (cas d'entraînement)",
      fiche: "Cas inventé à partir du diaporama : footballeur de 19 ans, coup de pied sur la jambe droite il y a 5 h ; douleur qui augmente au repos, loge très dure, pied froid, fourmillements.",
      choix: [
        ["Que fais-tu ?", "Coche les conduites justes.", [
          ["C'est une urgence : orientation immédiate", true, "Scénario C : douleur intense au repos, loge dure, pied froid, déficit neurologique."],
          ["La fasciotomie est à envisager sous 6 h", true, "Au-delà de 6-8 h, risque de nécrose irréversible."],
          ["Faire un test d'effort sur tapis pour reproduire la douleur", false, "Jamais dans l'aigu."],
          ["Appliquer un bandage compressif serré et le renvoyer chez lui", false, "La compression est un facteur du syndrome aigu."],
          ["Douleur à l'étirement passif : signe d'alarme qui justifie la fasciotomie urgente", true, "Diaporama : fasciotomie urgente dès la douleur à l'étirement."]
        ], "sp_logd"]
      ],
      corr: `<p>Syndrome des loges <b>aigu</b> traumatique (contusion directe) : urgence vitale et fonctionnelle. Le kiné ne traite pas : il reconnaît les signes (douleur intense au repos, loge dure, pied pâle ou froid, déficit neurologique, douleur à l'étirement) et oriente immédiatement. Complications : contracture de Volkmann, nécrose, rhabdomyolyse.</p>` })
  );

  // ---------------------------------------------------------------------------------
  // FICHE : SYNDROME DE LA BANDELETTE ILIO-TIBIALE (essuie-glace)
  // ---------------------------------------------------------------------------------
  const itb = {
    id: "sp_itb", cell: "sport", titre: "Syndrome de la bandelette ilio-tibiale (SBIT, « syndrome de l'essuie-glace ») du coureur", court: "Bandelette ilio-tibiale",
    statut: "CR sport du 15/10/2026 (présentation de la pathologie) et cours 1 (24/09/2026) ; deux synthèses d'étudiants (D) ; tests du cours hanche. Aucun patient réel de SBIT dans les CR : le mini-cas de ton quiz « Jade cluedo » et deux cas d'entraînement servent d'exercices. Les deux autres cas du 15/10 (Janelle, Manon) sont dans les fiches « Tendinopathies du sportif » et « Genou du sportif ».",
    resume: [
      "<b>SBIT</b> (syndrome de la bandelette ilio-tibiale, « essuie-glace ») : cause fréquente de douleur de la <b>face latérale du genou</b>, surtout chez le <b>coureur</b> ; douleur près de l'<b>épicondyle latéral du fémur</b>, un peu au-dessus de l'interligne.",
      "<b>Anatomie</b> : la bandelette est un épaississement du fascia lata, reliée au <b>TFL</b> (tenseur du fascia lata) et au <b>grand fessier</b> ; elle s'insère sur le tibia au <b>tubercule de Gerdy</b>.",
      "<b>Modèle actuel = COMPRESSION</b> des tissus sensibles entre la bandelette et l'épicondyle latéral, plutôt qu'un simple frottement (l'ancien modèle « frottement / inflammation » est dépassé).",
      "<b>Angle</b> : douleur souvent reproduite autour de <b>20-30° de flexion</b> (indicatif, ne suffit pas au diagnostic) ; une synthèse précise 25-35° avec la hanche en extension (descente).",
      "<b>Facteurs</b> (multifactoriel) : surcharge (hausse trop rapide du volume, de l'intensité ou de la fréquence ; reprise trop chargée), flexions-extensions répétées (course, cyclisme), descentes, foulée étroite (adduction de hanche), faiblesse des abducteurs (moyen fessier) sans être une cause systématique, raideur de la bandelette (rôle incertain).",
      "<b>Anamnèse</b> : charge et changements récents (chaussures, terrain, dénivelé, fréquence, intensité) ; localisation exacte ; début progressif ou brutal ; moment d'apparition pendant l'effort ; blocages, dérobements, claquements, fourmillements (orientent vers un autre diagnostic) ; antécédents ; traitements ; objectifs.",
      "<b>Signes</b> : douleur vive ou brûlure de la face externe du genou après une certaine durée ou distance, parfois vers la face externe du mollet ; en général <b>ni gonflement ni blocage</b> ; chaleur possible ; bandelette épaisse et douloureuse à la palpation.",
      "<b>Tests</b> : <b>Noble</b> (compression à l'interligne + flexions-extensions actives), <b>Renne</b> (unipodal, squat léger : douleur familière vers 30°), <b>Thomas</b>, <b>Ely</b> ; <b>Ober</b> « bof » (faux positifs : le patient ne se relâche pas, mieux vaut laisser la jambe sur la table) ; mobilité de la tête de la fibula.",
      "<b>Si le patient tangue</b> en avant ou en arrière au test de Renne : tester les fléchisseurs et extenseurs du tronc (Shirado, Sorensen).",
      "<b>Diagnostic différentiel</b> : SFP, fracture de stress du fémur distal, tendinopathie glutéale, douleur lombaire référée, atteinte du ligament collatéral fibulaire (varus) ; imagerie inutile sauf pour exclure.",
      "<b>Douleur tolérée : 0/10</b> pendant la séance (cours 1 : on comprime la bourse ; une bursite ne se traite que par les médicaments).",
      "<b>Traitement</b> : adapter la charge (douleur pendant, après, le lendemain) ; glace 10-15 min ; détente et mobilisations hanche et genou ; étirements selon les besoins ; renforcement des <b>abducteurs et extenseurs de hanche</b> ; exercices spécifiques progressifs ; éducation (surcharge, récupération) ; modulation de la douleur et double tâche.",
      "<b>Reprise de la course</b> : d'abord sur le PLAT, puis durée, intensité et enfin dénivelé ; les descentes et le trail en dernier ; technique : cadence plus élevée, foulée plus large, genou plus fléchi à l'attaque, courir « avec moins de bruit »."
    ],
    pro: [
      { id: "def", titre: "1. Définition, anatomie, mécanisme et facteurs", src: ["sp_1510", "sp_itbd2", "sport1", "sp_cluedo"], html: `
<p>Le <b>syndrome de la bandelette ilio-tibiale</b> (SBIT), parfois appelé syndrome de friction de la bandelette ou « syndrome de l'essuie-glace », est une cause fréquente de douleur sur la <b>face latérale du genou</b>, notamment chez les <b>coureurs</b>. La douleur siège près de l'<b>épicondyle latéral du fémur</b>, légèrement au-dessus de l'interligne articulaire.</p>
<p><b>Anatomie</b> : la bandelette ilio-tibiale est un épaississement du <b>fascia lata</b>, reliée au <b>tenseur du fascia lata (TFL)</b> et au <b>grand fessier</b> ; elle descend sur la face latérale de la cuisse et s'insère sur le tibia proximal, au <b>tubercule de Gerdy</b>.</p>
<p><b>Mécanisme</b> : lors des flexions-extensions répétées du genou, les tissus sensibles situés <b>sous</b> la bandelette (entre elle et l'épicondyle latéral) peuvent être <b>comprimés</b>. Le modèle actuel met l'accent sur la <b>compression</b> plutôt que sur une simple friction. La douleur est souvent reproduite lors d'activités répétitives, parfois autour de <b>20-30° de flexion</b> : cet angle est indicatif et ne suffit pas à poser le diagnostic. <b>Cercle vicieux</b> : la répétition des contraintes irrite localement les tissus et augmente leur sensibilité.</p>
${T([["Surcharge d'entraînement", "Augmentation trop rapide du volume, de l'intensité ou de la fréquence ; reprise après une pause avec une charge trop importante par rapport aux capacités"], ["Répétition des flexions-extensions", "Course à pied, cyclisme"], ["Descentes, foulée étroite", "Synthèse « coureur » : hausse des descentes, foulée étroite avec adduction de hanche importante"], ["Faiblesse des abducteurs de hanche (moyen fessier)", "Peut altérer le contrôle du bassin et du membre inférieur, sans être systématiquement une cause directe"], ["Altérations biomécaniques", "Adduction de hanche accrue, modification de la rotation du genou"], ["Raideur de la bandelette, anatomie individuelle", "Facteurs potentiellement contributifs, rôle exact incertain"]], ["Facteur", "Détail"])}
<p>Le problème est <b>multifactoriel</b> : charge d'entraînement + contraintes mécaniques + caractéristiques individuelles. Une augmentation non progressive de la charge est un facteur de risque important, car elle dépasse la capacité d'adaptation des tissus.</p>
<p><b>Mots-clés du cours 1 (Papalia)</b> : TFL, course à pied, surcharge, compression, renforcement, bourse, core stability (stabilité du tronc), genou, hanche, sacro-iliaque : le bilan ne se limite pas au genou.</p>
${W("Ton quiz « Jade cluedo » décrit encore le SBIT comme une « inflammation par frottements répétés » de la bandelette sur le condyle. Le CR 2026 (prioritaire) parle de COMPRESSION des tissus sous-jacents : c'est la version à donner à l'examen (voir Remarques MSP).")}` },
      { id: "anam", titre: "2. Anamnèse ciblée", src: ["sp_1510", "sp_itbd2"], html: `
${T([["Antécédents sportifs", "Augmentation récente de la charge, reprise après une pause, épisode de surmenage ?"], ["Modifications récentes", "Chaussures, terrain, dénivelé, fréquence, intensité ?"], ["Localisation", "Précisément à la face latérale du genou, ou vers la cuisse, la hanche ?"], ["Mode d'apparition", "Progressif au fil des entraînements ou brutal après un événement ?"], ["Caractéristiques", "Intensité (EVA au repos et à l'effort), type (brûlure, douleur vive, gêne), évolution pendant l'effort"], ["Facteurs aggravants / soulageants", "Course, DESCENTE, escaliers, flexion du genou ; diminue-t-elle au repos ?"], ["Évolution pendant l'effort", "À quel moment (durée, distance), augmente-t-elle, persiste-t-elle après ?"], ["Symptômes associés", "Blocages, dérobements, claquements douloureux, perte de mobilité, engourdissements, fourmillements (diagnostic différentiel)"], ["Raideur matinale, douleur au repos ou nocturne", "Pour écarter une autre cause"], ["Antécédents médicaux et chirurgicaux", "Rachis, bassin, hanche, genou, cheville"], ["Historique", "Épisodes similaires ? traités ? guéris complètement ?"], ["Traitements entrepris", "Kiné, repos, médicaments, exercices : efficacité ?"], ["Contexte sportif", "Sport, niveau, nombre d'entraînements, kilométrage, récupération"], ["Objectifs, échéances", "Court, moyen, long terme ; activités à reprendre sans douleur"], ["Retentissement", "AVJ, performance, qualité de vie"], ["Attentes", "Motivation, capacité à adapter temporairement sa pratique"]], ["Thème", "Questions"])}
<p><b>Synthèse « coureur »</b> : rechercher systématiquement une <b>augmentation du volume</b> de course et des <b>descentes</b>.</p>` },
      { id: "bilans", titre: "3. Bilans : quoi faire et comment", src: ["sp_1510", "sp_itbd1", "sp_itbd2", "hanche", "sp_bilmusc"], html: `
${T([
["Constat d'attitude", "Bascule du bassin (déficit du moyen fessier), inégalité de longueur des MI (ILMI), voûte plantaire faible, asymétrie des fessiers ou des quadriceps.", "Oriente vers la hanche et le contrôle."],
["Douleur", "Face externe du genou, vive ou brûlure, après une certaine durée ou distance ; parfois vers la face externe du mollet ; vers 20-30° de flexion ; EVA au repos et à l'effort.", "En général ni gonflement ni blocage (sinon : autre diagnostic)."],
["Cutané-trophique, palpation", "Chaleur au condyle externe, œdème possible ; bandelette épaisse et douloureuse à la palpation.", "Utile."],
["Articulaire", "Degrés de liberté de la fibula : hypomobilité possible de la tête de la fibula.", "Intéressant selon le CR."],
["Test d'Ober", "Décubitus latéral, abduction-extension puis descente en adduction.", "« Bof » : faux positifs fréquents par manque de relâchement → préférer laisser la jambe sur la table."],
["Test de Thomas", "Psoas : la jambe se lève-t-elle ? En bord de table : le pied part-il vers l'extérieur (manque d'extensibilité) ?", "Utile."],
["Test de Noble", "Sur le dos, hanche et genou à 90°, compression de la bandelette à l'interligne + flexions-extensions actives (variante modifiée en décubitus latéral, hanche en extension).", "Test de provocation."],
["Test d'Ely", "Sur le ventre, flexion maximale du genou, comparer gauche et droite (aller au maximum).", "Droit fémoral."],
["Test de Renne (fonctionnel)", "Debout en appui unipodal sur la jambe douloureuse, flexion-extension progressive du genou (squat léger), mains aux hanches, regard horizontal ; possible sur step.", "Positif si douleur FAMILIÈRE vers 30° de flexion."],
["Shirado et Sorensen", "Si le patient tangue en avant ou en arrière pendant le Renne.", "Endurance du tronc (core stability)."],
["Force des abducteurs et extenseurs de hanche", "Dynamomètre si possible ; moyen fessier, grand fessier.", "Cible du renforcement."]
], ["Bilan", "Comment", "Intérêt"])}
<p><b>Imagerie</b> : pas utile, sauf pour exclure d'autres pathologies (synthèse « coureur »).</p>` },
      { id: "diff", titre: "4. Diagnostic différentiel", src: ["sp_itbd2", "sp_1510", "sp_sfptp", "sp_cluedo", "sport1"], html: `
${T([["Syndrome fémoro-patellaire (SFP)", "Douleur antérieure, diffuse, en descente d'escaliers, signe du cinéma ; le SBIT figure dans les diagnostics différentiels du SFP (synthèse SFP / tendinopathie)."], ["Fracture de stress du fémur distal", "Douleur focale, nocturne ; ne pas passer à côté (impacts répétés)."], ["Tendinopathie glutéale", "Douleur plus haute (hanche, trochanter)."], ["Douleur lombaire référée", "Rachis à examiner (le cours 1 cite aussi hanche et sacro-iliaque)."], ["Ligament collatéral fibulaire (LCF)", "Mis en tension par le varus : douleur latérale au test en varus (quiz « Jade cluedo »)."], ["Atteinte méniscale ou articulaire", "Blocages, dérobements, claquements, gonflement."], ["Bursite", "Cours 1 : en cas de compression de la bourse (bursite), le kiné ne peut rien faire sauf les médicaments → douleur à 0/10 pendant la séance."]], ["Diagnostic", "Ce qui oriente"])}` },
      { id: "obj", titre: "5. Diagnostic kiné et objectifs", src: ["sp_1510", "sp_itbd2"], html: `
<p><b>Diagnostic kiné type</b> : SBIT de surcharge chez un coureur (hausse de volume ou de descentes), avec déficit de force des abducteurs et extenseurs de hanche, ± défaut de contrôle (bascule du bassin, valgus dynamique), ± raideur ; Noble et Renne positifs.</p>
${T([["Court terme", "Diminuer la douleur : aucune douleur pendant les séances (0/10) ; adapter la charge (réduire ou arrêter la course, entraînement croisé) ; éduquer (surcharge, récupération, compression)."], ["Moyen terme", "Renforcer abducteurs et extenseurs de hanche (puis charges lourdes et lentes) ; améliorer le contrôle du bassin et du membre inférieur ; pliométrie sans douleur ; reprendre la course sur le plat."], ["Long terme", "Retour à la course au niveau antérieur (durée, intensité, puis dénivelé, descentes et trail) sans douleur ; prévention des récidives (gestion de la charge, technique de course)."]], ["Terme", "Objectifs"])}` },
      { id: "ttt", titre: "6. Traitement : charge, renforcement, progression en 5 étapes", src: ["sp_1510", "sp_itbd2", "sp_itbd1", "sport1"], html: `
<p><b>Plan du CR du 15/10/2026</b> :</p>
${UL(["<b>Gestion de la douleur</b> : adapter la charge et évaluer la douleur pendant l'activité, après l'effort et le lendemain.",
"<b>Adaptation de la charge sportive</b> : réduire temporairement les activités douloureuses, puis reprendre selon la tolérance.",
"<b>Cryothérapie</b> : glace 10 à 15 minutes pour soulager temporairement.",
"<b>Détente musculaire et mobilisations</b> : techniques manuelles ciblées sur la hanche et le genou (confort).",
"<b>Étirements</b> : muscles de la hanche et de la cuisse selon les besoins du patient.",
"<b>Renforcement</b> : abducteurs et extenseurs de hanche (force et contrôle du membre inférieur).",
"<b>Exercices spécifiques</b> adaptés aux déficits, de difficulté croissante.",
"<b>Reprise progressive</b> : course sur terrain plat, puis durée, intensité et dénivelé.",
"<b>Éducation</b> : mécanismes de surcharge, importance de la récupération (prévenir les récidives).",
"<b>Modulation de la douleur</b> : la perception dépend du système nerveux et ne reflète pas toujours l'importance des lésions ; <b>distraction cognitive</b> (double tâche) en complément."])}
<p><b>Douleur pendant la séance</b> : <b>0/10</b> (cours 1). Une synthèse d'étudiant tolère 2/10 : la version du cours 2026 est retenue (voir Remarques MSP).</p>
<p><b>Synthèse « coureur »</b> : trois sources d'erreur (training load error : erreur de charge ; tissue capacity exceeded : capacité des tissus dépassée ; movement patterns : schémas de mouvement). Axe principal : <b>quantifier le stress mécanique</b>. Trois composantes de la course, à travailler dans cet ordre : pics de charge élevés (renforcement à charges lourdes, contractions lentes), stockage et restitution d'énergie (pliométrie), cumul de charges (programme de retour à la course).</p>
${T([["1. Phase douloureuse", "Réduire ou arrêter la course ; entraînement croisé, du plus au moins sollicitant : marche sur tapis incliné à 8-10 %, vélo selle avancée et abaissée (flexion de genou vers 35°), natation. Exercice de Thomas 10 × 10 s (sur le dos, abaisser le genou vers le sol et le pied vers soi), puis single leg bridge (pont unipodal) ; fessiers postéro-latéraux 10 × 10 s (décubitus latéral : hanche en abduction ; gainage latéral sur genou fléchi ; gainage latéral)."], ["2. Mise en charge", "Split squat en HSR (heavy slow resistance : charges lourdes, lent), progression en montant le support arrière puis avec charges ; de 3 × 10-12 à 4 × 6-8 répétitions ; à garder jusqu'à l'étape 5 ; entraînement croisé."], ["3. Pliométrie", "Sauts latéraux résistés ; HSR ; entraînement croisé."], ["4. Retour progressif à la course", "Tapis à 5° de pente, pas de descente ; si besoin modifier la technique : cadence plus élevée, foulée plus large, genou plus fléchi à l'attaque du pied ; HSR."], ["5. Retour complet", "Retour de la course en descente et du trail ; HSR."]], ["Étape (synthèse « coureur »)", "Contenu"])}
<p><b>Autres pistes</b> (synthèse « tableau clinique ») : en phase irritable aiguë, repos ; si gonflement, AINS voire infiltration (médecin) ; réduire le volume, éviter côtes et descentes, fractionner avec de la marche, varier les surfaces ; mauvaise modération des forces d'impact → augmenter la cadence, chaussure minimaliste, faire moins de bruit ; raideur → étirement du TFL, foam roller ; faiblesse → abducteurs et rotateurs externes de hanche ; contrôle moteur → chute du bassin, valgus dynamique ; divers : ondes de choc, semelles.</p>` },
      { id: "rts", titre: "7. Retour à la course et prévention", src: ["sp_1510", "sp_itbd2", "sp_itbd1"], html: `
${UL(["<b>Ordre de reprise</b> : course sur terrain plat → augmentation de la durée → de l'intensité → du dénivelé ; descentes et trail en dernier (étape 5).",
"<b>Critère</b> : pas de douleur pendant (0/10), après et le lendemain ; si la douleur revient, revenir à l'étape précédente.",
"<b>Technique</b> : cadence plus élevée, foulée plus large (lutter contre l'adduction de hanche), genou plus fléchi à l'attaque, attaque plus douce (« moins de bruit »).",
"<b>Prévention</b> : progression de la charge (volume, intensité, fréquence) ; renforcement continué de la hanche (abducteurs, extenseurs) et du tronc ; récupération ; attention aux changements (chaussures, terrain, dénivelé)."])}` }
    ],
    qcm: [], patients: [], cas: []
  };
  FICHES.push(itb);
  itb.qcm.push(
    q("b01", "def", "Localisation typique de la douleur du SBIT :", ["Face latérale du genou, près de l'épicondyle latéral du fémur, un peu au-dessus de l'interligne"], ["Pointe de la rotule", "Face médiale du tibia, tiers distal", "Creux poplité"], "sp_1510", "Définition du CR du 15/10/2026."),
    q("b02", "def", "La bandelette ilio-tibiale est :", ["Un épaississement du fascia lata, relié au TFL et au grand fessier"], ["Un ligament intra-articulaire du genou", "Le tendon du biceps fémoral", "Une partie du ménisque latéral"], "sp_1510", "Elle s'insère au tubercule de Gerdy."),
    q("b03", "def", "Insertion distale de la bandelette ilio-tibiale :", ["Le tubercule de Gerdy (tibia proximal)"], ["La tête de la fibula", "La patella", "La tubérosité tibiale antérieure"], "sp_1510", "Face latérale du tibia proximal."),
    q("b04", "def", "Modèle actuel du SBIT :", ["Compression des tissus sensibles entre la bandelette et l'épicondyle latéral"], ["Frottement et inflammation de la bandelette uniquement", "Rupture de la bandelette", "Infection de la bourse"], "sp_1510", "Le CR 2026 et la synthèse « coureur » parlent de compression, pas de friction."),
    q("b05", "def", "Angle de flexion du genou où la douleur est souvent reproduite :", ["Autour de 20-30° (indicatif)"], ["0° exactement", "90-120°", "Uniquement en hyperextension"], "sp_1510", "L'angle est indicatif et ne suffit pas au diagnostic."),
    q("b06", "def", "Facteurs favorisant le SBIT (plusieurs réponses) :", ["Augmentation trop rapide du volume de course", "Descentes", "Foulée étroite avec adduction de hanche"], ["Natation douce"], "sp_itbd2", "Plus : reprise trop chargée, cyclisme, faiblesse des abducteurs."),
    q("b07", "def", "La faiblesse du moyen fessier dans le SBIT :", ["Peut altérer le contrôle du bassin, sans être systématiquement une cause directe"], ["Est toujours la cause unique", "N'a aucun lien", "Contre-indique le renforcement"], "sp_1510", "Formulation prudente du CR."),
    q("b08", "def", "Sports où les flexions-extensions répétées exposent au SBIT (plusieurs réponses) :", ["Course à pied", "Cyclisme"], ["Échecs", "Tir à l'arc"], "sp_1510", "Exposition aux contraintes mécaniques répétées."),
    q("b09", "def", "Le SBIT est un problème :", ["Multifactoriel : charge, contraintes mécaniques, caractéristiques individuelles"], ["Uniquement génétique", "Uniquement lié aux chaussures", "Uniquement inflammatoire"], "sp_1510", "Conclusion de la partie « facteurs »."),
    q("b10", "anam", "Question d'anamnèse prioritaire dans un SBIT :", ["Y a-t-il eu une augmentation récente de la charge ou des descentes ?"], ["Quel est votre groupe sanguin ?", "Avez-vous des troubles de la déglutition ?", "Avez-vous déjà eu une luxation d'épaule ?"], "sp_itbd2", "Synthèse : rechercher l'augmentation de volume et la descente de côtes."),
    q("b11", "anam", "Blocages, dérobements ou claquements douloureux au genou :", ["Orientent vers un autre diagnostic (diagnostic différentiel)"], ["Confirment le SBIT", "Sont typiques du SBIT", "N'ont aucune importance"], "sp_1510", "Dans la majorité des SBIT, ni gonflement ni blocage."),
    q("b12", "anam", "Facteur aggravant typique du SBIT :", ["La course, surtout en descente"], ["Le repos assis", "La position couchée", "La natation"], "sp_1510", "Aussi escaliers, flexion du genou."),
    q("b13", "bilans", "Constat d'attitude possible dans un SBIT (plusieurs réponses) :", ["Bascule du bassin (déficit du moyen fessier)", "Inégalité de longueur des MI", "Voûte plantaire faible"], ["Attitude en flexion parkinsonienne"], "sp_1510", "Plus : asymétrie des fessiers ou des quadriceps."),
    q("b14", "bilans", "Test d'Ober selon le CR du 15/10 :", ["« Bof » : souvent faux positif par manque de relâchement, mieux vaut laisser la jambe sur la table"], ["Le test de référence, très spécifique", "Interdit dans le SBIT", "Un test de laxité ligamentaire"], "sp_1510", "Remarque du CR."),
    q("b15", "bilans", "Test de Noble : déroulement", ["Sur le dos, hanche et genou à 90°, compression de la bandelette à l'interligne + flexions-extensions actives du genou"], ["Debout sur une jambe, squat léger", "Décubitus latéral, abduction-extension puis adduction", "Sur le ventre, flexion maximale du genou"], "sp_1510", "Test de compression."),
    q("b16", "bilans", "Test de Renne : positif si…", ["Il reproduit la douleur familière vers 30° de flexion, en appui unipodal"], ["Le genou ne descend pas vers la table", "La cuisse se décolle en décubitus", "Le talon ne touche pas la fesse"], "sp_1510", "Test fonctionnel en charge."),
    q("b17", "bilans", "Test d'Ely :", ["Sur le ventre, flexion maximale du genou, comparaison gauche / droite"], ["Sur le dos, genou contre la poitrine", "Assis, extension de genou", "Debout, fente avant"], "sp_1510", "Bien aller au maximum."),
    q("b18", "bilans", "Le patient tangue en avant et en arrière pendant le test de Renne. Tests à ajouter :", ["Shirado et Sorensen (endurance du tronc)"], ["Lachman et tiroir", "Jobe et Hawkins", "Romberg et doigt-nez"], "sp_1510", "Contrôle du tronc."),
    q("b19", "bilans", "Bilan articulaire intéressant dans le SBIT selon le CR :", ["Les degrés de liberté de la fibula (hypomobilité de la tête)"], ["La rotation cervicale", "La flexion du coude", "La mobilité de la clavicule"], "sp_1510", "Articulation tibio-fibulaire proximale."),
    q("b20", "bilans", "Test de Thomas en bord de table, le pied part vers l'extérieur :", ["Manque d'extensibilité (TFL / bandelette)"], ["Rupture du LCA", "Lésion méniscale", "Instabilité de la cheville"], "sp_1510", "CR du 15/10."),
    q("b21", "bilans", "Signes habituels du SBIT (plusieurs réponses) :", ["Douleur vive ou brûlure de la face externe du genou", "Bandelette épaisse et douloureuse à la palpation"], ["Gros épanchement", "Blocage du genou"], "sp_1510", "Dans la majorité des cas, pas de gonflement ni de blocage."),
    q("b22", "bilans", "Imagerie dans le SBIT :", ["Pas utile, sauf pour exclure d'autres pathologies"], ["IRM systématique", "Scanner obligatoire", "Radiographie avant tout bilan"], "sp_itbd2", "Diagnostic clinique."),
    q("b23", "bilans", "Normes du test de Shirado (sujets sains, fiche transversale) :", ["85 s chez la femme, 183 s chez l'homme"], ["10 s pour tous", "300 s chez la femme", "Il n'y a pas de norme"], "sp_bilmusc", "Lombalgiques : 41 s."),
    q("b24", "bilans", "Normes du test de Sorensen (sujets sains) :", ["85-195 s (femmes), 87-240 s (hommes)"], ["5-10 s", "10-20 min", "Aucune"], "sp_bilmusc", "Endurance statique des paravertébraux."),
    q("b25", "diff", "Diagnostics à exclure devant une douleur latérale du genou du coureur (plusieurs réponses) :", ["SFP", "Fracture de stress du fémur distal", "Tendinopathie glutéale", "Douleur lombaire référée"], ["Capsulite rétractile"], "sp_itbd2", "Synthèse « coureur »."),
    q("b26", "diff", "Coureuse avec un genou en varus et douleur latérale : structure à tester en plus de la bandelette (quiz « Jade cluedo ») :", ["Le ligament collatéral fibulaire (LCF)"], ["Le ligament collatéral tibial", "Le LCP", "Le ménisque médial"], "sp_cluedo", "Le varus met le LCF en tension."),
    q("b27", "diff", "Le SBIT est cité comme diagnostic différentiel de :", ["Du syndrome fémoro-patellaire (pathologie tendineuse latérale)"], ["De la capsulite", "De l'entorse de cheville", "De la pubalgie"], "sp_sfptp", "Synthèse « Différence SFP et TP »."),
    q("b28", "obj", "Objectif de court terme réaliste dans un SBIT :", ["Aucune douleur pendant la séance et adaptation de la charge"], ["Marathon dans 1 semaine", "Pliométrie maximale dès J1", "Arrêt définitif de la course"], "sport1", "Cours 1 : 0/10 pendant la séance."),
    q("b29", "ttt", "Douleur tolérée pendant la séance dans le SBIT (cours 1) :", ["0/10"], ["5/10", "8/10", "Peu importe"], "sport1", "On comprime la bourse ; une bursite ne se traite que par les médicaments."),
    q("b30", "ttt", "Muscles à renforcer en priorité dans le SBIT (CR) :", ["Abducteurs et extenseurs de hanche"], ["Fléchisseurs du coude", "Adducteurs uniquement", "Tibial antérieur uniquement"], "sp_1510", "Pour la force et le contrôle du membre inférieur."),
    q("b31", "ttt", "Cryothérapie proposée dans le CR :", ["Glace 10 à 15 minutes pour soulager temporairement"], ["Glace 2 heures", "Bain glacé toute la nuit", "Aucune glace"], "sp_1510", "Effet temporaire."),
    q("b32", "ttt", "Ordre de reprise de la course dans le SBIT :", ["Terrain plat, puis durée, intensité, puis dénivelé"], ["Descentes en premier", "Trail d'emblée", "Fractionné en côte d'abord"], "sp_1510", "Les descentes et le trail viennent en dernier."),
    q("b33", "ttt", "Distraction cognitive (double tâche) dans le SBIT :", ["Module la perception de la douleur, en complément de la rééducation"], ["Remplace le renforcement", "Est contre-indiquée", "Sert à diagnostiquer"], "sp_1510", "La perception dépend du système nerveux."),
    q("b34", "ttt", "Vélo en phase douloureuse (synthèse « coureur ») :", ["Selle avancée et abaissée, flexion de genou vers 35°"], ["Selle très haute, genou tendu", "Vélo interdit", "Uniquement en danseuse"], "sp_itbd2", "Entraînement croisé."),
    q("b35", "ttt", "Marche sur tapis incliné en phase douloureuse :", ["8 à 10 % de pente"], ["0 %, descente", "30 %", "Interdite"], "sp_itbd2", "Activité de transfert."),
    q("b36", "ttt", "HSR signifie :", ["Heavy slow resistance : charges lourdes, mouvements lents"], ["High speed running", "Hop stability ratio", "Hip side raise"], "sp_itbd2", "Split squat HSR à l'étape 2."),
    q("b37", "ttt", "Progression du split squat HSR :", ["De 3 × 10-12 à 4 × 6-8 répétitions"], ["De 1 × 50 à 1 × 100", "Toujours 10 × 10 à vide", "Uniquement isométrique"], "sp_itbd2", "En montant le support arrière puis avec charges."),
    q("b38", "ttt", "Trois composantes de la course à travailler dans l'ordre (synthèse) :", ["Pics de charge (renfo lourd) → stockage-restitution d'énergie (pliométrie) → cumul de charges (retour à la course)"], ["Pliométrie → repos → renforcement", "Course → renforcement → étirements", "Étirements → massage → course"], "sp_itbd2", "Quantification du stress mécanique."),
    q("b39", "ttt", "Modification de la technique de course à la reprise (synthèse) (plusieurs réponses) :", ["Cadence plus élevée", "Foulée plus large", "Genou plus fléchi à l'attaque"], ["Foulée plus étroite avec adduction"], "sp_itbd2", "Lutter contre l'adduction de hanche."),
    q("b40", "ttt", "Exercices de la phase douloureuse (synthèse) (plusieurs réponses) :", ["Thomas 10 × 10 s", "Pont unipodal", "Fessiers postéro-latéraux en décubitus latéral 10 × 10 s"], ["Sauts en descente"], "sp_itbd2", "Puis split squat HSR."),
    q("b41", "ttt", "Pistes de la synthèse « tableau clinique » si la bandelette est raide (plusieurs réponses) :", ["Étirement du TFL", "Foam roller"], ["Immobilisation plâtrée"], "sp_itbd1", "Faiblesse : abducteurs et rotateurs externes de hanche."),
    q("b42", "rts", "Quand réintroduire les descentes et le trail ?", ["En dernier (étape 5)"], ["Dès la 1re séance", "Avant la course sur le plat", "Jamais"], "sp_itbd2", "Étape 4 : tapis à 5°, pas de descente.")
  );
  itb.patients.push(
    { id: "sp_p_itb40", nom: "Coureuse de 40 ans · douleur latérale du genou, genou en varus (quiz « Jade cluedo »)", origine: "cours", src: "sp_cluedo", desc: "Mini-cas de ton quiz : douleur latérale du genou chez une coureuse en varus.", attrs: { douleurs: [{ zone: "genouD", type: "mecanique" }] } },
    { id: "sp_p_itbmar", nom: "Marathonien de 32 ans · SBIT gauche après hausse des sorties en côtes (cas d'entraînement)", origine: "invente", src: "sp_1510", desc: "Douleur latérale du genou gauche après 8 km, en descente ; bandelette épaisse ; moyen fessier faible.", attrs: { douleurs: [{ zone: "genouG", type: "mecanique", eva: 6 }] } },
    { id: "sp_p_itbvel", nom: "Cycliste de 45 ans · douleur latérale du genou en fin de sortie (cas d'entraînement)", origine: "invente", src: "sp_1510", desc: "Hausse brutale du kilométrage à vélo ; Noble positif ; blocages absents.", attrs: { douleurs: [{ zone: "genouD", type: "mecanique", eva: 4 }] } }
  );
  itb.cas.push(
    CAS({ id: "sp_c_itb40", origine: "cours", src: ["sp_cluedo", "sp_1510"], patient: "sp_p_itb40", titre: "Coureuse de 40 ans, douleur latérale du genou, varus : à quoi penser ? (quiz « Jade cluedo »)",
      fiche: "Mini-cas de ton quiz : coureuse de 40 ans, douleur latérale du genou, genou en varus. Les réponses du quiz sont corrigées avec le CR 2026.",
      choix: [
        ["Hypothèses", "Coche les hypothèses à envisager.", [
          ["Syndrome de la bandelette ilio-tibiale", true, "Douleur latérale chez une coureuse : 1re hypothèse."],
          ["Atteinte du ligament collatéral fibulaire (LCF), mis en tension par le varus", true, "Quiz : le LCF est toujours mis en tension par le varus."],
          ["Lésion du LCA par pivot", false, "Pas de traumatisme en pivot dans l'énoncé."],
          ["Tendinopathie d'Achille", false, "Douleur au genou, pas au talon."]
        ], "sp_cluedo"],
        ["Mécanisme du SBIT à expliquer au jury", "Coche la bonne explication.", [
          ["Compression des tissus sensibles entre la bandelette et l'épicondyle latéral lors des flexions-extensions répétées", true, "Modèle du CR 2026."],
          ["Inflammation par frottement d'« essuie-glace » sur le condyle", false, "Ancien modèle (ton quiz) : à corriger."],
          ["Rupture de la bandelette au tubercule de Gerdy", false, "Pas de rupture."]
        ], "sp_1510"],
        ["Bilans et traitement", "Coche les propositions justes.", [
          ["Noble et Renne pour reproduire la douleur familière", true, "Tests du CR."],
          ["Tester le LCF en varus (le quiz précise « avec les 3 intentions »)", true, "Diagnostic différentiel."],
          ["Renforcer abducteurs et extenseurs de hanche, adapter la charge, 0/10 pendant la séance", true, "Traitement du SBIT."],
          ["Massage transversal profond (MTP) et reprogrammation neuromusculaire pour le LCF", true, "Proposition du quiz pour le LCF."],
          ["Reprendre directement le trail en descente", false, "Les descentes reviennent en dernier."]
        ], "sp_1510"]
      ],
      corr: `<p>Douleur latérale chez une coureuse : penser d'abord au <b>SBIT</b> (compression sous la bandelette) et faire le diagnostic différentiel avec le <b>LCF</b> (mis en tension par le varus). Bilans : Noble, Renne, Ober (avec prudence), Thomas, Ely, force de la hanche, test du LCF en varus.</p>${W("Ton quiz explique le SBIT par des frottements et une inflammation de la bandelette : le CR 2026 parle de compression des tissus sous-jacents.")}` }),
    CAS({ id: "sp_c_itbmar", origine: "invente", src: ["sp_1510", "sp_itbd2", "sport1"], patient: "sp_p_itbmar", titre: "Marathonien avec douleur latérale du genou gauche (cas d'entraînement)",
      fiche: "Cas construit avec le CR du 15/10 et les synthèses : homme de 32 ans, prépare un marathon, a ajouté 2 sorties en côtes par semaine depuis 1 mois ; douleur latérale du genou gauche après environ 8 km, surtout en descente.",
      anam: [
        ["Avez-vous changé quelque chose dans l'entraînement ?", "Oui : 2 sorties en côtes par semaine en plus depuis 1 mois (volume et descentes).", 1],
        ["Où est la douleur exactement ?", "Face externe du genou gauche, un peu au-dessus de l'interligne.", 1],
        ["Quand apparaît-elle pendant l'effort ? Persiste-t-elle après ?", "Après 8 km, surtout en descente ; brûlure ; disparaît en quelques heures.", 1],
        ["Blocages, dérobements, claquements, fourmillements ?", "Non.", 1],
        ["Douleur au repos, la nuit, raideur matinale ?", "Non.", 1],
        ["Chaussures, terrain récents ?", "Chaussures neuves il y a 6 semaines.", 2],
        ["Objectifs, échéance ?", "Marathon dans 10 semaines.", 2],
        ["Avez-vous des allergies alimentaires ?", "Hors sujet.", 3]
      ],
      bil: [
        ["Constat d'attitude", "Légère bascule du bassin en appui gauche.", true],
        ["Douleur", "EVA 0 au repos, 6/10 en course.", true],
        ["Palpation de la bandelette", "Épaisse et douloureuse au-dessus de l'épicondyle latéral.", true],
        ["Test de Noble", "Douleur familière vers 30°.", true, ["sp_noble"]],
        ["Test de Renne", "Douleur familière vers 30° en appui gauche.", true, ["rennes"]],
        ["Thomas et Ely", "Thomas : le pied part un peu vers l'extérieur ; Ely symétrique.", true, ["thomas", "sp_ely"]],
        ["Force des abducteurs et extenseurs de hanche", "Moyen fessier gauche plus faible.", true],
        ["IRM du genou", "Inutile sauf pour exclure une autre pathologie.", false],
        ["Test de Lachman", "Pas d'argument pour une lésion du LCA.", false, ["lachman"]]
      ],
      choix: [
        ["Objectifs", "Coche les objectifs justes.", [
          ["CT : aucune douleur pendant les séances, adaptation de la charge, éducation", true, "0/10 (cours 1)."],
          ["MT : renforcer abducteurs et extenseurs de hanche, contrôle du bassin, reprise sur le plat", true, "Plan du CR."],
          ["LT : marathon sans douleur, si les critères sont remplis", true, "Sur critères."],
          ["CT : continuer les côtes en serrant les dents", false, "Les descentes aggravent la compression."]
        ], "sp_1510"],
        ["Traitement", "Coche les éléments adaptés.", [
          ["Suspendre les côtes et descentes ; entraînement croisé (tapis incliné à 8-10 %, vélo selle avancée et abaissée)", true, "Étape 1."],
          ["Fessiers postéro-latéraux 10 × 10 s, pont unipodal, puis split squat HSR", true, "Étapes 1-2."],
          ["Reprise sur tapis à 5°, pas de descente, cadence plus élevée et foulée plus large", true, "Étape 4."],
          ["Glace 10-15 min si besoin", true, "Effet temporaire."],
          ["Ober répété tous les jours comme traitement", false, "C'est un test, peu fiable de surcroît."]
        ], "sp_itbd2"]
      ],
      corr: `<p>SBIT de surcharge (côtes ajoutées : volume + descentes). Plan : douleur 0/10 en séance, adaptation de la charge, renforcement des abducteurs et extenseurs de hanche (du travail statique au HSR), pliométrie, reprise sur le plat puis durée, intensité, dénivelé ; descentes et trail en dernier. Le marathon dépend des critères, pas de la date.</p>` }),
    CAS({ id: "sp_c_itbvel", origine: "invente", src: ["sp_1510", "sp_itbd1"], patient: "sp_p_itbvel", titre: "Cycliste avec douleur latérale du genou (cas d'entraînement)",
      fiche: "Cas construit avec le CR du 15/10 : cycliste de 45 ans, a doublé son kilométrage hebdomadaire ; douleur latérale du genou droit en fin de sortie.",
      choix: [
        ["Raisonnement", "Coche les propositions justes.", [
          ["Le cyclisme, par les flexions-extensions répétées, expose au SBIT", true, "Cité dans le CR."],
          ["La hausse brutale du kilométrage est le facteur principal à corriger", true, "Surcharge."],
          ["Noble positif : douleur familière à la compression lors des flexions-extensions actives", true, "Test de provocation."],
          ["Sans blocage ni gonflement, une lésion méniscale est plus probable", false, "Au contraire : pas de blocage ni de gonflement dans la majorité des SBIT."],
          ["Renforcer abducteurs et extenseurs de hanche et adapter la charge selon la douleur pendant, après et le lendemain", true, "Plan du CR."]
        ], "sp_1510"]
      ],
      corr: `<p>Même logique que chez le coureur : identifier la surcharge, ne pas réveiller la douleur en séance, renforcer la hanche, reprendre progressivement le volume. Réglage du vélo et technique : à discuter (la synthèse propose un vélo selle avancée et abaissée chez le coureur en phase douloureuse).</p>` })
  );

  // ==== FIN DES FICHES ====

  // =====================================================================================
  // 5) CELLULE, REMARQUES
  // =====================================================================================
  for (const p of FICHES) M.PATHOS[p.id] = p;
  const C = M.CELLS.find(c => c.id === "sport");
  if (C) {
    for (const p of FICHES) if (!C.pathos.includes(p.id)) C.pathos.push(p.id);
    const done = [/MTSS|p[ée]riostite/i, /loges/i];
    C.bientot = (C.bientot || []).filter(b => !done.some(re => re.test(b)));
  }
  M.REMARQUES = M.REMARQUES || [];
  M.REMARQUES.push(
    { g: "À vérifier avec tes profs", t: "MTSS : « microlésions non réparées » et l'article de Winters 2019", s: "sp_mtssp", txt: "La présentation MTSS affirme que des biopsies ont retrouvé des microfissures non réparées (Winters 2019), mais le titre de cette référence dit que le remodelage associé aux microfissures est RAREMENT observé dans les biopsies de sportifs atteints de MTSS. L'idée générale (réaction de stress osseux par surcharge) est gardée ; la preuve histologique citée est à faire confirmer par ton prof." },
    { g: "À vérifier avec tes profs", t: "Questionnaire de Hooper : seuil de 21/28", s: "sp_mtssn", txt: "Seuil « dangereux à partir de 21/28 » noté dans les notes d'étudiants du 19/11, sans référence. Gardé tel quel dans l'appli ; demande la source à ton prof avant de le citer comme une norme." },
    { g: "Erreurs repérées", t: "Notes de Lise (périostite) : paragraphe d'une autre patiente", s: "sp_l2311", txt: "Les notes « 2311 périostite tibiale bilatérale » passent de « il » à « elle » et contiennent un paragraphe hors sujet (ne peut pas conduire avant 90° de flexion, périmètre de marche 1 km, jardin) qui appartient visiblement à un autre cas (genou opéré). Il n'a pas été repris dans le cas." },
    { g: "Erreurs repérées", t: "Notes de Lise : « en dessous de 30-40 % il y a une faiblesse »", s: "sp_l2311", txt: "La phrase parle de répétitions au heel raise : « ça brûle chez tout le monde au bout de 30-40 répétitions » ; le « % » est probablement une coquille pour « répétitions ». L'appli dit : nettement moins de 30-40 répétitions = faiblesse." },
    { g: "Contradictions entre supports", t: "Localisation de la douleur du MTSS : bord postéro-médial ou crête tibiale ?", s: "sp_mtssf", txt: "Fiche pratique et présentation 2026 : bord POSTÉRO-MÉDIAL du tibia, tiers moyen et distal. Notes de Lise 2023 : « crête tibiale très douloureuse ». Retenu : la définition du cours 2026 (bord postéro-médial)." },
    { g: "Contradictions entre supports", t: "Cadence de course cible : 170 ou 180 pas/min ?", s: "sp_logd", txt: "Présentation MTSS : cadence > 170 pas/min (+ 5 pas/min si environ 160). Diaporama syndrome des loges : cadence + 5 à + 10 % avec un métronome ciblant environ 180 pas/min. Les deux disent d'augmenter progressivement la cadence de 5 à 10 % ; le chiffre cible dépend du coureur. Cite le principe (+ 5 à 10 %) plutôt qu'une valeur unique." },
    { g: "Prudence", t: "Règle des 5 cm : une aide, pas une certitude", s: "sp_mtssp", txt: "La présentation nuance elle-même : une fracture de fatigue peut donner une zone douloureuse jusqu'à 10 cm (Milgrom 2021). Douleur nocturne ou saut impossible = médecin, même si la zone est large." },
    { g: "Documents non exploités en détail", t: "Références citées sans source complète (MTSS)", s: "sp_mtssp", txt: "« Johnson et Stephen » (repos relatif), « Blaise et Dubois 2019 » (80 % du traitement) et « Vlachopoulos 2018 » sont cités sans référence complète dans la présentation : impossible à vérifier dans ta bibliothèque." },
    { g: "Erreurs repérées", t: "« Arthropathie » oblitérante des membres inférieurs", s: "sp_o1411", txt: "Le CR OTR du 14/11/2024 écrit « Arthropathie Oblitérante des Membres Inférieurs (AOMI) » alors qu'il décrit une maladie artérielle : c'est l'ARTÉRIOPATHIE oblitérante des membres inférieurs. Corrigé dans l'appli." },
    { g: "Prudence", t: "AOMI : chiffres non sourcés", s: "sp_o1411", txt: "Le CR du 14/11/2024 dit que l'AOMI est présente « chez un fumeur sur deux et un diabétique sur trois » et responsable de « 20 % de décès dans les 5 ans » : aucune référence. Ces chiffres ne sont pas repris dans les QCM." },
    { g: "À vérifier avec tes profs", t: "Index cheville / bras : seuils de chirurgie et de kiné", s: "sp_o1411", txt: "CR du 14/11/2024 (repris le 21/11) : normal 0,9-1,3 ; « entre 0,6 et 0,9 : indication chirurgicale recommandée » ; « sous 0,5 : urgences » ; « le seuil pour faire de la kiné est 0,5 ». Ces seuils, sans référence, paraissent incohérents entre eux (chirurgie recommandée dès 0,9 mais kiné possible jusqu'à 0,5). Gardés tels quels, à faire confirmer." },
    { g: "Contradictions entre supports", t: "Syndrome des loges : contention à l'effort ?", s: "o2111", txt: "Pratique simulée du 21/11/2024 : « bas de contention lors de l'activité physique » comme traitement d'un début de syndrome des loges, alors que la même séance propose un manchon de COMPRESSION à l'effort pour PROVOQUER la douleur des loges. La fiche pratique et le diaporama 2026 (prioritaires) n'en parlent pas. Retenu : la contention n'est pas présentée comme un traitement du SLCE." },
    { g: "Contradictions entre supports", t: "Syndrome des loges : vitesse de récupération après l'effort", s: "sp_logf", txt: "Fiche 2026 : symptômes qui disparaissent au repos (gêne disparue en moins de 10-15 min, surveillance : raideur disparue en 15-30 min). CR 2024 (14/11) : dans les loges, « la récupération sera beaucoup plus lente », parfois avec une douleur le lendemain (comparé à l'AOMI). Retenu : la version 2026 pour le SLCE typique ; une douleur à J+1 est un feu orange." },
    { g: "À vérifier avec tes profs", t: "SLCE : 66 % ou 65-69 % de succès ?", s: "sp_logd", txt: "Le diaporama écrit « 66 % de succès clinique global (Campano 2016) » sous le titre « satisfaction post-op 84 % », alors que la fiche pratique donne « 65-69 % de succès sans chirurgie ». On ne sait pas si les 66 % concernent l'opéré ou le traitement conservateur. Retenu : 65-69 % sans chirurgie (fiche) et 84 % de satisfaction après fasciotomie." },
    { g: "Contradictions entre supports", t: "Cas MMA : douleur latérale ou médiale par rapport à l'Achille ?", s: "sp_n2111", txt: "Le CR PDF du 21/11/2024 écrit « douleur plutôt en bas assez latéralement par rapport au tendon d'Achille = soléaire ? », tes notes (docx) écrivent « médialement ». Le récapitulatif du même CR dit « en latéral ». Sans importance pour la conduite : le cas garde « bas du mollet, postéro-interne » (réponse du patient)." },
    { g: "Prudence", t: "Test de Charlopain", s: "sp_logd", txt: "Nom et protocole (150 flexions dorsales / plantaires) tirés d'une seule diapo d'étudiants, sans référence : à faire confirmer avant de le citer à l'examen." }
  );
})();
