---
num: 12
title: Nenasýtené mastné kyseliny a eikozanoidy
part: Lekárska biochémia
crumb: Nenasýtené MK a eikozanoidy
eyebrow: Od dvojitej väzby k signálu
standfirst: Dvojitá väzba rozhoduje, ako tekutá je membrána, ako sa mastná kyselina spáli a či z nej môže vzniknúť signál. Človek ju vie vložiť len do časti reťazca, preto musí dve mastné kyseliny zjesť a ostatné si z nich postaví. Kapitola ide po tejto ceste: vznik dvojitej väzby, rady ω-6 a ω-3, ich miesto v membráne a v β-oxidácii a napokon premena arachidonátu na prostaglandíny, tromboxány a leukotriény – miestne signály zápalu, zrážania a bolesti, na ktorých stoja aspirín, nesteroidné antiflogistiká aj glukokortikoidy.
deps: [→ 1.3.2 Lipidy](01_zaklady_biomolekuly#sub-1-3-2) · [→ 8.3.4 Bilancia a čo je s palmitátom ďalej](08_lipidy_mastne_kyseliny#sub-8-3-4) · [→ 8.4.2 Štyri reakcie jedného kola](08_lipidy_mastne_kyseliny#sub-8-4-2) · [→ 9.6 Fosfolipázy: strih, oprava a signál](09_tag_fosfolipidy_glykolipidy#sec-9-6)
next: [→ 13 Metabolizmus nukleotidov](13_nukleotidy)
reviewed: —
---

## 12.1 Východisko a mapa: väzba, ktorú si telo nevie urobiť všade

Nasýtenú mastnú kyselinu (MK) si bunka postaví sama z acetyl-CoA ([→ 8.3 Stavba reťazca](08_lipidy_mastne_kyseliny#sec-8-3)). S dvojitou väzbou je to inak: človek ju vie vložiť len medzi karboxyl a deviaty uhlík. Väzby bližšie k metylovému koncu musia prísť z rastlín, a práve na nich stoja membrány mozgu aj väčšina miestnych signálov zápalu. Kapitola sa preto delí podľa toho, **čo sa s dvojitou väzbou deje**: ako vzniká, aké rady MK z nej telo poskladá, čo s nimi urobí v membráne a v β-oxidácii a ako sa z nich stane signál.

> [!JADRO]
> Dvojitá väzba **po C9** = vlastná; **za C9** = z potravy (linolová, α-linolénová). Z nich vzniká **arachidónová, EPA, DHA** → membrána, palivo, **signál**: COX → prostanoidy, LOX → leukotriény.

Mapa kapitoly je na Obr. 12.1. Horná polovica patrí mastným kyselinám ([→ 12.2](#sec-12-2) až [→ 12.5](#sec-12-5)), dolná eikozanoidom, teda signálnym molekulám z dvadsaťuhlíkových PUFA ([→ 12.6](#sec-12-6) až [→ 12.9](#sec-12-9)). Na konci je to, čo z toho plynie pre lekára: kde zasahujú lieky a čo sa stane, keď sa rovnováha signálov pokazí ([→ 12.10](#sec-12-10), [→ 12.11](#sec-12-11)).

![Obr. 12.1 — Mapa kapitoly: od dvojitej väzby k signálu. Rámčeky s číslom sekcie sú odkazy.](fig/fig-nenasytene-mapa.svg)

## 12.2 Desaturácia: kto vie vložiť dvojitú väzbu

Nenasýtená MK vzniká z nasýtenej tak, že enzým z reťazca odoberie dva vodíky. Sekcia najprv zavedie zápis, ktorým sa poloha väzby udáva, potom opíše enzýmový systém a nakoniec vysvetlí, kde sa jeho možnosti končia a prečo sú dve MK esenciálne.

> [!JADRO]
> **Desaturáza** v ER + cytochróm b₅ + jeho reduktáza: O₂ a NADH → **cis**-väzba, 2 H₂O. Prvá väzba je **Δ9** (stearát → oleát). **Za Δ9 človek nevie** → linolová a α-linolénová sú **esenciálne**.

### 12.2.1 Zápis: dve počítania jedného reťazca

Nasýtené MK, ako palmitová (16:0) alebo stearová (18:0), dvojitú väzbu nemajú ([→ 1.3.2 Lipidy](01_zaklady_biomolekuly#sub-1-3-2)). Pri nenasýtených treba povedať, kde väzba leží, a jej polohu možno počítať z oboch koncov. Každé počítanie odpovedá na inú otázku. Číslovanie **Δ** ide od karboxylu a hovorí, kde väzba leží vzhľadom na enzým, ktorý ju vložil: Δ9 je väzba medzi C9 a C10. Číslovanie **ω** (omega) ide od metylového konca a udáva prvú väzbu od neho; určuje **rodinu**, do ktorej MK patrí. Tá sa v tele nikdy nezmení, pretože enzýmy pridávajú uhlíky aj väzby len na karboxylovej strane.

| MK | Zápis | Polohy Δ | Rodina | Pôvod u človeka |
| --- | --- | --- | --- | --- |
| palmitoolejová | 16:1 | 9 | ω-7 | vlastná syntéza |
| olejová | 18:1 | 9 | ω-9 | vlastná syntéza |
| **linolová** | 18:2 | 9, 12 | ω-6 | **len potrava** |
| **α-linolénová** | 18:3 | 9, 12, 15 | ω-3 | **len potrava** |
| arachidónová | 20:4 | 5, 8, 11, 14 | ω-6 | z linolovej alebo z potravy |
| EPA (eikozapentaénová, timnodónová) | 20:5 | 5, 8, 11, 14, 17 | ω-3 | z α-linolénovej, ryby |
| DHA (dokozahexaénová) | 22:6 | 4, 7, 10, 13, 16, 19 | ω-3 | z α-linolénovej (málo), ryby |

MK s jednou dvojitou väzbou sú **mononenasýtené (MUFA)**, s dvoma a viacerými **polynenasýtené (PUFA)**, staršie polyénové. Väzby v PUFA nie sú vedľa seba, ale oddeľuje ich vždy jedna skupina CH₂ (metylénom prerušené väzby) a v prírodných MK majú konfiguráciu **cis**. Práve cis-väzba reťazec ohýba – štyri také väzby stočia arachidonát do tvaru písmena U. Ohnuté reťazce sa neukladajú tesne vedľa seba, preto s rastúcim počtom väzieb klesá teplota topenia a stúpa tekutosť (fluidita) lipidu ([→ 1.3.2 Lipidy](01_zaklady_biomolekuly#sub-1-3-2)).

> [!POZOR]
> **Δ a ω nie sú to isté.** Kyselina linolová má väzby Δ9 a Δ12, ale je **ω-6**: 18 − 12 = 6. Pri predĺžení reťazca sa čísla Δ posunú o 2, číslo ω ostáva.

### 12.2.2 Desaturačný systém: tri bielkoviny, dva zdroje elektrónov

Väzbu vkladá komplex bielkovín v membráne endoplazmatického retikula (ER), najmä v pečeni a v tukovom tkanive. Tvorí ho vlastná **acyl-CoA-desaturáza** a dvaja prenášači, ktorí k nej privádzajú elektróny (Obr. 12.2).

> [!MECH]
> **Reakcia Δ9-desaturázy (stearoyl-CoA-9-desaturáza)**
> stearoyl-CoA + NADH + H⁺ + O₂ → oleoyl-CoA + NAD⁺ + 2 H₂O
> - **Desaturáza** má v aktívnom mieste dva atómy železa. Fe²⁺ aktivuje O₂ a ten odoberie vodíky z C9 a C10.
> - **Cytochróm b₅** vráti železo do redukovaného stavu. Elektróny mu podáva **cytochróm-b₅-reduktáza**, enzým s naviazaným FAD (flavoproteín), a tá si ich berie z NADH (poslúži aj NADPH).
> - **Bilancia elektrónov:** molekula O₂ prijme štyri – dva z väzieb C–H substrátu, dva z NADH. Oxidujú sa teda naraz dva substráty, preto sa systém podobá monooxygenázam.

![Obr. 12.2 — Desaturácia v membráne ER. Modro je vyznačené miesto, kde vzniká väzba Δ9; železo desaturázy dobíja reťazec NADH → reduktáza → cytochróm b₅.](fig/fig-desaturacia.svg)

Prvá väzba takmer vždy vzniká v polohe **Δ9**: z palmitoyl-CoA vzniká palmitoleoyl-CoA a zo stearoyl-CoA oleoyl-CoA. Kyselina olejová a palmitoolejová sú preto **neesenciálne**: telo si ich vyrobí z nasýtených MK a tie zasa z cukru.

### 12.2.3 Hranica Δ9: prečo sú dve MK esenciálne

Ľudské desaturázy vedia vložiť väzbu do polôh Δ9, Δ6 a Δ5. Po prvej väzbe Δ9 pribúdajú ďalšie vždy **medzi už existujúcu väzbu a karboxyl**, takže do časti reťazca za C9 smerom k metylovému koncu sa nedostanú. Rastliny majú navyše enzýmy pre polohy **Δ12 a Δ15**. Z toho vyplýva, že väzby rodín ω-6 a ω-3 si človek vytvoriť nevie a musí ich prijať hotové.

```chain
rastlina: oleát → (Δ12) → **linoleát, ω-6** → (Δ15) → **α-linolenát, ω-3** → potrava → človek ich predlžuje a desaturuje **len smerom ku karboxylu**
```

**Nutrične esenciálne** sú tak len dve MK: **linolová** a **α-linolénová**. Arachidónová esenciálna nie je, kým je v strave dosť linolovej, lebo si ju z nej telo vyrobí ([→ 12.3.1](#sub-12-3-1)).

## 12.3 Dva rady z dvoch východísk

Z dvoch esenciálnych MK vznikajú dve oddelené rodiny. Delí ich to, na ktorom uhlíku od metylového konca leží prvá väzba, ale obe prechádzajú tými istými enzýmami v ER. Sekcia ide po rade ω-6, potom po rade ω-3 a napokon rozoberá, čo sa stane, keď o enzýmy súťažia alebo keď východiská chýbajú.

> [!JADRO]
> Striedanie **desaturácie a elongácie**: linolová → **arachidónová**; α-linolénová → **EPA → DHA**. Rady **súťažia** o Δ6-desaturázu (pomalý krok). Hladovanie a chýbanie inzulínu dráhu tlmia. Chýbanie → **Meadova kyselina**, Holmanov index.

### 12.3.1 Rad ω-6: z linolovej arachidónová

Rad ω-6 vedie k arachidónovej kyseline, hlavnému východisku eikozanoidov u človeka. Tvoria ho tri kroky, ktoré sa striedajú: väzba, predĺženie, väzba (Obr. 12.3, horný rad).

```chain
linolová 18:2 → **Δ6-desaturáza** (FADS2) → γ-linolénová 18:3 → **elongáza** (ELOVL5; malonyl-CoA, NADPH) → dihomo-γ-linolénová 20:3 → **Δ5-desaturáza** (FADS1) → **arachidónová 20:4**
```

Elongáza pridáva dva uhlíky z malonyl-CoA rovnakým spôsobom, aký poznáme z predlžovania palmitátu ([→ 8.3.4 Bilancia a čo je s palmitátom ďalej](08_lipidy_mastne_kyseliny#sub-8-3-4)). Všimni si, že každá nová väzba pribudla **pred** tými, ktoré už v reťazci boli. Dihomo-γ-linolénová kyselina je zároveň sama prekurzorom menšej skupiny eikozanoidov ([→ 12.6.2](#sub-12-6-2)).

![Obr. 12.3 — Rady ω-6 a ω-3 idú cez tie isté enzýmy (zvislé pásy); prvý z nich, Δ6-desaturáza, je najpomalší krok. Krúžok ⊕ rozbalí obe cesty z DPA na DHA.](fig/fig-pufa-rady.svg)

### 12.3.2 Rad ω-3: z α-linolénovej EPA a DHA

Rad ω-3 používa tie isté tri enzýmy a končí pri EPA (kyselina eikozapentaénová, staršie timnodónová). K DHA (kyselina dokozahexaénová) však treba ešte predĺženie a jednu väzbu navyše, čo je najzložitejšia časť dráhy (Obr. 12.3, dolný rad).

```chain
α-linolénová 18:3 → Δ6 → stearidónová 18:4 → elongáza → 20:4 ω-3 → Δ5 → **EPA 20:5** → elongáza → DPA 22:5 → … → **DHA 22:6**
```

> [!IMPORTANT]
> **[R] Revízia — ako vzniká DHA**
> **Kedysi:** učebnice uvádzali u človeka jednoducho Δ4-desaturázu, ktorá z 22:5 urobí 22:6. Neskôr sa opisovala len obchádzka: predĺženie na C24, Δ6-desaturácia na 24:6 a skrátenie jedným kolom β-oxidácie v peroxizóme.
> **Dnes:** sú doložené obe cesty. Klasická vedie cez C24 a peroxizóm a produkt FADS2 v ľudských bunkách vie okrem toho väzbu Δ4 vložiť aj priamo. Aký podiel má ktorá cesta v tele, sa ešte určuje.

Premena je u človeka málo výdatná: z α-linolénovej sa na EPA a DHA spolu dostane približne **5–8 %**. Kto neje ryby, je odkázaný na túto malú vlastnú tvorbu.

> [!ZAPAMATAJ]
> **Peroxizóm** skracuje veľmi dlhé reťazce ([→ 8.5.2 Peroxizóm, α-oxidácia a ω-oxidácia](08_lipidy_mastne_kyseliny#sub-8-5-2)). Pri DHA tak β-oxidácia slúži výnimočne na **stavbu**, nie na získanie energie.

### 12.3.3 Súťaž o enzýmy a riadenie

Rýchlosť dráhy určujú dve veci: koľko je východiskových MK a koľko je enzýmov. Oba rady idú cez tie isté enzýmy, preto si navzájom konkurujú, a ich množstvo sa mení podľa stavu organizmu.

> [!REG]
> **Regulácia – Δ6-desaturáza a jej okolie**
> - **Súťaž substrátov:** enzýmy uprednostňujú ω-3 pred ω-6 a tie pred ω-9. Veľký prebytok linolovej však premenu α-linolénovej na EPA a DHA aj tak brzdí.
> - **Stav organizmu:** keď chýba inzulín (diabetes mellitus 1. typu) alebo prevláda **glukagón a adrenalín**, ako pri hladovaní, desaturácia aj elongácia výrazne ubúdajú.
> - **Množstvo enzýmu:** prepis génov FADS v pečeni riadia transkripčné faktory SREBP-1c a PPAR.

Rodiny majú rozdielne zdroje. **ω-6** prijímame najmä z rastlinných olejov (sójový, kukuričný, svetlicový), orechov a semien; **α-linolénová** je v ľanovom semene, vlašských orechoch, konope a chia a **EPA s DHA** v morských rybách, ako losos, makrela a sleď. Západná strava je bohatá na rastlinné oleje s linolovou kyselinou. Pomer ω-6 : ω-3 v nej stúpol z historických približne 1 : 1 na viac než **15 : 1** a takýto pomer sa spája s vyšším výskytom chorôb s dyslipidémiou a chronickým zápalom. Ide však o súvislosť, nie dôkaz príčiny ([→ 12.4.3](#sub-12-4-3)).

> [!POCUT]
> **Odporúčaný pomer ω-6 : ω-3.** V textoch sa uvádza 1 : 1 až 5 : 1 alebo 1–4 : 1 a nevyvážený pomer sa označuje za protrombotický a prozápalový. Doložiť sa nám podarilo len historický a súčasný pomer v strave, nie presnú „optimálnu“ hodnotu.

### 12.3.4 Keď východiská chýbajú: deficit esenciálnych MK

Deficit esenciálnych MK sa u dospelého na bežnej strave nevyskytuje. Hrozí tam, kde tuk v strave chýba dlhodobo: pri dlhej intravenóznej výžive s nízkym obsahom tuku a u dojčiat na umelej strave s malým obsahom tuku. Pribúdajú k tomu stavy so zlým vstrebávaním alebo poruchou metabolizmu MK, napríklad cystická fibróza, Crohnova choroba a cirhóza pečene s alkoholizmom.

> [!MECH]
> **Čo sa stane, keď chýba linolová a α-linolénová**
> Desaturázy a elongáza nemajú svoj prednostný substrát, a tak začnú spracúvať kyselinu olejovú. Vzniká **Meadova kyselina** (20:3, ω-9, Δ5,8,11), ktorá nahradí chýbajúce MK vo fosfolipidoch. Arachidonátu zatiaľ ubúda.

> [!LAB]
> **Holmanov index** = trién (Meadova) : tetraén (arachidónová) v plazme. Pôvodný prah 0,4; dnes sa bežne používa **0,2**. Sám o sebe môže viesť k nepresnej diagnóze.

> [!KLINIKA]
> **Pacient na dlhej parenterálnej výžive** so suchou, šupinatou a zhrubnutou kožou: myslieť na deficit esenciálnych MK. Linolová v množstve aspoň **1 % energie** prejavy u dojčiat odstránila. Prostaglandíny ich neodstránia, lebo úloha MK v membráne na nich nezávisí.

## 12.4 Na čo sú PUFA: membrána, mozog a srdce

PUFA nie sú len medzistupňom k signálom. Sekcia ich preberá podľa miesta pôsobenia: najprv všeobecne v membráne, potom v mozgu, kde je ich úloha najvýraznejšia, a nakoniec v srdci a cievach, kde treba oddeliť to, čo je dokázané, od toho, čo sa len predpokladalo.

> [!JADRO]
> PUFA sedia na **sn-2** fosfolipidov → **fluidita**, zásoba pre signál. **DHA**: mozog a sietnica, do mozgu cez **Mfsd2a**. ω-3 **znižujú TAG**, no celkovú úmrtnosť takmer nemenia; vysoká dávka zvyšuje riziko **fibrilácie predsiení**.

### 12.4.1 Membrána: tekutosť a zásobáreň

V štruktúrnych lipidoch bunky stoja esenciálne MK a ich deriváty často na **druhom uhlíku glycerolu** fosfolipidov. Arachidónová kyselina tvorí 5–15 % MK fosfolipidov membrán. Táto poloha má dvojaký význam: ohnuté reťazce udržiavajú membránu tekutú a zároveň sú pripravené, aby ich fosfolipáza A₂ uvoľnila ako východisko signálu ([→ 12.6.3](#sub-12-6-3)). Zloženie stravy sa do membrány premieta: kto prijíma viac ω-3 MK, má ich viac aj vo fosfolipidoch, a to mení, aké eikozanoidy bunka vytvorí.

### 12.4.2 Mozog: DHA a cesta cez hematoencefalickú bariéru

Mozog patrí k orgánom najbohatším na lipidy; tvoria približne **50 %** jeho suchej hmotnosti. DHA je tu dominantnou PUFA: predstavuje asi **40 % všetkých PUFA** mozgu a 7,7 % všetkých jeho MK. Vo vysokej koncentrácii je aj v sietnici, semenníkoch a spermiách.

Jej význam je najmä vývojový. Pre vývoj mozgu a sietnice je DHA nevyhnutná, plod ju dostáva cez placentu a dojča materským mliekom. V mozgu sa podieľa na vývoji neurónov, funkcii synapsií, neurogenéze a regulácii zápalu. Keďže si ju mozog sám takmer nevyrába, musí ju prijať z krvi cez **hematoencefalickú bariéru** ([→ 8.4.1 Cesta do mitochondrie](08_lipidy_mastne_kyseliny#sub-8-4-1)). PUFA ňou prechádzajú prenášačmi, pasívnou difúziou aj po uvoľnení z lipoproteínov lipázou.

| Cesta cez bariéru | Čo ju nesie | Čo prenáša |
| --- | --- | --- |
| **Mfsd2a** | prenášač len v endoteli bariéry, spolu so sodíkom | **DHA vo forme lyzofosfatidylcholínu (LPC)** – hlavná cesta pre DHA |
| membránové prenášače | FATP1, FATP4, FAT/CD36 | voľné MK |
| väzbové bielkoviny v cytosole | FABP3, FABP4, FABP5 | voľné MK vo vnútri bunky |
| lipoproteíny | lipáza na povrchu endotelu uvoľní PUFA z častice | esterifikované PUFA |
| pasívna difúzia | mechanizmus flip-flop | neesterifikované MK |

> [!KLINIKA]
> **Význam Mfsd2a dokazujú pokusy:** myši bez tohto prenášača majú v mozgu málo DHA, strácajú neuróny v hipokampe a mozočku, majú kognitívny deficit, silnú úzkosť a mikrocefáliu.

> [!POCUT]
> **Čísla o mozgu.** Stretneš sa s tvrdením, že ω-6 a ω-3 PUFA tvoria 25–30 % MK mozgu – toto číslo sa nám nepodarilo doložiť. Pozor aj na údaj o DHA: overených je **40 % zo všetkých PUFA** mozgu, nie 40 % len z ω-3.

Pri poruchách nálady, najmä pri depresii, sa nedostatok ω-3 MK nachádza často a skúma sa ich antidepresívny účinok. Mechanizmus však nie je objasnený a ide najmä o súvislosť.

> [!POCUT]
> **EPA, DHA a neurotransmitery.** Uvádza sa, že DHA ovplyvňuje acetylcholín, glutamát a GABA a EPA dráhy dopamínu a sérotonínu, a že ω-3 menia expresiu génov neuroplasticity. V prečítaných zdrojoch sme tieto konkrétne väzby nedoložili.

### 12.4.3 Srdce a cievy: čo sa potvrdilo a čo nie

O ω-3 MK sa desaťročia hovorilo ako o ochrane srdca. Mechanizmy sú presvedčivé, no veľké štúdie obraz spresnili, a preto sa táto časť delí na to, **čo je dokázané**, a na to, čo sa ukázalo inak.

Dokázaný je pokles **triacylglycerolov** v krvi po ω-3 MK. Pri ω-6 MK zasa klesá celkový cholesterol. Mechanicky je účinok EPA pochopiteľný: zabuduje sa do fosfolipidov, tlmí uvoľňovanie arachidonátu a dáva vznik eikozanoidom radu 3. **PGI₃** brzdí doštičky rovnako ako PGI₂, ale **TXA₃** je slabší agregátor než TXA₂, takže sa rovnováha posúva proti zrážaniu a čas zrážania sa predlžuje.

> [!IMPORTANT]
> **[R] Revízia — ω-3 mastné kyseliny a srdce**
> **Kedysi:** rybí olej sa považoval za všeobecnú prevenciu infarktu a arytmií.
> **Dnes:** súhrn 86 randomizovaných štúdií (Cochrane 2020, 162 796 osôb) ukázal na celkovú úmrtnosť **malý alebo žiadny účinok** (RR 0,97) a podľa prehľadu z roku 2024 EPA s DHA síce znížia TAG, no výskyt ischemickej choroby srdca a cievnych mozgových príhod nie. Výsledky pri vysokej dávke sa rozchádzajú: čistý ester EPA 4 g/deň pri zvýšených TAG znížil príhody (REDUCE-IT: 17,2 % × 22,0 %, HR 0,75), zmes EPA + DHA 4 g/deň nie (STRENGTH: 12,0 % × 12,2 %). A namiesto ochrany pred arytmiou zvyšuje vysoká dávka (> 1 500 mg/deň) u ľudí s vysokým kardiovaskulárnym rizikom výskyt **fibrilácie predsiení** (OR 1,43; metaanalýza 35 štúdií, 114 592 osôb, 2026).

> [!POCUT]
> **Uvádzané mechanizmy ω-3:** menej lipogenézy a syntézy TAG v hepatocytoch, vyšší klírens TAG a β-oxidácia, vazodilatácia cez NO, nižšia vaskulárna rezistencia a pulz, vyšší vagový tonus, vplyv na repolarizáciu a remodeláciu srdca, citlivosť na inzulín. Jednotlivo sme ich v prečítaných zdrojoch nedoložili.

> [!POZOR]
> **REDUCE-IT × STRENGTH** sa líšia prípravkom (čistý ester EPA × zmes EPA a DHA) aj porovnávacou látkou, preto sa ich výsledky nedajú jednoducho zlúčiť.

## 12.5 Rozklad: β-oxidácia nenasýtených MK

Nenasýtené MK tvoria zhruba polovicu tuku v našej strave a horia v tých istých mitochondriách ako nasýtené. Dvojitá väzba však leží inde a má inú geometriu, než akú čakajú enzýmy β-oxidácie. Sekcia vysvetľuje, kde sa kolo zastaví, a podľa polohy väzby rozlišuje dva prípady: väzbu na nepárnom a na párnom uhlíku.

> [!JADRO]
> Hydratáza berie len **trans-Δ2**. Väzba na **nepárnom** uhlíku → **izomeráza**; na **párnom** → aj **reduktáza** s NADPH. Výnos klesá: stearát 120, oleát 118,5, linoleát 116 ATP.

Pripomenutie z kapitoly 8: jedno kolo β-oxidácie vytvorí dvojitú väzbu **trans-Δ2**, hydratuje ju, oxiduje a odštiepi acetyl-CoA ([→ 8.4.2 Štyri reakcie jedného kola](08_lipidy_mastne_kyseliny#sub-8-4-2)). Enoyl-CoA-hydratáza prijme len väzbu v tejto polohe a s touto geometriou. Prirodzená väzba cis v inej polohe je pre ňu nepoužiteľná a kolo by sa zastavilo.

> [!MECH]
> **Dva opravné enzýmy – pravidlo podľa parity uhlíka**
> - **Väzba na nepárnom uhlíku** (olejová, Δ9): tri kolá ju dovedú do polohy **cis-Δ3**. Izomeráza (Δ3-Δ2-enoyl-CoA-izomeráza) z nej urobí **trans-Δ2**, čím kolo nastúpi rovno na hydratáciu. Dehydrogenáza s FAD tu nemá čo robiť, a tak jeden FADH₂ chýba.
> - **Väzba na párnom uhlíku** (v linoleáte tá, čo bola na Δ12): keď sa k nej reťaz skráti, stoja vedľa seba dve väzby, **2-trans a 4-cis**. S NADPH ich **2,4-dienoyl-CoA-reduktáza** zlúči na jedinú **3-trans**, ktorú už známa izomeráza posunie na trans-Δ2.

![Obr. 12.4 — β-oxidácia linoleoyl-CoA. A = izomeráza (potrebná pri oboch väzbách), B = reduktáza (len pri väzbe na párnom uhlíku). Krúžok so šípkou vedie na bežné kolo β-oxidácie.](fig/fig-oxidacia-linoleat.svg)

Kroky pri linoleáte (18:2, Δ9,12) sú na Obr. 12.4: tri kolá β-oxidácie skrátia reťazec na 12 uhlíkov s väzbami cis-Δ3 a cis-Δ6; izomeráza urobí z prvej trans-Δ2; jedno kolo a prvý krok ďalšieho dajú 2-trans,4-cis-dienoyl-CoA s 10 uhlíkmi; reduktáza a izomeráza z neho vytvoria obyčajný trans-Δ2-enoyl-CoA a oxidácia dobehne bežným spôsobom.

Dvojitá väzba preto znamená o niečo nižší zisk. Počíta sa rovnakým kurzom ako pri palmitáte ([→ 8.4.3 Bilancia: koľko ATP dá palmitát](08_lipidy_mastne_kyseliny#sub-8-4-3)) a NADPH má v ňom cenu ako NADH.

| Reťazec s 18 C | Výnos (ATP) | Prečo |
| --- | --- | --- |
| 18:0 stearát | **120** | 8 × 1,5 + 8 × 2,5 + 9 × 10, mínus 2 za aktiváciu |
| 18:1 oleát | **118,5** | chýba jeden FADH₂ |
| 18:2 linoleát | **116** | chýba jeden FADH₂ a minie sa jeden NADPH |

> [!POZOR]
> **Nepárny uhlík reťazca × nepárna poloha väzby.** MK s nepárnym počtom uhlíkov končí propionyl-CoA ([→ 8.5.1](08_lipidy_mastne_kyseliny#sub-8-5-1)). Tu ide o polohu **dvojitej väzby** v bežnom párnom reťazci.

## 12.6 Eikozanoidy: signál, ktorý sa vyrobí na mieste

Z dvadsaťuhlíkových PUFA vzniká skupina signálnych molekúl (názov z gréckeho *eikosi*, dvadsať), ktoré riadia zápal, zrážanie, tonus ciev a hladkého svalu. Sekcia vysvetľuje, čím sa líšia od hormónov, ako sa pomenúvajú a ako sa začína ich tvorba – uvoľnením arachidonátu z membrány, ktoré je riadiacim krokom celej dráhy.

> [!JADRO]
> **Eikozanoidy** = lokálne signály z C20 PUFA: **neukladajú sa**, žijú sekundy až minúty, pôsobia cez **receptory s G-proteínom**. Riadiaci krok: **fosfolipáza A₂** uvoľní arachidonát z membrány.

### 12.6.1 Čo ich odlišuje od hormónov

Eikozanoidy sa niekedy nazývajú lokálne hormóny, no od klasických hormónov sa líšia v podstatných bodoch. Patria k najúčinnejším lipidovým mediátorom, riadia tonus ciev (vazomotoriku), kontrakciu hladkého svalu, zápal aj zrážanie krvi (hemostázu). Vyrába ich skoro každé tkanivo, nie jedna žľaza, a to len v stopových dávkach. Do zásoby sa neukladajú, takže o ich množstve rozhoduje to, koľko sa ich práve vytvorí. Pôsobia v mieste vzniku: **autokrinne** na tú istú bunku (TXA₂ na doštičku, ktorá ho vytvorila) a **parakrinne** na susedné bunky (TXA₂ na hladký sval cievy). Ich polčas je sekundy až minúty, potom ich enzýmy alebo samovoľný rozpad zmenia na neúčinné produkty. Účinok sprostredkúvajú **receptory spriahnuté s G-proteínmi**, rozdielne v rôznych orgánoch.

Prvé stopy po nich našli približne pred sto rokmi **Ulf von Euler** a M. Goldblatt: nezávisle od seba opísali v semennej tekutine látku, ktorá sťahuje hladký sval maternice, a von Euler ju nazval prostaglandín. Von Euler dostal v roku 1970 Nobelovu cenu za výskum humorálnych prenášačov v nervových zakončeniach, medzi ktoré patrí noradrenalín. Za objavy o prostaglandínoch a príbuzných látkach ju v roku 1982 získali **Bergström, Samuelsson a Vane**.

> [!POCUT]
> **Rok 1935 a prostata.** Traduje sa, že von Euler prostaglandíny izoloval roku 1935 a pomenoval ich podľa prostaty, odkiaľ ich mylne odvodzoval. Nobelov výbor uvádza len obdobie „takmer pred 50 rokmi“ (od 1982) a semennú tekutinu.

### 12.6.2 Názvoslovie: čo hovorí písmeno a číslo

Eikozanoidy sa delia podľa toho, **aký kruh alebo sústavu väzieb** v molekule vytvorí prvý enzým. Prostanoidy majú kruh a vznikajú cyklooxygenázou, leukotriény a lipoxíny kruh nemajú a vznikajú lipoxygenázou (Obr. 12.5).

![Obr. 12.5 — Tri stavby eikozanoidov: kostra kyseliny prostánovej, prostaglandín, tromboxán s kyslíkom v kruhu a leukotrién bez kruhu.](fig/fig-prostanoidy-stavba.svg)

| Skupina | Stavba | Príklady |
| --- | --- | --- |
| **prostaglandíny (PG)** | odvodené od **kyseliny prostánovej**: 20 C, päťčlenný kruh z C8–C12, OH na C15, trans-väzba C13–C14 | PGD₂, PGE₂, PGF₂α |
| **prostacyklín** | druhý kruh s kyslíkom | PGI₂ |
| **tromboxány (TX)** | šesťčlenný kruh s kyslíkom; v TXA₂ ďalší kyslík medzi C9 a C11 | TXA₂ |
| **leukotriény (LT)** | bez kruhu; tri väzby v konjugácii, štvrtá oddelená | LTA₄ až LTE₄ |
| **lipoxíny (LX)** | bez kruhu; štyri konjugované väzby a tri OH skupiny | LXA₄ |

Prekurzory sú tri kyseliny s 20 uhlíkmi: 8,11,14-eikozatriénová (dihomo-γ-linolénová), 5,8,11,14-eikozatetraénová (arachidónová) a EPA. Kruh prostaglandínov je cyklopentánový. Názov prostaglandínu sa číta po častiach. **Písmeno** (A, D, E, F…) udáva, aké skupiny nesie kruh. **Číslo** udáva počet dvojitých väzieb **mimo kruhu**, a tým aj to, z ktorej MK látka vznikla:

| Rad | Prekurzor | Dvojité väzby v PG | Leukotriény | Význam u človeka |
| --- | --- | --- | --- | --- |
| **1** | dihomo-γ-linolénová (ω-6) | C13 | LT₃ | malý |
| **2** | **arachidónová** (ω-6) | C5, C13 | **LT₄** | **hlavný rad** |
| **3** | EPA (ω-3) | C5, C13, C17 | LT₅ | malý, rastie s príjmom rýb |

> [!POZOR]
> **Index α pri PGF₂α** znamená, že OH na C9 leží **pod** rovinou kruhu. Niekde sa uvádza „nad rovinou“ – to je chyba: α = pod rovinou, β = nad ňou. Rovnako pod rovinou leží aj OH na C11.

### 12.6.3 Uvoľnenie arachidonátu: riadiaci krok

V pokojnej bunke je arachidonát esterifikovaný na pozícii **sn-2** membránových fosfolipidov a voľného ho je málo. Bunka preto o tvorbe eikozanoidov rozhoduje tým, koľko ho uvoľní (Obr. 12.6). Signálom môžu byť chemické látky (histamín, cytokíny, adrenalín, sérotonín), nervový podnet aj mechanické podráždenie bunky.

> [!MECH]
> **Dve cesty k voľnému arachidonátu**
> - **Priama – fosfolipáza A₂ (PLA₂)** štiepi esterovú väzbu na sn-2 a vznikne voľná MK a lyzofosfolipid ([→ 9.6.1 Štyri miesta strihu](09_tag_fosfolipidy_glykolipidy#sub-9-6-1)).
> - **Cez diacylglycerol – fosfolipáza C (PLC)** rozštiepi fosfatidylinozitol-4,5-bisfosfát (PIP₂) na IP₃ a diacylglycerol (DAG); z DAG postupne uvoľnia arachidonát **diacylglycerollipáza** a **monoacylglycerollipáza**.

> [!REG]
> **Regulácia – ako sa zapne PLA₂**
> - **Ca²⁺:** väzba ligandu (agonistu) na receptor aktivuje PLC, IP₃ otvorí vápnikové kanály ER a Ca²⁺ stúpne. Cytosólová PLA₂ sa pri jeho vzostupe **presunie na membránu**, väčšinou na jadrový obal a ER, kde sedia aj enzýmy, ktoré arachidonát ďalej spracujú.
> - **Fosforylácia** ju aktivuje spolu s Ca²⁺.
> - **Brzda:** glukokortikoidy – cez bielkovinu **annexín A1** a útlm prepisu ([→ 12.10.1](#sub-12-10-1)).

> [!POCUT]
> **Zoznamy aktivátorov a inhibítorov PLA₂.** Ako aktivátory sa uvádzajú aj angiotenzín II, bradykinín, kolagén, trombín, TSH, ACTH, glukagón, vazopresín a acetylcholín, ako inhibítory kalmodulín, anestetiká, voľné MK, ATP a Mg²⁺. Tieto položky sme v prečítaných zdrojoch jednotlivo nedoložili.

![Obr. 12.6 — Osud arachidonátu: po uvoľnení z membrány súťažia o neho cyklooxygenáza, 5-lipoxygenáza a cytochróm P450; poškodený arachidonát vo fosfolipide dáva izoprostány. Červené sú miesta zásahu liekov, krúžok ⊕ rozbalí vetvy cytochrómu P450.](fig/fig-arachidonat-osudy.svg)

Voľný arachidonát má tri enzýmové cesty a tie o neho súťažia. Ktorá prevládne, závisí od výbavy bunky: **cyklooxygenáza** tvorí prostanoidy ([→ 12.7](#sec-12-7)), **lipoxygenázy** leukotriény a lipoxíny ([→ 12.8](#sec-12-8)) a **cytochróm P450** epoxidy a hydroxykyseliny ([→ 12.9.3](#sub-12-9-3)).

## 12.7 Cyklooxygenázová dráha: prostanoidy

Táto dráha tvorí prostaglandíny, prostacyklín a tromboxán a je terčom najpoužívanejších liekov na svete. Je rozdelená na dva stupne: spoločný krok, v ktorom vznikne PGH₂, a krok špecifický pre bunku, ktorý určí výsledný signál. Za nimi nasledujú účinky podľa orgánov a inaktivácia.

> [!JADRO]
> **PGH-syntáza (COX)**: 2 O₂ → PGG₂ → **PGH₂**. Bunková syntáza určí produkt: **doštička TXA₂, endotel PGI₂**. COX-1 je stála, COX-2 indukovaná zápalom, ale v obličke a mozgu aj stála. Účinok určí **receptor** (cAMP alebo Ca²⁺).

### 12.7.1 PGH-syntáza: jeden enzým, dve aktivity

Prvý krok dráhy katalyzuje **prostaglandín-H-syntáza** (PGHS, skrátene **cyklooxygenáza, COX**), bifunkčný enzým viazaný na membránu ER. V jednej molekule spája dve aktivity, ktoré idú za sebou (Obr. 12.7).

> [!MECH]
> **Dva kroky na jednom enzýme**
> 1. **Cyklooxygenázová aktivita** (dioxygenáza; riadiaci, nevratný krok): na arachidonát sa naviažu **2 molekuly O₂** a uzavrie sa päťčlenný kruh. Vznikne **PGG₂** s endoperoxidovým mostíkom medzi C9 a C11 a hydroperoxidom (–OOH) na C15.
> 2. **Peroxidázová aktivita:** hydroperoxid na C15 sa redukuje na OH a vznikne **PGH₂**. Redukčným činidlom je glutatión (2 GSH → GSSG).

COX je **samovražedný enzým**: pri práci sa sám poškodzuje a inaktivuje. Tvorba prostaglandínov sa tak vypína aj bez zásahu zvonka, a keď má bunka tvoriť ďalej, musí vyrobiť nový enzým. Táto vlastnosť je dôležitá pri aspiríne ([→ 12.10.3](#sub-12-10-3)).

![Obr. 12.7 — Cyklooxygenázová dráha. Z PGH₂ vznikne podľa výbavy bunky päť účinných prostanoidov. PGI₂ a TXA₂ sa samovoľne rozpadajú na neúčinné produkty, ktoré sa dajú merať.](fig/fig-cox-draha.svg)

### 12.7.2 COX-1 a COX-2

Cyklooxygenáza má dve izoformy s rovnakou reakciou. Líšia sa tým, **kde a kedy** sa tvoria: COX-1 je konštitutívny enzým, COX-2 indukujú v aktivovaných makrofágoch a monocytoch cytokíny, rastové faktory a bakteriálne lipopolysacharidy. Na tomto rozdiele stojí farmakológia protizápalových liekov.

| | COX-1 {fial} | COX-2 {ruz} |
| --- | --- | --- |
| Tvorba | **konštitutívna** (stála) | **indukovaná** zápalom, hormónmi, rastovými faktormi |
| Kde | takmer všetky tkanivá: žalúdok, doštičky, endotel, oblička | zápalové ložisko, aktivované makrofágy a monocyty, nádory; **stále aj** v obličke, mozgu, pľúcach, čreve a týmuse |
| Čo ju zapína | – | PAF, IL-1, bakteriálny lipopolysacharid (cez NF-κB, NFAT, CREB) |
| Čo tlmí jej prepis | – | **glukokortikoidy** |
| Hlavná úloha | ochrana sliznice, obličky, funkcia doštičiek, prostacyklín v zdravom endoteli | prostanoidy zápalu, bolesti a horúčky; funkcia obličky |

> [!IMPORTANT]
> **[R] Revízia — „dobrá“ COX-1 a „zlá“ COX-2**
> **Kedysi:** COX-1 sa považovala za strážcu tkanív a COX-2 za enzým, ktorý sa objaví iba pri zápale. Z toho vyplývalo, že prostacyklín v cievach tvorí COX-2.
> **Dnes:** COX-2 je stále prítomná v obličke, mozgu, pľúcach, čreve a týmuse. Prostacyklín v zdravom endoteli pochádza najmä z **COX-1**, s ktorou je prostacyklínsyntáza spriahnutá; COX-2 sa pridáva pri podnetoch, ako sú zápal, hypoxia alebo šmykové napätie. Obraz „COX-2 = len zápal“ je preto zjednodušený a neplatí ani pri vysvetľovaní nežiaducich účinkov jej inhibítorov.

### 12.7.3 Z PGH₂ päť signálov: rozhoduje bunka

PGH₂ je nestály spoločný medziprodukt a jeho ďalší osud závisí od toho, ktoré syntázy bunka má. Preto ten istý substrát znamená v doštičke niečo iné než v stene cievy. Enzýmy sa delia podľa toho, čo s endoperoxidovým mostíkom urobia.

| Produkt | Enzým | Čo enzým urobí | Hlavný zdroj |
| --- | --- | --- | --- |
| **PGE₂** | PGE-syntáza (potrebuje glutatión) | izomerizuje mostík na =O na C9 a OH na C11 | mnohé tkanivá, makrofágy; indukovaná forma mPGES-1 |
| **PGD₂** | PGD-syntáza | izomerizuje mostík opačne: =O na C11 | **žírne bunky**, mozog |
| **PGF₂α** | endoperoxidreduktáza; z PGE₂ 9-ketoreduktáza | redukuje mostík na dve OH | rôzne tkanivá, maternica |
| **PGI₂** | prostacyklínsyntáza (typ P450) | vytvorí druhý kruh | **endotel** |
| **TXA₂** | tromboxánsyntáza (typ P450) | vloží kyslík do kruhu | **doštičky** |

### 12.7.4 Účinky: rozhoduje receptor

Ten istý prostanoid môže v dvoch tkanivách vyvolať opačný účinok, lebo o výsledku rozhoduje **typ receptora**. Receptory sa delia podľa druhého posla, ktorého menia, a z toho sa dá väčšina účinkov odvodiť: **↑ cAMP** v hladkom svale a doštičke znamená uvoľnenie a útlm, **↑ Ca²⁺** kontrakciu a aktiváciu.

| Druhý posol | Receptory | Ligand | Typický účinok |
| --- | --- | --- | --- |
| **↑ cAMP** | IP, DP, EP2, EP4 | PGI₂, PGD₂, PGE₂ | vazodilatácia, útlm doštičiek |
| **↑ Ca²⁺** | TP, FP, EP1 | TXA₂, PGF₂α, PGE₂ | vazokonstrikcia, bronchokonstrikcia, agregácia, kontrakcia |
| **↓ cAMP** | EP3 | PGE₂ | napr. horúčka v hypotalame |

V zápale prostanoidy rozširujú cievy (**vazodilatácia**: začervenanie a teplo) a zvyšujú ich **permeabilitu** (opuch). V žalúdku pôsobia cytoprotektívne, v obličke udržiavajú glomerulárnu filtráciu a tlmia T-lymfocyty. Podľa orgánov sa ich účinky dajú zhrnúť takto:

| Orgán | Účinok | Prostanoid |
| --- | --- | --- |
| **cievy** | dilatácia × konštrikcia | PGI₂, PGE₂, PGD₂ × TXA₂, PGF₂α |
| **doštičky** | útlm × agregácia | PGI₂ × TXA₂ |
| **priedušky** | bronchokonstrikcia | PGF₂α, TXA₂, PGD₂ |
| **žalúdok** | menej HCl, ochrana sliznice (cytoprotekcia) | PGE₂, PGI₂ |
| **oblička** | rozšírenie aferentnej arterioly a udržanie glomerulárnej filtrácie; uvoľnenie renínu; vylučovanie sodíka a vody | PGE₂, PGI₂ |
| **maternica** | kontrakcia | PGE₂, PGF₂α |
| **CNS** | horúčka, bolesť, spánok | PGE₂ (horúčka, bolesť), PGD₂ (spánok) |
| **zápal** | začervenanie a teplo, opuch, bolesť | PGE₂, PGI₂, PGD₂ |
| **imunita** | útlm T-lymfocytov a IL-2 | PGE₂, PGI₂, PGD₂ |

> [!POCUT]
> **Ďalšie uvádzané účinky.** PGE₂ ako bronchodilatátor, útlm hydroosmotického účinku ADH v zbernom kanáliku, TXA₂ z podocytov, zosilnenie účinku oxytocínu a vplyv PGE₂ a PGF₂α na plodnosť muža. Tieto údaje sme v prečítaných zdrojoch nedoložili.

> [!KLINIKA]
> **Horúčka:** IL-1β, IL-6 a TNF-α indukujú COX-2 v endoteli mozgových ciev. Vzniknutý PGE₂ cez **EP3** v hypotalame zvýši nastavenú teplotu, preto NSAID horúčku znižujú.

> [!KLINIKA]
> **Prostanoidy ako lieky.** Plod má **ductus arteriosus** otvorený vďaka prostaglandínom. PGE₁ ho udržiava otvorený pri vrodených chybách srdca do operácie, inhibítor COX ho naopak pomáha uzavrieť u nedonosených. PGE₂ a PGF₂α vyvolávajú pôrod a tlmia krvácanie po ňom, analógy PGI₂ liečia pľúcnu hypertenziu.

Rovnováha medzi TXA₂ a PGI₂ je najdôležitejšou regulačnou dvojicou dráhy. TXA₂ z doštičky (trombocytu) vyvoláva agregáciu a vazokonstrikciu, PGI₂ zo zdravého endotelu vazodilatáciu a agregáciu tlmí, takže trombus zostáva obmedzený na miesto poranenia. Ďalšie prostanoidy majú užšie úlohy: PGD₂ v mozgu reguluje spánok a PGE₂ s PGI₂ v obličke podporujú uvoľnenie renínu.

```chain
⟳ poranenie → doštička: **TXA₂** → receptor TP na tej istej doštičke → ↑ Ca²⁺ → ↑ PLA₂ → viac arachidonátu a **TXA₂** → ďalšie doštičky · brzda: polčas TXA₂ ≈ 30 s a PGI₂ z okolitého endotelu (↑ cAMP)
```

### 12.7.5 Inaktivácia: rýchly koniec signálu

Signál má trvať krátko, a tak sa prostanoidy rýchlo rozkladajú. Spôsob závisí od stability molekuly: nestále TXA₂ a PGI₂ sa rozpadnú samy, prostaglandíny musia rozložiť enzýmy.

> [!MECH]
> **Inaktivácia prostaglandínov** (PGE₂, PGF₂α)
> 1. **15-hydroxyprostaglandíndehydrogenáza** (NAD⁺) oxiduje OH na C15 na ketoskupinu; ten OH je pre účinok nevyhnutný.
> 2. Redukuje sa dvojitá väzba C13–C14.
> 3. β- a ω-oxidácia bočné reťazce skráti a moč odnáša už len krátke **dikarboxylové kyseliny**.
>
> **TXA₂** sa za ≈ 30 s štiepením kyslíkového mostíka zmení na neúčinný **TXB₂**; **PGI₂** sa samovoľne hydrolyzuje na **6-keto-PGF₁α**.

Veľkým čističom sú **pľúca**: majú mimoriadne účinný enzýmový aparát a v pokuse na izolovaných pľúcach potkana sa pri jednom prechode inaktivovalo asi 95 % PGE₂.

> [!LAB]
> Nestále prostanoidy sa merajú cez **stabilné produkty**: TXB₂ za tromboxán, 6-keto-PGF₁α za prostacyklín.

## 12.8 Lipoxygenázová dráha: leukotriény

Druhá hlavná cesta arachidonátu vedie k leukotriénom, mediátorom alergie a astmy. Tvoria ich najmä biele krvinky: neutrofily, eozinofily, žírne bunky (mastocyty), monocyty a makrofágy. Sekcia ide po dráhe od enzýmu cez jej dve vetvy až po účinky a význam pri astme.

> [!JADRO]
> **5-LOX + FLAP**: arachidonát → 5-HPETE → **LTA₄**. Vetvy: **LTB₄** (priťahuje leukocyty) × **LTC₄ → LTD₄ → LTE₄** (s glutatiónom, **sťahujú priedušky**). NSAID ich netlmia.

### 12.8.1 Lipoxygenázy a vznik LTA₄

Dráhu spúšťajú imunologické podnety a zápal. Lipoxygenázy sú dioxygenázy, ktoré vkladajú O₂ do arachidonátu bez vytvorenia kruhu, a pomenúvajú sa podľa uhlíka, na ktorý kyslík smeruje: **5-, 12- a 15-LOX**. Prvým produktom je vždy hydroperoxid **HPETE**; pri kyslíkovaní sa susedná dvojitá väzba posunie o jeden uhlík a zmení sa na trans. HPETE sa buď redukuje na príslušnú hydroxykyselinu **HETE**, alebo pokračuje ďalej.

| Lipoxygenáza | Kde prevažuje | Hlavný produkt |
| --- | --- | --- |
| **5-LOX** (potrebuje FLAP) | neutrofily, eozinofily, žírne bunky (mastocyty), monocyty a makrofágy | 5-HPETE → **leukotriény** |
| **12-LOX** | **doštičky**, leukocyty | 12-HPETE → 12-HETE, hepoxilíny |
| **15-LOX** | eozinofily, retikulocyty, makrofágy, epitel dýchacích ciest | 15-HPETE → 15-HETE, lipoxíny |

Leukotriény tvorí **len 5-lipoxygenáza**. Ten istý enzým robí za sebou dva kroky: vloží O₂ na C5 (5-HPETE) a z hydroperoxidu odštiepením vody vytvorí nestály epoxid **LTA₄**. Pomáha mu membránový proteín **FLAP** (5-lipoxygenase-activating protein) (Obr. 12.8).

![Obr. 12.8 — Lipoxygenázová dráha. Z LTA₄ vychádzajú dve vetvy: LTB₄ a cysteinylové leukotriény, ktoré vzniknú pripojením glutatiónu a postupným odštepovaním aminokyselín. Krúžok ⊕ ukáže 12- a 15-lipoxygenázu.](fig/fig-lox-draha.svg)

### 12.8.2 Dve vetvy: LTB₄ a cysteinylové leukotriény

O ďalšom osude LTA₄ rozhoduje, ktorý enzým bunka má. Podľa toho vznikajú dve skupiny s vlastnými receptormi: LTB₄ riadi chemotaxiu, adhéziu a agregáciu leukocytov, cysteinylové leukotriény vyvolávajú bronchokonstrikciu a vazokonstrikciu a uplatňujú sa pri alergickej nádche aj anafylaxii.

| | LTB₄ {fial} | Cysteinylové LT (LTC₄, LTD₄, LTE₄) {ruz} |
| --- | --- | --- |
| Vznik z LTA₄ | **LTA₄-hydroláza** (pridá vodu) | **LTC₄-syntáza** (pripojí glutatión) → γ-glutamyltransferáza (−Glu) → LTD₄ → dipeptidáza (−Gly) → LTE₄ |
| Receptor | BLT | CysLT |
| Hlavný účinok | privoláva leukocyty (**chemotaxia**), zvyšuje ich adhéziu a zhlukuje ich | **sťahuje priedušky** a cievy, zvyšuje presakovanie a tvorbu hlienu |
| Ďalej | výdaj enzýmov z lyzozómov, delenie T-buniek, INF-γ, IL-1, IL-2 | INF-γ, prílev leukocytov |
| Kde sa uplatní | psoriáza a ďalšie chronické zápaly | astma, alergická nádcha, anafylaxia |

Zmes LTC₄, LTD₄ a LTE₄ je historicky známa ako **SRS-A** (angl. *slow-reacting substance of anaphylaxis*) a patrí k silným konstriktorom svaloviny priedušiek.

> [!POZOR]
> **Doštičky a leukotriény.** V učebniciach bývajú doštičky medzi tvorcami leukotriénov. Ich hlavná lipoxygenáza je však **12-LOX**; LTC₄ vedia vytvoriť z **LTA₄ prevzatého od susedného leukocytu**. Viac než polovicu LTA₄ totiž bunka vydá von a dokončia ho iné bunky (transcelulárna syntéza).

> [!POCUT]
> **„Leukotriény sú stokrát účinnejšie ako histamín“** a „v tkanive prežívajú hodiny“. Uvádza sa aj ich podiel na atopickej dermatitíde a alergickej konjunktivitíde. Tieto tvrdenia sme v prečítaných učebniciach a prehľadoch nedoložili (zvýšený LTB₄ pri atopickej dermatitíde áno).

### 12.8.3 Astma: štyri účinky jednej skupiny

Pri astme pôsobia cysteinylové leukotriény na viacero súčastí dýchacích ciest naraz. Výsledkom je zúženie bronchiolov (bronchospazmus), opuch a hlien.

- **Hladký sval:** sťahujú ho a zužujú priedušky.
- **Cievy:** zvyšujú priepustnosť, sliznica opuchá.
- **Leukocyty:** spolu s LTB₄ priťahujú a aktivujú ďalšie bunky, ktoré udržiavajú zápal.
- **Pohárikové bunky:** LTE₄ cez vlastný receptor uvoľňuje hlien (doložené v dýchacích cestách myši).

Liečba preto siaha po antagonistoch receptora alebo po inhibítore 5-LOX.

> [!KLINIKA]
> **Antileukotriény v astme.** **Montelukast, zafirlukast a pranlukast** blokujú receptor CysLT₁, **zileutón** priamo 5-LOX. Že tieto lieky astmu zmierňujú, potvrdzuje podiel dráhy na chorobe.

## 12.9 Koniec zápalu a vedľajšie cesty

Zápal nekončí len tým, že signály vyprchajú. Telo má aj molekuly, ktoré ho aktívne ukončujú. Sekcia preberá najprv lipoxíny, potom mediátory z ω-3 MK a nakoniec dve vedľajšie cesty arachidonátu, ktoré s týmito dejmi súvisia: cytochróm P450 a izoprostány.

> [!JADRO]
> **Rezolúcia** = aktívny koniec zápalu. **Lipoxíny** vznikajú **spoluprácou dvoch buniek**, aspirín cez COX-2 tvorí 15-epi-formy. **Rezolvíny, protektíny, marezíny** z EPA a DHA – ich množstvo v tele je sporné. **Izoprostány** = marker oxidačného stresu.

### 12.9.1 Lipoxíny: signál z dvoch buniek

Lipoxíny sú konjugované tetraény s tromi hydroxylovými skupinami. Na ich vznik treba dve lipoxygenázy, no málokedy ich má jedna bunka; preto sa medziprodukt odovzdáva z bunky do bunky (Obr. 12.9). Táto spolupráca je typická pre miesto zápalu, kde sa stretávajú leukocyty s doštičkami, epitelom a endotelom.

![Obr. 12.9 — Tri cesty vzniku lipoxínov. V každej robí jednu polovicu práce iná bunka; tretiu cestu spúšťa aspirín.](fig/fig-lipoxiny-bunky.svg)

Lipoxíny pôsobia proti zápalu: tlmia neutrofily, znižujú tvorbu prozápalových faktorov a pomáhajú makrofágom pohlcovať apoptotické neutrofily. 

> [!POZOR]
> **NSAID a lipoxíny.** Učebnice uvádzajú, že NSAID tvorbu lipoxínov podporujú. Doložený mechanizmus však patrí aspirínu: ním acetylovaná COX-2 tvorí z arachidonátu **15R-HPETE** a 5-LOX leukocytu z neho urobí **15-epi-lipoxín**.

### 12.9.2 Rezolvíny, protektíny a marezíny

Z kyseliny eikozapentaénovej (EPA) a dokozahexaénovej (DHA) vzniká lipoxygenázami ďalšia skupina molekúl s označením **špecializované mediátory rezolúcie** (SPM). Patria k nim lipoxíny a látky z ω-3 MK: **rezolvíny** radu E (z EPA) a radu D (z DHA), **protektíny** (v nervovom tkanive neuroprotektín) a **marezíny**. Mediátory z DHA sa súhrnne nazývajú **dokozanoidy**. Pripisuje sa im podpora ústupu zápalu a odstraňovania neutrofilov makrofágmi.

> [!IMPORTANT]
> **[R] Revízia — mediátory rezolúcie**
> **Kedysi:** rezolvíny a príbuzné látky sa opisovali ako stály, dobre zmerateľný program ukončenia zápalu v tele človeka.
> **Dnes:** kritické analýzy (naposledy 2026) ukázali, že v plazme a moči zdravých ľudí sa tieto látky nedali presvedčivo dokázať ani po podaní rybieho oleja a časť starších meraní mala metodické chyby. Rezolúcia ako dej je nesporná, sporné je, **ktoré molekuly** ju v tele naozaj sprostredkúvajú a v akom množstve.

### 12.9.3 Cytochróm P450 a izoprostány

Okrem cyklooxygenázy a lipoxygenázy sa arachidonát mení ešte dvoma spôsobmi, ktoré sa líšia tým, či ich robí enzým.

- **Cytochróm P450** (s O₂ a NADPH): epoxygenázy **CYP2C a CYP2J** tvoria epoxidy (**EET**), ktoré ďalej rozkladajú epoxidhydrolázy na dioly (diHETE); ω-hydroxylázy **CYP4A a CYP4F** tvoria hydroxykyseliny (**HETE**, napr. 20-HETE). Pôsobia v cievach, oku, endokrinných orgánoch a obličke, čiastočne útlmom Na⁺,K⁺-ATPázy.
- **Izoprostány** vznikajú **bez enzýmu**: voľné radikály napadnú arachidonát, ešte kým je viazaný vo fosfolipide, a PLA₂ poškodenú molekulu potom uvoľní do obehu. Stavbou pripomínajú prostaglandíny, ale COX ich netvorí, takže ich NSAID neovplyvnia.

Z 12-HPETE vznikajú izomerizáciou aj **hepoxilíny** (HXA₃, HXB₃), ktorých úloha sa ešte skúma.

> [!LAB]
> **Izoprostány v moči** (najznámejší **8-iso-PGF₂α**) sú relatívne stabilným ukazovateľom oxidačného stresu.

## 12.10 Lieky: kde sa dá dráha prerušiť

Takmer každý krok dráhy má svoj liek, a práve to je najlepší dôkaz mechanizmu. Lieky sú zoradené podľa toho, ako vysoko v dráhe zasahujú: čím vyššie, tým širší účinok a tým viac nežiaducich účinkov.

> [!JADRO]
> **Glukokortikoidy** (PLA₂, prepis COX-2) → menej všetkých. **NSAID** → len prostanoidy. **Aspirín** acetyluje Ser nevratne → doštička bez jadra stratí COX na **7–10 dní**. **Zileutón, montelukast** → len LT.

| Liek | Miesto zásahu | Čo ubudne | Čo ostáva |
| --- | --- | --- | --- |
| **glukokortikoidy** | PLA₂ (annexín A1), **prepis COX-2** | prostanoidy aj leukotriény | – |
| **NSAID** | COX-1 a COX-2 | prostanoidy | leukotriény |
| **koxiby** | COX-2 | prostanoidy zápalu, časť PGI₂ | TXA₂ z doštičiek |
| **nízka dávka aspirínu** | COX-1 doštičky (nevratne) | TXA₂ | PGI₂ z endotelu |
| **zileutón** | 5-LOX | leukotriény | prostanoidy |
| **montelukast a spol.** | receptor CysLT₁ | účinok cys-LT | tvorba LT, LTB₄ |

### 12.10.1 Glukokortikoidy: zásah najvyššie

Kortikosteroidy pôsobia nad rozvetvením dráhy, a preto tlmia obe jej vetvy. Robia to dvoma mechanizmami, ktorých význam sa v čase prehodnotil.

> [!IMPORTANT]
> **[R] Revízia — ako glukokortikoidy tlmia eikozanoidy**
> **Kedysi:** vysvetľovalo sa to len útlmom PLA₂ bielkovinami s názvom makrokortín, lipomodulín či renokortín.
> **Dnes:** je to jedna a tá istá bielkovina, **annexín A1** (lipokortín-1), ktorej tvorbu glukokortikoidy zvyšujú a ktorá tlmí cytosólovú PLA₂. Za hlavný protizápalový mechanizmus sa však považuje **potlačenie prepisu COX-2**; prepis COX-1 glukokortikoidy netlmia.

Keďže bránia aj tvorbe eikozanoidov potrebných pre normálnu funkciu tkanív, majú množstvo nežiaducich účinkov.

### 12.10.2 NSAID: blok cyklooxygenázy

Lieky skupiny NSAID (nesteroidné antiflogistiká) blokujú cyklooxygenázu, čím znižujú tvorbu všetkých prostanoidov. Z toho priamo vyplývajú ich tri liečebné účinky, **analgetický, antipyretický a protizápalový**, aj hlavné nežiaduce účinky. Väčšina z nich (ibuprofén, naproxén, indometacín) sa viaže **vratne** a ako kompetitívny inhibítor súťaží s arachidonátom o aktívne miesto.

| Kde chýba prostanoid | Dôsledok |
| --- | --- |
| **žalúdok** (PGE₂, PGI₂) | viac HCl, slabšia ochrana sliznice → erózie, **vredy**, krvácanie |
| **oblička** (PGE₂, PGI₂) | aferentná arteriola sa zúži → ↓ prietok a GFR → **akútne poškodenie obličiek**, najmä pri dehydratácii |
| **doštičky** (TXA₂) | slabšia agregácia, ľahšie krvácanie |
| **srdce a cievy** | hypertenzia, infarkt, cievna mozgová príhoda |
| **priedušky** | u vnímavých záchvat astmy ([→ 12.10.4](#sub-12-10-4)) |

> [!POCUT]
> **NSAID a črevo.** Medzi nežiaduce účinky sa zaraďuje aj zhoršenie Crohnovej choroby a ulceróznej kolitídy. V prečítaných zdrojoch sme to nedoložili.

> [!KLINIKA]
> **Dehydratovaný pacient a NSAID.** Pri malom objeme krvi udržiavajú prietok obličkou prostaglandíny, ktoré rozširujú aferentnú arteriolu proti angiotenzínu II a katecholamínom. NSAID túto poistku vypne a GFR klesne, hoci obličky boli predtým zdravé.

**Koxiby** (celekoxib, etorikoxib, rofekoxib) vznikli s cieľom tlmiť len COX-2, a tým ušetriť žalúdok. Cenou bolo vyššie riziko srdcovo-cievnych príhod a rofekoxib bol v roku 2004 stiahnutý z trhu. Dnes je známe, že sa toto vaskulárne a koronárne riziko netýka iba selektívnych liekov, ale aj klasických, neselektívnych NSAID.

### 12.10.3 Aspirín: nevratná acetylácia

Kyselina acetylsalicylová sa od ostatných NSAID líši mechanizmom. Neviaže sa vratne, ale **prenesie svoju acetylovú skupinu** na serín v kanáli vedúcom k aktívnemu miestu (v ľudskej COX-1 je to **Ser-529**) a kanál tým natrvalo uzavrie. Enzým sa už nedá obnoviť, bunka musí vyrobiť nový.

Nezvratný blok COX-1 v žalúdku vysvetľuje riziko vredov a krvácania, v doštičke zasa útlm ich agregácie. Práve tu sa stretáva chémia s bunkovou biológiou (Obr. 12.10). Doštička nemá jadro a novú COX-1 nevytvorí, takže jej tvorba TXA₂ sa zastaví na celý jej život, **7–10 dní**. Endotelová bunka jadro má a enzým si do niekoľkých hodín obnoví. Aspirín má navyše krátky polčas (**15–20 minút**), takže sa k endotelu dostane len krátko, a pri dennom užívaní sa inaktivácia doštičiek hromadí: dávka potrebná na polovičný útlm klesne z 26 mg po jednej dávke na približne 3 mg.

![Obr. 12.10 — Prečo nízka dávka aspirínu pôsobí proti trombóze: rovnaký zásah do enzýmu má v bunke bez jadra trvalý následok a v bunke s jadrom len krátkodobý.](fig/fig-txa-pgi-rovnovaha.svg)

> [!KLINIKA]
> **Nízka dávka (75–100 mg denne)** je zavedenou súčasťou sekundárnej prevencie infarktu a cievnej mozgovej príhody. Vyššia dávka antitrombotický účinok nezlepší, len pridá krvácanie a poškodenie žalúdka.

> [!POCUT]
> **„Na COX-1 pôsobí aspirín desať- až stonásobne silnejšie.“** Toto číslo sme nedoložili. Podľa súčasného prehľadu (Patrono 2024) sa pri nízkej dávke COX-2 ušetrí **nie pre rozdiel v afinite**, ale pre krátky polčas lieku a obnovu enzýmu v bunkách s jadrom.

### 12.10.4 Keď blok COX zhorší astmu

Ak zablokujeme jednu z dvoch ciest, ktoré súťažia o rovnaký substrát, môže to druhej pomôcť. Tak sa dá vysvetliť zvláštna skupina pacientov, ktorým liek proti bolesti spôsobí záchvat dýchavice.

> [!MECH]
> **Respiračné ochorenie zhoršované NSAID (N-ERD, aspirínová astma)**
> Inhibícia COX-1 → ↓ **PGE₂**, ktorý bežne upokojuje žírne bunky → žírne bunky sa aktivujú a ostáva viac arachidonátu pre 5-LOX → **↑ cysteinylové leukotriény** → bronchokonstrikcia. Týka sa asi **10 %** dospelých astmatikov, typicky s chronickou rinosinusitídou a nosovými polypmi.

> [!LAB]
> Pri N-ERD býva zvýšený **LTE₄ v moči** – stabilný konečný produkt cysteinylových leukotriénov.

## 12.11 Eikozanoidy v chorobe: keď sa rovnováha pokazí

Väčšina chorôb spojených s eikozanoidmi nevzniká chýbaním jedného enzýmu, ale **posunom rovnováhy** medzi protichodnými signálmi. Sekcia ukazuje najprv, ako sa rovnováha mení v bežnom priebehu poranenia a zápalu, a potom tri situácie, keď sa vymkne: ateroskleróza, chronický zápal a nádory.

> [!JADRO]
> Podľa stavu tkaniva prevláda iný signál: **TXA₂** pri poranení, **PGE₂, LTB₄** v zápale, **lipoxíny** pri ústupe. Choroba = posun rovnováhy: **TXA₂/PGI₂** pri ateroskleróze, trvalé **LT a PG** pri chronickom zápale a v nádoroch.

Signály sa počas odpovede tkaniva menia podľa toho, čo tkanivo práve potrebuje:

| Stav | Čo prevláda | Čo robí | Čo sa stane, keď to zablokujeme |
| --- | --- | --- | --- |
| **pokoj** | PGI₂ a PGE₂ (COX-1, oblička: aj COX-2) | prietok, ochrana sliznice, doštičky v kľude | NSAID: vred, pokles GFR |
| **poranenie cievy** | **TXA₂** z doštičiek | agregácia, vazokonstrikcia | aspirín: dlhšie krvácanie |
| **rozvinutý zápal** | **PGE₂, PGI₂** (COX-2), **LTB₄**, cys-LT | teplo, začervenanie, opuch, bolesť, prílev leukocytov | NSAID, glukokortikoidy: menej príznakov |
| **ústup zápalu** | **lipoxíny**, navrhované rezolvíny | útlm neutrofilov, odpratanie buniek | predmet výskumu |

> [!KLINIKA]
> **Ateroskleróza:** v pláte býva nadmerne zastúpená COX-2 a narušená rovnováha TXA₂ a PGI₂ uľahčuje vznik trombu ([→ 11.6.1 Od LDL k penovej bunke](11_lipoproteiny_ketolatky#sub-11-6-1)). Trombus na prasknutom pláte môže cievu náhle uzavrieť; nízka dávka aspirínu zasahuje práve tu.

> [!KLINIKA]
> **Chronický zápal:** v koži pri psoriáze je výrazne zvýšený LTB₄, ktorý priťahuje neutrofily a udržiava aktivitu T-buniek. Tak sa zápal sám živí.

V **nádoroch** býva COX-2 indukovaná. Eikozanoidy tvoria nádorové bunky aj bunky ich mikroprostredia (stróma, makrofágy) a pôsobia autokrinne a parakrinne. PGE₂ z COX-2 podporuje množenie nádorových buniek a metastázovanie a tlmí protinádorovú imunitu; leukotriény sa pri karcinóme hrubého čreva spájajú s tvorbou ciev (angiogenézou).

> [!POCUT]
> **LTB₄ a ďalšie choroby.** Nadprodukcia LTB₄ sa uvádza aj pri cystickej fibróze, reumatoidnej artritíde a Crohnovej chorobe a eikozanoidy celkovo pri Alzheimerovej chorobe, ochoreniach parodontu a glomerulonefritíde. V prečítaných zdrojoch sme tieto súvislosti jednotlivo nedoložili.

## 12.12 Súhrn a rýchle rozlíšenie

Súhrn sleduje mapu z [→ 12.1](#sec-12-1): vznik dvojitej väzby, dva rady, ich úloha v membráne a v β-oxidácii, dve hlavné dráhy eikozanoidov a miesta zásahu liekov.

| Otázka | Odpoveď v jednej vete | Sekcia |
| --- | --- | --- |
| Prečo sú linolová a α-linolénová esenciálne? | Človek nevie vložiť dvojitú väzbu za C9 smerom k metylovému koncu. | 12.2.3 |
| Čo potrebuje desaturáza? | O₂, NADH, cytochróm b₅ a jeho reduktázu s FAD; v aktívnom mieste dve Fe. | 12.2.2 |
| Ktorý krok radov PUFA je najpomalší? | Δ6-desaturáza (FADS2), o ktorú rady ω-6 a ω-3 súťažia. | 12.3 |
| Ako sa spozná deficit esenciálnych MK? | Šupinatá koža a zvýšený pomer Meadovej a arachidónovej kyseliny (Holmanov index). | 12.3.4 |
| Čo treba navyše pri β-oxidácii nenasýtených MK? | Izomerázu; pri väzbe na párnom uhlíku aj reduktázu s NADPH. | 12.5 |
| Čo je riadiaci krok tvorby eikozanoidov? | Uvoľnenie arachidonátu fosfolipázou A₂. | 12.6.3 |
| Čím sa líši COX-1 od COX-2? | COX-1 je stála takmer všade; COX-2 sa indukuje zápalom a stále je len v niektorých orgánoch. | 12.7.2 |
| Čo robí TXA₂ a čo PGI₂? | TXA₂ zhlukuje doštičky a sťahuje cievy, PGI₂ robí opak. | 12.7.4 |
| Čo tvorí 5-lipoxygenáza? | LTA₄, z neho LTB₄ (chemotaxia) a cysteinylové leukotriény (bronchokonstrikcia). | 12.8 |
| Prečo aspirín pôsobí na doštičku dlho? | Nevratne acetyluje COX a doštička bez jadra nový enzým nevytvorí. | 12.10.3 |
| Prečo môže NSAID vyvolať záchvat astmy? | Ubudne PGE₂, žírne bunky sa aktivujú a pribudnú cysteinylové leukotriény. | 12.10.4 |
| Čím meriame oxidačný stres? | Izoprostánmi v moči, napríklad 8-iso-PGF₂α. | 12.9.3 |

## 12.13 Otázky na zopakovanie

```quiz
? Prečo si človek vie vyrobiť kyselinu olejovú, ale nie linolovú, hoci obe majú 18 uhlíkov?
= Olejová má jedinú väzbu v polohe Δ9, ktorú Δ9-desaturáza vloží do stearoyl-CoA. Linolová má navyše väzbu Δ12, teda za C9 smerom k metylovému koncu, a tam ľudské desaturázy nedosiahnu; tento krok vedia len rastliny. [→ 12.2.3](#sub-12-2-3)
@ fig-desaturacia
? Prečo sa pri desaturácii spotrebuje NADH, hoci sa reťazec oxiduje?
= Kyslík potrebuje štyri elektróny. Dva získa z väzieb C–H substrátu a zvyšné dva musí dodať NADH cez cytochróm-b₅-reduktázu a cytochróm b₅. Oxidujú sa teda dva substráty naraz, podobne ako pri monooxygenázach. [→ 12.2.2](#sub-12-2-2)
@ fig-desaturacia
? Strava s veľkým nadbytkom kyseliny linolovej a s málom α-linolénovej: čo sa stane s tvorbou DHA a prečo?
= Tvorba DHA klesne. Oba rady používajú tie isté enzýmy; hoci Δ6-desaturáza uprednostňuje ω-3, veľký nadbytok linolovej jej premenu α-linolénovej súťaživo brzdí a východiska ω-3 je navyše málo. [→ 12.3.3](#sub-12-3-3)
@ fig-pufa-rady
? Spoj s kapitolou 8: prečo dá oleát menej ATP než stearát a linoleát ešte menej?
= V bežnom kole vzniká väzba trans-Δ2 za tvorby FADH₂ ([→ 8.4.2](08_lipidy_mastne_kyseliny#sub-8-4-2)). V oleáte už väzba je, izomeráza ju len presunie, takže jeden FADH₂ nevznikne (118,5 oproti 120 ATP). Pri linoleáte navyše reduktáza spotrebuje NADPH (116 ATP). [→ 12.5](#sec-12-5)
@ fig-oxidacia-linoleat
? Prečo glukokortikoid zníži tvorbu prostaglandínov aj leukotriénov, ale ibuprofén len prostaglandínov?
= Glukokortikoid zasahuje nad rozvetvením: tlmí PLA₂ cez annexín A1 a potláča prepis COX-2. Ibuprofén vratne blokuje až cyklooxygenázu, takže lipoxygenázová vetva ďalej beží a arachidonátu pre ňu môže byť dokonca viac. [→ 12.10](#sec-12-10)
@ fig-arachidonat-osudy
? Prečo chráni nízka dávka aspirínu pred trombózou, hoci acetyluje cyklooxygenázu v doštičke aj v endoteli?
= Acetylácia je nevratná. Doštička bez jadra nový enzým nevytvorí a TXA₂ netvorí 7–10 dní. Endotel enzým do niekoľkých hodín obnoví a PGI₂ tvorí ďalej, takže rovnováha sa posunie proti zhlukovaniu. Prispieva aj krátky polčas lieku. [→ 12.10.3](#sub-12-10-3)
@ fig-txa-pgi-rovnovaha
? Prečo sa TXA₂ a PGI₂, ktoré vznikajú z toho istého PGH₂, v cieve správajú opačne?
= O produkte rozhoduje syntáza v bunke (doštička tromboxánsyntázu, endotel prostacyklínsyntázu) a o účinku receptor. TP zvyšuje Ca²⁺, čo vedie k agregácii a kontrakcii; IP zvyšuje cAMP, čo doštičku tlmí a cievu uvoľňuje. [→ 12.7.4](#sub-12-7-4)
@ fig-cox-draha
? Pacient s ťažkou hnačkou si berie ibuprofén a o dva dni má zvýšený kreatinín a málo moču. Aký je mechanizmus?
= Pri nízkom objeme krvi závisí prietok obličkou od PGE₂ a PGI₂, ktoré rozširujú aferentnú arteriolu proti angiotenzínu II a katecholamínom. NSAID ich tvorbu zablokuje, arteriola sa zúži a GFR klesne: hemodynamické akútne poškodenie obličiek. [→ 12.10.2](#sub-12-10-2)
? Žena s astmou a nosovými polypmi dostala po tablete aspirínu záchvat dýchavice. Prečo nepomôže ďalšie NSAID a čo by dávalo zmysel z pohľadu dráhy?
= Blok COX-1 znížil PGE₂, ktorý brzdí žírne bunky, a pribudli cysteinylové leukotriény; ďalšie NSAID by to zhoršilo. Mechanizmu zodpovedajú antagonisty receptora CysLT₁ (montelukast) alebo inhibítor 5-LOX (zileutón). [→ 12.10.4](#sub-12-10-4)
@ fig-arachidonat-osudy
? Pacient je dlhodobo na parenterálnej výžive bez tukovej emulzie, má šupinatú kožu a Holmanov index 0,3. Čo sa stalo s desaturázami?
= Chýbajú linolová a α-linolénová, a tak desaturázy a elongáza spracúvajú kyselinu olejovú na Meadovu kyselinu (20:3 ω-9). Arachidonátu ubúda, preto stúpa pomer trién : tetraén nad bežne používaný prah 0,2. Pomôže prívod esenciálnych MK. [→ 12.3.4](#sub-12-3-4)
```

## 12.14 Zdroje

**Učebnice (kontrola faktov)**

- Rodwell V. W., Bender D. A., Botham K. M., Kennelly P. J., Weil P. A.: *Harper's Illustrated Biochemistry*, 31. vyd., New York: McGraw-Hill Education, 2018. ISBN 978-1-25-983793-7. (kap. 21 a 23: nenasýtené MK, eikozanoidy)
- Smith C., Marks A. D., Lieberman M.: *Marks' Basic Medical Biochemistry: A Clinical Approach*, 2. vyd., Philadelphia: Lippincott Williams & Wilkins, 2005. (kap. 35: eikozanoidy)
- Ferrier D. R.: *Lippincott's Illustrated Reviews: Biochemistry*, 5. vyd., Philadelphia: Wolters Kluwer, 2011. ISBN 978-1-60831-412-6. (kap. 16: desaturácia, oxidácia nenasýtených MK; kap. 17: prostaglandíny a príbuzné látky)

**Názvoslovie, odporúčania a prehľady**

- IUBMB Enzyme Nomenclature: EC 1.14.19.1, 1.14.19.3, 1.14.19.44, 1.14.99.1, 1.13.11.34, 3.3.2.6, 4.4.1.20, 5.3.99.2–5, 1.1.1.141, 1.3.1.124, 5.3.3.8. [iubmb.qmul.ac.uk/enzyme](https://iubmb.qmul.ac.uk/enzyme/) (čítané 22. 11. 2026)
- The Nobel Prize in Physiology or Medicine 1970 a 1982. [nobelprize.org](https://www.nobelprize.org/prizes/medicine/1982/summary/) (čítané 22. 11. 2026)
- Patrono C.: Low-dose aspirin for the prevention of atherosclerotic cardiovascular disease. *Eur Heart J* 2024;45:2362–2376. [doi:10.1093/eurheartj/ehae324](https://doi.org/10.1093/eurheartj/ehae324)
- Mitchell J. A., Kirkby N. S.: Eicosanoids, prostacyclin and cyclooxygenase in the cardiovascular system. *Br J Pharmacol* 2019;176:1038–1050. [doi:10.1111/bph.14167](https://doi.org/10.1111/bph.14167)
- Mitchell J. A., Shala F., Pires M. E. L. a kol.: Endothelial cyclooxygenase-1 paradoxically drives local vasoconstriction and atherogenesis despite underpinning prostacyclin generation. *Sci Adv* 2021;7:eabf6054. [doi:10.1126/sciadv.abf6054](https://doi.org/10.1126/sciadv.abf6054)
- Ricciotti E., FitzGerald G. A.: Prostaglandins and inflammation. *Arterioscler Thromb Vasc Biol* 2011;31:986–1000. [doi:10.1161/ATVBAHA.110.207449](https://doi.org/10.1161/ATVBAHA.110.207449)
- Biernacki M., Skrzydlewska E.: Metabolic pathways of eicosanoids – derivatives of arachidonic acid and their significance in skin. *Cell Mol Biol Lett* 2025;30:7. [doi:10.1186/s11658-025-00685-y](https://doi.org/10.1186/s11658-025-00685-y)
- Coulson M., Mutch D. M.: Molecular Insights into the Functional Roles of Variants in the FADS Gene Cluster on Omega-3 Long-Chain Polyunsaturated Fatty Acid Synthesis. *Lifestyle Genom* 2026;19:9–22. [doi:10.1159/000549658](https://doi.org/10.1159/000549658)
- Ali A. H., Hachem M., Ahmmed M. K.: Compound-Specific Isotope Analysis as a Potential Approach for Investigation of Cerebral Accumulation of Docosahexaenoic Acid. *Mol Neurobiol* 2025;62:5816–5837. [doi:10.1007/s12035-024-04643-1](https://doi.org/10.1007/s12035-024-04643-1)
- Park H. G., Park W. J., Kothapalli K. S., Brenna J. T.: The fatty acid desaturase 2 (FADS2) gene product catalyzes Δ4 desaturation to yield n-3 docosahexaenoic acid and n-6 docosapentaenoic acid in human cells. *FASEB J* 2015;29:3911–3919. [doi:10.1096/fj.15-271783](https://doi.org/10.1096/fj.15-271783) (abstrakt)
- Loix M., Vanherle S., Turri M. a kol.: Stearoyl-CoA desaturase-1: a potential therapeutic target for neurological disorders. *Mol Neurodegener* 2024;19:85. [doi:10.1186/s13024-024-00778-w](https://doi.org/10.1186/s13024-024-00778-w)
- Wolff J., Cober M. P., Huff K. A.: Essential fatty acid deficiency in parenteral nutrition: Historical perspective and modern solutions. *Nutr Clin Pract* 2025;40:350–367. [doi:10.1002/ncp.11278](https://doi.org/10.1002/ncp.11278)
- Burns-Whitmore B., Froyen E., Heskey C. a kol.: Alpha-Linolenic and Linoleic Fatty Acids in the Vegan Diet. *Nutrients* 2019;11:2365. [doi:10.3390/nu11102365](https://doi.org/10.3390/nu11102365)
- Zou B., Zhao D., Zhou S., Kang J. X., Wang B.: Insight into the effects of Omega-3 fatty acids on gut microbiota: impact of a balanced tissue Omega-6/Omega-3 ratio. *Front Nutr* 2025;12:1575323. [doi:10.3389/fnut.2025.1575323](https://doi.org/10.3389/fnut.2025.1575323)
- Montecillo-Aguado M., Tirado-Rodriguez B., Tong Z. a kol.: Importance of the Role of ω-3 and ω-6 Polyunsaturated Fatty Acids in the Progression of Brain Cancer. *Brain Sci* 2020;10:381. [doi:10.3390/brainsci10060381](https://doi.org/10.3390/brainsci10060381)
- Nguyen L. N., Ma D., Shui G. a kol.: Mfsd2a is a transporter for the essential omega-3 fatty acid docosahexaenoic acid. *Nature* 2014;509:503–506. [doi:10.1038/nature13241](https://doi.org/10.1038/nature13241) (abstrakt)
- Hussain Y., Dar M. I., Pan X.: Circadian Influences on Brain Lipid Metabolism and Neurodegenerative Diseases. *Metabolites* 2024;14:723. [doi:10.3390/metabo14120723](https://doi.org/10.3390/metabo14120723)
- Abdelhamid A. S., Brown T. J., Brainard J. S. a kol.: Omega-3 fatty acids for the primary and secondary prevention of cardiovascular disease. *Cochrane Database Syst Rev* 2020;3:CD003177. [doi:10.1002/14651858.CD003177.pub5](https://doi.org/10.1002/14651858.CD003177.pub5) (abstrakt)
- Bhatt D. L., Steg P. G., Miller M. a kol.: Cardiovascular Risk Reduction with Icosapent Ethyl for Hypertriglyceridemia. *N Engl J Med* 2019;380:11–22. [doi:10.1056/NEJMoa1812792](https://doi.org/10.1056/NEJMoa1812792) (abstrakt)
- Nicholls S. J., Lincoff A. M., Garcia M. a kol.: Effect of High-Dose Omega-3 Fatty Acids vs Corn Oil on Major Adverse Cardiovascular Events in Patients at High Cardiovascular Risk: The STRENGTH Randomized Clinical Trial. *JAMA* 2020;324:2268–2280. [doi:10.1001/jama.2020.22258](https://doi.org/10.1001/jama.2020.22258) (abstrakt)
- Abuknesha N. R., O'Keefe J. H., Qian F. a kol.: Effects of Omega-3 Fatty Acid Treatment on Risk for Atrial Fibrillation: An Updated Meta-Analysis of 35 Trials including 114 592 Individuals. *Circ Arrhythm Electrophysiol* 2026;19:e014785. [doi:10.1161/CIRCEP.125.014785](https://doi.org/10.1161/CIRCEP.125.014785) (abstrakt)
- Sheikh M. H., Solito E.: Annexin A1: Uncovering the Many Talents of an Old Protein. *Int J Mol Sci* 2018;19:1045. [doi:10.3390/ijms19041045](https://doi.org/10.3390/ijms19041045)
- Szatkowski P., Mastalerz L.: Integrated Immune, Epithelial and Lipid Pathways in NSAID-Exacerbated Respiratory Disease. *Clin Transl Allergy* 2026;16:e70182. [doi:10.1002/clt2.70182](https://doi.org/10.1002/clt2.70182)
- Leslie C. C.: Cytosolic phospholipase A₂: physiological function and role in disease. *J Lipid Res* 2015;56:1386–1402. [doi:10.1194/jlr.R057588](https://doi.org/10.1194/jlr.R057588) (abstrakt)
- Johnson A. M., Kleczko E. K., Nemenoff R. A.: Eicosanoids in Cancer: New Roles in Immunoregulation. *Front Pharmacol* 2020;11:595498. [doi:10.3389/fphar.2020.595498](https://doi.org/10.3389/fphar.2020.595498)
- Ritorto G., Ussia S., Macrì R. a kol.: From Vascular Dysfunction to Atherothrombosis: The Pivotal Role of Eicosanoids and Their Receptors in Platelet and Endothelial Imbalance: A Scoping Review. *Int J Mol Sci* 2025;27:162. (PMC12786269)
- Bertoni C., Pini C., Mazzocchi A., Agostoni C., Brambilla P.: The Role of Alpha-Linolenic Acid and Other Polyunsaturated Fatty Acids in Mental Health: A Narrative Review. *Int J Mol Sci* 2024;25:12479. [doi:10.3390/ijms252212479](https://doi.org/10.3390/ijms252212479)
- Zailani H., Wang W. L., Satyanarayanan S. K. a kol.: Omega-3 Polyunsaturated Fatty Acids and Blood-Brain Barrier Integrity in Major Depressive Disorder. *Yale J Biol Med* 2024;97:349–363. [doi:10.59249/yzlq4631](https://doi.org/10.59249/yzlq4631)
- Liu Q., Liu Z., Wu D., Wang S.: Relationship between Polyunsaturated Fatty Acid Metabolism and Atherosclerosis. *Rev Cardiovasc Med* 2024;25:142. [doi:10.31083/j.rcm2504142](https://doi.org/10.31083/j.rcm2504142)
- Tsai M. J., Chang W. A., Chuang C. H. a kol.: Cysteinyl Leukotriene Pathway and Cancer. *Int J Mol Sci* 2021;23:120. [doi:10.3390/ijms23010120](https://doi.org/10.3390/ijms23010120)
- Sala A., Folco G., Murphy R. C.: Transcellular biosynthesis of eicosanoids. *Pharmacol Rep* 2010;62:503–510. [doi:10.1016/s1734-1140(10)70306-6](https://doi.org/10.1016/s1734-1140(10)70306-6)
- Liu T., Ai D.: Roles of Lipoxygenases in Cardiovascular Diseases. *J Cardiovasc Transl Res* 2025;18:599–610. [doi:10.1007/s12265-025-10605-2](https://doi.org/10.1007/s12265-025-10605-2)
- Chi J., Cheng J., Wang S., Li C., Chen M.: Promising Anti-Inflammatory Tools: Biomedical Efficacy of Lipoxins and Their Synthetic Pathways. *Int J Mol Sci* 2023;24:13282. [doi:10.3390/ijms241713282](https://doi.org/10.3390/ijms241713282)
- Schebb N. H., Kühn H., Kampschulte N. a kol.: Biosynthesis and analytics of specialized pro-resolving mediators: facts and faults. *J Lipid Res* 2026;67:101133. [doi:10.1016/j.jlr.2026.101133](https://doi.org/10.1016/j.jlr.2026.101133)
- Okuniewska A., Knap N., Kulpińska E. a kol.: Isoprostanes as biomarkers of oxidative stress across human diseases and skin pathologies. *Front Mol Biosci* 2026;13:1819898. [doi:10.3389/fmolb.2026.1819898](https://doi.org/10.3389/fmolb.2026.1819898)
- Kitamura S.: Effects of cigarette smoking on metabolic events in the lung. *Environ Health Perspect* 1987;72:283–296. [doi:10.1289/ehp.8772283](https://doi.org/10.1289/ehp.8772283)
- Kramarczyk K., Schmidt P., Krasna K. a kol.: The cycle of infectious fever – how it affects bacterial infections. *Front Cell Infect Microbiol* 2026;16:1866500. [doi:10.3389/fcimb.2026.1866500](https://doi.org/10.3389/fcimb.2026.1866500)
- Milani G. P., Nicolini G., Cananzi M. a kol.: Efficacy and Safety of Paracetamol and NSAIDs for Fever and Pain Management in Children with Chronic Diseases. *Children (Basel)* 2026;13:71. [doi:10.3390/children13010071](https://doi.org/10.3390/children13010071)
- Condit P. E., Harshman L. A., Soranno D. E. a kol.: Stealing nephrons – a review on how patent ductus arteriosus physiology impacts neonatal kidney health. *J Perinatol* 2026;46:337–343. [doi:10.1038/s41372-025-02477-w](https://doi.org/10.1038/s41372-025-02477-w)
- Ujiie G., Kobayashi E., Inoue M. a kol.: Enteral feeding during cyclooxygenase inhibitor treatment for patent ductus arteriosus: A systematic review. *Pediatr Int* 2026;68:e70338. [doi:10.1111/ped.70338](https://doi.org/10.1111/ped.70338) (abstrakt)

**Obrázky**

Všetky schémy a vzorce v tejto kapitole sú vlastné. Autor, licencia a použitie každej schémy sú v registri `ZDROJE-OBRAZKOV.md`.
