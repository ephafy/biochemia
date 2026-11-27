/* Glosár BIOCHEM — nenasýtené mastné kyseliny (desaturácia, rady ω-6 a ω-3, deficit) a eikozanoidy (cyklooxygenázová
   a lipoxygenázová dráha, rezolúcia zápalu, izoprostány) a lieky, ktoré do nich zasahujú (kap. 12).
   Heslá sú písané z faktov kapitoly – fakty z pracovne/12_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "mufa", title: "MUFA — mononenasýtené mastné kyseliny",
  match: ["MUFA", "mononenasýten\\w*"],
  short: "Mastné kyseliny s jedinou dvojitou väzbou, napr. olejová (18:1) a palmitoolejová (16:1); človek si ich vyrobí sám Δ9-desaturázou.",
  body: ""
},
{
  id: "pufa", title: "PUFA — polynenasýtené mastné kyseliny",
  match: ["PUFA", "polynenasýten\\w*", "polyénov\\w*"],
  short: "Mastné kyseliny s dvoma a viacerými dvojitými väzbami, ktoré oddeľuje vždy jedna skupina CH₂.",
  body:
    "<ul>" +
      "<li><b>Rodiny</b> — ω-6 (linolová → arachidónová) a ω-3 (α-linolénová → EPA → DHA).</li>" +
      "<li><b>Miesto</b> — často druhý uhlík glycerolu vo fosfolipidoch: udržiavajú membránu tekutú a sú zásobou pre signál.</li>" +
    "</ul>"
},
{
  id: "gama-linolenova", vzorec: ["gama-linolenat", "dihomo-gama-linolenat"],
  title: "γ-linolénová a dihomo-γ-linolénová kyselina",
  match: ["γ-linolénov\\w*", "dihomo-γ-linolénov\\w*", "γ-linolenát\\w*", "dihomo-γ-linolenát\\w*", "eikozatriénov\\w*"],
  short: "Medzistupne radu ω-6 na ceste z linolovej na arachidónovú: 18:3 po Δ6-desaturácii a 20:3 po predĺžení. Dihomo-γ-linolénová (8,11,14-eikozatriénová) je zároveň prekurzorom eikozanoidov radu 1.",
  body: ""
},
{
  id: "stearidonova", vzorec: ["stearidonat", "eikozatetraenoat-n3"],
  title: "Stearidónová kyselina a 20:4 ω-3",
  match: ["stearidónov\\w*", "stearidonát\\w*"],
  short: "Medzistupne radu ω-3: Δ6-desaturáza urobí z α-linolénovej stearidónovú (18:4), elongáza z nej 20:4 ω-3 a Δ5-desaturáza EPA.",
  body: ""
},
{
  id: "epa", vzorec: "eikozapentaenoat",
  title: "EPA — kyselina eikozapentaénová",
  match: ["EPA", "eikozapentaénov\\w*", "eikozapentaenoát\\w*", "timnodónov\\w*"],
  short: "MK 20:5 (ω-3), staršie kyselina timnodónová. Prekurzor eikozanoidov radu 3; zdrojom sú morské ryby, z α-linolénovej vzniká len málo.",
  body:
    '<p class="chain">EPA → PGI₃ (brzdí doštičky ako PGI₂) · TXA₃ (slabší agregátor než TXA₂) → dlhší čas zrážania</p>'
},
{
  id: "dha", vzorec: ["dokozahexaenoat", "dokozapentaenoat-n3"],
  title: "DHA — kyselina dokozahexaénová",
  match: ["DHA", "dokozahexaénov\\w*", "dokozahexaenoát\\w*", "DPA", "dokozapentaenoát\\w*"],
  short: "MK 22:6 (ω-3), hlavná PUFA mozgu a sietnice; tvorí asi 40 % všetkých PUFA mozgu.",
  body:
    "<ul>" +
      "<li><b>Vznik</b> — z EPA cez DPA (22:5): buď cez C24, Δ6-desaturáciu a jedno kolo β-oxidácie v peroxizóme, alebo priamou Δ4-desaturáciou (FADS2).</li>" +
      "<li><b>Do mozgu</b> — vo forme lyzofosfatidylcholínu cez prenášač Mfsd2a.</li>" +
      "<li><b>Vývoj</b> — plod ju dostáva cez placentu, dojča materským mliekom.</li>" +
    "</ul>"
},
{
  id: "meadova-kyselina", vzorec: "meadova-kyselina",
  title: "Meadova kyselina",
  match: ["Meadov\\w*"],
  short: "MK 20:3 ω-9 (Δ5,8,11). Vzniká z olejovej, keď desaturázam chýbajú linolová a α-linolénová, a nahrádza ich vo fosfolipidoch: znak deficitu esenciálnych MK.",
  body: ""
},
{
  id: "holmanov-index", title: "Holmanov index (pomer trién : tetraén)",
  match: ["Holmanov\\w* index\\w*", "pomer\\w* trién\\w*"],
  short: "Pomer Meadovej kyseliny (trién) a arachidónovej (tetraén) v plazme; používa sa pri podozrení na deficit esenciálnych MK.",
  body:
    "<ul>" +
      "<li><b>Prah</b> — pôvodne 0,4, dnes sa bežne používa 0,2.</li>" +
    "</ul>" +
    '<p class="why"><b>Pozor.</b> Samotný index môže viesť k nepresnej diagnóze.</p>'
},
{
  id: "deficit-emk", title: "Deficit esenciálnych mastných kyselín",
  match: ["deficit\\w* esenciáln\\w* (?:MK|mastn\\w*)"],
  short: "Vzniká pri dlhej intravenóznej výžive s nízkym obsahom tuku a u dojčiat na strave chudobnej na tuk; prejavuje sa suchou, zhrubnutou a šupinatou kožou.",
  body:
    '<p class="why"><b>Prečo.</b> Linolová v množstve aspoň 1 % energie prejavy u dojčiat odstránila. Prostaglandíny nie: úloha esenciálnych MK v membráne na nich nezávisí.</p>'
},
{
  id: "cytochrom-b5", title: "Cytochróm b₅ a jeho reduktáza",
  match: ["cytochróm\\w*[ -]b₅(?:-reduktáz\\w*)?"],
  short: "Hémový prenášač elektrónov v membráne ER. Cytochróm-b₅-reduktáza (flavoproteín s FAD) ho redukuje pomocou NADH a on dobíja železo desaturázy.",
  body: '<p class="chain">NADH → reduktáza (FAD) → cytochróm b₅ → Fe desaturázy → O₂</p>'
},
{
  id: "d9-desaturaza", vzorec: ["stearoyl-coa", "oleoyl-coa"],
  title: "Δ9-desaturáza (stearoyl-CoA-9-desaturáza)",
  match: ["Δ9-desaturáz\\w*", "stearoyl-CoA-9-desaturáz\\w*", "acyl-CoA-desaturáz\\w*"],
  short: "Železitý enzým ER, ktorý vloží prvú cis-väzbu medzi C9 a C10: zo stearoyl-CoA vzniká oleoyl-CoA, z palmitoyl-CoA palmitoleoyl-CoA.",
  body: '<p class="chain">stearoyl-CoA + NADH + H⁺ + O₂ → oleoyl-CoA + NAD⁺ + 2 H₂O</p>'
},
{
  id: "d6-d5-desaturaza", title: "Δ6- a Δ5-desaturáza (FADS2, FADS1)",
  match: ["Δ6-desaturáz\\w*", "Δ5-desaturáz\\w*", "FADS[12]?"],
  short: "Enzýmy, ktoré vkladajú ďalšie väzby do PUFA, vždy medzi existujúcu väzbu a karboxyl. Δ6 (gén FADS2) je najpomalší krok a súťažia o ňu rady ω-3 a ω-6.",
  body: ""
},
{
  id: "elongazy", title: "Elongázy (ELOVL)",
  match: ["ELOVL\\d?", "elongáz\\w*"],
  short: "Enzýmy ER, ktoré predlžujú reťazec o dva uhlíky z malonyl-CoA s NADPH. ELOVL5 pracuje v oboch radoch PUFA.",
  body: ""
},
{
  id: "mfsd2a", title: "Mfsd2a",
  match: ["Mfsd2a"],
  short: "Prenášač v endoteli hematoencefalickej bariéry. Spolu so sodíkom prenáša DHA vo forme lyzofosfatidylcholínu a je hlavnou cestou DHA do mozgu.",
  body: '<p class="why"><b>Dôkaz.</b> Myši bez neho majú málo DHA v mozgu, stratu neurónov, kognitívny deficit a mikrocefáliu.</p>'
},
{
  id: "eikozanoidy", vzorec: ["pge2", "txa2", "ltb4"],
  title: "Eikozanoidy",
  match: ["eikozanoid\\w*", "eikosanoid\\w*"],
  short: "Lokálne signálne molekuly z PUFA s 20 uhlíkmi (gr. eikosi = dvadsať): prostaglandíny, tromboxány, leukotriény a lipoxíny.",
  body:
    "<ul>" +
      "<li><b>Na rozdiel od hormónov</b> — tvorí ich takmer každé tkanivo, neukladajú sa, žijú sekundy až minúty a pôsobia v mieste vzniku.</li>" +
      "<li><b>Účinok</b> — cez receptory spriahnuté s G-proteínmi.</li>" +
      "<li><b>Riadiaci krok</b> — uvoľnenie arachidonátu fosfolipázou A₂.</li>" +
    "</ul>"
},
{
  id: "prostanoidy", vzorec: "prostanova-kyselina",
  title: "Prostanoidy a kyselina prostánová",
  match: ["prostanoid\\w*", "prostánov\\w*"],
  short: "Eikozanoidy s kruhom, ktoré tvorí cyklooxygenáza: prostaglandíny, prostacyklín a tromboxány. Kostrou je kyselina prostánová (20 C, päťčlenný kruh z C8–C12).",
  body: ""
},
{
  id: "prostaglandiny", vzorec: "pge2",
  title: "Prostaglandíny (PG)",
  match: ["prostaglandín\\w*"],
  short: "Prostanoidy s päťčlenným kruhom, OH na C15 a trans-väzbou C13–C14.",
  body:
    "<ul>" +
      "<li><b>Písmeno</b> (A, D, E, F…) — skupiny na kruhu.</li>" +
      "<li><b>Číslo</b> — počet dvojitých väzieb mimo kruhu; rad 2 je z arachidónovej.</li>" +
      "<li><b>Index α</b> — OH na C9 leží pod rovinou kruhu.</li>" +
    "</ul>"
},
{
  id: "cox", vzorec: "pgh2",
  title: "Cyklooxygenáza (COX, PGH-syntáza)",
  match: ["cyklooxygenáz\\w*", "COX(?:-[12])?", "PGH-syntáz\\w*", "prostaglandín-H-syntáz\\w*", "PGHS"],
  short: "Bifunkčný enzým membrány ER: cyklooxygenázová časť pridá na arachidonát 2 O₂ (PGG₂), peroxidázová ho redukuje na PGH₂.",
  body:
    "<ul>" +
      "<li><b>COX-1</b> — stála, takmer vo všetkých tkanivách: sliznica žalúdka, doštičky, oblička, prostacyklín v zdravom endoteli.</li>" +
      "<li><b>COX-2</b> — indukovaná zápalom (IL-1, PAF, lipopolysacharid), stála v obličke, mozgu, pľúcach, čreve a týmuse.</li>" +
      "<li><b>„Samovražedný“ enzým</b> — pri práci sa sám inaktivuje.</li>" +
    "</ul>"
},
{
  id: "pgg2-pgh2", vzorec: ["pgg2", "pgh2"],
  title: "PGG₂ a PGH₂",
  match: ["PGG₂", "PGH₂"],
  short: "Nestále endoperoxidy s mostíkom medzi C9 a C11. PGG₂ má na C15 hydroperoxid, PGH₂ už hydroxyl; z PGH₂ tvorí každá bunka svoj prostanoid.",
  body: ""
},
{
  id: "pge2", vzorec: "pge2",
  title: "PGE₂ — prostaglandín E₂",
  match: ["PGE₂", "PGE-syntáz\\w*", "mPGES-1"],
  short: "Najrozšírenejší prostaglandín: rozširuje cievy, chráni sliznicu žalúdka, udržiava prietok obličkou a v zápale sprostredkúva bolesť a horúčku.",
  body:
    '<p class="chain">pyrogény → COX-2 v endoteli mozgu → PGE₂ → EP3 v hypotalame → vyššia nastavená teplota</p>'
},
{
  id: "pgf2a", vzorec: "pgf2a",
  title: "PGF₂α — prostaglandín F₂α",
  match: ["PGF₂α"],
  short: "Sťahuje hladký sval: maternicu, cievy a priedušky (receptor FP, ↑ Ca²⁺). Vzniká z PGH₂ alebo z PGE₂ 9-ketoreduktázou.",
  body: ""
},
{
  id: "pgd2", vzorec: "pgd2",
  title: "PGD₂ — prostaglandín D₂",
  match: ["PGD₂", "PGD-syntáz\\w*"],
  short: "Hlavný prostanoid žírnych buniek pri alergickej reakcii (bronchokonstrikcia, prílev eozinofilov); v mozgu sa podieľa na regulácii spánku.",
  body: ""
},
{
  id: "prostacyklin", vzorec: ["pgi2", "6-keto-pgf1a"],
  title: "Prostacyklín (PGI₂)",
  match: ["prostacyklín(?!synt)\\w*", "PGI₂", "PGI₃"],
  short: "Prostanoid endotelu: rozširuje cievy a brzdí doštičky (receptor IP, ↑ cAMP). Je protihráčom tromboxánu A₂.",
  body:
    '<p class="why"><b>Meranie.</b> Samovoľne sa mení na neúčinný 6-keto-PGF₁α, ktorý sa meria namiesto neho.</p>'
},
{
  id: "tromboxan", vzorec: ["txa2", "txb2"],
  title: "Tromboxán A₂ (TXA₂)",
  match: ["tromboxán(?!synt)\\w*", "TXA₂", "TXA₃", "TXB₂"],
  short: "Prostanoid doštičiek so šesťčlenným kruhom s kyslíkom: zhlukuje doštičky a sťahuje cievy (receptor TP, ↑ Ca²⁺).",
  body:
    '<p class="why"><b>Prečo trvá krátko.</b> Polčas je asi 30 s, potom sa zmení na neúčinný TXB₂. Tvorbu trvalo zastaví nízka dávka aspirínu.</p>'
},
{
  id: "prostacyklinsyntaza", title: "Prostacyklínsyntáza a tromboxánsyntáza",
  match: ["prostacyklínsyntáz\\w*", "tromboxánsyntáz\\w*", "PGI-syntáz\\w*", "TXA-syntáz\\w*"],
  short: "Enzýmy typu cytochrómu P450 (hemtiolátové), ktoré menia PGH₂ na PGI₂ v endoteli a na TXA₂ v doštičkách. Podľa toho, ktorý z nich bunka má, vzniká opačný signál.",
  body: ""
},
{
  id: "lipoxygenazy", vzorec: "5-hpete",
  title: "Lipoxygenázy (5-, 12-, 15-LOX)",
  match: ["lipoxygenáz\\w*", "(?:5-|12-|15-)?LOX", "HPETE", "(?:5-|12-|15-)HPETE", "(?:5-|12-|15-|20-)?HETE"],
  short: "Dioxygenázy, ktoré vložia O₂ na C5, C12 alebo C15 arachidonátu bez vytvorenia kruhu; vzniká hydroperoxid HPETE a z neho hydroxykyselina HETE.",
  body:
    "<ul>" +
      "<li><b>5-LOX</b> — neutrofily, eozinofily, žírne bunky, makrofágy; jediná tvorí leukotriény.</li>" +
      "<li><b>12-LOX</b> — doštičky, leukocyty.</li>" +
      "<li><b>15-LOX</b> — eozinofily, retikulocyty, makrofágy, epitel dýchacích ciest.</li>" +
    "</ul>"
},
{
  id: "flap", title: "FLAP",
  match: ["FLAP"],
  short: "Membránový proteín, ktorý pomáha 5-lipoxygenáze pri tvorbe leukotriénov (5-lipoxygenase-activating protein).",
  body: ""
},
{
  id: "leukotrieny", vzorec: ["lta4", "ltb4"],
  title: "Leukotriény (LT)",
  match: ["leukotrién\\w*", "LTA₄", "LT₃", "LT₄", "LT₅"],
  short: "Eikozanoidy bez kruhu s tromi konjugovanými dvojitými väzbami, ktoré tvoria najmä leukocyty cez 5-lipoxygenázu; východiskom je nestály epoxid LTA₄.",
  body:
    '<p class="chain">arachidonát → 5-HPETE → LTA₄ → LTB₄ · alebo + glutatión → LTC₄ → LTD₄ → LTE₄</p>' +
    '<p class="why"><b>Pozor.</b> NSAID ich tvorbu netlmia.</p>'
},
{
  id: "ltb4", vzorec: "ltb4",
  title: "LTB₄ — leukotrién B₄",
  match: ["LTB₄", "LTA₄-hydroláz\\w*"],
  short: "Vzniká z LTA₄ účinkom LTA₄-hydrolázy; silno priťahuje leukocyty a zvyšuje ich adhéziu (receptor BLT). Pri psoriáze je v koži výrazne zvýšený.",
  body: ""
},
{
  id: "cys-lt", vzorec: ["ltc4", "ltd4", "lte4"],
  title: "Cysteinylové leukotriény (LTC₄, LTD₄, LTE₄; SRS-A)",
  match: ["cysteinyl\\w* leukotrién\\w*", "cys-LT", "LTC₄(?:-syntáz\\w*)?", "LTD₄", "LTE₄", "SRS-A", "CysLT₁?"],
  short: "Leukotriény s glutatiónom alebo jeho zvyškom: sťahujú priedušky a cievy a zvyšujú priepustnosť ciev. Historicky pomaly reagujúca substancia anafylaxie.",
  body:
    '<p class="chain">LTA₄ + glutatión (LTC₄-syntáza) → LTC₄ → −Glu → LTD₄ → −Gly → LTE₄</p>' +
    '<p class="why"><b>Meranie.</b> LTE₄ je stabilný konečný produkt a meria sa v moči.</p>'
},
{
  id: "lipoxiny", vzorec: "lipoxin-a4",
  title: "Lipoxíny (LX)",
  match: ["lipoxín\\w*", "LXA₄", "LXB₄", "15-epi-lipoxín\\w*"],
  short: "Konjugované tetraény s tromi OH skupinami, ktoré vznikajú spoluprácou dvoch buniek a pôsobia proti zápalu.",
  body:
    "<ul>" +
      "<li><b>Cesty</b> — 5-LOX leukocytu + 12-LOX doštičky · 15-LOX epitelu + 5-LOX leukocytu · COX-2 acetylovaná aspirínom (15R-HPETE) + 5-LOX (15-epi-lipoxíny).</li>" +
      "<li><b>Účinok</b> — tlmia neutrofily, makrofágy pohlcujú apoptotické neutrofily.</li>" +
    "</ul>"
},
{
  id: "spm", title: "Mediátory rezolúcie zápalu (SPM)",
  match: ["SPM", "rezolvín\\w*", "protektín\\w*", "neuroprotektín\\w*", "marezín\\w*", "dokozanoid\\w*", "mediátor\\w* rezolúcie"],
  short: "Lipoxíny a látky z ω-3 MK (rezolvíny radu E z EPA a radu D z DHA, protektíny, marezíny), ktorým sa pripisuje aktívne ukončenie zápalu.",
  body:
    '<p class="why"><b>Pozor.</b> Kritické analýzy ukázali, že v plazme a moči zdravých ľudí sa tieto látky nedali presvedčivo dokázať a časť starších meraní mala metodické chyby.</p>'
},
{
  id: "rezolucia", title: "Rezolúcia zápalu",
  match: ["rezolúci\\w*"],
  short: "Aktívne ukončenie zápalu: tlmí sa prílev neutrofilov a makrofágy odstraňujú apoptotické bunky.",
  body: ""
},
{
  id: "izoprostany", vzorec: "8-iso-pgf2a",
  title: "Izoprostány",
  match: ["izoprostán\\w*", "8-iso-PGF₂α"],
  short: "Látky podobné prostaglandínom, ktoré vznikajú bez enzýmu: voľné radikály poškodia arachidonát vo fosfolipide a PLA₂ ho uvoľní. V moči sú ukazovateľom oxidačného stresu.",
  body: ""
},
{
  id: "hepoxiliny", title: "Hepoxilíny",
  match: ["hepoxilín\\w*", "HXA₃", "HXB₃"],
  short: "Produkty izomerizácie 12-HPETE (HXA₃, HXB₃); ich úloha sa ešte skúma.",
  body: ""
},
{
  id: "eet", title: "Epoxidy arachidonátu (EET)",
  match: ["EET", "epoxyeikozatrienoát\\w*"],
  short: "Produkty cytochrómov P450 CYP2C a CYP2J; ďalej ich rozkladajú epoxidhydrolázy. Pôsobia v cievach, oku, endokrinných orgánoch a obličke.",
  body: ""
},
{
  id: "fosfolipaza-a2", vzorec: ["fosfatidylcholin", "lyzolecitin"],
  title: "Fosfolipáza A₂ (PLA₂)",
  match: ["fosfolipáz\\w* A₂", "PLA₂"],
  short: "Štiepi esterovú väzbu na druhom uhlíku fosfolipidu; vznikne voľná MK a lyzofosfolipid.",
  body:
    "<ul>" +
      "<li><b>V čreve</b> — pankreatický proenzým, aktivuje ho trypsín; trávi fosfolipidy potravy.</li>" +
      "<li><b>V bunke</b> — cytosólová forma: Ca²⁺ a fosforylácia ju zapnú a presunie sa na jadrový obal a ER. Uvoľní arachidonát, a tým spúšťa tvorbu eikozanoidov.</li>" +
      "<li><b>Oprava membrány</b> — odstráni MK poškodenú peroxidáciou.</li>" +
      "<li><b>Brzda</b> — glukokortikoidy cez annexín A1.</li>" +
    "</ul>"
},
{
  id: "annexin-a1", title: "Annexín A1 (lipokortín-1)",
  match: ["annexín\\w* A1", "lipokortín\\w*", "makrokortín\\w*", "lipomodulín\\w*", "renokortín\\w*"],
  short: "Bielkovina, ktorej tvorbu riadia glukokortikoidy a ktorá tlmí cytosólovú fosfolipázu A₂. Staršie názvy lipokortín-1, makrokortín a renokortín označujú tú istú molekulu.",
  body: ""
},
{
  id: "nsaid", vzorec: ["aspirin", "ibuprofen"],
  title: "NSAID — nesteroidné protizápalové lieky",
  match: ["NSAID", "nesteroidn\\w* (?:protizápalov\\w*|antiflogistik\\w*)( lieky| liekov)?", "antiflogistik\\w*"],
  short: "Lieky, ktoré tlmia cyklooxygenázu, a tým tvorbu prostanoidov: pôsobia proti bolesti, horúčke a zápalu.",
  body:
    "<ul>" +
      "<li><b>Vratné</b> — ibuprofén, naproxén, indometacín; aspirín viaže enzým nevratne.</li>" +
      "<li><b>Cena</b> — vredy a krvácanie, akútne poškodenie obličiek (najmä pri dehydratácii), srdcovo-cievne príhody.</li>" +
    "</ul>"
},
{
  id: "koxiby", title: "Koxiby (selektívne inhibítory COX-2)",
  match: ["koxib\\w*", "celekoxib\\w*", "rofekoxib\\w*", "etorikoxib\\w*"],
  short: "NSAID vyvinuté na šetrenie žalúdka. Zvyšujú riziko srdcovo-cievnych príhod; rofekoxib bol v roku 2004 stiahnutý z trhu.",
  body: ""
},
{
  id: "aspirin", vzorec: "aspirin",
  title: "Aspirín (kyselina acetylsalicylová)",
  match: ["aspirín\\w*", "acetylsalicyl\\w*"],
  short: "NSAID, ktoré prenesie acetyl na serín v kanáli cyklooxygenázy (Ser-529 v COX-1) a enzým nevratne zablokuje.",
  body:
    '<p class="chain">75–100 mg denne → doštička bez jadra nemá COX-1 po celý život (7–10 dní) → ↓ TXA₂ · endotel enzým obnoví</p>' +
    '<p class="why"><b>Polčas</b> je len 15–20 minút, účinok na doštičku je však trvalý a pri dennom užívaní sa hromadí.</p>'
},
{
  id: "ibuprofen", vzorec: "ibuprofen",
  title: "Ibuprofén",
  match: ["ibuprofén\\w*"],
  short: "Vratný inhibítor cyklooxygenázy, ktorý súťaží s arachidonátom o aktívne miesto.",
  body: ""
},
{
  id: "n-erd", title: "N-ERD — aspirínová astma",
  match: ["N-ERD", "aspirínov\\w* astm\\w*", "respiračn\\w* ochoren\\w* zhoršovan\\w* NSAID"],
  short: "Astma s chronickou rinosinusitídou a nosovými polypmi, pri ktorej aspirín alebo iné NSAID spúšťa záchvat; má ju asi 10 % dospelých astmatikov.",
  body:
    '<p class="chain">blok COX-1 → ↓ PGE₂ → aktivácia žírnych buniek → ↑ cysteinylové leukotriény → bronchokonstrikcia</p>'
},
{
  id: "antileukotrieny", title: "Antileukotriény",
  match: ["antileukotrién\\w*", "montelukast\\w*", "zafirlukast\\w*", "pranlukast\\w*", "zileutón\\w*"],
  short: "Lieky na astmu: montelukast, zafirlukast a pranlukast blokujú receptor CysLT₁, zileutón tlmí 5-lipoxygenázu.",
  body: ""
},
{
  id: "ductus-arteriosus", title: "Ductus arteriosus",
  match: ["ductus arteriosus"],
  short: "Spojka medzi pľúcnicou a aortou u plodu, ktorú udržiavajú otvorenú prostaglandíny a NO. PGE₁ ju drží otvorenú pri vrodených chybách srdca, inhibítor COX ju pomáha uzavrieť u nedonosených.",
  body: ""
}
);
