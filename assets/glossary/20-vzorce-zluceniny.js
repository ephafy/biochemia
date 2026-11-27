/* Glosár BIOCHEM — zlúčeniny, ktoré dostali vysvetlivku kvôli vzorcu (19. 10. 2026).
   Ostatné zlúčeniny majú vzorec priamo vo svojom hesle (pole `vzorec`, kresby generuje build do 97-vzorce.js).
   Formát záznamu: assets/glossary/README.md. Texty sú vlastné (CLAUDE.md §4.1); fakty: pracovne/vzorce_fakty.md. */
(window.PF_GLOSSARY = window.PF_GLOSSARY || []).push(
{
  id: "vitamin-a",
  vzorec: ["retinol"],
  title: "Vitamín A (retinol)",
  match: ["vitamín\\w* A", "retinol\\w*", "retinoid\\w*"],
  kde: "08_lipidy_mastne_kyseliny#sub-8-2-2",
  short: "Vitamín rozpustný v tukoch; jeho aldehyd (retinal) je svetlocitlivá skupina zrakového pigmentu sietnice.",
  body:
    "<p class=\"chain\">rastlinný β-karotén (provitamín) sa v črevnej sliznici rozštiepi na retinal → ten sa zredukuje na retinol → retinol odíde v chylomikrónoch do lymfy a krvi</p><ul><li><b>Zrak</b> — retinal s opsínom tvorí rodopsín tyčiniek.</li><li><b>Formy</b> — alkohol (retinol), aldehyd (retinal) a kyselina retinová; hotový vitamín A obsahuje len živočíšna potrava.</li><li><b>Kyselina retinová</b> riadi gény cez jadrové receptory – pôsobí ako hormón.</li><li><b>Pri nedostatku</b> sa oko najprv horšie prispôsobuje tme, potom príde šeroslepota; dlhý nedostatok vysuší a zrohovatí rohovku (xeroftalmia) a môže skončiť slepotou.</li><li>Pri vysokom príjme je toxický.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Vstrebe sa len so zmiešanou micelou, rovnako ako tuk – pri steatorei, cholestáze alebo cystickej fibróze preto chýba spolu s vitamínmi D, E a K. Samostatnú kapitolu o vitamínoch kniha zatiaľ nemá; odkaz vedie na ich vstrebávanie.</p>"
},
{
  id: "vitamin-d",
  vzorec: ["cholekalciferol", "kalcitriol"],
  title: "Vitamín D (cholekalciferol a kalcitriol)",
  match: ["vitamín\\w* D", "cholekalciferol\\w*", "kalcitriol\\w*"],
  kde: "08_lipidy_mastne_kyseliny#sub-8-2-2",
  short: "Vitamín rozpustný v tukoch so steroidným pôvodom; koža ho vie vyrobiť sama, aktívnym hormónom sa stane až v pečeni a obličke.",
  body:
    "<p class=\"chain\">UV žiarenie zmení 7-dehydrocholesterol v koži na cholekalciferol (D<sub>3</sub>) → pečeň pripojí prvú hydroxylovú skupinu → oblička druhú, na uhlíku 1α → <b>kalcitriol</b>, aktívny hormón</p><ul><li>Obe hydroxylácie robia enzýmy rodiny cytochrómu P450.</li><li>Kalcitriol riadi hospodárenie s vápnikom a fosfátom.</li><li>U detí jeho nedostatok spôsobí rachitídu, u dospelých osteomaláciu; vo vysokých dávkach je toxický.</li></ul><p class=\"why\"><b>Prečo to je dôležité.</b> Pri zlyhaní obličiek chýba posledný krok aktivácie – samotný cholekalciferol vtedy nepomôže. Samostatnú kapitolu o vitamínoch kniha zatiaľ nemá.</p>"
},
{
  id: "vitamin-e",
  vzorec: ["alfa-tokoferol"],
  title: "Vitamín E (α-tokoferol)",
  match: ["vitamín\\w* E", "tokoferol\\w*", "α-tokoferol\\w*"],
  kde: "08_lipidy_mastne_kyseliny#sub-8-2-2",
  short: "Vitamín rozpustný v tukoch; v membránach zachytáva voľné radikály a chráni nenasýtené mastné kyseliny pred peroxidáciou.",
  body:
    "<ul>" +
      "<li><b>Formy</b> — tokoferoly a tokotrienoly; najúčinnejší je D-α-tokoferol.</li>" +
      "<li><b>Mechanizmus</b> — ako lapač voľných radikálov preruší peroxidáciu lipidov priamo v membráne, kde je rozpustený.</li>" +
      "<li><b>Nedostatok</b> — neurologické poruchy a hemolytická anémia novorodencov.</li>" +
    "</ul>" +
    '<p class="why"><b>Prečo to je dôležité.</b> Ako ostatné vitamíny rozpustné v tukoch chýba pri poruchách vstrebávania tuku. Samostatnú kapitolu o vitamínoch kniha zatiaľ nemá.</p>'
},
{
  id: "udp-galaktoza",
  vzorec: ["udp-galaktoza"],
  title: "UDP-galaktóza",
  match: ["UDP-galaktóz(?:a|y|u|e|ou)", "UDP-Gal"],
  short: "Aktivovaná galaktóza na nosiči UDP; vzniká v Leloirovej dráhe a slúži na stavbu glykolipidov, glykoproteínov a laktózy.",
  body:
    '<p class="chain">UDP-glukóza ⇌ (epimeráza, otočí OH na C4) ⇌ UDP-galaktóza</p>' +
    "<ul>" +
      "<li><b>Vratná epimerácia</b> — telo si UDP-galaktózu vyrobí aj z glukózy, preto galaktózu v strave nepotrebuje.</li>" +
    "</ul>"
}
);
