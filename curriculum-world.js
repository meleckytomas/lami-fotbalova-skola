(function () {
  "use strict";

  // Scope: first-period RVP outcomes, with grade 2 review and grade 3 practice.
  // School SVP (2024), pp. 84-85, 134-135, 143, 157, 166 groups years 1-3:
  // https://www.zsbkom.cz/dokumenty-skoly?action=detail&do=filesRenderer-download&filesRenderer-objectId=11629997&id=55
  // https://www.edu.cz/wp-content/uploads/2023/07/RVP_ZV_2023_cista_verze.pdf
  // Grade 3 scope cross-check:
  // https://www.zsmscista.cz/e_download.php?file=data/multipage/editor/editor-34-260-cs_6.pdf&original=TP+-+PRV3.pdf
  // Safety: https://besip.gov.cz/Tematicke-stranky/Aktivni-pohyb-v-silnicnim-provozu/Pesky/Cesta-do-skoly/Bezpecne-do-skoly
  // https://hzscr.gov.cz/jak-komunikovat-s-tisnovou-linkou-2
  // Local context: https://www.archeologickyatlas.cz/cs/lokace/bilovec_nj_zamek
  // Activities are participation prompts, not assessments of practical skills.
  // The host app owns self-reporting, once-per-local-date limits and rewards;
  // practical participation rewards must not depend on quiz correctness.
  // Digital topics are optional enrichment, not a mandatory grade 3 subject.

  const q = (question, options, correctAnswer, explanation) => ({
    question, options, correctAnswer, explanation
  });

  window.LamiWorldTopics = [
    {
      id: "world-2-science-domov-cas", grade: 2, mode: "science",
      title: "Opakování: domov, škola a čas",
      questions: [
        q("Kdo je babička vůči tvému rodiči?", ["Jeho sestra.", "Jeho maminka.", "Jeho dcera."], "Jeho maminka.", "Babička je maminka některého z rodičů. Rodiny mohou mít různé složení."),
        q("Spolužák nerozumí zadání. Jak mu můžeš pomoci?", ["Klidně mu vysvětlím první krok.", "Schovám mu sešit.", "Udělám celý úkol místo něj."], "Klidně mu vysvětlím první krok.", "Pomoc s prvním krokem mu umožní pokračovat vlastní prací."),
        q("K čemu slouží školní rozvrh?", ["Ukazuje cenu pomůcek.", "Předpovídá počasí.", "Ukazuje pořadí vyučovacích hodin."], "Ukazuje pořadí vyučovacích hodin.", "V rozvrhu zjistíš, který předmět bude následovat."),
        q("Co následuje po zimě?", ["Podzim.", "Jaro.", "Léto."], "Jaro.", "Roční období se střídají v pořadí jaro, léto, podzim, zima."),
        q("Kolik měsíců má kalendářní rok?", ["10", "12", "7"], "12", "Od ledna do prosince napočítáme dvanáct měsíců."),
        q("Která věta popisuje minulost?", ["Včera jsme četli knihu.", "Právě čteme knihu.", "Zítra budeme číst knihu."], "Včera jsme četli knihu.", "Minulost už proběhla. Přítomnost prožíváme teď a budoucnost teprve přijde.")
      ]
    },
    {
      id: "world-2-science-priroda-zdravi", grade: 2, mode: "science",
      title: "Opakování: příroda, tělo a bezpečí",
      questions: [
        q("Co patří do živé přírody?", ["Kámen.", "Dřevěná lavice.", "Rostoucí strom."], "Rostoucí strom.", "Strom je živý organismus. Lavice je lidský výrobek ze dřeva, kámen je neživá přírodnina."),
        q("Co potřebuje zelená pokojová rostlina pro dlouhodobý růst?", ["Jen vodu bez světla.", "Světlo, vodu, vzduch, živiny a vhodnou teplotu.", "Jen teplý květináč."], "Světlo, vodu, vzduch, živiny a vhodnou teplotu.", "Potřeby rostlin se liší, ale samotná voda ani samotné světlo k dlouhodobému růstu nestačí."),
        q("Kterým orgánem dýchá člověk?", ["Plícemi.", "Žaludkem.", "Srdcem."], "Plícemi.", "Plíce slouží k dýchání, srdce pohání krev a žaludek se podílí na trávení."),
        q("Který smysl používáme při poslouchání hudby?", ["Čich.", "Hmat.", "Sluch."], "Sluch.", "Zvuky vnímáme sluchem pomocí uší."),
        q("Proč si před jídlem myjeme ruce mýdlem?", ["Abychom už nemuseli mýt ovoce.", "Abychom odstranili nečistoty a snížili množství mikrobů.", "Aby se na ruce nelepila voda."], "Abychom odstranili nečistoty a snížili množství mikrobů.", "Mytí rukou pomáhá předcházet šíření některých nemocí; ruce se tím nestanou úplně bez mikrobů."),
        q("Co uděláš před vstupem na přechod?", ["Zastavím se, rozhlédnu se a ověřím, že mohu bezpečně přejít.", "Vejdu na něj bez rozhlédnutí.", "Sleduji jen telefon."], "Zastavím se, rozhlédnu se a ověřím, že mohu bezpečně přejít.", "Přechod sám nezaručuje bezpečí. Provoz sleduj i při přecházení a telefon nech uložený.")
      ]
    },
    {
      id: "world-2-music-zvuk-rytmus", grade: 2, mode: "music",
      title: "Opakování: posloucháme a vytleskáváme",
      questions: [
        q("Co znamená hrát tiše?", ["Hrát vždy pomalu.", "Hrát menší silou zvuku.", "Hrát vždy hluboké tóny."], "Hrát menší silou zvuku.", "Síla zvuku, rychlost hudby a výška tónu jsou různé vlastnosti."),
        q("Kolik tlesknutí uděláš, když vytleskáš každou slabiku slova ko-lo?", ["Jedno.", "Tři.", "Dvě."], "Dvě.", "Slovo ko-lo má dvě slabiky, na každou připadne jedno tlesknutí."),
        q("Jak zahraješ pravidelný puls?", ["Údery stejně daleko od sebe v čase.", "Pokaždé jinak dlouhou přestávkou.", "Jen jedním úderem bez pokračování."], "Údery stejně daleko od sebe v čase.", "Puls můžeš sledovat pravidelným jemným ťukáním."),
        q("Který nástroj běžně rozezníváme údery paliček?", ["Flétnu.", "Bubínek.", "Housle."], "Bubínek.", "U bubínku rozezníváme blánu úderem; flétna potřebuje proud vzduchu."),
        q("Jak šetříš hlas při zpěvu?", ["Překřikuji všechny ostatní.", "Zpívám přes bolest v krku.", "Zpívám pohodlně a nekřičím."], "Zpívám pohodlně a nekřičím.", "Pohodlná hlasitost a přestávka při nepohodlí pomáhají šetřit hlas."),
        q("Co uděláš při hudební ozvěně?", ["Zopakuji krátký rytmus po druhém.", "Začnu pokaždé dřív než druhý.", "Zahraji schválně jiný rytmus."], "Zopakuji krátký rytmus po druhém.", "Nejprve posloucháš vzor, potom jej zopakuješ.")
      ],
      activity: {
        title: "Rytmus jména",
        text: "Odlož zařízení na stůl. Vsedě vyslov své křestní jméno a jemně vytleskej jeho slabiky. Zopakuj to pomalu a pak o trochu rychleji. Vymysli krátkou rytmickou ozvěnu a zopakuj ji. Nakonec si pohodlným hlasem zazpívej kousek známé písně; když je zpěv nepříjemný, jen poslouchej a ťukej. Řekni, co sis vyzkoušel/a."
      }
    },
    {
      id: "world-2-art-cary-barvy", grade: 2, mode: "art",
      title: "Opakování: čáry, barvy a tvary",
      questions: [
        q("Čím obvykle kreslíme čáru do sešitu?", ["Houbičkou na nádobí.", "Prázdným kelímkem.", "Tužkou."], "Tužkou.", "Tužka je vhodná pro kresbu čar i jemných podrobností."),
        q("Co obvykle vznikne smícháním žluté a modré školní barvy?", ["Zelená.", "Oranžová.", "Fialová."], "Zelená.", "U běžných školních barev dává žlutá s modrou zelené odstíny; výsledek záleží i na barvách a poměru."),
        q("Která čára připomíná mírné vlny na vodě?", ["Přímá.", "Vlnitá.", "Lomená s ostrými rohy."], "Vlnitá.", "Vlnitá čára se plynule stáčí, lomená mění směr v rozích."),
        q("Co je obrys předmětu na obrázku?", ["Jen jeho barva.", "Název pod obrázkem.", "Čára kolem jeho vnějšího tvaru."], "Čára kolem jeho vnějšího tvaru.", "Obrys vymezuje, kde předmět na obrázku začíná a končí."),
        q("Co znamená vytvořit koláž?", ["Sestavit a přilepit různé kousky materiálu.", "Nakreslit vše jedinou čarou.", "Jen smíchat vodu s barvou."], "Sestavit a přilepit různé kousky materiálu.", "Koláž může vzniknout třeba z útržků barevného papíru."),
        q("Kamarád zvolil jiné barvy než ty. Jak o obrázku mluvit?", ["Řeknu, že existuje jen moje řešení.", "Zeptám se, co chtěl barvami vyjádřit.", "Obrázek mu bez dovolení přemaluji."], "Zeptám se, co chtěl barvami vyjádřit.", "Ve vlastní tvorbě může každý zvolit jiné barvy a vysvětlit svůj záměr.")
      ],
      activity: {
        title: "Město z čar a útržků",
        text: "Na papír nakresli rovnou, vlnitou a lomenou čáru. Z barevných papírů natrhej tvary domů a stromů, nejprve je volně rozmísti a potom přilep lepicí tyčinkou. Přidej pastelkou cestu. Ukaž na svém obrázku obrys a jednu barvu, kterou sis vybral/a. Zbytky papíru ukliď."
      }
    },
    {
      id: "world-2-sport-pohyb-pravidla", grade: 2, mode: "sport",
      title: "Opakování: pohyb bezpečně a férově",
      questions: [
        q("Co zkontroluješ před cvičením v pokoji?", ["Volné místo a neklouzavý povrch.", "Jen počet bodů ve hře.", "Jestli je televize dost hlasitá."], "Volné místo a neklouzavý povrch.", "Z prostoru odstraníme překážky a zvolíme vhodné obutí nebo bezpečný neklouzavý podklad."),
        q("Jak začíná krátké rozhýbání?", ["Nejtěžším pohybem naplno.", "Jemnými a pomalými pohyby.", "Dlouhým zadržováním dechu."], "Jemnými a pomalými pohyby.", "Pomalý začátek umožní tělu postupně přejít k pohybu."),
        q("Co uděláš na domluvený pokyn STOP?", ["Zrychlím.", "Zavřu oči a pokračuji.", "Bezpečně přestanu s pohybem."], "Bezpečně přestanu s pohybem.", "Domluvené signály pomáhají všem cvičit společně a bezpečně."),
        q("Míč se dotkl tvé ruky a pravidla to zakazují. Co je fér?", ["Přiznat dotyk.", "Zapřít ho, když ho nikdo neviděl.", "Změnit si pravidlo až po dotyku."], "Přiznat dotyk.", "Férová hra znamená dodržet pravidla i bez kontroly druhých."),
        q("Při pohybu tě něco bolí. Co uděláš?", ["Přidám rychlost.", "Přestanu a řeknu to dospělému.", "Budu pokračovat, abych neztratil/a body."], "Přestanu a řeknu to dospělému.", "Cvičení nemá bolet. Dospělý pomůže zvolit další postup."),
        q("Co je vhodné dělat při delším sezení?", ["Celý den zůstávat bez přestávky.", "Přesunout se s telefonem na silnici.", "Občas se bezpečně a jemně protáhnout."], "Občas se bezpečně a jemně protáhnout.", "Krátká pohybová přestávka střídá sezení s jinou činností.")
      ],
      activity: {
        title: "Pět pomalých kroků na místě",
        text: "Zařízení nech na stole a ověř si volný neklouzavý prostor. Udělej pět jemných kroků na místě, bez posouvání po pokoji, pak pomalu zvedni a spusť ramena. Na vlastní pokyn STOP se zastav. Můžeš zůstat vsedě na pevné židli a pětkrát střídavě lehce zvednout paty. Pohybuj se jen příjemně; při bolesti či nepohodlí přestaň a řekni to dospělému. Potom popiš, co jsi zkusil/a."
      }
    },
    {
      id: "world-2-crafts-papir-postup", grade: 2, mode: "crafts",
      title: "Opakování: papír a pracovní postup",
      questions: [
        q("Co uděláš před výrobou papírové záložky?", ["Hned odložím rozdělanou práci.", "Připravím materiál a prohlédnu si postup.", "Slepím všechny papíry bez plánu."], "Připravím materiál a prohlédnu si postup.", "S připraveným papírem a jednoduchým plánem se lépe pracuje."),
        q("Který materiál bývá silnější a tužší než běžný kancelářský papír?", ["Papírový kapesník.", "Tenký ubrousek.", "Karton."], "Karton.", "Karton se hodí na pevnější výrobky, třeba záložku nebo krabičku."),
        q("Jak uděláš přesný přehyb papíru?", ["Přiložím okraje k sobě a přehyb uhladím.", "Papír nejdřív zmuchlám.", "Namočím celý papír."], "Přiložím okraje k sobě a přehyb uhladím.", "Srovnání okrajů pomůže vytvořit rovný přehyb."),
        q("Jak podáš zavřené nůžky druhému?", ["Otevřenými čepelemi napřed.", "Rukojetí napřed.", "Hodím je přes stůl."], "Rukojetí napřed.", "Nůžky podáváme zavřené a rukojetí k druhému. S nůžkami neběháme."),
        q("Kolik lepidla obvykle stačí na přilepení malého papírového tvaru?", ["Tolik, aby tekl celý stůl.", "Žádné, i když má držet.", "Tenká vrstva podle návodu."], "Tenká vrstva podle návodu.", "Příliš mnoho lepidla může papír zkroutit a zpomalit schnutí."),
        q("Co uděláš s použitelnými zbytky čistého papíru?", ["Nechám je na další menší výrobek.", "Vždy je smíchám s mokrým odpadem.", "Vyhodím i nové nepoužité listy."], "Nechám je na další menší výrobek.", "Z ústřižků mohou vzniknout ozdoby nebo drobné části další práce.")
      ],
      activity: {
        title: "Skládaná záložka",
        text: "Připrav si čistý obdélník papíru a pastelky. Naplánuj si vzor, přelož papír podélně napůl, srovnej okraje a uhlaď přehyb. Ozdob vzniklý proužek a vyzkoušej jej v zavřené knize jako záložku. Pokud je moc široký, znovu jej přelož. Nepotřebuješ nůžky ani lepidlo. Nakonec ukliď stůl a řekni, co jsi při práci upravil/a."
      }
    },
    {
      id: "world-3-science-domov-skola", grade: 3, mode: "science",
      title: "Doma a ve škole: vztahy, práva a pravidla",
      questions: [
        q("Kdo je otcův bratr?", ["Dědeček.", "Bratranec.", "Strýc."], "Strýc.", "Bratr některého z rodičů je strýc; jeho dítě může být tvůj bratranec nebo sestřenice."),
        q("Které právo má každé dítě?", ["Právo na vzdělání a bezpečí.", "Právo ubližovat slabším.", "Právo brát druhým věci."], "Právo na vzdělání a bezpečí.", "Práva patří všem dětem. Nezávisí na vzhledu, původu ani na známkách."),
        q("Proč ve třídě necháváme druhého domluvit?", ["Aby nikdo nesměl položit otázku.", "Aby každý dostal prostor a ostatní mu rozuměli.", "Aby mluvil vždy jen nejrychlejší žák."], "Aby každý dostal prostor a ostatní mu rozuměli.", "Pravidlo podporuje naslouchání a možnost každého zapojit se."),
        q("Dva spolužáci chtějí stejnou pomůcku. Co pomůže?", ["Pomůcku schovat.", "Rozhodnout podle výšky postavy.", "Domluvit se na střídání."], "Domluvit se na střídání.", "Dohoda o střídání bere ohled na potřeby obou dětí."),
        q("Někdo se opakovaně posmívá spolužačce. Jak se zachováš?", ["Podpořím ji a řeknu to důvěryhodnému dospělému.", "Přidám se, abych zapadl/a.", "Přepošlu posměšky dál."], "Podpořím ji a řeknu to důvěryhodnému dospělému.", "Požádat o pomoc při ubližování je správné. Nikdo na to nemusí zůstat sám."),
        q("Spolužák má jiný mateřský jazyk a hůř rozumí zadání. Co je ohleduplné?", ["Nepustit ho do skupiny.", "Mluvit srozumitelně a nabídnout vysvětlení.", "Předpokládat, že se nechce učit."], "Mluvit srozumitelně a nabídnout vysvětlení.", "Odlišný jazyk není důvod k vyloučení. Srozumitelná domluva usnadní spolupráci.")
      ]
    },
    {
      id: "world-3-science-povolani-penize", grade: 3, mode: "science",
      title: "Povolání, výrobky a hospodaření",
      questions: [
        q("Která dvojice správně spojuje povolání a práci?", ["Pekař opravuje elektrické rozvody.", "Pekař peče chléb.", "Pekař řídí vlak."], "Pekař peče chléb.", "Různá povolání zajišťují různé výrobky a služby; pečivo připravuje pekař."),
        q("Kdo ti v knihovně pomůže vyhledat knihu?", ["Strojvedoucí.", "Zedník.", "Knihovník nebo knihovnice."], "Knihovník nebo knihovnice.", "Knihovna půjčuje knihy a její pracovníci pomáhají s jejich vyhledáváním."),
        q("Která dvojice uvádí přírodní surovinu a lidský výrobek z ní?", ["Dřevo a stůl.", "Stůl a rostoucí strom.", "Sešit a kámen."], "Dřevo a stůl.", "Člověk zpracovává přírodní suroviny na výrobky, například ze dřeva vyrábí nábytek."),
        q("Máš 50 Kč a sešit stojí 32 Kč. Kolik ti po zaplacení zbude?", ["22 Kč", "18 Kč", "82 Kč"], "18 Kč", "Od částky 50 Kč odečteme cenu 32 Kč. Zůstane 18 Kč."),
        q("Máš omezené peníze a potřebuješ sešit do školy. Co naplánuješ jako první?", ["Koupím náhodnou hračku.", "Utratím vše za sladkosti.", "Odložím částku na potřebný sešit."], "Odložím částku na potřebný sešit.", "Při plánování výdajů dáváme přednost potřebám před věcmi, které si jen přejeme."),
        q("Co platí při placení kartou?", ["Také utrácíme skutečné peníze.", "Zboží je díky kartě zdarma.", "Cena se nikdy nemusí kontrolovat."], "Také utrácíme skutečné peníze.", "Karta je způsob placení. I u ní kontrolujeme cenu a množství peněz, které můžeme utratit.")
      ]
    },
    {
      id: "world-3-science-mapa-okoli", grade: 3, mode: "science",
      title: "Bílovec a okolí: plán a světové strany",
      questions: [
        q("Co nejlépe ukáže jednoduchý plán okolí školy?", ["Všechny státy světa.", "Počasí příštího roku.", "Polohu ulic, školy a přechodů."], "Polohu ulic, školy a přechodů.", "Plán zobrazuje menší území zjednodušeně a pomáhá hledat cestu."),
        q("Kde zjistíš, co znamená značka na mapě?", ["V legendě mapy.", "V cenovce knihy.", "V seznamu autorů učebnice."], "V legendě mapy.", "Legenda vysvětluje mapové značky, například značku kostela nebo zastávky."),
        q("Šipka označená S na plánu směřuje k levému okraji. Kde je sever?", ["Vždy u horního okraje.", "U levého okraje.", "Vždy u dolního okraje."], "U levého okraje.", "Sever určuje označení na konkrétní mapě. Mapa může být pootočená; sever nemusí být nahoře."),
        q("Která světová strana je opačná k severu?", ["Východ.", "Západ.", "Jih."], "Jih.", "Protilehlé dvojice jsou sever a jih, východ a západ."),
        q("Stojíš čelem k severu. Která světová strana je napravo?", ["Východ.", "Západ.", "Jih."], "Východ.", "Při pohledu na sever leží východ napravo a západ nalevo."),
        q("Co je v krajině lidský výtvor?", ["Potok.", "Silniční most.", "Skála."], "Silniční most.", "Most postavili lidé. Potok a skála jsou přírodní prvky krajiny."),
        q("Jak vybereš cestu do školy z plánku?", ["Vždy nejkratší, i přes nebezpečné místo.", "Podle nejhezčí barvy čáry.", "Podle bezpečných chodníků a míst k přecházení."], "Podle bezpečných chodníků a míst k přecházení.", "Bezpečnost cesty je důležitější než její nejmenší délka. Cestu si ověř s dospělým."),
        q("Do kterého kraje patří Bílovec?", ["Do Moravskoslezského kraje.", "Do Jihočeského kraje.", "Do Libereckého kraje."], "Do Moravskoslezského kraje.", "Bílovec leží v Moravskoslezském kraji. Jeho krajským městem je Ostrava; není třeba se učit seznam všech obcí.")
      ]
    },
    {
      id: "world-3-science-cesko-evropa", grade: 3, mode: "science",
      title: "Naše vlast, Evropa a památky",
      questions: [
        q("Jak se jmenuje hlavní město České republiky?", ["Brno.", "Praha.", "Ostrava."], "Praha.", "Praha je hlavním městem České republiky; Brno i Ostrava jsou jiná česká města."),
        q("Na kterém světadílu leží Česká republika?", ["V Africe.", "V Austrálii.", "V Evropě."], "V Evropě.", "Česká republika je evropský stát. Evropa je světadíl, nikoli jediné město nebo stát."),
        q("Který stát přímo sousedí s Českou republikou?", ["Slovensko.", "Itálie.", "Francie."], "Slovensko.", "Česko sousedí se Slovenskem, Polskem, Německem a Rakouskem."),
        q("Které barvy má česká státní vlajka?", ["Zelenou, bílou a červenou.", "Bílou, červenou a modrou.", "Žlutou, modrou a černou."], "Bílou, červenou a modrou.", "Vlajka má bílý a červený pruh a modrý klín u žerdi."),
        q("Která stavba je historickou památkou v Bílovci?", ["Každá nová autobusová zastávka.", "Každé parkovací místo.", "Bílovecký zámek."], "Bílovecký zámek.", "Zámek v Bílovci připomíná minulost města a patří k jeho významným historickým stavbám."),
        q("Jak pomáháme chránit památky při návštěvě?", ["Dodržujeme návštěvní pravidla a nic nepoškozujeme.", "Ryjeme jméno do zdi.", "Odnášíme si části vystavených předmětů."], "Dodržujeme návštěvní pravidla a nic nepoškozujeme.", "Památky zachovávají doklady minulosti pro další návštěvníky i budoucí generace.")
      ]
    },
    {
      id: "world-3-science-cas-tradice", grade: 3, mode: "science",
      title: "Kalendář, minulost a tradice",
      questions: [
        q("Kterým měsícem začíná kalendářní rok?", ["Zářím.", "Červnem.", "Lednem."], "Lednem.", "Kalendářní rok začíná 1. ledna; školní rok začíná v září."),
        q("Je 14:30. Za půl hodiny má začít kroužek. V kolik začne?", ["V 15:00.", "V 14:45.", "V 15:30."], "V 15:00.", "Půl hodiny je třicet minut. Po jejich přičtení k 14:30 dostaneme 15:00."),
        q("Které pořadí jde od minulosti k budoucnosti?", ["Zítra, dnes, včera.", "Včera, dnes, zítra.", "Dnes, zítra, včera."], "Včera, dnes, zítra.", "Včerejšek už proběhl, dnešek prožíváme a zítřek teprve nastane."),
        q("Co pomůže porovnat podobu náměstí dříve a dnes?", ["Jen zítřejší předpověď počasí.", "Nákupní seznam.", "Stará a současná fotografie stejného místa."], "Stará a současná fotografie stejného místa.", "Na fotografiích můžeme porovnat budovy, dopravu i oblečení lidí."),
        q("Čím se pověst liší od ověřeného historického údaje?", ["Může spojovat skutečné místo s vymyšleným dějem.", "Každá její věta je doložená měřením.", "Vždy popisuje budoucnost."], "Může spojovat skutečné místo s vymyšleným dějem.", "Pověst je vyprávění předávané mezi lidmi. Skutečné místo nezaručuje pravdivost celého příběhu."),
        q("Který příklad popisuje rodinnou tradici?", ["Náhodné zpoždění autobusu.", "Každoroční společné pečení při svátku.", "Jednorázovou ztrátu tužky."], "Každoroční společné pečení při svátku.", "Tradice se opakovaně předává nebo připomíná. Různé rodiny mohou slavit odlišně."),
        q("Co si v Česku připomínáme 28. října?", ["Začátek kalendářního roku.", "První jarní den.", "Vznik samostatného Československa v roce 1918."], "Vznik samostatného Československa v roce 1918.", "Tento státní svátek připomíná vznik Československa; nejde o den vzniku dnešní samostatné České republiky.")
      ]
    },
    {
      id: "world-3-science-latky-mereni", grade: 3, mode: "science",
      title: "Materiály, vlastnosti a měření",
      questions: [
        q("Z čeho je vhodné vyrobit průhledné okno?", ["Z neprůhledného kartonu.", "Ze skla.", "Z vlněné látky."], "Ze skla.", "Sklo propouští světlo a můžeme jím vidět. Výběr materiálu souvisí s jeho vlastnostmi."),
        q("Kterou vlastnost zjistíš porovnáním gumy a kamene jemným stiskem?", ["Jejich stáří.", "Jejich teplotu tání.", "Jak snadno mění tvar."], "Jak snadno mění tvar.", "Guma se při jemném stisku obvykle deformuje snáze než kámen. Neznámé látky nemačkáme ani neochutnáváme."),
        q("Čím změříš délku sešitu?", ["Pravítkem v centimetrech.", "Váhou v kilogramech.", "Teploměrem ve stupních."], "Pravítkem v centimetrech.", "Začátek měřeného předmětu přiložíme k nule pravítka, ne automaticky k jeho okraji."),
        q("Kterým přístrojem zjišťujeme hmotnost jablka?", ["Hodinami.", "Váhou.", "Kompasem."], "Váhou.", "Hmotnost měříme na váze, například v gramech nebo kilogramech."),
        q("Který údaj popisuje objem vody v lahvi?", ["20 cm", "20 °C", "1 litr"], "1 litr", "Litry používáme pro objem. Centimetry označují délku a stupně Celsia teplotu."),
        q("Jak zapíšeš teplotu vzduchu naměřenou teploměrem?", ["18 °C", "18 kg", "18 cm"], "18 °C", "Teplotu v běžném školním měření zapisujeme ve stupních Celsia."),
        q("Chceš porovnat, který ze dvou papírů nasákne víc vody. Co zachováš stejné?", ["Změním velikost papíru i množství vody.", "Velikost vzorků, množství vody a dobu pozorování.", "U jednoho papíru nebudu vodu používat."], "Velikost vzorků, množství vody a dobu pozorování.", "Při porovnání měníme druh papíru a ostatní podmínky ponecháme stejné, aby byl výsledek srovnatelný.")
      ]
    },
    {
      id: "world-3-science-voda-vzduch", grade: 3, mode: "science",
      title: "Voda, vzduch, počasí a koloběh vody",
      questions: [
        q("Ve kterém skupenství je led?", ["V kapalném.", "V plynném.", "V pevném."], "V pevném.", "Led je pevné skupenství vody, tekoucí voda kapalné a vodní pára plynné."),
        q("Co se děje s ledem, když v teplé místnosti taje?", ["Mění se na kapalnou vodu.", "Mění se na vzduch bez vody.", "Zůstává stále stejně pevný."], "Mění se na kapalnou vodu.", "Tání je změna pevného skupenství na kapalné. Voda se přitom neztrácí."),
        q("Proč může kaluž postupně vyschnout i bez varu?", ["Voda se mění v písek.", "Voda se vypařuje do vzduchu.", "Voda se mění v kameny."], "Voda se vypařuje do vzduchu.", "Vypařování probíhá i při běžné venkovní teplotě; voda se nemusí vařit."),
        q("Jaká je samotná vodní pára?", ["Je to bílý obláček z velkých kapek.", "Je to ledový prach.", "Je to neviditelný plyn."], "Je to neviditelný plyn.", "Viditelnou mlhu nebo obláček tvoří drobné vodní kapičky, nikoli samotná plynná vodní pára."),
        q("Jak vzniknou kapky na vnější straně studené sklenice?", ["Vodní pára ze vzduchu se ochladí a zkapalní.", "Voda vždy proteče neporušeným sklem.", "Sklo se změní na vodu."], "Vodní pára ze vzduchu se ochladí a zkapalní.", "Při ochlazení může vodní pára kondenzovat, tedy změnit se na kapalnou vodu."),
        q("Které pořadí popisuje část koloběhu vody?", ["Déšť, zmizení veškeré vody, nový vznik vody.", "Vypařování, vznik oblačných kapek, srážky.", "Led, kámen, písek."], "Vypařování, vznik oblačných kapek, srážky.", "Voda se vypařuje, ve vzduchu mohou vznikat kapky či ledové krystalky a ze srážek se voda vrací na zem."),
        q("Co je vítr?", ["Jen déšť bez kapek.", "Pevná látka v mraku.", "Pohybující se vzduch."], "Pohybující se vzduch.", "Vzduch běžně nevidíme, ale jeho pohyb poznáme třeba podle pohybu listí."),
        q("Jak nejlépe zaznamenáš počasí během týdne?", ["Každý den v podobný čas zapíšu teplotu, oblačnost a srážky.", "Jeden den odhadnu celý příští měsíc.", "Zapíšu jen barvu svého oblečení."], "Každý den v podobný čas zapíšu teplotu, oblačnost a srážky.", "Pravidelné pozorování umožňuje porovnat změny. Počasí se mění i v rámci stejného ročního období.")
      ]
    },
    {
      id: "world-3-science-puda-horniny", grade: 3, mode: "science",
      title: "Půda, horniny a podmínky života",
      questions: [
        q("Co patří do neživé přírody?", ["Žížala.", "Žula.", "Mech."], "Žula.", "Žula je hornina. Žížala je živočich a mech je rostlina."),
        q("Která věta správně porovnává křemen a žulu?", ["Obojí jsou živé rostliny.", "Křemen je výrobek z papíru.", "Křemen je nerost, žula je hornina tvořená více nerosty."], "Křemen je nerost, žula je hornina tvořená více nerosty.", "V žule můžeme rozeznat zrnka různých nerostů, například křemene. Kameny neochutnáváme ani nerozbíjíme."),
        q("Co obsahuje běžná zahradní půda?", ["Částice hornin, zbytky organismů, vodu, vzduch i živé organismy.", "Jen čistý písek bez vody a vzduchu.", "Pouze kořeny rostlin."], "Částice hornin, zbytky organismů, vodu, vzduch i živé organismy.", "Půda je směs. Mezi jejími částicemi je prostor pro vodu a vzduch."),
        q("Co je humus v půdě?", ["Druh plastového odpadu.", "Organická složka vznikající rozkladem zbytků organismů.", "Pouze velké kameny."], "Organická složka vznikající rozkladem zbytků organismů.", "Humus pomáhá půdě zadržovat vodu a souvisí s její úrodností."),
        q("Co poskytuje Slunce většině života na povrchu Země?", ["Hotovou zahradní půdu.", "Dešťovou vodu přímo z paprsků.", "Světlo a teplo."], "Světlo a teplo.", "Sluneční energie ovlivňuje teplotu, počasí i růst zelených rostlin."),
        q("Jak chráníme půdu v zahradě?", ["Nenecháváme v ní odpad a chráníme ji rostlinným pokryvem.", "Vyléváme na ni zbytky barev.", "Zasypeme všechny záhony plastovými obaly."], "Nenecháváme v ní odpad a chráníme ji rostlinným pokryvem.", "Kořeny a pokryv pomáhají omezovat odnos půdy vodou a větrem. Chemické zbytky do půdy nepatří.")
      ]
    },
    {
      id: "world-3-science-rostliny", grade: 3, mode: "science",
      title: "Rostliny: části, potřeby a růst",
      questions: [
        q("K čemu slouží kořeny běžné zahradní rostliny?", ["Jen k vytváření květů nad zemí.", "Jen k zachycování světla.", "Upevňují rostlinu a přijímají vodu s rozpuštěnými živinami."], "Upevňují rostlinu a přijímají vodu s rozpuštěnými živinami.", "Kořeny pomáhají rostlině držet v půdě a získávat z ní vodu i minerální živiny."),
        q("Co propojuje kořeny s listy a květy u byliny?", ["Stonek.", "Pouze plod.", "Pouze semeno."], "Stonek.", "Stonek nese nadzemní části rostliny a vede mezi nimi látky."),
        q("K čemu zelená rostlina využívá světlo v listech?", ["K výrobě kamenů.", "K vytváření živin z vody a oxidu uhličitého.", "K nahrazení veškeré vody."], "K vytváření živin z vody a oxidu uhličitého.", "Při fotosyntéze vznikají za pomoci světla látky potřebné pro růst a do okolí se uvolňuje kyslík."),
        q("Co bývá uvnitř plodu jabloně?", ["Kořeny.", "Poupata.", "Semena."], "Semena.", "Jablko je plod. Jeho semena jsou v jádřinci; plod vzniká z květu."),
        q("Co potřebuje semeno fazolu ke klíčení?", ["Přiměřenou vlhkost, vzduch a vhodnou teplotu.", "Jen světlo bez vody.", "Trvalé úplné ponoření bez přístupu vzduchu."], "Přiměřenou vlhkost, vzduch a vhodnou teplotu.", "Fazol může začít klíčit bez světla díky zásobám v semeni. Rostoucí zelená rostlina pak světlo potřebuje."),
        q("Proč není dobré každou pokojovou rostlinu denně hodně zalévat?", ["Všechny rostliny potřebují stále suchou půdu.", "Různé rostliny mají různé potřeby a přemokření jim může škodit.", "Voda rostlinám nikdy neprospívá."], "Různé rostliny mají různé potřeby a přemokření jim může škodit.", "Zálivku přizpůsobíme druhu rostliny a vlhkosti půdy, ne jen pevnému počtu dní."),
        q("Jak se zachováš k neznámé rostlině na vycházce?", ["Ochutnám její bobuli.", "Utrhnu ji, abych zjistil/a jméno.", "Pozoruji ji bez ochutnávání a poradím se s dospělým."], "Pozoruji ji bez ochutnávání a poradím se s dospělým.", "Některé rostliny jsou jedovaté nebo chráněné. Poznávání z obrázků není povolení k ochutnávání.")
      ]
    },
    {
      id: "world-3-science-stromy-plodiny-houby", grade: 3, mode: "science",
      title: "Stromy, užitkové rostliny a houby",
      questions: [
        q("Čím se obvykle liší strom od keře?", ["Strom má zpravidla hlavní kmen, keř se větví už nízko nad zemí.", "Keř nikdy nemá dřevnaté části.", "Strom nikdy netvoří listy."], "Strom má zpravidla hlavní kmen, keř se větví už nízko nad zemí.", "Obě skupiny patří mezi dřeviny. Hlavní kmen je typickým znakem stromu."),
        q("Který z uvedených jehličnanů na podzim běžně shazuje jehlice?", ["Smrk.", "Modřín.", "Borovice."], "Modřín.", "Modřín je opadavý jehličnan. Neplatí tedy, že všechny jehličnany zůstávají v zimě zelené."),
        q("Kterou plodinu pěstujeme zejména pro zrno na mouku?", ["Len.", "Mrkev.", "Pšenici."], "Pšenici.", "Pšenice je obilnina. Mrkev pěstujeme pro kořen a len například pro vlákna nebo semena."),
        q("Kterou část mrkve běžně jíme?", ["Zásobní kořen.", "Květ.", "Dřevnatý kmen."], "Zásobní kořen.", "U mrkve využíváme zdužnatělý kořen, u jiných plodin můžeme jíst plody, listy nebo semena."),
        q("Které tvrzení o houbách je správné?", ["Všechny houby jsou zelené rostliny.", "Houby nejsou rostliny a živiny získávají z jiných organismů nebo jejich zbytků.", "Všechny houby mají květy."], "Houby nejsou rostliny a živiny získávají z jiných organismů nebo jejich zbytků.", "Houby tvoří vlastní skupinu organismů. Nevytvářejí si živiny fotosyntézou jako zelené rostliny."),
        q("Jak se nazývá síť houbových vláken například v půdě?", ["Kořenový květ.", "Koruna.", "Podhoubí."], "Podhoubí.", "Podhoubí tvoří velkou část houby. Klobouk a třeň patří k plodnici některých druhů."),
        q("Stačí správná odpověď v kvízu k rozhodnutí, zda lze nalezenou houbu sníst?", ["Ne, houbu neochutnávám a určení nechám na znalém dospělém.", "Ano, pokud má houba pěknou barvu.", "Ano, pokud vypadá jako obrázek."], "Ne, houbu neochutnávám a určení nechám na znalém dospělém.", "Podobné druhy se mohou snadno zaměnit. Tento kvíz neslouží k určování jedlosti ani k povolení sběru.")
      ]
    },
    {
      id: "world-3-science-zivocichove-skupiny", grade: 3, mode: "science",
      title: "Živočichové a jejich skupiny",
      questions: [
        q("Který znak patří k savcům?", ["Všichni žijí pouze na souši.", "Samice živí mláďata mateřským mlékem.", "Všichni mají peří."], "Samice živí mláďata mateřským mlékem.", "K savcům patří například pes, člověk i delfín. Místo života samo skupinu neurčuje."),
        q("Který pokryv těla je typický pro ptáky?", ["Srst.", "Ulita.", "Peří."], "Peří.", "Ptáci mají peří. Ne všichni ptáci létají, například tučňák létat neumí."),
        q("Čím pod vodou dýchá kapr?", ["Žábrami.", "Plícemi jako člověk.", "Jen ocasní ploutví."], "Žábrami.", "Žábry umožňují kaprovi získávat kyslík rozpuštěný ve vodě."),
        q("Do které skupiny patří žába?", ["Mezi ptáky.", "Mezi obojživelníky.", "Mezi hmyz."], "Mezi obojživelníky.", "Žába je obojživelník. Její vývoj obvykle zahrnuje vodní stadium pulce."),
        q("Kolik nohou má dospělý hmyz, například mravenec?", ["Čtyři.", "Osm.", "Šest."], "Šest.", "Dospělý hmyz má tři páry nohou. Pavouk má osm nohou a není hmyz."),
        q("Do které skupiny patří ještěrka?", ["Mezi plazy.", "Mezi savce.", "Mezi ryby."], "Mezi plazy.", "Ještěrka je plaz. Její kůže má šupiny a mláďata nekrmí mateřským mlékem."),
        q("Který živočich patří mezi bezobratlé?", ["Vrabec.", "Žížala.", "Ještěrka."], "Žížala.", "Bezobratlí nemají páteř. Vrabec i ještěrka patří mezi obratlovce.")
      ]
    },
    {
      id: "world-3-science-zivocichove-prostredi", grade: 3, mode: "science",
      title: "Potrava, prostředí a ochrana přírody",
      questions: [
        q("Který živočich se živí převážně rostlinnou potravou?", ["Štika.", "Sova.", "Zajíc."], "Zajíc.", "Zajíc je býložravec. Štika loví vodní živočichy a sovy například drobné savce."),
        q("Co znamená, že je živočich všežravec?", ["Živí se rostlinnou i živočišnou potravou.", "Může bezpečně jíst jakoukoli věc.", "Nepotřebuje vodu."], "Živí se rostlinnou i živočišnou potravou.", "Všežravec využívá oba typy potravy. Název neznamená, že může sníst odpad nebo nebezpečné látky."),
        q("Která dvojice spojuje živočicha s vhodným prostředím?", ["Kapr a suché pole.", "Kapr a rybník.", "Kapr a koruna stromu."], "Kapr a rybník.", "Kapr je sladkovodní ryba. Rybník mu poskytuje vodu, potravu i prostor k životu."),
        q("Jak ježek obvykle přečkává zimu?", ["Odlétá do teplých krajin.", "Celou zimu nepřetržitě běhá.", "Tráví ji zimním spánkem v úkrytu."], "Tráví ji zimním spánkem v úkrytu.", "Ježek se na zimu připravuje zásobami tuku a potřebuje klidný úkryt, který nerozhrabáváme."),
        q("Jakou službu poskytují mnohé včely a čmeláci kvetoucím rostlinám?", ["Přenášejí pyl mezi květy.", "Mění kořeny v kameny.", "Nahrazují rostlinám vodu."], "Přenášejí pyl mezi květy.", "Přenos pylu pomáhá opylení. Kvetoucí místa jsou proto důležitá i pro hmyz."),
        q("Proč po pikniku odneseme odpadky?", ["Aby se zvířata nemusela hledat úkryt.", "Aby neznečišťovaly prostředí a neohrožovaly živočichy.", "Aby se půda nemohla nikdy namočit."], "Aby neznečišťovaly prostředí a neohrožovaly živočichy.", "Obaly do přírody nepatří. Zvířata se do nich mohou zamotat nebo je zaměnit za potravu.")
      ]
    },
    {
      id: "world-3-science-telo-zdravi", grade: 3, mode: "science",
      title: "Lidské tělo, smysly a zdravé návyky",
      questions: [
        q("K čemu slouží kostra?", ["K trávení potravy.", "K vedení vzduchu do plic.", "Podepírá tělo a chrání některé orgány."], "Podepírá tělo a chrání některé orgány.", "Například lebka chrání mozek. Svaly spolu s kostrou umožňují pohyb."),
        q("Jaký je hlavní úkol srdce?", ["Pohánět krev tělem.", "Rozmělnit potravu jako zuby.", "Zachytávat zvuky."], "Pohánět krev tělem.", "Srdce pracuje jako svalová pumpa. Krev přenáší v těle kyslík a další látky."),
        q("Která dvojice správně spojuje smysl a orgán?", ["Zrak a ucho.", "Čich a nos.", "Sluch a oko."], "Čich a nos.", "Čich vnímá vůně a pachy. Další smysly jsou zrak, sluch, chuť a hmat."),
        q("Kterým smyslem poznáš při bezpečném dotyku drsný povrch látky?", ["Zrakem bez pohledu.", "Sluchem.", "Hmatem."], "Hmatem.", "Hmat vnímáme pomocí kůže. Nezkoušíme dotykem horké nebo neznámé předměty."),
        q("Který návyk pomáhá předcházet zubnímu kazu?", ["Pravidelně čistit zuby a chodit na kontroly k zubaři.", "Čistit zuby jen při bolesti.", "Nahradit čištění sladkým nápojem."], "Pravidelně čistit zuby a chodit na kontroly k zubaři.", "Prevence znamená předcházet potížím, například péčí o zuby ještě před vznikem bolesti."),
        q("Co patří do pestrého denního režimu dítěte?", ["Jen obrazovka a žádný odpočinek.", "Spánek, jídlo, pití, pohyb i klidný odpočinek.", "Vynechání pití při hraní."], "Spánek, jídlo, pití, pohyb i klidný odpočinek.", "Tělu prospívá střídání činností, pravidelný odpočinek a pestrá strava."),
        q("Čím nejlépe uhasíš běžnou žízeň při školním dni?", ["Energetickým nápojem.", "Velmi sladkou limonádou jako jediným pitím.", "Pitnou vodou."], "Pitnou vodou.", "Pitná voda je vhodný běžný nápoj. Pít je potřeba průběžně, zvlášť při pohybu a v teple."),
        q("Co uděláš, když se necítíš dobře nebo máš obavy?", ["Řeknu to dospělému, kterému důvěřuji.", "Vezmu si sám/sama neznámý lék.", "Budu to vždy tajit."], "Řeknu to dospělému, kterému důvěřuji.", "Požádat o pomoc je součást péče o tělo i duševní pohodu. Léky neužíváme bez vedení dospělého."),
        q("Které pořadí popisuje běžný průběh lidského života?", ["Dospělost, dětství, kojenecký věk.", "Kojenecký věk, dětství, dospělost, stáří.", "Stáří, kojenecký věk, dospělost."], "Kojenecký věk, dětství, dospělost, stáří.", "Během života rosteme, učíme se a měníme. Lidé v každém věku si zaslouží ohleduplné zacházení.")
      ]
    },
    {
      id: "world-3-science-bezpeci-pomoc", grade: 3, mode: "science",
      title: "Bezpečná cesta a přivolání pomoci",
      questions: [
        q("Na semaforu pro chodce svítí zelená. Co uděláš před vstupem do vozovky?", ["Jdu se zavřenýma očima.", "Rozhlédnu se a ověřím bezpečí včetně odbočujících vozidel.", "Dívám se jen na telefon."], "Rozhlédnu se a ověřím bezpečí včetně odbočujících vozidel.", "Zelená dovoluje přecházení, ale stále sledujeme provoz. Přecházíme klidně, neběháme."),
        q("Chceš přejít za autobusem stojícím v zastávce. Co je bezpečnější?", ["Vyběhnout těsně za ním.", "Prolézt pod autobusem.", "Počkat, až odjede a bude dobrý rozhled, a zvolit bezpečné místo."], "Počkat, až odjede a bude dobrý rozhled, a zvolit bezpečné místo.", "Stojící autobus zakrývá výhled tobě i řidičům. Je-li poblíž přechod, využij ho."),
        q("Co si na kole nasadíš na hlavu?", ["Správně nasazenou a zapnutou cyklistickou přilbu.", "Jen kapuci místo přilby.", "Rozepnutou přilbu v ruce."], "Správně nasazenou a zapnutou cyklistickou přilbu.", "Přilba chrání hlavu pouze při správném použití. Dítě jezdí na bezpečném místě podle domluvy s dospělým."),
        q("Co znamená červená osmihranná značka s nápisem STOP?", ["Zákaz vstupu do knihovny.", "Stůj, dej přednost v jízdě.", "Místo pro hraní s míčem."], "Stůj, dej přednost v jízdě.", "Je to dopravní značka pro řidiče. Znalost značky nenahrazuje rozhlédnutí při přecházení."),
        q("Kde je vhodné hrát si s míčem?", ["Mezi zaparkovanými auty u silnice.", "Uprostřed příjezdové cesty.", "Na určeném hřišti mimo provoz vozidel."], "Na určeném hřišti mimo provoz vozidel.", "Místo ke hře vybíráme tak, abychom se nedostali do cesty vozidlům ani neohrožovali ostatní."),
        q("Které číslo v Česku přímo spojuje se zdravotnickou záchrannou službou?", ["155", "150", "158"], "155", "Zdravotnickou záchrannou službu přivoláme na 155. Voláme při vážném ohrožení zdraví, ne na zkoušku."),
        q("Které číslo v Česku přímo spojuje s hasiči?", ["158", "150", "155"], "150", "Hasiči mají tísňové číslo 150. Pomoc lze při mimořádné události přivolat také přes 112."),
        q("Které číslo v Česku přímo spojuje s Policií České republiky?", ["150", "155", "158"], "158", "Tísňové číslo Policie České republiky je 158. Pro společné evropské tísňové volání slouží 112."),
        q("Které jednotné evropské tísňové číslo můžeš použít při vážném ohrožení?", ["112", "118", "121"], "112", "Číslo 112 slouží pro skutečné tísňové situace v zemích Evropské unie. Nikdy na něj nevoláme jen pro zábavu."),
        q("Co sdělíš při skutečném volání o pomoc?", ["Pouze jméno oblíbené hry.", "Co se stalo a kde jsem; odpovídám na otázky operátora.", "Jen to, že nemám čas mluvit."], "Co se stalo a kde jsem; odpovídám na otázky operátora.", "Volej z bezpečného místa, popiš událost a místo a řiď se pokyny operátora. Tento kvíz nenacvičujeme skutečným voláním."),
        q("Neznámý člověk chce, abys s ním odešel/odešla, a je ti to nepříjemné. Co uděláš?", ["Odejdu s ním, aby se nezlobil.", "Slíbím, že to nikomu neřeknu.", "Odmítnu a vyhledám pomoc důvěryhodného dospělého."], "Odmítnu a vyhledám pomoc důvěryhodného dospělého.", "Máš právo odmítnout nepříjemný kontakt. Totéž platí i u známého člověka, pokud se necítíš bezpečně."),
        q("Učitel při nácviku evakuace vyzve třídu k odchodu. Jak se zachováš?", ["Klidně následuji jeho pokyny a nevracím se pro věci.", "Schovám se, aby mě musel hledat.", "Vrátím se sám/sama pro hračku."], "Klidně následuji jeho pokyny a nevracím se pro věci.", "Při evakuaci držíme skupinu a posloucháme pokyny učitele nebo záchranářů. Bezpečí má přednost před věcmi.")
      ]
    },
    {
      id: "world-3-music-rytmus-noty", grade: 3, mode: "music",
      title: "Rytmus, notová osnova a délky not",
      questions: [
        q("Kolik linek má běžná notová osnova?", ["Čtyři.", "Pět.", "Šest."], "Pět.", "Notová osnova má pět linek a čtyři mezery mezi nimi. Noty můžeme psát na linky i do mezer."),
        q("Co pomáhá určit houslový klíč na začátku osnovy?", ["Jména a výšku zapsaných tónů.", "Barvu hudebního nástroje.", "Počet zpěváků ve třídě."], "Jména a výšku zapsaných tónů.", "Houslový klíč určuje polohu tónu g na druhé lince, a tím pomáhá číst další tóny."),
        q("Počítáme čtvrťovou notu na jednu dobu. Kolik dob trvá půlová?", ["Jednu.", "Čtyři.", "Dvě."], "Dvě.", "Půlová nota trvá jako dvě čtvrťové. Délky porovnáváme při stejném tempu."),
        q("Počítáme čtvrťovou notu na jednu dobu. Kolik dob trvá celá?", ["Dvě.", "Čtyři.", "Osm."], "Čtyři.", "Celá nota trvá jako čtyři čtvrťové nebo dvě půlové."),
        q("Kolik osminových not trvá stejně dlouho jako jedna čtvrťová?", ["Dvě.", "Tři.", "Čtyři."], "Dvě.", "Dvě osminové mají dohromady délku jedné čtvrťové. Vše porovnáváme při stejném tempu."),
        q("Co znamená pomlka v hudbě?", ["Místo, kde se musí křičet.", "Konec každé písně.", "Předepsané ticho určité délky."], "Předepsané ticho určité délky.", "I během pomlky pokračuje počítání dob, pouze nevytváříme tón."),
        q("Kolik čtvrťových dob má jeden takt označený 2/4?", ["Čtyři.", "Dvě.", "Osm."], "Dvě.", "Ve dvoučtvrťovém taktu počítáme dvě čtvrťové doby, například raz, dva.")
      ],
      activity: {
        title: "Tlesk, držení a ticho",
        text: "Odlož zařízení. Vsedě odpočítávej rovnoměrně raz, dva, tři, čtyři. Nejprve na každou dobu jemně tleskni. Potom tleskni jen na raz a tři a nech mezi nimi dvě stejně dlouhé mezery: znázorníš dvě půlové délky. Nakonec na raz tleskni a na další doby nech ticho. Na papír nakresli pět linek osnovy a ukaž jednu mezeru. Popiš, kterou část sis vyzkoušel/a; přesnost výkonu se tu neznámkuje."
      }
    },
    {
      id: "world-3-music-hlas-nastroje", grade: 3, mode: "music",
      title: "Hlas, nástroje a hudební ozvěna",
      questions: [
        q("Jak vzniká zvuk při běžné hře na zobcovou flétnu?", ["Pouze třením smyčce o strunu.", "Pouze úderem do blány.", "Proudem vzduchu, který rozechvívá vzduch v nástroji."], "Proudem vzduchu, který rozechvívá vzduch v nástroji.", "Flétna patří mezi dechové nástroje. Její otvory pomáhají měnit výšku tónu."),
        q("Který nástroj patří mezi strunné?", ["Housle.", "Triangl.", "Bubínek."], "Housle.", "Housle mají struny, které se rozeznívají smyčcem nebo drnkáním."),
        q("Který nástroj se hodí pro jednoduchý rytmický doprovod údery?", ["Zobcová flétna.", "Dřívka.", "Lesní roh."], "Dřívka.", "Dřívka rozezníváme jemnými údery o sebe. Sílu hry přizpůsobíme ostatním."),
        q("Co znamená zpívat v jednohlase?", ["Každý zpívá jinou píseň.", "Zpěváci nesmějí dýchat.", "Zpěváci společně zpívají stejnou melodii."], "Zpěváci společně zpívají stejnou melodii.", "Při jednohlasu sledujeme společnou melodii i začátky a konce frází."),
        q("Co měníme, když stejnou píseň zahrajeme rychleji?", ["Tempo.", "Počet strun na nástroji.", "Barvu papíru s notami."], "Tempo.", "Tempo vyjadřuje rychlost hudby. Hlasitost je jiná vlastnost a nemusí se změnit."),
        q("Jak se připravíš na krátkou pěveckou frázi?", ["Napnu krk a zakřičím.", "Pohodlně se narovnám a klidně se nadechnu.", "Zadržím dech co nejdéle."], "Pohodlně se narovnám a klidně se nadechnu.", "Uvolněné držení těla, přirozený dech a zřetelná výslovnost pomáhají pohodlnému zpěvu."),
        q("Co je kánon?", ["Píseň bez jakékoli melodie.", "Jeden dlouhý úder do bubnu.", "Stejná melodie, kterou skupiny začnou zpívat postupně."], "Stejná melodie, kterou skupiny začnou zpívat postupně.", "Skupiny v kánonu vstupují v různý čas. Nejprve se každá naučí svou melodii v jednohlase.")
      ],
      activity: {
        title: "Zpívaná otázka a odpověď",
        text: "Odlož zařízení a pohodlně se posaď. Na slabiku la si tiše zazpívej krátkou vlastní melodii a zopakuj ji jako ozvěnu. Zkus stejnou melodii trochu pomaleji, nikoli hlasitěji. Pokud chceš, pozvi druhého člověka: jeden zazpívá otázku a druhý odpoví. Při nepohodlí hlas nepřemáhej, místo zpěvu můžeš jemně vytleskat rytmus. Nakonec řekni, co se při změně tempa změnilo."
      }
    },
    {
      id: "world-3-art-barvy-kompozice", grade: 3, mode: "art",
      title: "Míchání barev a uspořádání obrázku",
      questions: [
        q("Která barva obvykle vznikne smícháním červené a žluté školní barvy?", ["Zelená.", "Oranžová.", "Modrá."], "Oranžová.", "U běžných školních barev vznikají oranžové odstíny. Jejich podobu ovlivní poměr obou barev."),
        q("Co se obvykle stane s červenou temperou po přidání bílé?", ["Zesvětlí do růžového odstínu.", "Vždy zčerná.", "Změní se v průhledné sklo."], "Zesvětlí do růžového odstínu.", "Bílá tempera barvu zesvětluje. Výsledek můžeš ovlivnit postupným přidáváním malého množství."),
        q("Která dvojice bývá řazena mezi teplé barvy?", ["Modrá a modrozelená.", "Bílá a černá.", "Červená a oranžová."], "Červená a oranžová.", "Teplé barvy často připomínají oheň a slunce. Je to výtvarné označení, ne teplota papíru."),
        q("Co ve výtvarné práci znamená kompozice?", ["Jen název použitého štětce.", "Uspořádání částí do celku.", "Pouze úklid kelímku."], "Uspořádání částí do celku.", "Rozhoduješ, kam umístíš tvary, kolik jim necháš místa a co na obrázku vynikne."),
        q("Jak můžeš na obrázku zvýraznit hlavní postavu?", ["Odlišit ji velikostí nebo barvou od okolí.", "Vždy ji úplně zakrýt.", "Odstranit všechny její části."], "Odlišit ji velikostí nebo barvou od okolí.", "Kontrast velikosti, barvy nebo polohy může přitáhnout pozornost. Existuje více dobrých výtvarných řešení."),
        q("Co uděláš před použitím další barvy ve vodové malbě, pokud ji nechceš zašpinit?", ["Ponořím štětec do všech barev najednou.", "Natřu barvu na oblečení.", "Vypláchnu štětec a upravím množství vody."], "Vypláchnu štětec a upravím množství vody.", "Čistý štětec pomáhá udržet barvy oddělené. Pro míchání použij paletu nebo volné místo v misce.")
      ],
      activity: {
        title: "Barevná zahrada",
        text: "Zakryj pracovní plochu. Připrav školní barvy, papír, štětec a stabilní kelímek vody mimo zařízení. Smíchej malé množství žluté s červenou a vedle zkus jiný poměr. Ze vzniklých odstínů namaluj zahradu s jednou výraznější rostlinou a menšími kolem. Nemáš barvy? Překryj lehké vrstvy pastelek a porovnej výsledek. Pojmenuj svou volbu hlavního místa obrázku a ukliď pomůcky."
      }
    },
    {
      id: "world-3-art-linie-prostor", grade: 3, mode: "art",
      title: "Linie, prostor a různé techniky",
      questions: [
        q("Co je hlavním prostředkem kresby tužkou?", ["Pouze lepení textilu.", "Pouze skládání krabic.", "Linie a stopy tužky."], "Linie a stopy tužky.", "Kresba využívá čáry, šrafování i plochy. Síla a hustota stop mění výsledný výraz."),
        q("Co vzniká modelováním z modelovací hmoty?", ["Prostorový tvar, který můžeme prohlížet z více stran.", "Jen tištěný text.", "Vždy pouze plochá čára."], "Prostorový tvar, který můžeme prohlížet z více stran.", "Modelování pracuje s objemem. Kresba na papíře zobrazuje tvar na ploše."),
        q("Jak můžeš v kresbě naznačit, že jeden strom stojí před druhým?", ["Napíšu oba stromy jen do nadpisu.", "Bližší strom částečně překryje vzdálenější.", "Oba stromy vždy vymažu."], "Bližší strom částečně překryje vzdálenější.", "Překrývání tvarů je jeden způsob, jak na ploše naznačit prostor."),
        q("Jak vytvoříš otisk listu barvou?", ["Nakreslím jen nápis list.", "Položím list vedle papíru bez dotyku.", "Nanáším trochu barvy na list a jemně jej přitisknu na papír."], "Nanáším trochu barvy na list a jemně jej přitisknu na papír.", "Otisk přenáší stopu povrchu na papír. Používáme bezpečný čistý materiál a školní barvy."),
        q("Jak může komiks vyprávět jednoduchý děj?", ["Posloupností obrázků, které na sebe navazují.", "Jen jednou náhodnou cenovkou.", "Vždy bez jakéhokoli pořadí."], "Posloupností obrázků, které na sebe navazují.", "Navazující políčka ukazují postup událostí; mohou obsahovat také krátké bubliny s řečí."),
        q("Dva lidé vidí v abstraktním obrázku něco jiného. Co z toho plyne?", ["Oba musí obrázek zahodit.", "Mohou své různé pohledy popsat a porovnat.", "Správný je vždy pohled staršího."], "Mohou své různé pohledy popsat a porovnat.", "Výtvarné dílo může vyvolat odlišné představy. Při rozhovoru vysvětlujeme, čeho jsme si všimli.")
      ],
      activity: {
        title: "Strom na papíře i v prostoru",
        text: "Tužkou nakresli dva stromy tak, aby jeden druhý částečně překrýval. Vyzkoušej různé čáry pro kůru a korunu. Potom z čistého papíru zmačkej a poskládej malý prostorový strom; můžeš použít lepicí tyčinku. Prohlédni jej zepředu i zezadu. Řekni, co jde ukázat na prostorovém stromě jinak než na kresbě. Vlastní podobu stromu zvol podle sebe."
      }
    },
    {
      id: "world-3-sport-rozhybani", grade: 3, mode: "sport",
      title: "Rozhýbání, pohyb a uklidnění",
      questions: [
        q("Proč před větší pohybovou aktivitou začínáme lehkým rozhýbáním?", ["Abychom postupně připravili tělo na pohyb.", "Abychom už nikdy nepotřebovali pít.", "Abychom mohli ignorovat bolest."], "Abychom postupně připravili tělo na pohyb.", "Příprava začíná lehkými pohyby. Náročnost přizpůsobíme svým možnostem a pokynům učitele."),
        q("Jak má vypadat jemné protažení?", ["Trhavě a přes bolest.", "Klidně, jen do příjemného rozsahu.", "Se soutěží, kdo vydrží větší bolest."], "Klidně, jen do příjemného rozsahu.", "Neporovnáváme se s druhými a nepřemáháme nepohodlí. Při bolesti přestaneme."),
        q("Co uděláš po dokončení svižné hry při tělocviku?", ["Začnu hned další závod naplno.", "Zadržím dech.", "Postupně zvolním a klidně se vydýchám."], "Postupně zvolním a klidně se vydýchám.", "Uklidnění patří k pohybové činnosti stejně jako příprava před ní."),
        q("Co je vhodné obutí pro pohyb v tělocvičně?", ["Obuv odpovídající povrchu, která dobře drží na noze.", "Rozvázané boty bez ohledu na povrch.", "Kluzké pantofle."], "Obuv odpovídající povrchu, která dobře drží na noze.", "Vhodné obutí a zavázané tkaničky pomáhají bezpečnému pohybu. Řídíme se pravidly prostoru."),
        q("Co můžeš udělat mezi dvěma delšími úkoly vsedě?", ["Pokračovat bez jakéhokoli odpočinku celý den.", "Zařadit krátkou bezpečnou pohybovou přestávku.", "Běhat po schodech s tabletem v ruce."], "Zařadit krátkou bezpečnou pohybovou přestávku.", "Stačí na chvíli změnit polohu a příjemně se rozhýbat. Zařízení necháme bezpečně odložené."),
        q("Jak poznáš vhodnou náročnost krátkého domácího rozhýbání?", ["Musí být těžší než u všech spolužáků.", "Musí vždy bolet.", "Odpovídá mým možnostem a je mi při něm dobře."], "Odpovídá mým možnostem a je mi při něm dobře.", "Každý má jiné pohybové možnosti. Domácí úkol není závod ani lékařské posouzení kondice.")
      ],
      activity: {
        title: "Krátká pohybová přestávka",
        text: "Odlož zařízení na stůl. Zkontroluj volný neklouzavý prostor a řiď se případnými omezeními od dospělého. Udělej pět pomalých kroků na místě, pětkrát jemně zvedni a spusť ramena a nakonec uvolni ruce a klidně dýchej. Vsedě na pevné židli můžeš kroky nahradit střídavým zvedáním pat. Nic nedělej přes bolest; při nepohodlí přestaň a řekni to dospělému. Potom popiš svůj pocit, bez porovnávání s ostatními."
      }
    },
    {
      id: "world-3-sport-koordinace-fairplay", grade: 3, mode: "sport",
      title: "Koordinace, spolupráce a fair play",
      questions: [
        q("Co znamená koordinace pohybu?", ["Jen počet získaných medailí.", "Sladění pohybů různých částí těla.", "Pouze síla hlasu."], "Sladění pohybů různých částí těla.", "Koordinaci využíváme třeba při chytání míče nebo střídání pohybů rukou a nohou."),
        q("Co uděláte před novou společnou hrou?", ["Domluvíte si pravidla a signál pro zastavení.", "Každý si potají zvolí jiná pravidla.", "Začnete bez vymezení prostoru."], "Domluvíte si pravidla a signál pro zastavení.", "Jasná pravidla, bezpečný prostor a společné signály pomáhají spolupráci."),
        q("Spoluhráč se teprve učí přihrávat. Jak mu pomůžeš?", ["Vyřadím ho ze všech her.", "Zesměšním jeho pokus.", "Přihrávku zjednoduším a povzbudím ho."], "Přihrávku zjednoduším a povzbudím ho.", "Přiměřená obtížnost a povzbuzení dávají spoluhráči možnost zlepšovat se."),
        q("Co je příkladem fair play po prohře?", ["Urazit soupeře.", "Pogratulovat a ocenit společnou hru.", "Schovat soupeři pomůcky."], "Pogratulovat a ocenit společnou hru.", "Férové chování platí při výhře i prohře. O případné neshodě mluvíme klidně."),
        q("Na signál STOP se při hře zastavíte. Kdy pokračujete?", ["Až po domluveném pokynu, když je prostor bezpečný.", "Hned tajně za zády učitele.", "Když někdo začne strkat do ostatních."], "Až po domluveném pokynu, když je prostor bezpečný.", "Reakce na společný signál patří k bezpečné organizaci pohybových činností."),
        q("Co je vhodný osobní cíl při nácviku nového pohybu?", ["Za každou cenu porazit každého.", "Zopakovat výkon přes bolest.", "Zkoušet pohyb podle svých možností a všímat si vlastního pokroku."], "Zkoušet pohyb podle svých možností a všímat si vlastního pokroku.", "Učení pohybu vyžaduje čas. Rozdílné schopnosti nejsou důvodem k posměchu ani k nátlaku.")
      ],
      activity: {
        title: "Pohybová ozvěna vsedě",
        text: "Zařízení nech na stole a posaď se na pevnou židli s chodidly na podlaze. Jemně se pravou dlaní dotkni levého stehna a levou pravého. Zopakuj tuto dvojici pětkrát pomalu, jen pokud je příjemná; pohyb můžeš zmenšit. S partnerem se vystřídejte v ukazování jednoduché ozvěny rukama a předem si domluvte STOP. Sám/sama můžeš zopakovat vlastní vzor. Řekni, co jsi zkusil/a a jak jste se střídali. Při bolesti přestaň a oslov dospělého."
      }
    },
    {
      id: "world-3-crafts-material-plan", grade: 3, mode: "crafts",
      title: "Materiál, plán a jednoduchá konstrukce",
      questions: [
        q("Co pomůže před stavbou modelu podle návodu?", ["Přeskočit všechny obrázky.", "Smíchat dílky s odpadky.", "Prohlédnout postup a připravit díly."], "Prohlédnout postup a připravit díly.", "Plán, návod nebo jednoduchý náčrt pomáhá určit pořadí práce a potřebný materiál."),
        q("Který materiál se hodí pro měkký látkový praporek?", ["Textil.", "Kámen.", "Tabulka skla."], "Textil.", "Textil se ohýbá a může vlát. Vlastnosti materiálu vybíráme podle účelu výrobku."),
        q("Jak můžeš zpevnit papírový pás pro malý model mostu?", ["Rozmočit ho před stavbou.", "Vytvořit podélné přehyby jako harmoniku.", "Roztrhat ho na malé kousky bez spojení."], "Vytvořit podélné přehyby jako harmoniku.", "Skládáním měníme tvar papíru. Přehyby mohou zvýšit jeho tuhost, což ověříme jemným pokusem."),
        q("Co uděláš, když potřebuješ proříznout silný karton ostrým nožem?", ["Přidržím ho na koleni a zkusím to sám/sama.", "Půjdu s nožem mezi ostatní děti.", "Požádám dospělého; sám/sama použiji bezpečnější postup."], "Požádám dospělého; sám/sama použiji bezpečnější postup.", "Ostrý nůž ani tavná pistole nepatří do samostatného dětského úkolu. Můžeme zvolit tenčí papír a skládání."),
        q("Papírový model se kácí. Jak pokračovat?", ["Prohlédnout základnu, upravit ji a znovu opatrně vyzkoušet.", "Hned prohlásit, že další pokus nemá smysl.", "Postavit na něj těžký předmět nad hlavou."], "Prohlédnout základnu, upravit ji a znovu opatrně vyzkoušet.", "Zkoušení a úpravy patří k práci. Malý model testujeme jen na stole s lehkými bezpečnými předměty."),
        q("Co patří k dokončení práce s lepidlem a nůžkami?", ["Nechat nůžky otevřené na zemi.", "Uzavřít lepidlo, uklidit nástroje a roztřídit zbytky.", "Smést všechny pomůcky do koše."], "Uzavřít lepidlo, uklidit nástroje a roztřídit zbytky.", "Úklid chrání pomůcky a připraví bezpečné místo pro další činnost.")
      ],
      activity: {
        title: "Most z přehýbaného papíru",
        text: "Na stole polož dvě zavřené knihy stejné výšky s malou mezerou. Nakresli jednoduchý plán mostu. Přes mezeru polož obyčejný list a pozoruj jej. Potom list podélně poskládej do harmoniky a polož stejně. Zkus doprostřed opatrně položit malý papírový čtvereček a porovnej průhyb. Most je jen model: neopírej se o něj a nepoužívej těžké předměty. Nemusíš nic stříhat. Popiš svou úpravu a ukliď."
      }
    },
    {
      id: "world-3-crafts-pestovani-jidlo", grade: 3, mode: "crafts",
      title: "Péče o rostliny a jednoduché stolování",
      questions: [
        q("Co zjistíš před zalitím pokojové rostliny?", ["Jen barvu stolu.", "Její potřeby a vlhkost půdy.", "Kolik písní umím."], "Její potřeby a vlhkost půdy.", "Zálivka závisí na druhu rostliny a podmínkách. Když si nejsi jistý/jistá, poraď se s dospělým."),
        q("Jak nejlépe zaznamenáš růst vyseté rostliny?", ["Zapíšu datum a přidám kresbu nebo měření výšky.", "Každý den vytrhnu kořeny.", "Zapíšu jen své přání bez pozorování."], "Zapíšu datum a přidám kresbu nebo měření výšky.", "Záznamy ze stejného místa a pravidelných pozorování pomohou porovnat změny."),
        q("Co uděláš po práci s hlínou a před přípravou svačiny?", ["Otřu ruce jen do pečiva.", "Pouze si převléknu ponožky.", "Umyji si ruce mýdlem a připravím čistou pracovní plochu."], "Umyji si ruce mýdlem a připravím čistou pracovní plochu.", "Zemina nepatří do jídla. Pěstitelské pomůcky držíme odděleně od nádobí a potravin."),
        q("Jak připravíš jablko ke svačině?", ["Otřu ho o zem.", "Omyji ho pitnou vodou; případné krájení nechám dospělému.", "Nastříkám ho čisticím prostředkem."], "Omyji ho pitnou vodou; případné krájení nechám dospělému.", "Ovoce myjeme pitnou vodou. Ostré nástroje v tomto domácím úkolu používá dospělý."),
        q("Co uděláš při výběru jídla, pokud máš potravinovou alergii?", ["Ověřím s dospělým, že je pro mě potravina vhodná.", "Ochutnám neznámé jídlo bez domluvy.", "Budu předpokládat, že každé pečivo má stejné složení."], "Ověřím s dospělým, že je pro mě potravina vhodná.", "Složení potravin se liší. Výběr svačiny přizpůsobíme známým alergiím a pokynům dospělého."),
        q("Jak se chováme při společném stolování?", ["Saháme ostatním do talíře.", "Mluvíme s plnými ústy a strkáme do souseda.", "Jíme v klidu, prosíme o podání a respektujeme ostatní."], "Jíme v klidu, prosíme o podání a respektujeme ostatní.", "Ohleduplné stolování a čisté nádobí zpříjemňují společné jídlo.")
      ],
      activity: {
        title: "Rostlina a místo pro svačinu",
        text: "S dospělým vyber známou bezpečnou pokojovou rostlinu. Prohlédni ji, nakresli jeden list a zapiš datum; o zalití rozhodněte podle jejích potřeb. Pěstitelské věci odlož, umyj si ruce a očisti stůl. Připrav talířek, hrnek s pitnou vodou a čistý ubrousek. S dospělým vyber vhodnou svačinu s ohledem na alergie, například omyté ovoce a pečivo; případné krájení udělá dospělý. Po jídle ukliď a popiš svou práci."
      }
    },
    {
      id: "world-3-digital-vzory-navody", grade: 3, mode: "digital",
      title: "Volitelné: vzory a přesné pokyny",
      questions: [
        q("Jak pokračuje opakující se vzor červená, modrá, modrá, červená, modrá, modrá?", ["Červená.", "Modrá.", "Zelená."], "Červená.", "Opakuje se trojice červená, modrá, modrá. Po celé trojici začínáme znovu červenou."),
        q("Který pokyn je pro kreslícího pomocníka nejpřesnější?", ["Udělej to nějak pěkně.", "Nakresli tři malé kruhy vedle sebe.", "Nakresli tamto."], "Nakresli tři malé kruhy vedle sebe.", "Přesný pokyn uvádí činnost, počet i umístění. Pomocník nemusí hádat, co jsme mysleli."),
        q("Plníš návod: nakresli čtverec, pod něj kruh, pak kruh vybarvi. Co uděláš druhé?", ["Vybarvím čtverec.", "Nakreslím čtverec.", "Nakreslím kruh pod čtverec."], "Nakreslím kruh pod čtverec.", "U postupu záleží na pořadí kroků. Druhým krokem je nakreslení kruhu."),
        q("Jak zkrátíš návod: tleskni, tleskni, tleskni, tleskni?", ["Čtyřikrát zopakuj tlesknutí.", "Dvakrát zopakuj tlesknutí.", "Jednou tleskni a skonči."], "Čtyřikrát zopakuj tlesknutí.", "Opakování stejných kroků lze popsat počtem opakování."),
        q("Výsledek papírového návodu neodpovídá záměru. Jak hledat chybu?", ["Vždy zahodit všechny pomůcky.", "Projít postup krok za krokem a upravit chybný krok.", "Přidat náhodné kroky bez kontroly."], "Projít postup krok za krokem a upravit chybný krok.", "Ověření postupu a oprava pomáhají při práci s papírem i s programy."),
        q("Pomocník stojí na políčku a dívá se nahoru. Otočí se doprava na místě. Co se změní?", ["Přesune se automaticky o dvě pole.", "Zmizí políčko, na kterém stojí.", "Směr pohledu, ale ne políčko."], "Směr pohledu, ale ne políčko.", "Otočení na místě a krok vpřed jsou různé pokyny. Přesné rozlišení brání nedorozumění.")
      ],
      activity: {
        title: "Papírový pomocník",
        text: "Na papír nakresli malou čtvercovou síť a jako pomocníka použij papírovou šipku. Napiš krátký postup z pokynů krok vpřed a otoč se doprava na místě. Proveď jej šipkou, ne chozením po pokoji. Pokud výsledek překvapí, uprav jeden krok a zkus postup znovu ze stejného začátku. Popiš, co se změnilo. Jde o dobrovolné rozšíření."
      }
    },
    {
      id: "world-3-digital-soukromi", grade: 3, mode: "digital",
      title: "Volitelné: soukromí a bezpečné sdílení",
      questions: [
        q("Který údaj nepatří do veřejného herního chatu?", ["Název oblíbené barvy.", "Domácí adresa a telefonní číslo.", "Smyšlená přezdívka bez osobních údajů."], "Domácí adresa a telefonní číslo.", "Adresa a telefon jsou osobní údaje. Před jejich poskytnutím se poraď s důvěryhodným dospělým."),
        q("Hráč chce tvé heslo a slibuje odměnu. Co uděláš?", ["Heslo mu pošlu.", "Zveřejním heslo všem.", "Heslo neposkytnu a poradím se s dospělým."], "Heslo neposkytnu a poradím se s dospělým.", "Heslo chrání účet. Slib odměny není důvod k jeho sdílení s cizím hráčem."),
        q("Chceš zveřejnit fotografii spolužáka. Co je správné?", ["Respektovat jeho souhlas a pravidla domluvená s dospělým.", "Zveřejnit ji i přes jeho nesouhlas.", "Připsat k ní jeho adresu bez zeptání."], "Respektovat jeho souhlas a pravidla domluvená s dospělým.", "Soukromí ostatních respektujeme stejně jako vlastní. Odmítnutí zveřejnění je třeba přijmout."),
        q("Na obrazovce se objeví nepříjemná zpráva. Co můžeš udělat?", ["Musím na ni dál odpovídat.", "Přestanu odpovídat a ukážu ji důvěryhodnému dospělému.", "Pošlu odesílateli své další osobní údaje."], "Přestanu odpovídat a ukážu ji důvěryhodnému dospělému.", "Nemusíš zvládnout vše sám/sama. Dospělý pomůže se zablokováním, nahlášením nebo dalším postupem."),
        q("Ve hře se objeví tlačítko koupit. Co uděláš před potvrzením?", ["Mačkám ho, dokud něco nezískám.", "Předpokládám, že všechny nákupy jsou zdarma.", "Zeptám se dospělého, který o nákupu rozhoduje."], "Zeptám se dospělého, který o nákupu rozhoduje.", "Virtuální věci mohou stát skutečné peníze. Nákupy provádíme jen podle domluvených pravidel."),
        q("Kdy lze věřit tvrzení jen proto, že je na internetu?", ["Samotné zveřejnění pravdivost nezaručuje.", "Vždy, když má barevný nadpis.", "Vždy, když slibuje dárek."], "Samotné zveřejnění pravdivost nezaručuje.", "Informaci můžeme ověřit v důvěryhodném zdroji a s dospělým. Překvapivý slib může být zavádějící.")
      ],
      activity: {
        title: "Vymyšlený profil na papíře",
        text: "Na papír vytvoř profil vymyšlené pohádkové postavy: přezdívku a oblíbenou barvu. Nepiš skutečnou adresu, heslo ani telefon žádného člověka. S dospělým si řekněte, které údaje byste veřejně nesdíleli, a vymyslete větu pro odmítnutí žádosti o heslo. Nic nikam neodesílej. Jde o dobrovolné rozšíření."
      }
    },
    {
      id: "world-2-digital-vzory-soukromi", grade: 2, mode: "digital",
      title: "Volitelné opakování: vzory a soukromí",
      questions: [
        q("Co následuje ve vzoru kruh, čtverec, kruh, čtverec?", ["Trojúhelník.", "Čtverec.", "Kruh."], "Kruh.", "Střídají se kruh a čtverec. Po čtverci přichází znovu kruh."),
        q("Návod říká: nakresli kruh a potom jej vybarvi. Co uděláš první?", ["Nakreslím kruh.", "Vybarvím ještě nenakreslený kruh.", "Otočím papír a skončím."], "Nakreslím kruh.", "Nejdřív vytvoříme tvar, pak ho můžeme vybarvit. Pořadí kroků pomáhá dokončit práci."),
        q("Který pokyn přesně říká, kolik teček nakreslit?", ["Nakresli nějaké tečky.", "Nakresli dvě tečky.", "Udělej něco na papír."], "Nakresli dvě tečky.", "Přesný počet pomáhá porozumět zadání bez hádání."),
        q("Cizí hráč chce vědět, kde přesně bydlíš. Co uděláš?", ["Pošlu mu adresu.", "Pošlu mu i telefon rodiče.", "Adresu neposkytnu a poradím se s důvěryhodným dospělým."], "Adresu neposkytnu a poradím se s důvěryhodným dospělým.", "Skutečnou adresu nesdělujeme cizím lidem v chatu. O pomoc se můžeš obrátit na dospělého."),
        q("Někdo ve hře nabízí dárek za tvé heslo. Co je bezpečné?", ["Heslo mu nedám a řeknu to dospělému.", "Heslo pošlu každému.", "Napíšu heslo do veřejné přezdívky."], "Heslo mu nedám a řeknu to dospělému.", "Heslo je soukromé a chrání účet. Slib dárku není důvod k jeho posílání cizím lidem."),
        q("Zpráva na obrazovce ti není příjemná. Co můžeš udělat?", ["Musím na ni odpovědět za každou cenu.", "Přestat odpovídat a požádat důvěryhodného dospělého o pomoc.", "Poslat odesílateli další tajné údaje."], "Přestat odpovídat a požádat důvěryhodného dospělého o pomoc.", "Když tě něco zneklidní, nemusíš pokračovat. Dospělý ti může pomoci.")
      ],
      activity: {
        title: "Vzor pro smyšlenou postavu",
        text: "Na papír střídej kruh a čtverec, až nakreslíš šest tvarů. Vymysli postavě přezdívku, která neobsahuje skutečné jméno, adresu ani telefon. Dospělému řekni, koho bys požádal/a o pomoc s nepříjemnou zprávou. Nic neodesílej a žádné skutečné heslo nepiš. Jde o dobrovolné rozšíření."
      }
    }
  ];
}());
