/* Glosár BIOCHEM — cholesterol: esterifikácia a vstrebanie, syntéza a jej regulácia, osud v bunke, SLOS,
   žlčové kyseliny, enterohepatálny obeh, žlčové kamene, lieky a stanovenie cholesterolu (kap. 10).
   Heslá sú písané z faktov kapitoly – fakty z pracovne/10_fakty.md.
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1). */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "acat", vzorec: ["ester-cholesterolu"],
  title: "ACAT — acyl-CoA:cholesterolacyltransferáza",
  match: ["ACAT\\w*", "acyl-CoA:cholesterolacyltransferáz\\w*", "sterol-O-acyltransferáz\\w*"],
  short: "Enzým membrány ER, ktorý v bunke prenesie acyl z acyl-CoA na hydroxyl na C3 cholesterolu – vznikne ester na uskladnenie.",
  body:
    "<ul>" +
      "<li><b>Platný názov</b> — sterol-O-acyltransferáza (EC 2.3.1.26).</li>" +
      "<li><b>Dva izoenzýmy</b> — ACAT1 v mnohých tkanivách; ACAT2 v pečeni a čreve, kde ester ide do lipoproteínov s apoB.</li>" +
      "<li><b>Kedy pracuje viac</b> — keď do bunky priteká cholesterol.</li>" +
    "</ul>" +
    '<p class="why"><b>Prečo.</b> Voľný cholesterol je pri nadbytku pre bunku toxický, ester v kvapke nie. Makrofág preplnený takými kvapkami je penová bunka.</p>'
},
{
  id: "lcat", title: "LCAT — lecitín:cholesterolacyltransferáza",
  match: ["LCAT", "lecitín:cholesterolacyltransferáz\\w*"],
  short: "Enzým na HDL v krvi: acyl na cholesterol neberie z acyl-CoA, ale z fosfatidylcholínu (lecitínu); tvorí takmer všetky estery cholesterolu v plazme.",
  body: ""
},
{
  id: "npc1l1", title: "NPC1L1 — prenášač cholesterolu v čreve",
  match: ["NPC1L1", "Niemann-Pick C1-like 1"],
  short: "Bielkovina kefkového lemu tenkého čreva, bez ktorej sa cholesterol nevstrebe; bunka ho s ňou prijme endocytózou s klatrínom.",
  body:
    "<ul>" +
      "<li><b>Aj v pečeni</b> — na kanalikulárnej membráne hepatocytu vracia cholesterol zo žlče do bunky.</li>" +
      "<li><b>Liek</b> — ezetimib ho blokuje, takže sa vstrebe menej cholesterolu z potravy aj zo žlče.</li>" +
    "</ul>"
},
{
  id: "abcg5-abcg8", title: "ABCG5 a ABCG8",
  match: ["ABCG5/8", "ABCG5", "ABCG8"],
  short: "Dvojica ABC-transportérov, ktorá s hydrolýzou ATP vypudí nadbytočný cholesterol a rastlinné steroly z enterocytu späť do čreva a z hepatocytu do žlče.",
  body: ""
},
{
  id: "sitosterolemia", title: "Sitosterolémia (fytosterolémia)",
  match: ["sitosterolémi\\w*", "fytosterolémi\\w*"],
  short: "Autozómovo recesívna porucha ABCG5 alebo ABCG8: enterocyt nevráti rastlinné steroly a nadbytočný cholesterol do čreva, hromadia sa v krvi.",
  body:
    '<p class="chain">porucha ABCG5/8 → rastlinné steroly a cholesterol ostanú v tele → ↑ v sére → vyššie kardiovaskulárne riziko</p>'
},
{
  id: "hmg-coa", vzorec: ["hmg-coa"],
  title: "HMG-CoA (3-hydroxy-3-metylglutaryl-CoA)",
  match: ["HMG-CoA", "3-hydroxy-3-metylglutaryl-CoA"],
  short: "Šesťuhlíkový tioester zo spojenia troch acetylových jednotiek; spoločný medziprodukt syntézy cholesterolu aj ketolátok.",
  body:
    '<div class="fork"><div><b>Cytosol</b> → reduktáza → mevalonát → cholesterol</div><div><b>Mitochondria pečene</b> → lyáza → acetoacetát → ketolátky</div></div>' +
    '<p class="why"><b>Prečo.</b> Tá istá molekula slúži dvom dráham; oddeľuje ich kompartment (dva izoenzýmy syntázy) a stav organizmu.</p>'
},
{
  id: "hmg-coa-syntaza", title: "HMG-CoA-syntáza",
  match: ["HMG-CoA-syntáz\\w*"],
  short: "Pripojí acetylovú jednotku na acetoacetyl-CoA a vytvorí HMG-CoA; cytosolový izoenzým slúži syntéze cholesterolu, mitochondriový v pečeni ketolátkam.",
  body: ""
},
{
  id: "hmg-coa-reduktaza", vzorec: ["hmg-coa", "mevalonat"],
  title: "HMG-CoA-reduktáza",
  match: ["HMG-CoA-reduktáz\\w*"],
  short: "Enzým membrány ER, ktorý dvoma NADPH zredukuje HMG-CoA na mevalonát; nevratný, rýchlosť určujúci a hlavný riadený krok syntézy cholesterolu.",
  body:
    "<ul>" +
      "<li><b>Stavba</b> — osem transmembránových úsekov, katalytická doména v cytosole; doména citlivá na steroly.</li>" +
      "<li><b>Množstvo</b> — prepis zvyšuje SREBP-2, pri nadbytku sterolov sa enzým cez Insig ubikvitinuje a rozloží.</li>" +
      "<li><b>Aktivita</b> — AMPK fosforyluje → neaktívna; fosfatáza (inzulín) → aktívna; glukagón fosforyláciu zvyšuje.</li>" +
      "<li><b>Lieky</b> — statíny ju kompetitívne a vratne inhibujú.</li>" +
    "</ul>"
},
{
  id: "mevalonat", vzorec: ["mevalonat"],
  title: "Mevalonát (kyselina mevalonová)",
  match: ["mevalonát\\w*", "kyselin\\w* mevalonov\\w*"],
  short: "Produkt HMG-CoA-reduktázy so šiestimi uhlíkmi; prvá látka, ktorá vedie už len k izoprenoidom a sterolom.",
  body: '<p class="chain">mevalonát → 2 kinázy (2 ATP) → 5-difosfomevalonát → dekarboxyláza (ATP, CO<sub>2</sub>) → izopentenyldifosfát</p>'
},
{
  id: "acetoacetyl-coa", vzorec: ["acetoacetyl-coa"],
  title: "Acetoacetyl-CoA",
  match: ["acetoacetyl-CoA"],
  short: "Štvoruhlíkový tioester z dvoch acetylových jednotiek (tioláza); východisko syntézy cholesterolu v cytosole aj ketolátok v mitochondriách pečene.",
  body: ""
},
{
  id: "difosfomevalonat", vzorec: ["5-difosfomevalonat"],
  title: "5-Difosfomevalonát",
  match: ["5-difosfomevalonát\\w*"],
  short: "Mevalonát s dvoma fosfátmi z ATP; po ďalšej fosforylácii a dekarboxylácii z neho vznikne izopentenyldifosfát.",
  body: ""
},
{
  id: "aktivovany-izopren", vzorec: ["izopentenyldifosfat", "dimetylalyldifosfat"],
  title: "Aktivovaný izoprén: IPP a DMAPP",
  match: ["izopentenyldifosfát\\w*", "dimetylalyldifosfát\\w*", "prenyldifosfát\\w*", "aktivovan\\w* izoprén\\w*", "IPP", "DMAPP"],
  short: "Päťuhlíková stavebná jednotka s difosfátom – izopentenyldifosfát a jeho izomér dimetylalyldifosfát; difosfát pri spájaní odchádza ako dobrá odstupujúca skupina.",
  body:
    '<p class="chain">IPP ⇌ DMAPP (izomeráza) → hlavou k chvostu → GPP (10 C) → FPP (15 C)</p>' +
    '<p class="why"><b>Prečo.</b> Z IPP vzniká celá rodina izoprenoidov – cholesterol, dolichol, ubichinón aj prenylové kotvy bielkovín.</p>'
},
{
  id: "gpp-fpp", vzorec: ["geranyldifosfat", "farnezyldifosfat"],
  title: "Geranyldifosfát a farnezyldifosfát",
  match: ["geranyldifosfát\\w*", "farnezyldifosfát\\w*", "GPP", "FPP"],
  short: "Medziprodukty s 10 a 15 uhlíkmi, ktoré prenyltransferáza poskladá z izoprénov; dva farnezyldifosfáty dajú skvalén.",
  body:
    '<p class="why"><b>Križovatka.</b> Z farnezyldifosfátu odbočuje aj dolichol, ubichinón a farnezylové či geranylgeranylové zvyšky na prenyláciu bielkovín.</p>'
},
{
  id: "skvalen", vzorec: ["skvalen"],
  title: "Skvalén",
  match: ["skvalén(?:u|om|e)?"],
  short: "Lineárny uhľovodík s 30 uhlíkmi zo šiestich izoprénov; vznikne spojením dvoch farnezyldifosfátov hlavou k hlave a cyklizuje sa na lanosterol.",
  body: ""
},
{
  id: "skvalensyntaza", title: "Skvalénsyntáza",
  match: ["skvalénsyntáz\\w*"],
  short: "Enzým ER, ktorý cez preskvaléndifosfát spojí dva farnezyldifosfáty hlavou k hlave a s NADPH ich zredukuje na skvalén; uvoľnia sa dva difosfáty.",
  body: ""
},
{
  id: "skvalenmonooxygenaza", vzorec: ["skvalen-epoxid"],
  title: "Skvalénmonooxygenáza (skvalénepoxidáza)",
  match: ["skvalénmonooxygenáz\\w*", "skvalénepoxidáz\\w*"],
  short: "Monooxygenáza ER: jeden atóm O<sub>2</sub> vloží na koniec skvalénu (2,3-epoxid), druhý s NADPH zredukuje na vodu; epoxid potom spustí cyklizáciu.",
  body: ""
},
{
  id: "lanosterol", vzorec: ["lanosterol"],
  title: "Lanosterol a oxidoskvalén-lanosterolcykláza",
  match: ["lanosterol(?:u|om|e)?", "oxidoskvalén-lanosterolcykláz\\w*", "oxidocykláz\\w*", "lanosterolsyntáz\\w*"],
  short: "Prvý sterol syntézy (30 C): cykláza otvorí epoxid skvalénu a reťazec naraz uzavrie do štyroch kruhov, pri tom sa presunú dva metyly.",
  body: '<p class="chain">lanosterol → odstránenie 3 metylov (C14, 2× C4) · presun dvojitej väzby na C5–C6 · redukcia C24–C25 → cholesterol (27 C)</p>'
},
{
  id: "cyp51", title: "Sterol-14α-demetyláza (CYP51) a azolové antimykotiká",
  match: ["sterol-14α-demetyláz\\w*", "CYP51", "azolov\\w* antimykotik\\w*", "ergosterol\\w*"],
  short: "Cytochróm P450 v ER, ktorý z lanosterolu odstráni metyl na C14 (odíde ako mravčan); huby ním robia ergosterol.",
  body:
    '<p class="why"><b>Liek.</b> Flukonazol, itrakonazol a vorikonazol tlmia hubový CYP51; ľudský zasiahnu až vo vyšších dávkach – selektivita stojí na rozdiele dvoch verzií jedného enzýmu.</p>'
},
{
  id: "desmosterol", vzorec: ["desmosterol"],
  title: "Desmosterol (24-dehydrocholesterol)",
  match: ["desmosterol\\w*", "24-dehydrocholesterol\\w*"],
  short: "Posledný medziprodukt jednej z dvoch súbežných ciest na konci syntézy; na cholesterol sa mení redukciou dvojitej väzby v bočnom reťazci.",
  body: ""
},
{
  id: "7-dehydrocholesterol", vzorec: ["7-dehydrocholesterol", "cholekalciferol"],
  title: "7-Dehydrocholesterol",
  match: ["7-dehydrocholesterol(?:u|om|e)?"],
  short: "Posledný medziprodukt druhej cesty na konci syntézy cholesterolu a zároveň v koži prekurzor vitamínu D<sub>3</sub>.",
  body:
    '<div class="fork"><div><b>DHCR7 + NADPH</b> → cholesterol</div><div><b>UV v koži</b> (otvorí kruh B) → cholekalciferol</div></div>' +
    '<p class="why"><b>Klinika.</b> Pri Smithovom-Lemliho-Opitzovom syndróme sa hromadí – jeho vzostup v sére je diagnostický znak.</p>'
},
{
  id: "dhcr7", title: "7-Dehydrocholesterolreduktáza (DHCR7)",
  match: ["7-dehydrocholesterolreduktáz\\w*", "DHCR7"],
  short: "Posledný enzým syntézy cholesterolu: s NADPH zredukuje dvojitú väzbu C7–C8 v 7-dehydrocholesterole; jej nedostatok je Smithov-Lemliho-Opitzov syndróm.",
  body: ""
},
{
  id: "slos", title: "Smithov-Lemliho-Opitzov syndróm (SLOS)",
  match: ["Smith\\w*-Lemli\\w*-Opitz\\w* syndróm\\w*", "SLOS"],
  short: "Autozómovo recesívny nedostatok 7-dehydrocholesterolreduktázy – pomerne častá vrodená porucha syntézy cholesterolu so širokým spektrom malformácií.",
  body:
    '<p class="chain">chýba DHCR7 → ↑ 7-dehydrocholesterol (a oxysteroly z neho) · ↓ cholesterol → poruchy vývoja plodu</p>' +
    "<ul>" +
      "<li><b>Obraz</b> — rastová retardácia, mikrocefália, mentálna retardácia a poruchy správania, rázštep podnebia, srdcové chyby, šiesty prst, zrastený 2. a 3. prst na nohe.</li>" +
      "<li><b>Diagnóza</b> — zvýšený 7-dehydrocholesterol v sére a/alebo dve patogénne varianty <i>DHCR7</i>; cholesterol býva nízky, no asi u 10 % chorých normálny.</li>" +
      "<li><b>Výskyt</b> — najvyšší v Česku (asi 1 : 10 000) a na Slovensku (asi 1 : 15 000).</li>" +
      "<li><b>Liečba</b> — doplnky cholesterolu môžu pomôcť; randomizované štúdie chýbajú.</li>" +
    "</ul>"
},
{
  id: "izoprenoidy", title: "Izoprenoidy a prenylácia",
  match: ["izoprenoid\\w*", "prenyláci\\w*"],
  short: "Látky poskladané z päťuhlíkových izoprénov – cholesterol, dolichol, ubichinón; prenylácia je kovalentné pripojenie farnezylu alebo geranylgeranylu na bielkovinu, ktoré ju ukotví v membráne.",
  body:
    '<p class="why"><b>Prečo na tom záleží.</b> Statín zablokuje reduktázu pred touto križovatkou, a tak zníži prísun všetkých izoprenoidov, nielen cholesterolu.</p>'
},
{
  id: "srebp2-scap", title: "SREBP-2 a SCAP",
  match: ["SREBP-2", "SREBP", "SCAP", "SRE"],
  short: "Transkripčný faktor SREBP-2 a jeho sprievodná bielkovina SCAP, ktorá meria steroly v membráne ER; spolu riadia množstvo enzýmov syntézy a LDL-receptora.",
  body:
    '<div class="fork"><div><b>Málo sterolu</b> → SCAP odvezie SREBP-2 do Golgiho aparátu → proteázy S1P a S2P ho nastrihnú → úsek v jadre sadne na SRE → ↑ prepis</div><div><b>Veľa sterolu</b> → sterol na SCAP → väzba na Insig → komplex ostane v ER → prepis klesne</div></div>' +
    '<p class="why"><b>Prečo.</b> Je to spätná väzba produktom: bunka pri nedostatku cholesterolu viac vyrába aj viac berie z krvi.</p>'
},
{
  id: "insig", title: "Insig",
  match: ["Insig"],
  short: "Bielkovina membrány ER (insulin-induced gene): pri nadbytku sterolov zadrží komplex SREBP–SCAP v ER a naviaže HMG-CoA-reduktázu, čím spustí jej rozklad.",
  body: ""
},
{
  id: "proteazom", title: "Ubikvitinácia a proteazóm",
  match: ["proteazóm\\w*", "ubikvitináci\\w*"],
  short: "Bunka bielkovinu na zničenie označí ubikvitínom a rozloží v proteazóme; takto ubúda HMG-CoA-reduktázy pri nadbytku sterolov.",
  body: ""
},
{
  id: "ldl", title: "LDL a LDL-cholesterol",
  match: ["LDL-cholesterol\\w*", "LDL-C", "LDL"],
  short: "Lipoproteín s nízkou hustotou, ktorý bunky prijímajú cez LDL-receptor a z ktorého získavajú cholesterol; LDL-cholesterol v sére je hlavný cieľ liečby.",
  body:
    "<ul>" +
      "<li><b>Vstup do bunky</b> — apoB-100 sa naviaže na LDL-receptor → endocytóza → lyzozóm uvoľní cholesterol.</li>" +
      "<li><b>Laboratórium</b> — referenčné rozpätie jedného slovenského laboratória 1,00–3,30 mmol/l; cieľ liečby podľa ESC/EAS 2019 závisí od rizika (pri veľmi vysokom &lt; 1,4 mmol/l).</li>" +
    "</ul>"
},
{
  id: "ldl-receptor", title: "LDL-receptor",
  match: ["LDL-receptor\\w*"],
  short: "Receptor v jamkách s klatrínom, ktorý viaže apoB-100 (a apoE) a vtiahne LDL do bunky; po uvoľnení LDL v endozóme sa vracia na povrch.",
  body:
    '<p class="chain">málo cholesterolu v hepatocyte → SREBP-2 → viac receptorov → z krvi ubudne LDL</p>' +
    '<p class="why"><b>Prečo.</b> Na tom stoja statín, ezetimib, sekvestranty aj kyselina bempedoová: všetky znížia cholesterol v pečeni a tá vystaví viac receptorov. Chybný gén receptora je najčastejšou príčinou familiárnej hypercholesterolémie.</p>'
},
{
  id: "endozom", title: "Endozóm",
  match: ["endozóm\\w*"],
  short: "Váčok, do ktorého splývajú vezikuly po endocytóze; protónová pumpa v ňom zníži pH, LDL sa oddelí od receptora a putuje ďalej do lyzozómu.",
  body: ""
},
{
  id: "pcsk9", title: "PCSK9 a jej inhibítory",
  match: ["inhibítor\\w* PCSK9", "PCSK9", "alirokumab\\w*", "evolokumab\\w*", "inklisirán\\w*"],
  short: "Bielkovina, ktorá posiela LDL-receptor na rozklad – čím jej je viac, tým menej receptorov a tým vyšší cholesterol v krvi.",
  body:
    '<p class="why"><b>Liek.</b> Protilátky alirokumab a evolokumab a siRNA inklisirán PCSK9 vyradia; receptorov ostane viac. Pridávajú sa, keď statín a ezetimib cieľ nedosiahnu.</p>'
},
{
  id: "familiarna-hypercholesterolemia", title: "Familiárna hypercholesterolémia",
  match: ["familiárn\\w* hypercholesterolémi\\w*"],
  short: "Dedičná porucha – najčastejšie génu LDL-receptora: LDL sa z krvi neodstraňuje, cholesterol v sére je vysoký a ateroskleróza prichádza predčasne.",
  body: '<p class="why"><b>Paradox.</b> Bunky pri tom „hladujú“ – cholesterol z LDL k nim neprichádza, a tak ho ďalej vyrábajú.</p>'
},
{
  id: "penova-bunka", title: "Penová bunka",
  match: ["penov\\w* bunk\\w*"],
  short: "Makrofág v stene tepny preplnený kvapkami esterov cholesterolu, ktoré vytvorila ACAT; znak včasnej aterosklerotickej lézie.",
  body: ""
},
{
  id: "ateroskleroza", title: "Ateroskleróza",
  match: ["ateroskleróz\\w*", "aterosklerotick\\w*"],
  short: "Zápalová choroba tepien, pri ktorej sa do ich steny ukladá cholesterol a jeho estery z lipoproteínov.",
  body: '<p class="why"><b>Súvis.</b> Zvýšený cholesterol v plazme patrí k jej najdôležitejším rizikovým faktorom; podrobne pri lipoproteínoch.</p>'
},
{
  id: "konjugacia", title: "Konjugácia",
  match: ["konjugáci\\w*", "konjugovan\\w*", "nekonjugovan\\w*", "konjugát\\w*"],
  short: "Pripojenie polárnej skupiny na molekulu, aby sa lepšie rozpúšťala vo vode a dala vylúčiť alebo použiť; v pečeni najmä dva typy.",
  body:
    '<div class="fork"><div><b>Glukuronát</b> (UDP-glukuronozyltransferáza) → bilirubín, steroidy, lieky – glukuronidácia</div><div><b>Glycín alebo taurín</b> (amidová väzba) → žlčové kyseliny → žlčové soli</div></div>'
},
{
  id: "zlcove-soli", vzorec: ["glykocholat", "taurocholat", "glykochenodeoxycholat", "taurochenodeoxycholat"],
  title: "Žlčové soli (konjugované žlčové kyseliny)",
  match: ["žlčov\\w* sol\\w*", "žlčov\\w* soľ\\w*", "glykocholov\\w*", "taurocholov\\w*", "glykochenodeoxycholov\\w*", "taurochenodeoxycholov\\w*", "choloyl-CoA", "chenodeoxycholoyl-CoA"],
  short: "Žlčové kyseliny spojené v pečeni s glycínom alebo taurínom (asi 3 : 1); v zásaditej žlči sú ako sodné a draselné soli.",
  body:
    "<ul>" +
      "<li><b>Prečo konjugácia</b> — pKa klesne zo 6 na asi 4 (glycín) či 2 (taurín); v čreve sú takmer celé ionizované, a teda lepšie detergenty.</li>" +
      "<li><b>Štyri hlavné</b> — glykocholová, taurocholová, glykochenodeoxycholová, taurochenodeoxycholová kyselina.</li>" +
      "<li><b>V čreve</b> — emulgujú tuk, tvoria micely a bez nich nepracuje naplno cholesterolesteráza ani fosfolipáza A<sub>2</sub>.</li>" +
    "</ul>"
},
{
  id: "kyselina-cholova", vzorec: ["cholat"],
  title: "Kyselina cholová",
  match: ["kyselin\\w* cholov\\w*", "cholov\\w*"],
  short: "Primárna žlčová kyselina s hydroxylmi na C3, C7 a C12, ktorej je v žlči najviac; vzniká v pečeni, keď CYP8B1 pridá hydroxyl na C12.",
  body: ""
},
{
  id: "kyselina-chenodeoxycholova", vzorec: ["chenodeoxycholat"],
  title: "Kyselina chenodeoxycholová",
  match: ["kyselin\\w* chenodeoxycholov\\w*", "chenodeoxycholov\\w*", "CDCA"],
  short: "Primárna žlčová kyselina s hydroxylmi na C3 a C7 (3α,7α-dihydroxycholánová); najsilnejšie aktivuje receptor FXR.",
  body:
    '<p class="why"><b>Ako liek.</b> Doplní chýbajúce žlčové kyseliny pri vrodenej poruche ich syntézy a pomaly rozpúšťa cholesterolové kamene u ľudí, ktorí nemôžu na operáciu.</p>'
},
{
  id: "sekundarne-zlcove-kyseliny", vzorec: ["deoxycholat", "litocholat"],
  title: "Sekundárne žlčové kyseliny",
  match: ["sekundárn\\w* žlčov\\w* kyselin\\w*", "deoxycholov\\w*", "litocholov\\w*", "7-oxolitocholov\\w*", "7α-dehydroxyláci\\w*", "dekonjugáci\\w*", "hydroláz\\w* žlčových solí"],
  short: "Žlčové kyseliny, ktoré z primárnych urobia baktérie v čreve: deoxycholová z cholovej a litocholová z chenodeoxycholovej.",
  body:
    '<p class="chain">žlčová soľ → dekonjugácia (hydroláza žlčových solí, už v tenkom čreve) → 7α-dehydroxylácia (anaeróby hrubého čreva) → sekundárna kyselina</p>' +
    '<p class="why"><b>Osud.</b> Sú menej rozpustné a horšie sa vstrebávajú; litocholová s jediným hydroxylom väčšinou odchádza stolicou. Pečeň vrátené znova konjuguje, hydroxyl na C7 im však nevráti.</p>'
},
{
  id: "kyselina-ursodeoxycholova", vzorec: ["ursodeoxycholat"],
  title: "Kyselina ursodeoxycholová",
  match: ["ursodeoxycholov\\w*"],
  short: "Žlčová kyselina, ktorú z kyseliny chenodeoxycholovej robia baktérie v čreve.",
  body: ""
},
{
  id: "cyp7a1", vzorec: ["7alfa-hydroxycholesterol"],
  title: "Cholesterol-7α-hydroxyláza (CYP7A1)",
  match: ["CYP7A1", "cholesterol-7α-hydroxyláz\\w*", "cholesterol-7α-monooxygenáz\\w*", "7α-hydroxyláz\\w*", "7α-hydroxycholesterol\\w*"],
  short: "Mikrozómový cytochróm P450, len v pečeni: hydroxyluje cholesterol na C7 – prvý, nevratný a riadiaci krok syntézy žlčových kyselín.",
  body:
    "<ul>" +
      "<li><b>Reakcia</b> — typická monooxygenáza: O<sub>2</sub> a NADPH; produkt 7α-hydroxycholesterol.</li>" +
      "<li><b>Útlm</b> — vrátené žlčové kyseliny cez FXR → SHP v pečeni a cez FGF19 z ilea.</li>" +
      "<li><b>Podpora</b> — cholesterol; prerušený enterohepatálny obeh (sekvestranty, chýbajúce ileum).</li>" +
    "</ul>"
},
{
  id: "cyp8b1", title: "12α-Hydroxyláza (CYP8B1)",
  match: ["CYP8B1", "12α-hydroxyláz\\w*"],
  short: "Enzým pečene, ktorý pridá hydroxyl na C12 a tým rozhodne, či vznikne kyselina cholová, alebo chenodeoxycholová.",
  body: ""
},
{
  id: "cyp27a1", title: "Sterol-27-hydroxyláza (CYP27A1)",
  match: ["CYP27A1", "sterol-27-hydroxyláz\\w*", "27-hydroxyláci\\w*"],
  short: "Mitochondriový cytochróm P450, ktorý začína oxidáciu bočného reťazca; ním štartuje aj alternatívna cesta syntézy žlčových kyselín (aj v makrofágoch, nadobličkách a mozgu).",
  body: ""
},
{
  id: "enterohepatalny-obeh", title: "Enterohepatálny obeh žlčových kyselín",
  match: ["enterohepatáln\\w* obeh\\w*", "enterohepatáln\\w* cirkuláci\\w*"],
  short: "Okruh pečeň → žlč → črevo → ileum → portálna krv → pečeň, ktorým sa vyše 95 % žlčových kyselín vracia a používa znova.",
  body:
    "<ul>" +
      "<li><b>Čísla</b> — pool 3–5 g obehne 6- až 10-krát denne; stolicou odíde asi 0,5 g a toľko pečeň dorobí z cholesterolu.</li>" +
      "<li><b>Prenášače</b> — ASBT v ileu (s Na<sup>+</sup>), v krvi albumín, do hepatocytu NTCP, do žlče BSEP.</li>" +
    "</ul>" +
    '<p class="why"><b>Prečo na tom záleží.</b> Malá strata stolicou je hlavnou cestou, ktorou cholesterol opúšťa telo; prerušenie okruhu zvýši premenu cholesterolu na žlčové kyseliny.</p>'
},
{
  id: "prenasace-zlcovych-kyselin", title: "ASBT, NTCP a BSEP",
  match: ["ASBT", "NTCP", "BSEP"],
  short: "Prenášače enterohepatálneho obehu: ASBT vstrebe žlčové kyseliny v terminálnom ileu so sodíkom, NTCP ich vezme z portálnej krvi do hepatocytu, BSEP ich pumpuje do žlče.",
  body: ""
},
{
  id: "fxr-shp", title: "FXR a SHP",
  match: ["FXR", "SHP", "farnezoidn\\w* X receptor\\w*"],
  short: "Jadrový receptor FXR viaže žlčové kyseliny (najsilnejšie chenodeoxycholovú) a zvýši tvorbu represora SHP, ktorý utlmí prepis CYP7A1 a CYP8B1.",
  body:
    '<p class="chain">viac vrátených žlčových kyselín → FXR → SHP → menej CYP7A1 ⟳ (spätná väzba)</p>' +
    '<p class="why"><b>Ochrana.</b> FXR zároveň zvýši BSEP a utlmí NTCP – hepatocyt sa tak chráni pred toxicitou žlčových kyselín.</p>'
},
{
  id: "fgf19", title: "FGF19",
  match: ["FGF19", "FGFR4"],
  short: "Hormón, ktorý uvoľnia enterocyty ilea po aktivácii FXR žlčovými kyselinami; portálnou krvou príde do pečene a cez receptor FGFR4 utlmí CYP7A1.",
  body: ""
},
{
  id: "neutralne-steroly", vzorec: ["koprostanol"],
  title: "Neutrálne steroly stolice (koprostanol, cholestanol)",
  match: ["neutráln\\w* sterol\\w*", "koprostanol\\w*", "cholestanol\\w*"],
  short: "Cholesterol, ktorý odchádza žlčou nezmenený, a jeho redukované produkty z baktérií hrubého čreva; koprostanol je z nich najhojnejší.",
  body: '<p class="why"><b>Bilancia.</b> Asi polovica vylúčeného cholesterolu odchádza takto, druhá polovica ako žlčové kyseliny.</p>'
},
{
  id: "zlcove-kamene", title: "Žlčové kamene (cholelitiáza)",
  match: ["žlčov\\w* kame\\w*", "cholelitiáz\\w*", "cholesterolov\\w* kame\\w*", "biliárn\\w* kolik\\w*"],
  short: "Kamene v žlčníku, prevažne cholesterolové: vznikajú, keď je v žlči viac cholesterolu, než žlčové soli a lecitín udržia v micelách.",
  body:
    "<ul>" +
      "<li><b>Príčiny</b> — málo žlčových kyselín v žlči (choroba ilea, prekážka v žlčových cestách, zlyhanie pečene) alebo veľa cholesterolu (napr. fibráty); pomalé vyprázdňovanie žlčníka, hlien.</li>" +
      "<li><b>Klinika</b> — väčšinou bez ťažkostí; biliárna kolika po jedle, komplikácie cholecystitída, cholangitída, pankreatitída; diagnóza ultrazvukom.</li>" +
      "<li><b>Liečba</b> — laparoskopické odstránenie žlčníka; ak operácia nejde, kyselina chenodeoxycholová.</li>" +
    "</ul>"
},
{
  id: "ezetimib", vzorec: ["ezetimib"],
  title: "Ezetimib",
  match: ["ezetimib\\w*"],
  short: "Liek, ktorý blokuje NPC1L1 v čreve (aj v hepatocyte), takže sa vstrebe menej cholesterolu z potravy aj zo žlče.",
  body:
    '<p class="chain">menej cholesterolu do pečene → SREBP-2 → viac LDL-receptorov → ↓ LDL-C (samotný o 20–30 %)</p>' +
    '<p class="why"><b>Prečo so statínom.</b> Pečeň na nedostatok odpovie aj vyššou vlastnou syntézou – tú zablokuje statín.</p>'
},
{
  id: "sekvestranty", title: "Sekvestranty žlčových kyselín",
  match: ["sekvestrant\\w*", "cholestyramín\\w*", "kolestipol\\w*", "kolesevelam\\w*"],
  short: "Lieky (cholestyramín, kolestipol, kolesevelam), ktoré viažu žlčové kyseliny v čreve a prerušia ich enterohepatálny obeh.",
  body:
    '<p class="chain">menej žlčových kyselín späť → útlm CYP7A1 povolí → pečeň minie viac cholesterolu → viac LDL-receptorov → ↓ LDL-C o 18–25 %</p>' +
    '<p class="why"><b>Nevýhody.</b> Môžu zvýšiť TAG, spôsobujú tráviace ťažkosti, zhoršia vstrebanie vitamínov rozpustných v tukoch a viažu iné lieky; dnes sa používajú zriedka.</p>'
},
{
  id: "kyselina-bempedoova", vzorec: ["bempedoova-kyselina"],
  title: "Kyselina bempedoová",
  match: ["kyselin\\w* bempedoov\\w*", "bempedoov\\w*"],
  short: "Liek, ktorý tlmí ATP-citrátlyázu: v cytosole pečene ubudne acetyl-CoA a s ním syntéza cholesterolu; LDL-C klesne o 25–35 %.",
  body: '<p class="why"><b>Prečo nie myopatia.</b> Je to prekurzor, ktorý sa aktivuje len v pečeni – na rozdiel od statínu nezasiahne sval.</p>'
},
{
  id: "cholesteroloxidaza", vzorec: ["cholest-4-en-3-on"],
  title: "Cholesteroloxidáza a stanovenie cholesterolu",
  match: ["cholesteroloxidáz\\w*", "cholest-4-én-3-ón\\w*", "4-aminoantipyrín\\w*", "chinónimínov\\w* farb\\w*"],
  short: "Bakteriálny enzým s FAD: zoxiduje cholesterol na cholest-4-én-3-ón a peroxid vodíka – základ enzýmového stanovenia cholesterolu v sére.",
  body:
    '<p class="chain">cholesterolesteráza → voľný cholesterol → cholesteroloxidáza → H<sub>2</sub>O<sub>2</sub> → peroxidáza + fenol + 4-aminoantipyrín → červené chinónimínové farbivo (505 nm)</p>'
},
{
  id: "oxysteroly", title: "Oxysteroly",
  match: ["oxysterol\\w*"],
  short: "Oxidované deriváty sterolov; pri Smithovom-Lemliho-Opitzovom syndróme vznikajú zo 7-dehydrocholesterolu a samy prispievajú k poškodeniu.",
  body: ""
}
);
