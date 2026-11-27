/* Glosár BIOCHEM — lipoproteíny (triedy, apolipoproteíny, enzýmy a receptory, reverzný transport, ateroskleróza,
   dyslipoproteinémie) a ketolátky (ketogenéza, ketolýza, ketóza a ketoacidóza), meranie lipidového profilu (kap. 11).
   Heslá sú písané z faktov kapitoly – fakty z pracovne/11_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "idl", title: "IDL — lipoproteín so strednou hustotou",
  match: ["IDL"],
  short: "Zvyšok VLDL po tom, čo lipoproteínová lipáza odobrala časť TAG; nesie apoB-100 a apoE.",
  body:
    '<p class="chain">VLDL → lipoproteínová lipáza → IDL → pečeň (cez apoE) · alebo hepatálna lipáza → LDL</p>' +
    '<p class="why"><b>Pozor.</b> VLDL sa na LDL nikdy nemení priamo – IDL je vždy medzi nimi.</p>'
},
{
  id: "hdl", title: "HDL a HDL-cholesterol",
  match: ["HDL-cholesterol\\w*", "HDL-C", "HDL[23]", "HDL"],
  short: "Najmenší a najhustejší lipoproteín: zásobáreň apoC-II a apoE pre ostatné častice a nosič cholesterolu z tkanív späť do pečene.",
  body:
    "<ul>" +
      "<li><b>Vznik</b> — apoA-I z pečene a čreva + fosfolipidy = disk; plní sa cholesterolom (ABCA1) a estermi (LCAT) → HDL3 → HDL2.</li>" +
      "<li><b>Odovzdanie</b> — receptor SR-B1 v pečeni a steroidogénnych tkanivách vezme estery; časť ide cez CETP do VLDL.</li>" +
      "<li><b>Laboratórium</b> — HDL-cholesterol: u mužov 1,03–2,00, u žien 1,20–2,20 mmol/l (jedno slovenské laboratórium); nízky = vyššie riziko aterosklerózy.</li>" +
    "</ul>"
},
{
  id: "apob", title: "ApoB-100 a apoB-48",
  match: ["apoB-100", "apoB-48", "apoB"],
  short: "Pevný apolipoproteín, kostra chylomikrónov (apoB-48) a VLDL, IDL a LDL (apoB-100); bez neho častica nevznikne.",
  body:
    "<ul>" +
      "<li><b>Jeden gén, dve bielkoviny</b> — pečeň prekladá celú mRNA (apoB-100, 4 536 aminokyselín); v enterocyte editácia mRNA (C → U) vytvorí stop-kodón a vznikne kratší apoB-48.</li>" +
      "<li><b>Receptor</b> — LDL-receptor viaže apoB-100, nie apoB-48 (chýba mu koncová časť).</li>" +
      "<li><b>Jedna molekula na časticu</b> — z jedného VLDL vznikne jeden LDL.</li>" +
    "</ul>"
},
{
  id: "apoe", title: "ApoE",
  match: ["apoE\\d?", "apo\\s?E[234]"],
  short: "Prenosný apolipoproteín z pečene, podľa ktorého pečeň spozná a vychytá zvyšky chylomikrónov a IDL (LDL-receptor, LRP-1).",
  body:
    "<ul>" +
      "<li><b>Izoformy</b> — E2, E3, E4. Homozygoti E2/E2 zle odstraňujú zvyšky → familiárna dysbetalipoproteinémia.</li>" +
      "<li><b>E4</b> zvyšuje riziko neskorej Alzheimerovej choroby.</li>" +
    "</ul>"
},
{
  id: "apoc2", title: "ApoC-II",
  match: ["apoC-II"],
  short: "Prenosný apolipoproteín, bez ktorého lipoproteínová lipáza neštiepi TAG chylomikrónov a VLDL; častice ho dostanú od HDL.",
  body: '<p class="why"><b>Keď chýba.</b> Chylomikróny ostávajú v krvi aj nalačno, plazma je mliečna a hrozí pankreatitída – ako pri chýbajúcej lipoproteínovej lipáze.</p>'
},
{
  id: "apoa1", title: "ApoA-I",
  match: ["apoA-I"],
  short: "Hlavná bielkovina HDL (asi 70 % jeho bielkovín); aktivuje LCAT a viaže sa na receptor SR-B1.",
  body: ""
},
{
  id: "hepatalna-lipaza", title: "Hepatálna (pečeňová) lipáza",
  match: ["hepatáln\\w* lipáz\\w*", "pečeňov\\w* lipáz\\w*"],
  short: "Lipáza na povrchu sínusoidov pečene: štiepi TAG a fosfolipidy zvyškov, IDL a HDL – mení IDL na LDL a HDL2 na HDL3.",
  body: ""
},
{
  id: "cetp", title: "CETP — prenášač esterov cholesterolu",
  match: ["CETP", "proteín\\w* prenášajúc\\w* ester\\w* cholesterolu"],
  short: "Bielkovina plazmy, ktorá vymieňa estery cholesterolu z HDL za TAG z VLDL; estery sa potom do pečene vrátia cez IDL a LDL.",
  body: '<p class="why"><b>Pri vysokých TAG</b> beží výmena rýchlejšie; LDL obohatené o TAG hepatálna lipáza zmenší na malé denzné LDL.</p>'
},
{
  id: "abca1", title: "ABCA1",
  match: ["ABCA1"],
  short: "Transportér, ktorý hydrolýzou ATP presunie voľný cholesterol na vonkajšiu stranu membrány, odkiaľ ho prevezme chudobná HDL (apoA-I) – prvý krok reverzného transportu.",
  body: '<p class="why"><b>Porucha</b> = Tangierská choroba: HDL takmer chýba, cholesterol sa hromadí v makrofágoch.</p>'
},
{
  id: "sr-b1", title: "SR-B1 — receptor pre HDL",
  match: ["SR-B1"],
  short: "Receptor v pečeni a v tkanivách, ktoré tvoria steroidné hormóny: viaže HDL cez apoA-I a vezme z nej len estery cholesterolu; častica sa vráti do krvi.",
  body: ""
},
{
  id: "skevendzerove-receptory", title: "Skevendžerové receptory makrofágov (SR-A)",
  match: ["skevendžer\\w* receptor\\w*", "SR-A"],
  short: "Receptory makrofágov, ktoré viažu chemicky zmenené (oxidované) LDL a cholesterolom v bunke sa nevypnú – makrofág sa nimi preplní a zmení na penovú bunku.",
  body: ""
},
{
  id: "reverzny-transport", title: "Reverzný transport cholesterolu",
  match: ["reverzn\\w* transport\\w*"],
  short: "Cesta nadbytočného cholesterolu z tkanív do pečene v HDL – jediná, ktorou sa cholesterol dostane k vylúčeniu žlčou.",
  body: '<p class="chain">ABCA1 vydá cholesterol → HDL → LCAT ho esterifikuje → HDL2 → SR-B1 v pečeni (časť cez CETP → VLDL → LDL)</p>'
},
{
  id: "gpihbp1", title: "GPIHBP1",
  match: ["GPIHBP1"],
  short: "Bielkovina endotelu kapilár, ktorá prenesie lipoproteínovú lipázu z podendotelového priestoru do lúmenu a tam ju drží.",
  body: '<p class="why"><b>Bez nej</b> ostane lipáza mimo lúmenu a vznikne ťažká chylomikronémia.</p>'
},
{
  id: "lrp1", title: "LRP-1",
  match: ["LRP-1"],
  short: "Receptor príbuzný LDL-receptoru v pečeni, mozgu a placente; cez apoE vychytáva zvyšky chylomikrónov a VLDL. Cholesterol jeho počet nemení, inzulín ho zvyšuje.",
  body: ""
},
{
  id: "oxldl", title: "Oxidované LDL (oxLDL)",
  match: ["oxLDL", "oxidovan\\w* LDL"],
  short: "LDL, v ktorých sa v stene tepny zoxidovali nenasýtené MK fosfolipidov, cholesterol alebo apoB; berú ich skevendžerové receptory makrofágov bez spätnej väzby.",
  body: ""
},
{
  id: "sdldl", title: "Malé denzné LDL (sdLDL)",
  match: ["mal\\w* denzn\\w* LDL", "sdLDL"],
  short: "LDL s priemerom pod 25,5 nm; ľahšie prenikajú endotelom, horšie sa viažu na LDL-receptor a ľahšie sa oxidujú – sú aterogénnejšie.",
  body:
    '<p class="chain">vysoké TAG → CETP (TAG do LDL) → hepatálna lipáza → malé denzné LDL</p>' +
    '<p class="why"><b>Kedy.</b> Prevaha malých LDL (fenotyp B) sprevádza inzulínovú rezistenciu, obezitu, metabolický syndróm a diabetes 2. typu.</p>'
},
{
  id: "lpa", title: "Lipoproteín(a) — Lp(a)",
  match: ["lipoproteín\\(a\\)", "Lp\\(a\\)", "apolipoproteín\\w*\\(a\\)", "apo\\(a\\)"],
  short: "LDL, ktorého apoB-100 je disulfidovým mostíkom spojený s apolipoproteínom(a), podobným plazminogénu; príčinný rizikový faktor aterosklerózy a aortálnej stenózy.",
  body:
    "<ul>" +
      "<li><b>Gény</b> — hladinu z vyše 90 % určuje gén LPA; preto stačí zmerať raz v dospelosti.</li>" +
      "<li><b>Prahy EAS 2022</b> — pod 30 mg/dl riziko vylúčené, nad 50 mg/dl potvrdené.</li>" +
      "<li><b>Lieky</b> — statíny ho neznížia, inhibítory PCSK9 asi o 15–30 %.</li>" +
    "</ul>"
},
{
  id: "tangierska-choroba", title: "Tangierská choroba",
  match: ["Tangiersk\\w* chorob\\w*"],
  short: "Autozómovo recesívna porucha ABCA1: bunky nevydajú cholesterol HDL, apoA-I sa rozloží a HDL takmer chýba; estery cholesterolu sa hromadia v makrofágoch.",
  body: "<ul><li><b>Prejavy</b> — zväčšené oranžové mandle, hepatosplenomegália, zákaly rohovky, periférna neuropatia, predčasná koronárna choroba.</li><li><b>Výskyt</b> — približne 1 : 640 000.</li></ul>"
},
{
  id: "dysbetalipoproteinemia", title: "Familiárna dysbetalipoproteinémia (typ III)",
  match: ["dysbetalipoproteinémi\\w*"],
  short: "Porucha pri homozygotnej forme apoE2/E2: zvyšky chylomikrónov a IDL sa zle viažu na receptory pečene a hromadia sa v krvi; vysoký cholesterol a predčasná ateroskleróza.",
  body: ""
},
{
  id: "fredricksonova-klasifikacia", title: "Fredricksonova klasifikácia",
  match: ["Fredrickson\\w*"],
  short: "Staršie delenie hyperlipoproteinémií na typy I–V podľa toho, ktorá trieda lipoproteínov je zvýšená; dnes len opis fenotypu, diagnóza sa opiera o genetiku a riziko.",
  body: "<ul><li><b>I</b> chylomikróny · <b>IIa</b> LDL · <b>IIb</b> LDL a VLDL · <b>III</b> zvyšky · <b>IV</b> VLDL · <b>V</b> VLDL a chylomikróny.</li><li>Nerieši nízke HDL ani Lp(a).</li></ul>"
},
{
  id: "xantomy", title: "Xantómy a xantelazmy",
  match: ["xantóm\\w*", "xantelazm\\w*"],
  short: "Ložiská lipidov v koži a šľachách: šľachové xantómy a xantelazmy viečok pri familiárnej hypercholesterolémii, eruptívne xantómy pri ťažkej hypertriglyceridémii.",
  body: '<p class="why"><b>Eruptívne xantómy</b> varujú pred akútnou pankreatitídou; po znížení TAG zmiznú.</p>'
},
{
  id: "dyslipoproteinemie", title: "Dyslipoproteinémie",
  match: ["dyslipoproteinémi\\w*", "hyperlipoproteinémi\\w*", "hypolipoproteinémi\\w*"],
  short: "Poruchy množstva alebo zloženia lipoproteínov v krvi: primárne (vrodené) alebo sekundárne pri inej chorobe – diabete, hypotyreóze, chorobách obličiek.",
  body: ""
},
{
  id: "hypobetalipoproteinemia", title: "Hypobetalipoproteinémia",
  match: ["hypobetalipoproteinémi\\w*"],
  short: "Porucha samotného génu APOB, pri ktorej je lipoproteínov s apoB málo; treba ju odlíšiť od abetalipoproteinémie, kde chýba MTP.",
  body: ""
},
{
  id: "wolmanova-choroba", title: "Wolmanova choroba",
  match: ["Wolmanov\\w* chorob\\w*"],
  short: "Vzácna autozómovo recesívna lyzozómová porucha, pri ktorej bunka nevie rozštiepiť estery cholesterolu prijaté v LDL.",
  body: ""
},
{
  id: "ketogeneza", title: "Ketogenéza",
  match: ["ketogenéz\\w*"],
  short: "Výroba ketolátok v pečeni pri hladovaní: z acetylových jednotiek, ktoré β-oxidácia dodá rýchlejšie, než ich zvládne Krebsov cyklus.",
  body:
    '<p class="chain">dve acetylové jednotky → štvoruhlíkový tioester → pridaná tretia jednotka (riadiaci krok, mitochondriová syntáza) → odštiepená jedna jednotka → acetoacetát ⇄ 3-hydroxybutyrát; samovoľne aj acetón</p>' +
    "<ul><li><b>Kde</b> — len v mitochondriách hepatocytu.</li><li><b>Tri brány</b> — lipolýza v tukovom tkanive, vstup MK do mitochondrie (malonyl-CoA a CPT I), osud acetylových jednotiek (oxalacetát odchádza do glukoneogenézy).</li><li><b>Inzulín</b> zatvára všetky tri.</li></ul>"
},
{
  id: "ketolyza", title: "Ketolýza",
  match: ["ketolýz\\w*"],
  short: "Spaľovanie ketolátok v mitochondriách tkanív mimo pečene: 3-hydroxybutyrát → acetoacetát → acetoacetyl-CoA (transferáza zo sukcinyl-CoA) → 2 acetyl-CoA.",
  body: '<p class="why"><b>Bilancia.</b> Acetoacetát 19 ATP, 3-hydroxybutyrát 21,5 ATP (pri 10 ATP na acetyl-CoA a 2,5 na NADH).</p>'
},
{
  id: "acetoacetat", vzorec: ["acetoacetat"], title: "Acetoacetát (acetacetát)",
  match: ["acetoacetát\\w*", "acetacetát\\w*", "kyselin\\w* acetoctov\\w*"],
  short: "Ketolátka s ketoskupinou a karboxylom; vzniká v pečeni štiepením HMG-CoA, vratne sa mení na 3-hydroxybutyrát a samovoľne sa dekarboxyluje na acetón.",
  body: ""
},
{
  id: "3-hydroxybutyrat", vzorec: ["beta-hydroxybutyrat"], title: "3-hydroxybutyrát (β-hydroxybutyrát)",
  match: ["3-hydroxybutyrát\\w*", "β-hydroxybutyrát\\w*", "beta-hydroxybutyrát\\w*"],
  short: "Redukovaný acetoacetát – ketolátka, ktorá pri ketóze v krvi prevažuje; v tele ako D- (R)-forma. Nie je ketón: má hydroxyl.",
  body: '<p class="why"><b>Meranie.</b> Prúžok s nitroprusidom ho nezachytí; pri podozrení na ketoacidózu sa meria v krvi (≥ 3,0 mmol/l pri DKA).</p>'
},
{
  id: "aceton", vzorec: ["aceton"], title: "Acetón",
  match: ["acetón\\w*"],
  short: "Prchavý vedľajší produkt samovoľnej dekarboxylácie acetoacetátu; telo ho takmer nevyužije a vydýchne – ovocný zápach dychu pri ketoacidóze.",
  body: ""
},
{
  id: "hmg-coa-lyaza", title: "HMG-CoA-lyáza",
  match: ["HMG-CoA-lyáz\\w*"],
  short: "Mitochondriový enzým ketogenézy, ktorý z HMG-CoA odštiepi acetyl-CoA a ostane acetoacetát (EC 4.1.3.4).",
  body: '<p class="why"><b>Deficit</b> spôsobí hypoketotickú hypoglykémiu a naruší aj odbúravanie leucínu.</p>'
},
{
  id: "hydroxybutyratdehydrogenaza", title: "3-hydroxybutyrátdehydrogenáza",
  match: ["3-hydroxybutyrátdehydrogenáz\\w*", "hydroxybutyrátdehydrogenáz\\w*"],
  short: "Mitochondriový enzým, ktorý vratne mení acetoacetát na 3-hydroxybutyrát pomocou NADH; ich pomer určuje NADH/NAD⁺ v matrix (EC 1.1.1.30).",
  body: ""
},
{
  id: "scot", title: "3-oxokyselina-CoA-transferáza (tioforáza, SCOT)",
  match: ["3-oxokyselina-CoA-transferáz\\w*", "tioforáz\\w*", "SCOT", "sukcinyl-CoA:acetoacetát-CoA-transferáz\\w*"],
  short: "Enzým ketolýzy: prenesie CoA zo sukcinyl-CoA na acetoacetát. Pečeň ho nemá, preto ketolátky nespáli (EC 2.8.3.5, gén OXCT1).",
  body: '<p class="why"><b>Cena.</b> Sukcinyl-CoA by v citrátovom cykle dal GTP – ten sa pri aktivácii acetoacetátu stratí.</p>'
},
{
  id: "ketoza", title: "Ketóza, ketonémia, ketonúria",
  match: ["ketóz\\w*", "ketonémi\\w*", "hyperketonémi\\w*", "ketonúri\\w*"],
  short: "Viac ketolátok v krvi (ketonémia) a v moči (ketonúria). Fyziologická pri hladovaní a nízkosacharidovej strave (0,5–3 mmol/l, pH v norme).",
  body: '<p class="why"><b>Deti</b> sa do ketózy dostanú skôr: 2 mmol/l za 24 hodín, dospelý až po viac ako 3 dňoch.</p>'
},
{
  id: "ketoacidoza", title: "Ketoacidóza (diabetická ketoacidóza, DKA)",
  match: ["ketoacidóz\\w*", "DKA"],
  short: "Metabolická acidóza z nadbytku ketolátok; najčastejšie pri nedostatku inzulínu pri diabete 1. typu.",
  body:
    '<p class="chain">chýba inzulín + kontraregulačné hormóny → lipolýza → ketogenéza bez brzdy → ↓ HCO₃⁻, ↓ pH · osmotická diuréza → dehydratácia</p>' +
    "<ul><li><b>Kritériá 2024</b> — glukóza ≥ 11,1 mmol/l alebo známy diabetes · 3-hydroxybutyrát ≥ 3,0 mmol/l alebo moč ≥ 2+ · HCO₃⁻ &lt; 18 mmol/l a/alebo pH &lt; 7,3.</li><li><b>Klinika</b> — Kussmaulovo dýchanie, ovocný zápach dychu, dehydratácia.</li></ul>"
},
{
  id: "euglykemicka-dka", title: "Euglykemická ketoacidóza",
  match: ["euglykemick\\w* (?:diabetick\\w* )?ketoacidóz\\w*", "euglykemick\\w* DKA"],
  short: "Ketoacidóza pri normálnej alebo len mierne zvýšenej glukóze – pri liečbe inhibítormi SGLT2, v tehotenstve, pri veľkom strese; kto meria len glukózu, prehliadne ju.",
  body: ""
},
{
  id: "nitroprusidova-reakcia", title: "Nitroprusidová reakcia",
  match: ["nitroprusid\\w*"],
  short: "Reakcia na prúžku (moč) alebo v plazme, ktorá zachytí acetoacetát a acetón, nie 3-hydroxybutyrát – pri ketoacidóze preto ketózu podhodnotí.",
  body: ""
},
{
  id: "friedewaldova-rovnica", title: "Friedewaldova rovnica",
  match: ["Friedewald\\w*"],
  short: "Výpočet LDL-cholesterolu: LDL-C = celkový cholesterol − HDL-C − TAG/2,2 (v mmol/l; TAG/5 v mg/dl).",
  body: "<ul><li><b>Predpoklad</b> — VLDL nesie stály pomer TAG a cholesterolu.</li><li><b>Neplatí</b> pri TAG nad ≈ 4,5 mmol/l (400 mg/dl) a vo vzorke po jedle; presnejšia je Martinova (Martin–Hopkinsova) rovnica alebo priame meranie.</li></ul>"
},
{
  id: "precipitacia-hdl", title: "Stanovenie HDL-cholesterolu precipitáciou",
  match: ["fosfovolfrámov\\w*"],
  short: "Kyselina fosfovolfrámová s Mg²⁺ vyzráža lipoproteíny s apoB; po odstredení sa v supernatante (HDL) zmeria cholesterol enzýmovou reakciou.",
  body: '<p class="why"><b>Dnes</b> laboratóriá merajú HDL-C homogénnymi metódami priamo v skúmavke, bez zrážania a odstreďovania.</p>'
},
{
  id: "malonyl-coa-dekarboxylaza", title: "Malonyl-CoA-dekarboxyláza",
  match: ["malonyl-CoA-dekarboxyláz\\w*"],
  short: "Enzým svalu, srdca a pečene, ktorý mení malonyl-CoA na acetyl-CoA a CO₂; AMPK ho fosforyláciou zapne, malonyl-CoA klesne a do mitochondrie vstúpi viac MK.",
  body: ""
},
{
  id: "fabp-fatp", title: "FABP a FATP",
  match: ["FABP", "FATP"],
  short: "Prenášač MK v membráne (FATP) a bielkoviny, ktoré MK viažu v cytosole (FABP) – vnútri bunky robia to, čo albumín v krvi.",
  body: ""
},
{
  id: "mct", title: "Monokarboxylátové prenášače (MCT)",
  match: ["monokarboxylátov\\w* prenášač\\w*", "MCT"],
  short: "Membránové prenášače malých monokarboxylátov; z hepatocytu vydávajú 3-hydroxybutyrát a cez hematoencefalickú bariéru ho púšťajú do mozgu.",
  body: ""
},
{
  id: "ketogenne-aminokyseliny", title: "Ketogénne aminokyseliny",
  match: ["ketogénn\\w* aminokysel\\w*"],
  short: "Aminokyseliny, ktorých uhlíková kostra dá acetyl-CoA alebo acetoacetyl-CoA, a teda môže ísť na ketolátky – najmä leucín a lyzín, ďalej izoleucín, tyrozín, fenylalanín, tryptofán.",
  body: ""
},
{
  id: "niemann-pick-c", title: "Niemannova-Pickova choroba typu C",
  match: ["Niemannov\\w*-Pickov\\w* chorob\\w* typu C"],
  short: "Vzácna autozómovo recesívna lyzozómová porucha, pri ktorej sa voľný cholesterol z LDL nedostane z lyzozómu von; iná choroba než deficit kyslej sfingomyelinázy (typy A a B).",
  body: ""
},
{
  id: "metabolicky-syndrom", title: "Metabolický syndróm",
  match: ["metabolick\\w* syndróm\\w*"],
  short: "Spoločný výskyt porúch spojených s inzulínovou rezistenciou a obezitou; v lipidovom obraze vysoké TAG, nízke HDL a prevaha malých denzných LDL.",
  body: ""
},
{
  id: "nefroticky-syndrom", title: "Nefrotický syndróm",
  match: ["nefrotick\\w* syndróm\\w*"],
  short: "Choroba obličiek, ktorá patrí k príčinám sekundárnych porúch lipoproteínov.",
  body: ""
},
{
  id: "alzheimerova-choroba", title: "Alzheimerova choroba",
  match: ["Alzheimerov\\w* chorob\\w*"],
  short: "Choroba mozgu, pri ktorej postupne zaniká pamäť a myslenie; v tejto knihe ako príklad toho, že izoforma apoE4 zvyšuje riziko jej neskorej formy.",
  body: ""
}
);
