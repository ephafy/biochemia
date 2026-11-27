/* BIOCHEM — GENEROVANÉ nástrojom tools/build.js zo šablóny tools/service-worker.template.js.
   Neupravuj ručne. Zoznam súborov a ich odtlačky sa pri každom builde prepočítajú.
   Registruje ho a sťahovanie riadi assets/js/pwa.js.

   Ako to funguje (23. 11. 2026):
   - Každá kniha má VLASTNÉ úložisko. Knihy bežia na jednej doméne, takže úložiská vidia navzájom:
     nikdy sa nesmie zmazať úložisko, ktoré nepatrí tejto knihe.
   - Súbor je uložený pod svojím odtlačkom. Pri novej verzii sa sťahuje len to, čo sa naozaj zmenilo.
   - Inštalácia stiahne text a kód; obrázky dotiahne stránka po dávkach, s obnovením po výpadku.
   - Staré verzie sa zmažú až vtedy, keď je nová verzia v zariadení celá. */
"use strict";
const BOOK = "biochem";
const VERSION = "1795791920740";
const FILES = {"assets/fonts/OFL.txt":["c21d7293d87b6d7a",4491],"assets/fonts/SourceSerif4Variable-Italic.ttf.woff2":["9d28b5749a1ad096",346688],"assets/fonts/SourceSerif4Variable-Roman.ttf.woff2":["940a76eda1388de3",429100],"assets/fonts/fonts.css":["6298c2e02fbf4fac",686],"assets/glossary/01-struktury-reakcie-meranie.js":["e30c5e2c32aef535",32885],"assets/glossary/02-metabolizmus-a-regulacia.js":["ca662fe0afbf367b",22663],"assets/glossary/03-travenie-sacharidov-a-glykogen.js":["8c00391599ade098",21375],"assets/glossary/04-glykolyza-a-glukoneogeneza.js":["1eef92ecbaae99fd",19020],"assets/glossary/05-pentozy-fruktoza-galaktoza.js":["ddd5648ceeac14af",15104],"assets/glossary/06-acetyl-coa-a-citratovy-cyklus.js":["8974b18c02e09763",11630],"assets/glossary/07-biologicke-oxidacie-a-atp.js":["d32b4ca35b267aec",14022],"assets/glossary/08-lipidy-a-mastne-kyseliny.js":["7d42afd8218a2c04",23555],"assets/glossary/09-tag-fosfolipidy-glykolipidy.js":["2eb66936c64c71ab",27335],"assets/glossary/10-cholesterol-zlcove-kyseliny.js":["3571920b0c4f7b4f",27127],"assets/glossary/11-struktury-reakcie-meranie-doplnok.js":["ac6c6ec3bac6050b",22379],"assets/glossary/12-metabolizmus-a-regulacia-doplnok.js":["4b0803c331c1c3a8",11717],"assets/glossary/13-travenie-sacharidov-a-glykogen-doplnok.js":["5f0aea00076697a4",12668],"assets/glossary/14-glykolyza-a-glukoneogeneza-doplnok.js":["bb70f5f8613dd78a",10859],"assets/glossary/15-pentozy-fruktoza-galaktoza-doplnok.js":["0d76a27109d59488",13199],"assets/glossary/16-acetyl-coa-a-citratovy-cyklus-doplnok.js":["b759884aeac7e275",8552],"assets/glossary/17-biologicke-oxidacie-a-atp-doplnok.js":["d927a8140f9f6883",10088],"assets/glossary/18-lipidy-a-mastne-kyseliny-doplnok.js":["b4dccbfa83ce4f92",17331],"assets/glossary/19-prierezove-pojmy-doplnok.js":["7512cb4d40930b40",8661],"assets/glossary/20-vzorce-zluceniny.js":["f9032936383534dc",4305],"assets/glossary/21-revizia-1106.js":["f3838461d0fb2641",1333],"assets/glossary/22-lipoproteiny-ketolatky.js":["4b6360b96fc5ba65",18827],"assets/glossary/23-nenasytene-mk-eikozanoidy.js":["d676450c47534303",19592],"assets/glossary/96-obrazky.js":["6febdccdb02ac71e",16248],"assets/glossary/97-vzorce.js":["2360eb5e1cc298ab",511197],"assets/glossary/98-kde.js":["cc18333101dc7162",51590],"assets/glossary/README.md":["d560cda74473bf31",7575],"assets/images/foam-cell-cholesterolosis.jpg":["5e75908e2e158117",145805],"assets/img/icon-180.png":["1ec836a1f21cbf24",4578],"assets/img/icon-192.png":["c5c9e189bdcf76bc",4832],"assets/img/icon-32.png":["c44af2ca17e1594b",847],"assets/img/icon-512.png":["16ad154e1ce3a685",13341],"assets/img/icon-maskable-512.png":["c7eafee37d992e2d",9504],"assets/img/icon-maskable.svg":["6a83ece58f3fdcbd",410],"assets/img/icon.svg":["eceac9250a1140c3",337],"assets/js/ai-chat.js":["4c7ab474561ef12e",72757],"assets/js/glossary.js":["88d3133fbabd9297",96101],"assets/js/html2canvas.min.js":["56ffd2ee09065e40",211389],"assets/js/karty-LICENSE.txt":["2ab7e0263ef722b9",1642],"assets/js/karty-app.js":["55a6a64d42157902",104577],"assets/js/karty-art.js":["24281b54cbfa825f",20537],"assets/js/karty-flow.js":["003b9578531aa6c9",39430],"assets/js/karty-fsrs.js":["7948eb2bbb4d2a90",7032],"assets/js/karty-sm2.js":["79bcc9b085aa7b2b",5927],"assets/js/peek.js":["5b3d2282e6a75c0f",34545],"assets/js/pf-match.js":["f3be2e9e161703fe",17498],"assets/js/pwa.js":["86c537ad3a53de47",13060],"assets/js/schema.js":["e45cf6f556fdb12d",6120],"assets/js/site.js":["9e31f68a04b16e9f",75951],"assets/js/toc-collapse.js":["8351d6def6629744",950],"assets/js/view-early.js":["77b9d148518284b2",7867],"assets/js/view-toggle.js":["1824eb385c7329a7",8195],"assets/karty/karty-data.js":["6eee517c16538b71",1825317],"assets/search-index.js":["a6699f2461cece39",843045],"assets/styles/ai-chat.css":["3a013b5934aae652",18751],"assets/styles/glossary.css":["ba9544040ecea0a6",32301],"assets/styles/karty-flow.css":["b4e11cd939e2b7cf",8376],"assets/styles/karty.css":["1db5c7d285f348f0",33653],"assets/styles/palette.css":["17e05954b9bc7b71",1809],"assets/styles/site.css":["17a4a1e7dd97d338",24896],"assets/styles/view-toggle.css":["7d4691bce47263f8",2265],"chapters/01_zaklady_biomolekuly.html":["d59b856505bf817f",194657],"chapters/02_uvod_regulacia_metabolizmu.html":["b0e5582dbbdc582b",166829],"chapters/03_sacharidy_glykogen.html":["471e5dfa7ccac1a1",202483],"chapters/04_metabolizmus_glukozy.html":["a08eda2336f5ca97",238777],"chapters/05_pentozy_fruktoza_galaktoza.html":["4ab4688af4f6c265",305922],"chapters/06_acetyl_coa_citratovy_cyklus.html":["dc97ab294cf4f9f6",237496],"chapters/07_biologicke_oxidacie.html":["a932caaa0fe3eeab",235986],"chapters/08_lipidy_mastne_kyseliny.html":["d2712939a0cf5966",268927],"chapters/09_tag_fosfolipidy_glykolipidy.html":["08c02edc01e54333",316375],"chapters/10_cholesterol_zlcove_kyseliny.html":["78cf4aa764e43752",276228],"chapters/11_lipoproteiny_ketolatky.html":["830cc5f217229896",240122],"chapters/12_nenasytene_mk_eikozanoidy.html":["175d5977d1dfec3a",294256],"chapters/fig/_vzor-schema.svg":["8b9d399768c224f0",11770],"chapters/fig/fig-acc.svg":["23dd3f1bd1da246a",11747],"chapters/fig/fig-acetyl-coa-mapa.svg":["d29d3f06aa3ba001",12388],"chapters/fig/fig-alanin-naboj.svg":["a7ad00503d831064",10947],"chapters/fig/fig-alp-pnpp.svg":["54f603cde3628608",10644],"chapters/fig/fig-arachidonat-osudy.svg":["14ab63e97fcbd3ea",12470],"chapters/fig/fig-ateroskleroza.svg":["a22958fcdb17dcd6",13463],"chapters/fig/fig-atp-vzorec.svg":["19f836ecb3fd97aa",12511],"chapters/fig/fig-beta-oxidacia.svg":["0b1a0f0a70ad0544",11658],"chapters/fig/fig-bpg-skrat.svg":["0476292b81c4f27c",10850],"chapters/fig/fig-cesta-sacharidov.svg":["669486b9743c65e2",12161],"chapters/fig/fig-cholesterol-mapa.svg":["73c1e82a2f0d8b52",14638],"chapters/fig/fig-cholesterol-stanovenie.svg":["0dc556e6b8b9a3ed",11019],"chapters/fig/fig-citrat-clnok.svg":["00433c8602d22026",12447],"chapters/fig/fig-citratovy-cyklus.svg":["a5621baed58fa0d4",16363],"chapters/fig/fig-clnky.svg":["43e0db0cbc005739",12924],"chapters/fig/fig-coriho-cyklus.svg":["0e829d24f4f1298a",11954],"chapters/fig/fig-cox-draha.svg":["11ae80d26192a2df",11872],"chapters/fig/fig-cyklus-krizovatka.svg":["d97b04595202b899",13675],"chapters/fig/fig-desaturacia.svg":["1813d0a49b751bd0",11006],"chapters/fig/fig-disacharidy.svg":["cb8d6209b90f36ee",10775],"chapters/fig/fig-dychaci-retazec.svg":["ca6e35140e4d8ea7",22578],"chapters/fig/fig-energia-mapa.svg":["be03c04f047cdb74",12230],"chapters/fig/fig-enterocyt-lipidy.svg":["cd250e78fbdd8008",11999],"chapters/fig/fig-enterocyt.svg":["9b02153b6e7bb379",12118],"chapters/fig/fig-enterohepatalny-obeh.svg":["5537fe59bc57a2ba",12885],"chapters/fig/fig-ester-cholesterolu.svg":["5b47f496e99e7975",10746],"chapters/fig/fig-fosfolipazy.svg":["90eed8b7bd4ca51f",12566],"chapters/fig/fig-fosfolipidy-cdp-dag.svg":["e8c39081ae18948b",11565],"chapters/fig/fig-fosfolipidy-hlava.svg":["c7e1c760ad1c26f7",12145],"chapters/fig/fig-fruktoza-26.svg":["b96df3a8207af2cd",11628],"chapters/fig/fig-fruktoza-vstup.svg":["6a9c6bf8e6e120bc",15644],"chapters/fig/fig-galaktoza-leloir.svg":["d191b30b65df7f10",15295],"chapters/fig/fig-glukoza-dva-smery.svg":["ea791410c12efd8d",13061],"chapters/fig/fig-glukoza-formy.svg":["8cf763ed40aa5175",10749],"chapters/fig/fig-glukuronidacia.svg":["73213cb6df906491",11966],"chapters/fig/fig-glykogen-drahy.svg":["7a28f0cfebc680da",12018],"chapters/fig/fig-glykogen-stavba.svg":["c28e80490d5cee9f",16417],"chapters/fig/fig-glykolyza-investicia.svg":["a21ee782dad59cde",11963],"chapters/fig/fig-glykolyza-vynos.svg":["2060f61074fe3e6a",11652],"chapters/fig/fig-glykozidova-vazba.svg":["ee35eeee9336389a",10528],"chapters/fig/fig-hdl-reverzny.svg":["6a9aa3fc135d4488",13435],"chapters/fig/fig-hexozy-mapa.svg":["200b7ac1b6763acc",15086],"chapters/fig/fig-hmg-mevalonat.svg":["5d8bed161cc2a5fb",11281],"chapters/fig/fig-hmgr-regulacia.svg":["49d9c0f881cecb86",12440],"chapters/fig/fig-hormonalna-slucka.svg":["2bf59188a7b38029",12012],"chapters/fig/fig-hydrogenuhlicitan.svg":["19b138dd8a3c124a",11707],"chapters/fig/fig-izopreny-skvalen.svg":["e87a2b3531f4849c",11790],"chapters/fig/fig-kalibracna-krivka.svg":["661d89e2b068a32d",11888],"chapters/fig/fig-karnitin-clnok.svg":["b42690bc236a88c5",11946],"chapters/fig/fig-ketogeneza-regulacia.svg":["9be46356f716b9e4",14210],"chapters/fig/fig-ketogeneza.svg":["073c48c5784797be",11683],"chapters/fig/fig-ketolyza.svg":["e8daacdf2bec5285",12215],"chapters/fig/fig-kinetika.svg":["b81c53ed2405a4f7",20262],"chapters/fig/fig-koenzym-a.svg":["5bc23a0373aaa395",12154],"chapters/fig/fig-kreatinkinaza.svg":["74b0e38684d6a08b",11275],"chapters/fig/fig-lipaza-titracia.svg":["1d141e67283f84d1",10997],"chapters/fig/fig-lipidy-mapa.svg":["848818c62a3e03e9",12916],"chapters/fig/fig-lipo-mapa.svg":["8ee788235fbdad22",14997],"chapters/fig/fig-lipolyza.svg":["e11243c9f43993c1",13425],"chapters/fig/fig-lipoproteinova-castica.svg":["ad7ab6caea0585fd",16430],"chapters/fig/fig-lipoxiny-bunky.svg":["245c8e31612d6a0e",13384],"chapters/fig/fig-lox-draha.svg":["acefbaec75bc8bd5",12232],"chapters/fig/fig-malonyl-vyhybka.svg":["cb28e20716881532",12427],"chapters/fig/fig-mapa-metabolizmu.svg":["df9770a7d99a7f73",12870],"chapters/fig/fig-mcad-blok.svg":["6fbdab7f7df5c554",11929],"chapters/fig/fig-metylenova-modra.svg":["914ab8837a0fc49b",11898],"chapters/fig/fig-mk-miesta-utoku.svg":["2513dd655936f487",12328],"chapters/fig/fig-nadph-glutation.svg":["a03e92a734efd2f7",13406],"chapters/fig/fig-nenasytene-mapa.svg":["22379fe6465657e3",15114],"chapters/fig/fig-obchadzka-pyruvat.svg":["33b1be483c2ed1ae",11942],"chapters/fig/fig-onkometabolity.svg":["1528df31087e44d5",12386],"chapters/fig/fig-oxidacia-linoleat.svg":["96bb26145716e694",11333],"chapters/fig/fig-pdh-komplex.svg":["efa555723e7535c3",14338],"chapters/fig/fig-pdh-regulacia.svg":["75bac288b1812564",11182],"chapters/fig/fig-ph-teplota.svg":["91476ace4ebf35a9",12139],"chapters/fig/fig-polyolova-draha.svg":["86b076a293d1cfe2",11159],"chapters/fig/fig-ppp-oxidacna.svg":["4d7390bc54b06cb2",13802],"chapters/fig/fig-ppp-preskupenie.svg":["488158edac507d80",16444],"chapters/fig/fig-prenasace-vodika.svg":["fd1a23bac56caae3",12975],"chapters/fig/fig-propionyl.svg":["fc392972a0f987d8",11288],"chapters/fig/fig-prostanoidy-stavba.svg":["9dcb0500f2c4bb49",10737],"chapters/fig/fig-pufa-rady.svg":["7f59a65b3fc524ab",13423],"chapters/fig/fig-pyruvat-osudy.svg":["91c930b63301bb7d",11775],"chapters/fig/fig-regulacia-glykogenu.svg":["1a65153e4435b34a",13612],"chapters/fig/fig-sfingolipidozy.svg":["0ba0946bffd0b1e9",13801],"chapters/fig/fig-sfingolipidy-synteza.svg":["162c52cba515f373",12821],"chapters/fig/fig-skvalen-cholesterol.svg":["920c1d11ef73f217",12906],"chapters/fig/fig-synteza-mk.svg":["aa422853964f1e3a",11844],"chapters/fig/fig-synteza-tag.svg":["87f70f77b7bf4287",13077],"chapters/fig/fig-tag-cesta.svg":["7e7b4df7c0bb2c3d",14371],"chapters/fig/fig-tag-fl-mapa.svg":["f9dfb56c42136412",12895],"chapters/fig/fig-tag-stanovenie.svg":["03014ad276b85b89",11380],"chapters/fig/fig-travenie-tag.svg":["df7f45d3154d5ffd",11444],"chapters/fig/fig-triedy-enzymov.svg":["ea5f06886b8ae895",10979],"chapters/fig/fig-txa-pgi-rovnovaha.svg":["dcc70eae22fc831f",12805],"chapters/fig/fig-udp-glukuronat.svg":["9a1d6b82a1f0b472",12849],"chapters/fig/fig-zlcove-kyseliny.svg":["3b5dbce15d680d8e",12343],"chapters/fig/r/_vzor-schema.svg":["6322fad4026a0d9f",17439],"chapters/fig/r/fig-acc.svg":["1380cf72096e10c8",16855],"chapters/fig/r/fig-acetyl-coa-mapa.svg":["a8ad1c0c8bdc6d9b",16882],"chapters/fig/r/fig-alanin-naboj.svg":["cf2dbc19de379a0b",13452],"chapters/fig/r/fig-alp-pnpp.svg":["9c3bc9cd0881bda0",13928],"chapters/fig/r/fig-arachidonat-osudy.svg":["648bb04fa5b0921e",22402],"chapters/fig/r/fig-atp-vzorec.svg":["a92b1a2c44a85ecd",16673],"chapters/fig/r/fig-beta-oxidacia.svg":["9a3b05b309086583",17394],"chapters/fig/r/fig-bpg-skrat.svg":["0e6f2736a696c5b9",15083],"chapters/fig/r/fig-cesta-sacharidov.svg":["37148016abb188b9",15865],"chapters/fig/r/fig-cholesterol-stanovenie.svg":["42a566f53c6b74d3",19722],"chapters/fig/r/fig-citrat-clnok.svg":["4d662ef10eef537e",20673],"chapters/fig/r/fig-citratovy-cyklus.svg":["ba7ec5b6bb3f6408",39843],"chapters/fig/r/fig-clnky.svg":["a5dafc0e8390d73c",23416],"chapters/fig/r/fig-coriho-cyklus.svg":["8b590fdb2c92d0b3",17087],"chapters/fig/r/fig-cox-draha.svg":["a2d466ea20abe07a",30714],"chapters/fig/r/fig-cyklus-krizovatka.svg":["494b50172e3d15f8",22488],"chapters/fig/r/fig-desaturacia.svg":["ed984f987e7fe093",15388],"chapters/fig/r/fig-disacharidy.svg":["06d446f746a73c88",19434],"chapters/fig/r/fig-dychaci-retazec.svg":["577350e52c5a0483",30876],"chapters/fig/r/fig-energia-mapa.svg":["2697900bc74f147c",16687],"chapters/fig/r/fig-enterocyt-lipidy.svg":["6b1b35b0b7dca543",13390],"chapters/fig/r/fig-enterocyt.svg":["ada22aa6123e7472",13899],"chapters/fig/r/fig-enterohepatalny-obeh.svg":["e7d2a079cdf70033",19740],"chapters/fig/r/fig-ester-cholesterolu.svg":["a40951ab416b58c1",17257],"chapters/fig/r/fig-fosfolipazy.svg":["c7b39987a7e3cc29",21458],"chapters/fig/r/fig-fosfolipidy-cdp-dag.svg":["e69951d570a72342",26078],"chapters/fig/r/fig-fosfolipidy-hlava.svg":["59214dddd1a07127",26548],"chapters/fig/r/fig-fruktoza-26.svg":["18cd066621151c7f",18537],"chapters/fig/r/fig-fruktoza-vstup.svg":["bc345f226c7fed19",28918],"chapters/fig/r/fig-galaktoza-leloir.svg":["e10871387df2ba57",34855],"chapters/fig/r/fig-glukoza-dva-smery.svg":["128ecb88c4605e4c",16338],"chapters/fig/r/fig-glukoza-formy.svg":["5883220d55e320d3",14394],"chapters/fig/r/fig-glukuronidacia.svg":["ddc7d75669b2a965",19042],"chapters/fig/r/fig-glykogen-drahy.svg":["72745f8874f6051d",21316],"chapters/fig/r/fig-glykolyza-investicia.svg":["74e80f15a9ea7a65",20368],"chapters/fig/r/fig-glykolyza-vynos.svg":["55211a9441be9209",20015],"chapters/fig/r/fig-glykozidova-vazba.svg":["3c93255d05e35331",15180],"chapters/fig/r/fig-hexozy-mapa.svg":["9f5ca85a86723821",23469],"chapters/fig/r/fig-hmg-mevalonat.svg":["e700b2c6244dd588",18338],"chapters/fig/r/fig-hmgr-regulacia.svg":["7cf05f290bdf4f98",16102],"chapters/fig/r/fig-hormonalna-slucka.svg":["db082b7175a59f7d",15995],"chapters/fig/r/fig-hydrogenuhlicitan.svg":["d317ceb036835a45",14506],"chapters/fig/r/fig-izopreny-skvalen.svg":["669520bb42164f67",24341],"chapters/fig/r/fig-karnitin-clnok.svg":["96c01a2a83eb45a8",18810],"chapters/fig/r/fig-ketogeneza.svg":["cf02242bd6566408",19773],"chapters/fig/r/fig-ketolyza.svg":["f98a14cb6eb62eab",20528],"chapters/fig/r/fig-koenzym-a.svg":["a0b7c63c5bf631cb",16932],"chapters/fig/r/fig-kreatinkinaza.svg":["f319e7a50f29b4b5",17894],"chapters/fig/r/fig-lipaza-titracia.svg":["81a4757d784dd417",11874],"chapters/fig/r/fig-lipidy-mapa.svg":["1f0e456c9c79b978",16087],"chapters/fig/r/fig-lipolyza.svg":["03b1c7b9e121c544",22064],"chapters/fig/r/fig-lox-draha.svg":["8a870407724c0b5c",28847],"chapters/fig/r/fig-malonyl-vyhybka.svg":["1cf909e9db598728",15888],"chapters/fig/r/fig-mapa-metabolizmu.svg":["09e53251d228357e",18072],"chapters/fig/r/fig-mcad-blok.svg":["89b47eca00f49411",13905],"chapters/fig/r/fig-metylenova-modra.svg":["81fa4b5c2ebc5b01",18035],"chapters/fig/r/fig-mk-miesta-utoku.svg":["8a576f19074b55b6",16775],"chapters/fig/r/fig-nadph-glutation.svg":["b780ce337574971d",19841],"chapters/fig/r/fig-obchadzka-pyruvat.svg":["bf9312e8a31b25be",18824],"chapters/fig/r/fig-onkometabolity.svg":["35d5f484c1fc52ae",21719],"chapters/fig/r/fig-oxidacia-linoleat.svg":["2ace8a93d67760d5",19019],"chapters/fig/r/fig-pdh-komplex.svg":["7ca2e6558b7cbafd",26910],"chapters/fig/r/fig-pdh-regulacia.svg":["4e25338305290541",14190],"chapters/fig/r/fig-polyolova-draha.svg":["ab1534da56063296",16001],"chapters/fig/r/fig-ppp-oxidacna.svg":["bf1078844f92d2ee",29216],"chapters/fig/r/fig-ppp-preskupenie.svg":["7d8a170af2f07259",26038],"chapters/fig/r/fig-prenasace-vodika.svg":["b070906c47dc94ce",27355],"chapters/fig/r/fig-propionyl.svg":["e72868b0defa633e",15426],"chapters/fig/r/fig-prostanoidy-stavba.svg":["e2a00985ef4da0fd",16412],"chapters/fig/r/fig-pufa-rady.svg":["67855e53fe4be875",27179],"chapters/fig/r/fig-pyruvat-osudy.svg":["c4105c382989b63b",18402],"chapters/fig/r/fig-regulacia-glykogenu.svg":["11ae9ac5cef4b4e7",15598],"chapters/fig/r/fig-sfingolipidozy.svg":["9e3f42ff944d46f6",17881],"chapters/fig/r/fig-sfingolipidy-synteza.svg":["be14e670a358ecdb",32484],"chapters/fig/r/fig-skvalen-cholesterol.svg":["7209d48b5acb2eba",29774],"chapters/fig/r/fig-synteza-mk.svg":["157be62bf29062bc",19595],"chapters/fig/r/fig-synteza-tag.svg":["a93f8d7ab2b44e8a",27050],"chapters/fig/r/fig-tag-fl-mapa.svg":["c175fc047e7833ca",23099],"chapters/fig/r/fig-tag-stanovenie.svg":["e1f9e251794f37a1",17274],"chapters/fig/r/fig-travenie-tag.svg":["a27691e68f0226ad",15588],"chapters/fig/r/fig-triedy-enzymov.svg":["d971d48d4954a60d",18596],"chapters/fig/r/fig-udp-glukuronat.svg":["f7883ce420770cc3",21511],"chapters/fig/r/fig-zlcove-kyseliny.svg":["73a25a0448bd6800",30074],"index.html":["2e81b36e18e24255",41219],"karty.html":["55514838467088dd",4341],"manifest.json":["1711838b043991aa",699],"anki/glosar.txt":["",532730],"anki/otazky.txt":["",82742]};

const CACHE = BOOK + "-offline-v2";
const LEGACY = new RegExp("^" + BOOK + "-\\d+$");   // úložiská staršej verzie tejto knihy
const SCOPE = new URL("./", self.location.href).href;
const SCOPE_PATH = new URL(SCOPE).pathname;
const URLS = Object.keys(FILES);
const TEXT = /\.(html|css|js|svg|json|txt|md)$/i;
const TYPES = { html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "text/javascript; charset=utf-8",
  svg: "image/svg+xml", json: "application/json", txt: "text/plain; charset=utf-8", md: "text/plain; charset=utf-8",
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", woff2: "font/woff2" };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const hashOf = (u) => FILES[u][0];
const keyOf = (u) => new URL(u, SCOPE).href + "?v=" + (hashOf(u) || "x" + VERSION);
const typeOf = (u) => TYPES[u.slice(u.lastIndexOf(".") + 1).toLowerCase()] || "application/octet-stream";

/* Odtlačok: v textových súboroch bez znaku CR, lebo git na Windows mení konce riadkov
   a na server ide iná podoba než na disku (rovnaký výpočet je v tools/build.js). */
async function digest(u, buf) {
  let bytes = new Uint8Array(buf);
  if (TEXT.test(u)) {
    const out = new Uint8Array(bytes.length);
    let n = 0;
    for (let i = 0; i < bytes.length; i++) if (bytes[i] !== 13) out[n++] = bytes[i];
    bytes = out.subarray(0, n);
  }
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  let s = "";
  for (let i = 0; i < 8; i++) s += h[i].toString(16).padStart(2, "0");
  return s;
}
const valid = async (u, buf) => {
  const want = hashOf(u);
  if (!want || !(self.crypto && crypto.subtle)) return true;
  return (await digest(u, buf)) === want;
};
const store = (cache, u, buf) => cache.put(keyOf(u), new Response(buf, { status: 200, headers: { "content-type": typeOf(u) } }));

let quotaFull = false;
const running = new Map();   // ten istý súbor sa nesťahuje dvakrát naraz (viac otvorených okien)

async function fromLegacy(cache, u) {
  if (!hashOf(u)) return false;
  for (const name of await caches.keys()) {
    if (!LEGACY.test(name)) continue;
    const old = await (await caches.open(name)).match(new URL(u, SCOPE).href, { ignoreSearch: true, ignoreVary: true });
    if (!old) continue;
    const buf = await old.arrayBuffer();
    if (await valid(u, buf)) { await store(cache, u, buf); return true; }
  }
  return false;
}

async function fetchFile(cache, u) {
  if (await fromLegacy(cache, u).catch(() => false)) return true;
  for (let i = 0; i < 3; i++) {
    try {
      const resp = await fetch(new URL(u, SCOPE).href, { cache: i ? "reload" : "no-cache", credentials: "same-origin" });
      if (!resp.ok) throw new Error(String(resp.status));
      const buf = await resp.arrayBuffer();
      if (!(await valid(u, buf))) throw new Error("iný obsah, než čaká táto verzia");
      await store(cache, u, buf);
      return true;
    } catch (e) {
      if (e && e.name === "QuotaExceededError") { quotaFull = true; return false; }
      if (i < 2) await sleep(400 * Math.pow(3, i));
    }
  }
  return false;
}
function ensure(cache, u) {
  if (running.has(u)) return running.get(u);
  const p = fetchFile(cache, u).finally(() => running.delete(u));
  running.set(u, p);
  return p;
}
async function downloadAll(list, workers) {
  const cache = await caches.open(CACHE);
  const queue = list.slice();
  const failed = [];
  const work = async () => {
    for (let u = queue.shift(); u && !quotaFull; u = queue.shift()) if (!(await ensure(cache, u))) failed.push(u);
  };
  await Promise.all(Array.from({ length: workers }, work));
  return failed;
}
async function missingFiles() {
  const cache = await caches.open(CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  return URLS.filter((u) => !have.has(keyOf(u)));
}
/* len úložisko tejto knihy; cudzie knihy na tej istej doméne sa nikdy nedotýkajú */
async function cleanup() {
  const cache = await caches.open(CACHE);
  const keep = new Set(URLS.map(keyOf));
  await Promise.all((await cache.keys()).filter((r) => !keep.has(r.url)).map((r) => cache.delete(r)));
  const names = await caches.keys();
  await Promise.all(names.filter((n) => LEGACY.test(n)).map((n) => caches.delete(n)));
}
async function status(extra) {
  const missing = await missingFiles();
  const gone = new Set(missing);
  let bytes = 0, totalBytes = 0;
  URLS.forEach((u) => { totalBytes += FILES[u][1]; if (!gone.has(u)) bytes += FILES[u][1]; });
  return Object.assign({ version: +VERSION, total: URLS.length, done: URLS.length - missing.length, bytes, totalBytes,
    complete: !missing.length, quota: quotaFull }, extra || {});
}
async function syncStep(max) {
  quotaFull = false;
  const missing = await missingFiles();
  const failed = missing.length ? await downloadAll(missing.slice(0, max), 5) : [];
  const s = await status({ failed: failed.length });
  if (s.complete) await cleanup();
  return s;
}
/* oprava poškodenej kópie: prečíta uložené súbory a zlý zmaže (stiahne ho ďalší krok) */
async function checkStep(from, n) {
  const cache = await caches.open(CACHE);
  let bad = 0;
  for (const u of URLS.slice(from, from + n)) {
    const hit = await cache.match(keyOf(u));
    if (hit && !(await valid(u, await hit.arrayBuffer()))) { await cache.delete(keyOf(u)); bad++; }
  }
  return { next: from + n, total: URLS.length, bad };
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const failed = await downloadAll(URLS.filter((u) => !u.startsWith("assets/images/")), 6);
    if (failed.length) throw new Error("nestiahnuté súbory: " + failed.length);   // ostáva doterajšia verzia
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", (event) => { event.waitUntil(self.clients.claim()); });

function offlinePage() {
  return new Response('<!doctype html><html lang="sk"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Bez pripojenia</title><body style="font:17px/1.5 Georgia,serif;max-width:32em;margin:15vh auto;padding:0 20px">' +
    "<h1 style=\"font-size:24px\">Tento súbor nie je v offline verzii</h1><p>Otvorí sa po pripojení na internet.</p>" +
    '<p><a href="' + SCOPE + 'index.html">Späť na obsah knihy</a></p>',
    { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });
}
async function serve(u, req, event) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(keyOf(u), { ignoreVary: true });
  if (hit) return hit;
  try {
    const resp = await fetch(new URL(u, SCOPE).href, { credentials: "same-origin" });
    if (!resp.ok) throw new Error(String(resp.status));
    const buf = await resp.arrayBuffer();
    if (await valid(u, buf)) event.waitUntil(store(cache, u, buf.slice(0)).catch(() => {}));
    return new Response(buf, { status: 200, headers: { "content-type": typeOf(u) } });
  } catch (e) {
    const older = await cache.match(new URL(u, SCOPE).href, { ignoreSearch: true, ignoreVary: true });
    if (older) return older;
    for (const name of await caches.keys()) {
      if (!LEGACY.test(name)) continue;
      const legacy = await (await caches.open(name)).match(new URL(u, SCOPE).href, { ignoreSearch: true, ignoreVary: true });
      if (legacy) return legacy;
    }
    return req.mode === "navigate" ? offlinePage() : Response.error();
  }
}
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE_PATH)) return;   // cudziu doménu ani inú knihu nerieši
  let rel;
  try { rel = decodeURIComponent(url.pathname.slice(SCOPE_PATH.length)); } catch (e) { return; }
  if (rel === "" || rel.endsWith("/")) rel += "index.html";
  if (FILES[rel]) { event.respondWith(serve(rel, req, event)); return; }   // parametre (?embed=1, ?y=…) nerozhodujú
  if (req.mode === "navigate") event.respondWith(fetch(req).catch(() => offlinePage()));
});

self.addEventListener("message", (event) => {
  const m = event.data || {};
  const port = event.ports && event.ports[0];
  if (!port) return;
  const job = m.type === "pf-status" ? status()
    : m.type === "pf-sync" ? syncStep(Math.max(1, m.max || 24))
    : m.type === "pf-check" ? checkStep(m.from || 0, m.n || 40)
    : null;
  if (!job) return;
  event.waitUntil(job.then((r) => port.postMessage(r), (e) => port.postMessage({ error: String(e) })));
});
// build-id: 5e0290455eaa080b
