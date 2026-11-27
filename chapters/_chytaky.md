# Chytáky pravda / nepravda pre Flows

<!--
Karty „pravda / nepravda“ vo Flows (tools/karty.js). Jeden riadok = jedna karta:
  - P | sekcia | tvrdenie | vysvetlenie        (P = pravda, N = nepravda)
Karta príde v Učení za časťou kostry danej sekcie a v Skúšaní ako ostatné karty.

PRAVIDLÁ (CLAUDE.md §8, „Flows pre BIOCHEM – plán“; pokyn autora 26. 11. 2026):
- Nie zjavné zámeny, ale tvrdenia, pri ktorých treba premýšľať: Km × Vmax, alostericky × produktom × cez gény,
  priamo × nepriamo, pečeň × sval, správny záver so zlým dôvodom („preto“, „lebo“).
- Každé tvrdenie aj vysvetlenie musí stáť na texte uvedenej sekcie (fakty sú doložené v pracovne/NN_fakty.md).
  Nový fakt sem nepatrí – najprv do kapitoly postupom §4.0.
- Nič, čo sa dá čítať dvoma spôsobmi. Príklad, ktorý sem NEpatrí: „Koncentrácia glukóza-6-fosfátu nemá vplyv na rýchlosť
  glukokinázy“ – priamo ju nebrzdí, ale v hepatocyte pôsobí nepriamo cez regulačný proteín glukokinázy (v knihe nie je).
- Vysvetlenie povie, PREČO je to pravda alebo kde je chyták.
- Kontrola: node tools/karty.js (sekcia musí existovať, riadok musí mať štyri polia).
-->

- P | 2.4.1 | Glukokináza má väčšiu V<sub>max</sub> ako hexokináza. | Glukokináza má vysoké K<sub>m</sub> (≈ 10 mmol/l) *a zároveň* veľkú V<sub>max</sub>: pri nízkej glykémii pracuje pomaly, po jedle veľa. Chyták je v tom, že „väčšie K<sub>m</sub>“ sa ľahko prečíta ako „slabší enzým“.
- N | 4.6.1 | Pečeň nalačno glukózu takmer nefosforyluje, lebo glukokinázu brzdí jej produkt glukóza-6-fosfát. | Záver sedí, dôvod nie. Glukokinázu produkt nebrzdí – to robí hexokináza. Nalačno je glukokináza pomalá pre vysoké K<sub>m</sub>; pri nízkej glykémii glukózu fosforyluje hexokináza tkanív a mozog má prednosť.
- N | 4.2.2 | Fosfoglycerátkináza tvorí ATP substrátovou fosforyláciou, preto patrí medzi nevratné kroky glykolýzy. | Prvá polovica vety platí, „preto“ nie. Krok 7 je vratný; nevratné sú kroky 1, 3 a 10 (hexokináza, fosfofruktokináza-1, pyruvátkináza). Tvorba ATP sama krok nevratným nerobí.
- N | 3.8.1 | Glukagón cez proteínkinázu A fosforyluje glykogénfosforylázu aj glykogénsyntázu, a preto obe zrýchli. | Fosforylujú sa obe (fosforylázu cez fosforylázakinázu), ale fosfát má opačný účinok: fosforylázu zapína (forma *b* → *a*), syntázu vypína. Jeden signál tak naraz otvorí rozklad a zavrie syntézu.
- N | 3.7 | Pri hladovaní sval rozloží svoj glykogén na glukózu a vydá ju do krvi. | Glukóza-6-fosfatázu má len pečeň (a oblička). Sval glukóza-6-fosfát z glykogénu spotrebuje sám – na glykémiu jeho glykogén priamo nepracuje.
- P | 6.5 | Izocitrátdehydrogenázu zapína ADP aj Ca²⁺. | ADP hlási, že sa míňa ATP; Ca²⁺ sprevádza svalovú kontrakciu. ATP a NADH ju naopak brzdia – koleso sa točí len tak rýchlo, ako bunka míňa ATP.
- N | 7.4 | Komplex II pumpuje menej protónov ako komplex I, preto sukcinát dá menej ATP ako NADH. | Komplex II (sukcinátdehydrogenáza) nepumpuje vôbec. Elektróny zo sukcinátu vstupujú až na koenzým Q a prvú pumpu obídu: 6 protónov namiesto 10, teda asi 1,5 ATP namiesto 2,5.
- P | 8.6 | Malonyl-CoA, ktorý vzniká pri syntéze mastných kyselín, zároveň bráni ich β-oxidácii. | Malonyl-CoA je produkt riadiaceho kroku syntézy (acetyl-CoA-karboxyláza) a zároveň brzdí CPT I. Čerstvo postavený palmitát sa tak hneď nespáli – vstup do mitochondrie je zatvorený.
