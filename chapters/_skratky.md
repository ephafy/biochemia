# Skratky na okraji

Slovník skratiek pre **okrajové poznámky** (CLAUDE.md §5.3). Súbor začína „_“, build ho nestavia ako
kapitolu, len z neho číta. Keď sa skratka v kapitole objaví **prvý raz**, `tools/build.js` vloží za daný
odsek, box alebo tabuľku drobnú poznámku na okraj (na mobile a v tlači riadok pod blokom). Sekcie
*Otázky* a *Zdroje* sa neprehľadávajú.

- **Skratka** – ako sa zobrazí na okraji.
- **Význam** – krátko, slovensky; pôvodný anglický názov kurzívou len tam, kde zo skratky inak nie je jasný.
- **Vzor** – nepovinný regulárny výraz, keď sa v texte hľadá iný tvar než samotná skratka
  (zvislú čiaru píš ako `\|`). Hľadá sa s rozlíšením veľkých a malých písmen a len celé „slovo“.
- **Len kap.** – nepovinné čísla kapitol oddelené čiarkou, keď skratka znamená v rôznych kapitolách
  rôzne veci.

Nová skratka v texte = nový riadok tu. Význam je fakt (názov), nie formulácia z učebnice (§4.1).
Súbor je zatiaľ prázdny – riadky pribúdajú s kapitolami (skupiny: koenzýmy a energia · enzýmy ·
metabolity · hormóny a signalizácia · laboratórne parametre · choroby).

## Koenzýmy a energia

| Skratka | Význam | Vzor | Len kap. |
| --- | --- | --- | --- |
| ATP | adenozíntrifosfát – univerzálny nosič energie | | |
| ADP | adenozíndifosfát | | |
| NAD⁺ | nikotínamid-adenín-dinukleotid, oxidovaná forma – prijíma elektróny | NAD⁺ | |
| NADH | redukovaná forma NAD⁺ – nesie dva elektróny | | |
| NADPH | redukovaný NADP⁺ (NAD⁺ s fosfátom navyše) – elektróny pre syntézy | | |
| FAD | flavín-adenín-dinukleotid – prijíma dva vodíky (→ FADH₂) | | |
| CoA | koenzým A – nosič acylov | | |
| UDP | uridíndifosfát – nosič aktivovaných cukrov | | |
| CTP | cytidíntrifosfát – aktivuje hlavu alebo diacylglycerol pri syntéze fosfolipidov | | |
| CDP | cytidíndifosfát – nosič aktivovanej hlavy fosfolipidu (CDP-cholín) alebo diacylglycerolu | CDP | |
| SAM | S-adenozylmetionín – darca metylových skupín | | |
| PLP | pyridoxalfosfát – koenzým z vitamínu B₆ | | |
| P<sub>i</sub> | anorganický fosfát | P<sub>i</sub> | |
| PP<sub>i</sub> | anorganický difosfát (pyrofosfát) | PP<sub>i</sub> | |
| UTP | uridíntrifosfát – dodáva energiu na aktiváciu cukrov | | |
| GTP | guanozíntrifosfát – energeticky rovnocenný s ATP | | |
| NADP⁺ | NAD⁺ s fosfátom navyše, oxidovaná forma – po redukcii NADPH | NADP⁺ | |
| GSH | redukovaný glutatión – tripeptid s voľnou SH-skupinou | | |
| GSSG | oxidovaný glutatión – dve molekuly spojené disulfidom | | |
| FADH₂ | redukovaný FAD – nesie dva vodíky | | |
| FMN | flavínmononukleotid – flavínový koenzým komplexu I | | |
| GDP | guanozíndifosfát | | 6, 7 |

## Enzýmy

| Skratka | Význam | Vzor | Len kap. |
| --- | --- | --- | --- |
| EC | číslo enzýmu podľa názvoslovia IUBMB (*Enzyme Commission*) | | |
| IUBMB | Medzinárodná únia biochémie a molekulárnej biológie | | |
| ALP | alkalická fosfatáza | | |
| LD | laktátdehydrogenáza (aj LDH) | | |
| PFK-1 | fosfofruktokináza-1 – riadiaci enzým glykolýzy | | |
| PEPCK | fosfoenolpyruvátkarboxykináza – enzým glukoneogenézy | | |
| G6PD | glukóza-6-fosfátdehydrogenáza – riadiaci enzým pentózofosfátovej dráhy | | |
| ACC | acetyl-CoA-karboxyláza – riadiaci enzým syntézy mastných kyselín | ACC[12]? | |
| CPT | karnitínpalmitoyltransferáza – I vo vonkajšej, II vo vnútornej membráne mitochondrie | CPT I+ | |
| MCAD | acyl-CoA-dehydrogenáza pre stredne dlhé reťazce (*medium-chain acyl-CoA dehydrogenase*) | | |
| ACP | bielkovinový nosič acylov v syntáze mastných kyselín (*acyl carrier protein*) | | |
| ETF | flavoproteín prenášajúci elektróny z β-oxidácie na koenzým Q (*electron-transferring flavoprotein*) | | |
| ATGL | tuková triacylglycerollipáza – prvá a rýchlosť určujúca lipáza tukovej bunky (*adipose triglyceride lipase*) | | |
| HSL | hormónsenzitívna lipáza – druhá lipáza tukovej bunky, štiepi hlavne diacylglycerol | | |
| MTP | mikrozómový prenášač triacylglycerolov – nakladá tuk na apo B pri skladaní chylomikrónu a VLDL | | 8, 9 |
| MASLD | steatotická choroba pečene spojená s metabolickou dysfunkciou (*metabolic dysfunction-associated steatotic liver disease*) | | |
| NAFLD | nealkoholová tuková choroba pečene – starší názov MASLD | | |
| MGL | monoacylglycerollipáza – tretia lipáza tukovej bunky, štiepi monoacylglycerol | | |
| CGI-58 | koaktivátor ATGL; v kľude ho drží perilipín 1 | | |
| PKA | proteínkináza A – aktivuje ju cAMP | | |
| LPL | lipoproteínová lipáza – štiepi TAG lipoproteínov na stene kapilár | | |
| GPAT | glycerol-3-fosfátacyltransferáza – prvý krok syntézy TAG a fosfolipidov | | |
| DGAT | diacylglycerolacyltransferáza – posledný krok syntézy TAG, jediný len pre TAG | | |
| CCT | CTP:fosfocholíncytidylyltransferáza – riadiaci krok syntézy fosfatidylcholínu | | |
| PLA₂ | fosfolipáza A₂ – odštiepi MK z C2 fosfolipidu | PLA₂ | |
| LCAT | lecitín-cholesterolacyltransferáza – v plazme esterifikuje cholesterol | | |
| ASMD | deficit kyslej sfingomyelinázy – dnešný názov Niemannovej-Pickovej choroby typu A a B | | |

## Metabolity

| Skratka | Význam | Vzor | Len kap. |
| --- | --- | --- | --- |
| MK | mastná kyselina | | |
| TAG | triacylglycerol | | |
| VLDL | lipoproteín s veľmi nízkou hustotou – vynáša tuk z pečene | | |
| HDL | lipoproteín s vysokou hustotou | | |
| apo | apolipoproteín – bielkovina lipoproteínovej častice (napr. apo B-48, apo C-II) | apo [A-E] | |
| GDP | guanozíndifosfát – v nukleotidových cukroch nosič manózy a fukózy | | 5 |
| CMP | cytidínmonofosfát – nosič kyseliny sialovej | | 5 |
| GABA | kyselina γ-aminomaslová – tlmivý prenášač v mozgu | | |
| CMP | cytidínmonofosfát – odchádza, keď CDP odovzdá hlavu alebo diacylglycerol | | 9 |
| DHAP | dihydroxyacetónfosfát – trióza z glykolýzy | | |
| DAG | 1,2-diacylglycerol | | |
| MAG | monoacylglycerol | | |
| PC | fosfatidylcholín (lecitín) | | |
| PE | fosfatidyletanolamín (kefalín) | | |
| PI | fosfatidylinozitol | | |
| PG | fosfatidylglycerol | | 9 |
| PIP₂ | fosfatidylinozitol-4,5-bisfosfát – zdroj IP₃ a DAG | PIP₂ | |
| IP₃ | inozitol-1,4,5-trisfosfát – druhý posol, uvoľní Ca²⁺ z ER | IP₃ | |
| CDP-DAG | CDP-diacylglycerol – aktivovaný diacylglycerol | CDP-DAG | |
| DPPC | dipalmitoylfosfatidylcholín – hlavný lipid surfaktantu | | |
| PAF | faktor aktivujúci trombocyty – éterový fosfolipid | | |
| GPI | glykozylfosfatidylinozitol – kotva bielkovín v membráne | | |
| NANA | kyselina N-acetylneuramínová (sialová) | | |
| GM1 | gangliozidy: G = gangliozid, M = jedna kyselina sialová, číslo = sled cukrov | GM[123] | |
| IDL | lipoproteín so strednou hustotou – medzistupeň medzi VLDL a LDL | | |
| ER | endoplazmatické retikulum | | |
| SP-A | surfaktantové bielkoviny A, B, C | SP-[ABC] | |
| DAF, CD59 | bielkoviny na povrchu krviniek, ktoré ich chránia pred komplementom | DAF | |

## Laboratórne parametre

| Skratka | Význam | Vzor | Len kap. |
| --- | --- | --- | --- |
| HbA1c | glykovaný hemoglobín | | |
| pI | izoelektrický bod | | |
| pCO₂ | parciálny tlak oxidu uhličitého | | |
| IFCC | Medzinárodná federácia klinickej chémie a laboratórnej medicíny | | |
| ADA | Americká diabetologická asociácia | | |
| WHO | Svetová zdravotnícka organizácia | | |
| HIF | transkripčný faktor indukovaný hypoxiou (*hypoxia-inducible factor*) | | |
| UCP1 | rozpojovacia bielkovina 1 – termogenín hnedého tuku (*uncoupling protein*) | | |
| MELAS | mitochondriová myopatia, encefalopatia, laktátová acidóza a príhody podobné mŕtvici | | |
| DNA | deoxyribonukleová kyselina | | |
| tRNA | transferová RNA | | |
| rRNA | ribozómová RNA | | |
| Km | Michaelisova konštanta – koncentrácia substrátu pri polovičnej Vmax | | |
| Vmax | maximálna rýchlosť reakcie pri nasýtení enzýmu substrátom | | |
| AMPK | proteínkináza aktivovaná AMP – senzor energie v bunke | | |
| SREBP-1c | transkripčný faktor, ktorý na pokyn inzulínu zapína gény syntézy tukov | | |
| ChREBP | transkripčný faktor, ktorý na sacharidy odpovedá zapnutím génov syntézy tukov | | |
| PPARα | jadrový receptor aktivovaný mastnými kyselinami – zapína gény β-oxidácie | | |
| cAMP | cyklický adenozínmonofosfát – druhý posol | | |
| AMP | adenozínmonofosfát | | |
| GSK-3 | kináza glykogénsyntázy 3 – fosforyláciou vypína glykogénsyntázu | | |
| GIP | inkretín z K-buniek tenkého čreva (*glucose-dependent insulinotropic polypeptide*) | | |
| GLP-1 | inkretín z L-buniek čreva (*glucagon-like peptide 1*) | | |
| DPP-4 | dipeptidylpeptidáza 4 – rozkladá inkretíny | | |

## Transportéry

| Skratka | Význam | Vzor | Len kap. |
| --- | --- | --- | --- |
| SGLT | prenášač glukózy spriahnutý so sodíkom (*sodium–glucose linked transporter*) | SGLT[12]? | |
| GLUT | glukózový transportér – uľahčená difúzia | GLUT[1-5]? | |
| PAPS | fosfoadenozínfosfosulfát – aktívny sulfát, darca sulfátových skupín | | |
| NO | oxid dusnatý – plyn, ktorým endotel rozširuje cievu | NO-syntáz\w* | 5 |
| HMG-CoA | 3-hydroxy-3-metylglutaryl-CoA – medziprodukt syntézy cholesterolu aj ketolátok | | |
| IPP | izopentenyldifosfát – aktivovaný izoprén (5 C) | | |
| DMAPP | dimetylalyldifosfát – izomér IPP | | |
| GPP | geranyldifosfát (10 C) | | |
| FPP | farnezyldifosfát (15 C) | | |
| ACAT | acyl-CoA:cholesterolacyltransferáza – esterifikuje cholesterol v bunke | ACAT[12]? | |
| NPC1L1 | prenášač cholesterolu v kefkovom leme čreva (*Niemann-Pick C1-like 1*) | | |
| ABCG5/8 | transportéry ABC, ktoré vracajú steroly z enterocytu do čreva a z hepatocytu do žlče | ABCG5/8\|ABCG5 | |
| ABCA1 | transportér ABC, ktorý odovzdá cholesterol z bunky do HDL | | |
| SR-B1 | receptor na HDL (*scavenger receptor B1*) | | |
| SREBP-2 | transkripčný faktor, ktorý pri nedostatku sterolov zapína gény syntézy a príjmu cholesterolu | SREBP-2\|SREBP | |
| SCAP | bielkovina, ktorá drží SREBP v ER a meria steroly | | |
| SRE | regulačný úsek DNA, na ktorý sa viaže SREBP | | |
| S1P, S2P | proteázy Golgiho aparátu, ktoré uvoľnia aktívny úsek SREBP | S1P | |
| DHCR7 | 7-dehydrocholesterolreduktáza – posledný enzým syntézy cholesterolu | | |
| SLOS | Smithov-Lemliho-Opitzov syndróm | | |
| LDL | lipoproteín s nízkou hustotou | | |
| LDL-C | LDL-cholesterol | | |
| PCSK9 | bielkovina, ktorá posiela LDL-receptor na rozklad | | |
| CYP7A1 | cholesterol-7α-hydroxyláza – riadiaci enzým syntézy žlčových kyselín | | |
| CYP8B1 | 12α-hydroxyláza – rozhoduje medzi kyselinou cholovou a chenodeoxycholovou | | |
| CYP27A1 | sterol-27-hydroxyláza – mitochondriový enzým bočného reťazca | | |
| CYP51 | sterol-14α-demetyláza – terč azolových antimykotík | | |
| BSEP | pumpa, ktorá vylučuje žlčové soli z hepatocytu do žlče | | |
| ASBT | prenášač žlčových kyselín v ileu (so sodíkom) | | |
| NTCP | prenášač žlčových kyselín z portálnej krvi do hepatocytu | | |
| FXR | jadrový receptor pre žlčové kyseliny (*farnesoid X receptor*) | | |
| SHP | represor prepisu CYP7A1, ktorý indukuje FXR | | |
| FGF19 | hormón z ilea, ktorý tlmí syntézu žlčových kyselín v pečeni | | |
| FGFR4 | receptor pre FGF19 v pečeni | | |
| ESC/EAS | Európska kardiologická spoločnosť a Európska spoločnosť pre aterosklerózu | ESC/EAS | |
| HDL-C | HDL-cholesterol – cholesterol v časticiach HDL | | |
| VLDL-C | cholesterol v časticiach VLDL | | |
| TCH | celkový cholesterol v sére | | 11 |
| HL | hepatálna (pečeňová) lipáza – štiepi TAG a fosfolipidy zvyškov, IDL a HDL | | 11 |
| CETP | prenášač esterov cholesterolu – vymieňa estery z HDL za TAG z VLDL | | |
| ABCG1 | transportér ABC, ktorý dáva cholesterol z bunky hotovým HDL | | |
| SR-A | skevendžerový receptor triedy A na makrofágoch – berie oxidované LDL | | |
| LRP-1 | receptor príbuzný LDL-receptoru – vychytáva zvyšky cez apoE | | |
| GPIHBP1 | bielkovina endotelu, ktorá drží lipoproteínovú lipázu v lúmene kapiláry | | |
| FABP | bielkoviny viažuce mastné kyseliny v cytosole | | |
| FATP | membránový prenášač mastných kyselín | | |
| FH | familiárna hypercholesterolémia | | 11 |
| AR | autozómovo recesívna dedičnosť | | 11 |
| MTTP | gén mikrozómového prenášača triacylglycerolov | | 11 |
| LPA | gén apolipoproteínu(a) | | 11 |
| HMGCS2 | gén mitochondriovej HMG-CoA-syntázy (ketogenéza) | | |
| SCOT | 3-oxokyselina-CoA-transferáza (tioforáza) – aktivuje acetoacetát v tkanivách | | |
| OXCT1 | gén 3-oxokyselina-CoA-transferázy | | |
| MCT | monokarboxylátové prenášače (laktát, pyruvát, ketolátky) | | 11 |
| DKA | diabetická ketoacidóza | | |
| EAS | Európska spoločnosť pre aterosklerózu | | 11 |
| EASD | Európska asociácia pre štúdium diabetu | | |

## Nenasýtené mastné kyseliny a eikozanoidy (kap. 12)

| Skratka | Význam | Vzor | Len kap. |
| --- | --- | --- | --- |
| MUFA | mononenasýtená mastná kyselina (jedna dvojitá väzba) |  |  |
| PUFA | polynenasýtená mastná kyselina (dve a viac dvojitých väzieb) |  |  |
| EPA | kyselina eikozapentaénová, 20:5 ω-3 |  |  |
| DHA | kyselina dokozahexaénová, 22:6 ω-3 |  |  |
| DPA | kyselina dokozapentaénová, 22:5 ω-3 |  | 12 |
| FADS | gény desaturáz: FADS1 = Δ5, FADS2 = Δ6 | FADS[12]? |  |
| ELOVL | elongázy veľmi dlhých MK (*elongation of very long chain fatty acids*) | ELOVL\d? |  |
| PG | prostaglandín | PG[A-I]?[₁₂₃]?α? | 12 |
| TX | tromboxán | TX[AB]?[₂₃]? | 12 |
| LT | leukotrién | LT[A-E]?[₃₄₅]? | 12 |
| LX | lipoxín | LX[AB]?₄? | 12 |
| COX | cyklooxygenáza = PGH-syntáza | COX(-[12])? |  |
| LOX | lipoxygenáza | (5-\|12-\|15-)?LOX |  |
| PGHS | prostaglandín-H-syntáza (cyklooxygenáza) |  |  |
| PLC | fosfolipáza C |  |  |
| FLAP | proteín aktivujúci 5-lipoxygenázu |  |  |
| HPETE | hydroperoxyeikozatetraenoát | (5-\|12-\|15-)?HPETE |  |
| HETE | hydroxyeikozatetraenoát | (5-\|12-\|15-\|20-)?HETE |  |
| EET | epoxyeikozatrienoát |  |  |
| SPM | špecializované mediátory rezolúcie zápalu |  |  |
| SRS-A | pomaly reagujúca substancia anafylaxie = LTC₄, LTD₄, LTE₄ | SRS-A |  |
| NSAID | nesteroidné protizápalové lieky |  |  |
| N-ERD | respiračné ochorenie zhoršované NSAID (aspirínová astma) | N-ERD |  |
| GFR | rýchlosť glomerulárnej filtrácie |  |  |
| LPC | lyzofosfatidylcholín |  |  |
| Mfsd2a | prenášač DHA (ako LPC) cez hematoencefalickú bariéru |  |  |
| CysLT | receptor cysteinylových leukotriénov | CysLT₁? |  |
| BLT | receptor leukotriénu B₄ |  |  |
| IL-1 | interleukín 1 | IL-1β? |  |
| TNF-α | faktor nekrotizujúci nádory α | TNF-α |  |
| INF-γ | interferón γ | INF-γ |  |
| RR | relatívne riziko |  | 12 |
| HR | pomer rizík (*hazard ratio*) |  | 12 |
| OR | pomer šancí (*odds ratio*) |  | 12 |
