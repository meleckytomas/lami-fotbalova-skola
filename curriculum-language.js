(function () {
  "use strict";

  // Scope: ZS Bilovec, Komenskeho, SVP 2024, pp. 30-32 and 48 (years 1-3).
  // Tables: prompt, answer, two distractors, explanation, optional metadata.
  const topics = [];
  function topic(id, grade, mode, title, rows, activity) {
    const questions = rows.map(([question, answer, wrong1, wrong2, explanation, extra], index) => {
      const choices = [answer, wrong1, wrong2];
      const offset = index % choices.length;
      const options = choices.slice(offset).concat(choices.slice(0, offset));
      return Object.assign({ question, options, correctAnswer: answer, explanation }, extra || {});
    });
    const entry = { id, grade, mode, title, questions };
    if (activity) entry.activity = activity;
    topics.push(entry);
  }
  function reading(passage, rows) {
    return rows.map((row) => row.slice(0, 5).concat({ passage }));
  }
  function english(rows) {
    return rows.map((row) => {
      const result = row.slice(0, 5);
      if (row[5]) result.push({ speak: row[5], language: "en-GB" });
      return result;
    });
  }

  topic("cz2-letters-syllables", 2, "czech", "Písmena, slova a slabiky", [
    ["Které slovo začíná písmenem M?", "máma", "táta", "kolo", "Slovo máma začíná písmenem m."],
    ["Kolik slabik má slovo kočka?", "2", "1", "3", "Vytleskej koč-ka: dvě slabiky."],
    ["Jak rozdělíš slovo lavice na slabiky?", "la-vi-ce", "lav-ice", "l-avi-ce", "Lavice má tři slabiky: la-vi-ce."],
    ["Které slovo má jednu slabiku?", "les", "škola", "malina", "Les vyslovíme jako jednu slabiku."],
    ["Kolik slov má věta „Lami kopl míč.“?", "3", "2", "4", "Počítáme slova Lami, kopl, míč."],
    ["Které písmeno je v abecedě hned po A?", "B", "D", "Z", "Začátek abecedy je A, B, C, Č."],
    ["Která samohláska je dlouhá?", "á", "a", "e", "Čárka ve slově máma označuje dlouhé á."]
  ]);

  topic("cz2-hard-soft", 2, "czech", "Tvrdé a měkké souhlásky", [
    ["Doplň: ž_rafa.", "i", "y", "ý", "Žirafa se píše s i po měkkém ž."],
    ["Doplň: r_ba.", "y", "i", "í", "Ryba se píše s y po tvrdém r."],
    ["Doplň: ch_ba.", "y", "i", "í", "Chyba se píše s y po tvrdém ch."],
    ["Doplň: ž_žala.", "í", "y", "ý", "Žížala má po ž dlouhé í."],
    ["Která souhláska je měkká?", "č", "k", "h", "Č patří mezi měkké souhlásky."],
    ["Která souhláska je tvrdá?", "k", "š", "ř", "K patří mezi tvrdé souhlásky."],
    ["Doplň: Na keři dozrávají červené š_pky.", "í", "y", "ý", "Ve slově šípky píšeme po měkkém š dlouhé í."]
  ]);

  topic("cz2-u-syllable-spelling", 2, "czech", "Ú, ů a slabiky s ě", [
    ["Doplň: V _terý jdeme plavat.", "ú", "ů", "u", "Úterý začíná dlouhým ú s čárkou."],
    ["Doplň: Na louce stojí k_ň.", "ů", "ú", "u", "Kůň má dlouhé ů s kroužkem."],
    ["Které slovo je napsané správně?", "děti", "ďeti", "deti", "Píšeme děti, se slabikou dě."],
    ["Vyber správné slovo pro malé mládě psa.", "štěně", "šťeňě", "šteně", "Píšeme štěně: tě i ně mají písmeno ě."],
    ["Doplň: Na louce roste kv_tina.", "ě", "e", "i", "Květina se píše se slabikou vě."],
    ["Vyber správně napsané slovo.", "město", "mněsto", "mesto", "Píšeme město se slabikou mě."]
  ]);

  topic("cz2-sentences-names", 2, "czech", "Věty a vlastní jména", [
    ["Která věta má správný začátek i tečku?", "Vojta běží.", "vojta běží.", "Vojta běží", "Větu začínáme velkým písmenem a zde ukončíme tečkou."],
    ["Které znaménko patří za otázku Kde je míč?", "?", ".", ",", "Otázku ukončíme otazníkem."],
    ["Která věta něco oznamuje?", "Lami čte.", "Kde je Lami?", "Lami, pojď sem!", "Věta „Lami čte.“ nám sděluje, co Lami dělá."],
    ["Která věta vyjadřuje rozkaz?", "Zavři dveře!", "Dveře jsou modré.", "Jsou dveře otevřené?", "Zavři dveře! vyzývá k činnosti."],
    ["Jak napíšeme jméno dívky?", "Anička", "anička", "aNička", "Vlastní jméno Anička začíná velkým A."],
    ["Pes se jmenuje Alík. Které slovo je jeho vlastní jméno?", "Alík", "pes", "jmenuje", "Alík je jméno jednoho konkrétního psa."]
  ]);

  topic("cz2-word-meanings", 2, "czech", "Význam slov a rýmy", [
    ["Jaký je opak slova malý?", "velký", "kulatý", "zelený", "Malý a velký mají opačný význam."],
    ["Které slovo znamená skoro totéž co rychlý?", "svižný", "pomalý", "tichý", "Svižný znamená rychlý, čilý."],
    ["Jak společně pojmenujeme psa, kočku a koně?", "zvířata", "barvy", "nábytek", "Pes, kočka i kůň jsou zvířata."],
    ["Co nepatří mezi ovoce?", "mrkev", "jablko", "hruška", "Mrkev je zelenina, jablko a hruška jsou ovoce."],
    ["Které slovo se rýmuje se slovem míč?", "klíč", "kolo", "ruka", "Míč a klíč mají podobně znějící konce."],
    ["Které slovo označuje činnost?", "skáče", "lavice", "zelený", "Skáče říká, co někdo dělá."]
  ], { title: "Rým do sešitu", text: "Napiš rukou dvojici míč - klíč. Vymysli k ní krátkou říkanku a řekni ji nahlas. Zkontroluj, zda jsou obě slova čitelná." });

  topic("en2-greetings", 2, "english", "Anglické pozdravy a poděkování", english([
    ["Co znamená Hello?", "Ahoj.", "Děkuji.", "Prosím.", "Hello je pozdrav ahoj.", "Hello!"],
    ["Co znamená Thank you?", "Děkuji.", "Dobrou noc.", "Ano.", "Thank you používáme při poděkování.", "Thank you."],
    ["Co řekneš při loučení?", "Goodbye!", "Thank you!", "Good morning!", "Goodbye je pozdrav při loučení.", "Goodbye!"],
    ["Co znamená I am Vojta?", "Jsem Vojta.", "Mám míč.", "Vidím Vojtu.", "I am znamená já jsem.", "I am Vojta."],
    ["Jak se řekne anglicky prosím při žádosti?", "please", "hello", "dog", "Please přidáváme ke zdvořilé žádosti.", "A book, please."],
    ["Co můžeš odpovědět na Thank you?", "You're welcome.", "Good night.", "I am a dog.", "You're welcome. znamená Není zač.", "Thank you. You're welcome."]
  ]));

  topic("en2-numbers-colours", 2, "english", "Anglická čísla a barvy", english([
    ["Co znamená red?", "červená", "modrá", "zelená", "Red znamená červená.", "The ball is red."],
    ["Co znamená blue?", "modrá", "žlutá", "černá", "Blue znamená modrá.", "The book is blue."],
    ["Jak se řekne zelená?", "green", "red", "white", "Green znamená zelená.", "The pen is green."],
    ["Které číslo je five?", "5", "2", "9", "Five je pět.", "I have five pens."],
    ["Jak se anglicky řekne sedm?", "seven", "three", "ten", "Sedm je seven.", "Seven."],
    ["Co znamená ten?", "10", "1", "6", "Ten je deset.", "Ten."]
  ]));

  topic("en2-simple-sentences", 2, "english", "Zvířata, věci a krátké věty", english([
    ["Co znamená dog?", "pes", "kočka", "kniha", "Dog je pes.", "I see a dog."],
    ["Co znamená cat?", "kočka", "míč", "mléko", "Cat je kočka.", "I see a cat."],
    ["Co znamená I have a ball?", "Mám míč.", "Jsem míč.", "Čtu knihu.", "I have a ball. znamená Mám míč.", "I have a ball."],
    ["Vyber překlad: Mám psa.", "I have a dog.", "I am a dog.", "I see a book.", "I have říká, že něco mám.", "I have a dog."],
    ["Co znamená I like apples?", "Mám rád jablka.", "Vidím kočky.", "Jsem ve škole.", "I like apples. vyjadřuje, že mi chutnají jablka.", "I like apples."],
    ["Co znamená Touch your head?", "Dotkni se hlavy.", "Otevři knihu.", "Sedni si.", "Head je hlava a touch znamená dotkni se.", "Touch your head."]
  ]));

  topic("cz3-alphabet-spelling", 3, "czech", "Abeceda a opakování pravopisu", [
    ["Která řada slov je seřazena podle abecedy?", "auto, bota, cesta", "bota, auto, cesta", "cesta, bota, auto", "V abecedě je a před b a b před c."],
    ["Které písmeno následuje v české abecedě hned po H?", "CH", "I", "G", "České ch má v abecedě své místo mezi h a i."],
    ["Které slovo bude v abecedním seznamu první: les, lev, led?", "led", "les", "lev", "První dvě písmena jsou stejná; d je před s a v."],
    ["Doplň: Ráno jsme napsali krátký _kol.", "ú", "ů", "u", "Úkol začíná dlouhým ú, píšeme čárku."],
    ["Doplň: Na stole leží n_ž.", "ů", "ú", "u", "Ve slově nůž píšeme ů s kroužkem."],
    ["Doplň slabiku: Na zahradě si hrají __ti.", "dě", "de", "ďe", "Píšeme děti se slabikou dě."],
    ["Doplň slabiku: Po běhu si umyjeme celé __lo.", "tě", "te", "ťe", "Slovo tělo píšeme se slabikou tě."],
    ["Vyber správně napsané slovo pro mládě koně.", "hříbě", "hříbje", "hříbe", "Mládě koně je hříbě, píšeme bě."],
    ["Doplň: Na záhoně roste __t květin.", "pě", "pje", "pe", "Číslo pět píšeme se slabikou pě."],
    ["Doplň: Nad námi září h__zda.", "vě", "vje", "ve", "Hvězda se píše se slabikou vě."],
    ["Doplň: Bílovec je __sto.", "mě", "mně", "mje", "Město píšeme se slabikou mě."],
    ["Vyber správně napsané slovo.", "štěně", "štěňe", "štňe", "Ve slově štěně píšeme tě a ně s písmenem ě."],
    ["Doplň: U cesty roste du_. Pomůže slovo duby.", "b", "p", "d", "Ve slově duby slyšíme b, proto napíšeme dub."],
    ["Doplň: Na rybníce je le_. Pomůže slovo ledy.", "d", "t", "b", "Píšeme led, protože ve slově ledy slyšíme d."],
    ["Doplň: Podej mi tu_ku. Pomůže slovo tužek.", "ž", "š", "č", "Ve slově tužek slyšíme ž, proto píšeme tužka."],
    ["Doplň: Na stromě roste hru_ka. Pomůže slovo hrušek.", "š", "ž", "z", "Ve slově hrušek slyšíme š, proto píšeme hruška."],
    ["Doplň: V trávě leží je_. Pomůže slovo ježek.", "ž", "š", "s", "Ježek nám pomůže ověřit ž na konci slova jež."],
    ["Který tvar pomůže ověřit písmeno h ve slově sníh?", "sněhu", "sněží", "vločka", "Ve tvaru sněhu zřetelně slyšíme h."],
    ["Který zápis názvu města je správný?", "Bílovec", "bílovec", "BíloVec", "Vlastní jména měst začínají velkým písmenem."]
  ]);

  topic("cz3-word-families", 3, "czech", "Význam slov, kořen a příbuzná slova", [
    ["Které slovo má podobný význam jako pěkný?", "hezký", "ošklivý", "těžký", "Pěkný a hezký jsou slova podobného významu."],
    ["Jaký je opak slova hluboký?", "mělký", "široký", "mokrý", "Hluboký rybník má velkou hloubku, mělký malou."],
    ["Které slovo je nadřazené slovům růže, tulipán, kopretina?", "květiny", "stromy", "ovoce", "Růže, tulipán i kopretina jsou květiny."],
    ["Které slovo je podřazené slovu nábytek?", "židle", "dům", "zahrada", "Židle patří mezi nábytek."],
    ["Která dvojice obsahuje souřadná slova ze skupiny ovoce?", "jablko - hruška", "ovoce - jablko", "jablko - sladký", "Jablko a hruška patří do stejné skupiny ovoce."],
    ["Které slovo je příbuzné ke slovu les?", "lesník", "lev", "louka", "Lesník pracuje v lese; slova sdílejí kořen les."],
    ["Jaký společný kořen mají slova ryba, rybník, rybář?", "ryb", "ník", "ář", "Část ryb se opakuje a nese společný význam."],
    ["Které slovo není příbuzné ke slovům voda a vodník?", "váza", "vodní", "vodnatý", "Váza nemá se slovem voda společný kořen. Vodní i vodnatý k vodě patří."],
    ["Ve které dvojici má stejné slovo dva různé významy?", "koruna stromu - koruna krále", "malý míč - velký míč", "červený míč - modrý míč", "Koruna může být část stromu i ozdoba na hlavě krále."],
    ["Které slovo vyjadřuje milý vztah ke psovi?", "pejsek", "pes", "psí", "Pejsek je zdrobnělé, citově zabarvené pojmenování."],
    ["Která dvojice jsou různé tvary téhož slova, ne dvě příbuzná slova?", "les - lesa", "les - lesník", "ryba - rybář", "Les a lesa pojmenovávají stále totéž, jen v jiném tvaru."]
  ]);

  topic("cz3-listed-b", 3, "czech", "Vyjmenovaná slova po B", [
    ["Doplň: Chci b_t zahradníkem.", "ý", "í", "i", "Být patří mezi vyjmenovaná slova po b."],
    ["Doplň: Budeme b_dlet v domku.", "y", "i", "í", "Bydlet je vyjmenované slovo po b."],
    ["Doplň: V pokoji máme nový náb_tek.", "y", "i", "ý", "Nábytek patří mezi vyjmenovaná slova po b."],
    ["Doplň: Na louce roste léčivá b_lina.", "y", "i", "í", "Bylina je vyjmenované slovo po b."],
    ["Doplň: Na pastvině stojí b_k.", "ý", "í", "i", "Býk je vyjmenované slovo po b."],
    ["Doplň: Je to náš ob_čej, každý rok pečeme koláč.", "y", "i", "í", "Obyčej znamená zvyk a patří mezi vyjmenovaná slova po b."],
    ["Doplň: Na slavnosti bude bubeník b_t do bubnu.", "í", "ý", "y", "Bít znamená tlouci, proto zde píšeme í. Být má jiný význam."],
    ["Které vyjmenované slovo pomůže napsat y ve slově bylinkový?", "bylina", "být", "býk", "Bylinkový je příbuzné ke slovu bylina."]
  ]);

  topic("cz3-listed-l", 3, "czech", "Vyjmenovaná slova po L", [
    ["Doplň: Ve sněhu zkoušíme l_že.", "y", "i", "í", "Lyže jsou vyjmenované slovo po l."],
    ["Doplň: U řeky stojí ml_n.", "ý", "í", "i", "Mlýn je vyjmenované slovo po l."],
    ["Doplň: Snažím se dobře sl_šet.", "y", "i", "í", "Slyšet patří mezi vyjmenovaná slova po l."],
    ["Doplň: Po leknutí začal vzl_kat.", "y", "i", "í", "Vzlykat znamená přerývaně plakat a píše se s y."],
    ["Doplň: Na rybníce plave l_ska, černý vodní pták.", "y", "i", "í", "Lyska je vodní pták a vyjmenované slovo po l."],
    ["Doplň: U cesty kvete voňavá l_pa.", "í", "y", "ý", "Lípa nepatří mezi vyjmenovaná slova ani jejich příbuzná, píšeme í."],
    ["Doplň: Kůň má bílou l_sinu na čele.", "y", "i", "í", "Lysina souvisí s vyjmenovaným slovem lysý."],
    ["Které slovo je příbuzné k vyjmenovanému slovu mlýn?", "mlynář", "malina", "mlha", "Mlynář pracuje ve mlýně, proto patří do stejné slovní rodiny."]
  ]);

  topic("cz3-listed-m", 3, "czech", "Vyjmenovaná slova po M", [
    ["Doplň: Po práci si musím um_t ruce.", "ý", "í", "i", "Umýt je příbuzné k vyjmenovanému slovu mýt."],
    ["Doplň: Chtěl bych m_t nové pastelky.", "í", "ý", "y", "Mít znamená něco vlastnit. Není to mýt vodou."],
    ["Doplň: Za skříní se schovala m_š.", "y", "i", "í", "Myš je vyjmenované slovo po m."],
    ["Doplň: V květinách žije drobný hm_z.", "y", "i", "í", "Hmyz patří mezi vyjmenovaná slova po m."],
    ["Doplň: Z odkvetlé pampelišky poletuje chm_ří.", "ý", "í", "i", "Chmýří je vyjmenované slovo po m."],
    ["Doplň: Umyji se voňavým m_dlem.", "ý", "í", "i", "Mýdlo patří mezi vyjmenovaná slova po m."],
    ["Doplň: Na zahradě poletuje hm_zí návštěvník.", "y", "i", "í", "Hmyzí je příbuzné ke slovu hmyz, proto píšeme y."],
    ["Co znamená mýlit se?", "dělat chybu", "mýt si ruce", "mít hlad", "Mýlit se znamená nemít pravdu nebo udělat chybu."]
  ]);

  topic("cz3-listed-p", 3, "czech", "Vyjmenovaná slova po P", [
    ["Doplň: Včela sbírá na květech p_l.", "y", "i", "í", "Pyl patří mezi vyjmenovaná slova po p."],
    ["Doplň: Mám žízeň, potřebuji p_t.", "í", "ý", "y", "Pít píšeme s í. Není to vyjmenované slovo."],
    ["Doplň: Princezna byla p_šná na svůj plášť.", "y", "i", "í", "Pyšná je tvar vyjmenovaného slova pyšný."],
    ["Doplň: Kůň má na noze kop_to.", "y", "i", "í", "Kopyto je vyjmenované slovo po p."],
    ["Doplň: Brambory dáme do p_tle.", "y", "i", "í", "Pytle je tvar vyjmenovaného slova pytel."],
    ["Doplň: Netop_r létá večer.", "ý", "í", "i", "Netopýr patří mezi vyjmenovaná slova po p."],
    ["Doplň: V trávě se schoval slep_š.", "ý", "í", "i", "Slepýš patří mezi vyjmenovaná slova po p."],
    ["Které slovo je příbuzné k vyjmenovanému slovu třpytit se?", "třpytka", "třída", "třešeň", "Třpytka se třpytí; slova mají společný význam i kořen."]
  ]);

  topic("cz3-listed-s", 3, "czech", "Vyjmenovaná slova po S", [
    ["Doplň: Na chlebu mám s_r.", "ý", "í", "i", "Sýr je vyjmenované slovo po s."],
    ["Doplň: Už nemám hlad, jsem s_tý.", "y", "i", "í", "Sytý znamená najedený a je vyjmenované slovo po s."],
    ["Doplň: Na větvi sedí s_kora.", "ý", "í", "i", "Sýkora je vyjmenované slovo po s."],
    ["Doplň: Na louce žije s_sel.", "y", "i", "í", "Sysel patří mezi vyjmenovaná slova po s."],
    ["Doplň: Dnes je s_chravé počasí.", "y", "i", "í", "Sychravý označuje vlhké, chladné počasí a patří do vyjmenované řady."],
    ["Doplň: Děda bude na záhoně s_t mrkev.", "í", "ý", "y", "Sít znamená dávat semínka do půdy, proto píšeme í."],
    ["Doplň: Na talíři leží s_rová mrkev.", "y", "i", "í", "Syrová je tvar vyjmenovaného slova syrový."],
    ["Které slovo je příbuzné ke slovu sypat?", "sypký", "síť", "silný", "Sypký materiál, třeba písek, můžeme sypat."]
  ]);

  topic("cz3-listed-v", 3, "czech", "Vyjmenovaná slova po V", [
    ["Doplň: Vedle školy stojí v_soký strom.", "y", "i", "í", "Vysoký je vyjmenované slovo po v."],
    ["Doplň: Na břehu odpočívá v_dra.", "y", "i", "í", "Vydra patří mezi vyjmenovaná slova po v."],
    ["Doplň: Ze stromu houká v_r, velká sova.", "ý", "í", "i", "Výr je sova a vyjmenované slovo po v."],
    ["Doplň: Voda se točí a tvoří v_r.", "í", "ý", "y", "Vír je točící se voda nebo vzduch. Píšeme í."],
    ["Doplň: Každý večer si čtu, je to můj zv_k.", "y", "i", "í", "Zvyk patří do rodiny vyjmenovaného slova zvykat."],
    ["Doplň: Děti radostí v_skají.", "ý", "í", "i", "Výskají znamená radostně vykřikují; souvisí se slovem výskat."],
    ["Doplň: Pes začal v_t na měsíc.", "ý", "í", "i", "Výt znamená vydávat táhlý hlas a je vyjmenované slovo."],
    ["Které slovo je příbuzné k vyjmenovanému slovu žvýkat?", "žvýkačka", "život", "větev", "Žvýkačku žvýkáme, proto tato slova patří k sobě."]
  ]);

  topic("cz3-listed-z", 3, "czech", "Vyjmenovaná slova po Z", [
    ["Doplň: Ráno vstávám brz_.", "y", "i", "í", "Brzy je vyjmenované slovo po z."],
    ["Doplň: Učíme se český jaz_k.", "y", "i", "í", "Jazyk je vyjmenované slovo po z."],
    ["Doplň: Jak se bude naše družstvo naz_vat?", "ý", "í", "i", "Nazývat patří mezi vyjmenovaná slova po z."],
    ["Doplň: V Praze leží část města Ruz_ně.", "y", "i", "í", "Ruzyně je vlastní jméno z řady vyjmenovaných slov po z."],
    ["Doplň: Když jsem ospalý, začnu z_vat.", "í", "ý", "y", "Zívat znamená otevírat ústa při únavě. Píšeme í."],
    ["Které slovo je příbuzné k vyjmenovanému slovu jazyk?", "jazykový", "zima", "zítra", "Jazykový se vztahuje k jazyku a píše se s y po z."],
    ["Doplň: Ve škole máme jaz_kovou učebnu.", "y", "i", "í", "Jazykovou je tvar slova jazykový, příbuzného k vyjmenovanému slovu jazyk."],
    ["Doplň: Zimní měsíc se naz_vá leden.", "ý", "í", "i", "Nazývá je tvar vyjmenovaného slova nazývat."]
  ]);

  topic("cz3-parts-of-speech", 3, "czech", "Seznamujeme se s deseti slovními druhy", [
    ["Jaký slovní druh je kočka ve větě „Kočka spí.“?", "podstatné jméno", "sloveso", "spojka", "Kočka pojmenovává zvíře, je to podstatné jméno."],
    ["Jaký slovní druh je zelený ve spojení zelený míč?", "přídavné jméno", "podstatné jméno", "číslovka", "Zelený odpovídá na otázku Jaký míč?"],
    ["Jaký slovní druh je ona ve větě „Ona čte.“?", "zájmeno", "příslovce", "sloveso", "Ona může zastoupit jméno dívky, je to zájmeno."],
    ["Jaký slovní druh je tři ve spojení tři pastelky?", "číslovka", "předložka", "citoslovce", "Tři vyjadřuje počet pastelek, je to číslovka."],
    ["Jaký slovní druh je kreslí ve větě „Tomáš kreslí.“?", "sloveso", "podstatné jméno", "zájmeno", "Kreslí říká, co Tomáš dělá."],
    ["Jaký slovní druh je rychle ve větě „Běžím rychle.“?", "příslovce", "přídavné jméno", "číslovka", "Rychle odpovídá na otázku Jak běžím? Je to příslovce."],
    ["Jaký slovní druh je pod ve spojení pod stolem?", "předložka", "spojka", "sloveso", "Předložka pod stojí před jménem a vyjadřuje vztah k místu."],
    ["Jaký slovní druh je a ve větě „Máma a táta čtou.“?", "spojka", "předložka", "příslovce", "Spojka a zde spojuje slova máma a táta."],
    ["Jaký slovní druh je ať ve větě „Ať svítí slunce!“?", "částice", "číslovka", "podstatné jméno", "Částice ať zde uvádí přání."],
    ["Jaký slovní druh je au ve větě „Au, to bolí!“?", "citoslovce", "zájmeno", "předložka", "Au vyjadřuje pocit bolesti, je to citoslovce."],
    ["Které slovo ve větě „Malý pes běží.“ pojmenovává vlastnost?", "malý", "pes", "běží", "Malý říká, jaký pes je; je to přídavné jméno."],
    ["Které z těchto slov je neohebné, tedy nemění svůj tvar?", "včera", "kočka", "hezký", "Příslovce včera nemění tvar, na rozdíl od kočka nebo hezký."]
  ]);

  topic("cz3-nouns", 3, "czech", "Podstatná jména: rod, číslo a první pády", [
    ["Které slovo pojmenovává věc?", "sešit", "psát", "pěkný", "Sešit je název věci, tedy podstatné jméno."],
    ["Jakého rodu je slovo stůl? Pomoz si ten, ta, to.", "mužského", "ženského", "středního", "Řekneme ten stůl, proto rod mužský."],
    ["Jakého rodu je slovo škola?", "ženského", "mužského", "středního", "Řekneme ta škola, proto rod ženský."],
    ["Jakého rodu je slovo okno?", "středního", "mužského", "ženského", "Řekneme to okno, proto rod střední."],
    ["Jaké číslo má slovo kočky ve větě „Kočky spí.“?", "množné", "jednotné", "žádné", "Kočky zde označují více zvířat, jde o množné číslo."],
    ["Které slovo je v jednotném čísle?", "dům", "domy", "stromy", "Dům označuje jednu stavbu."],
    ["Jak se ptáme na první pád?", "Kdo? Co?", "Bez koho? Bez čeho?", "S kým? S čím?", "Otázky prvního pádu jsou Kdo? Co?"],
    ["Ve spojení bez kamaráda se ptáme Bez koho? Který je to pád?", "2. pád", "1. pád", "7. pád", "Bez koho? Bez čeho? jsou otázky druhého pádu."],
    ["Ve spojení ke kamarádovi se ptáme Ke komu? Který je to pád?", "3. pád", "2. pád", "6. pád", "Komu? Čemu? jsou otázky třetího pádu."],
    ["Ve větě „Vidím kamaráda.“ se ptáme Vidím koho? Který je to pád?", "4. pád", "1. pád", "3. pád", "Koho? Co? jsou otázky čtvrtého pádu."],
    ["Kterým tvarem oslovíš kamaráda Petra?", "Petře!", "Petrem!", "Petrovi!", "K oslovování slouží pátý pád: Petře!"],
    ["Ve spojení o kamarádovi se ptáme O kom? Který je to pád?", "6. pád", "3. pád", "7. pád", "O kom? O čem? jsou otázky šestého pádu."],
    ["Ve spojení s kamarádem se ptáme S kým? Který je to pád?", "7. pád", "2. pád", "1. pád", "S kým? S čím? jsou otázky sedmého pádu."],
    ["Který zápis jména a příjmení je správný?", "Eliška Nová", "eliška Nová", "Eliška nová", "Jméno i příjmení začínají velkým písmenem."]
  ]);

  topic("cz3-verbs", 3, "czech", "Slovesa: osoba, číslo, čas a infinitiv", [
    ["Které slovo je ve větě „Eliška kreslí květinu.“ sloveso?", "kreslí", "Eliška", "květinu", "Kreslí říká, co Eliška dělá."],
    ["Kterou osobu má sloveso ve spojení já čtu?", "1. osobu", "2. osobu", "3. osobu", "Já označuje první osobu jednotného čísla."],
    ["Kterou osobu má sloveso ve spojení ty píšeš?", "2. osobu", "1. osobu", "3. osobu", "Ty označuje druhou osobu jednotného čísla."],
    ["Kterou osobu má sloveso ve spojení ona zpívá?", "3. osobu", "1. osobu", "2. osobu", "On, ona a ono označují třetí osobu jednotného čísla."],
    ["Jaké číslo má sloveso ve spojení my čteme?", "množné", "jednotné", "žádné", "My označuje více osob, sloveso je v množném čísle."],
    ["Který čas vyjadřuje věta „Včera jsem plaval.“?", "minulý", "přítomný", "budoucí", "Věta mluví o včerejšku, tedy o minulosti."],
    ["Který čas vyjadřuje věta „Právě teď čtu.“?", "přítomný", "minulý", "budoucí", "Děj probíhá teď, jde o přítomný čas."],
    ["Který čas vyjadřuje věta „Zítra budu kreslit.“?", "budoucí", "minulý", "přítomný", "Zítra teprve nastane, jde o budoucí čas."],
    ["Který tvar je infinitiv, tedy neurčitý tvar slovesa?", "plavat", "plavu", "plaveme", "Infinitiv plavat neurčuje osobu ani číslo."],
    ["Které spojení má 2. osobu množného čísla?", "vy píšete", "ty píšeš", "oni píšou", "Vy označuje druhou osobu množného čísla."]
  ]);

  topic("cz3-sentences", 3, "czech", "Věta jednoduchá, souvětí a spojky", [
    ["Který celek je věta jednoduchá?", "Petr čte knihu.", "Petr čte a Jana kreslí.", "Prší, proto zůstanu doma.", "Věta „Petr čte knihu.“ má jeden slovesný tvar: čte."],
    ["Který celek je souvětí?", "Eva zpívá a Tomáš hraje.", "Eva a Tomáš zpívají.", "Malá Eva pěkně zpívá.", "Souvětí spojuje věty Eva zpívá a Tomáš hraje."],
    ["Kolik vět obsahuje souvětí „Prší, ale my jsme doma.“?", "2", "1", "3", "Jedna věta je Prší, druhá my jsme doma."],
    ["Které slovo spojuje věty v souvětí „Čtu a bratr kreslí.“?", "a", "bratr", "kreslí", "Spojka a propojuje obě věty."],
    ["Doplň spojku vyjadřující důvod: Vezmu si deštník, ___ prší.", "protože", "nebo", "ale", "Protože uvádí důvod, proč si vezmu deštník."],
    ["Doplň nabídku dvou možností: Dáš si jablko, ___ si vezmeš hrušku?", "nebo", "protože", "když", "Spojka nebo nabízí volbu mezi dvěma možnostmi."],
    ["Která věta vyjadřuje přání?", "Ať se ti výlet vydaří!", "Výlet začíná v osm.", "Kdy začíná výlet?", "Věta s Ať zde vyslovuje přání."],
    ["Který zápis souvětí má správnou čárku?", "Jdu domů, protože prší.", "Jdu, domů protože prší.", "Jdu domů protože, prší.", "Čárku píšeme mezi věty, zde před protože."],
    ["Kdo spí ve větě „Kočka spí.“?", "kočka", "spí", "nikdo", "Věta říká, že spí kočka. Dvojice kočka - spí tvoří její základ."]
  ]);

  topic("cz3-communication-writing", 3, "czech", "Rozhovor, dopis, pozvánka a osnova", [
    ["Jak oslovíš babičku na začátku dopisu?", "Milá babičko,", "Konec dopisu.", "Podepsán: Petr", "Dopis můžeme začít oslovením „Milá babičko,“ a pokračovat na dalším řádku."],
    ["Co patří na konec dopisu, aby příjemce věděl, kdo píše?", "podpis", "cena známky", "seznam všech knih", "Podpis prozradí, kdo dopis napsal."],
    ["Co musí obsahovat pozvánka, aby host věděl, kdy a kam přijít?", "datum, čas a místo", "jen barvu balónků", "jen jméno oblíbené hračky", "Host potřebuje vědět, kdy a kde se setkání koná."],
    ["Který pozdrav se hodí učitelce při ranním příchodu?", "Dobré ráno, paní učitelko.", "Tak čau, paní učitelko.", "Dej mi sešit.", "Dobré ráno je zdvořilý ranní pozdrav."],
    ["Jak se zachováš, když kamarád ještě mluví?", "Počkám, až domluví.", "Začnu mluvit hlasitěji přes něj.", "Přeruším ho uprostřed každé věty.", "V rozhovoru se střídáme a druhého necháme domluvit."],
    ["Jak slušně požádáš o půjčení tužky?", "Půjčíš mi prosím tužku?", "Dej mi ji hned!", "Tužka, sem!", "Prosba s prosím je zdvořilá a srozumitelná."],
    ["Jaká osnova odpovídá sázení semínka?", "Příprava květináče - zasetí - zalití", "Zalití - rozbití květináče - nákup knihy", "Sklizeň - snídaně - zasetí", "Nejprve připravíme květináč, potom zasejeme a nakonec zalijeme."],
    ["Která věta popisuje vzhled míče?", "Míč je kulatý a červený.", "Zítra pojedeme vlakem.", "Mám rád prázdniny.", "Popis vzhledu uvádí například tvar a barvu."],
    ["Který vzkaz jasně říká, kde je jeho pisatel?", "Jsem v knihovně. Vrátím se ve čtyři. Ema", "Někde jsem. Ahoj.", "Mám modrý sešit.", "Vzkaz uvádí místo, čas návratu i podpis."],
    ["Jak se omluvíš, když do někoho nechtěně strčíš?", "Promiň, nechtěl jsem do tebe strčit.", "Uhni mi z cesty!", "To není moje věc.", "Omluva vyjádří lítost nad tím, co se stalo."],
    ["Které údaje patří do poštovní adresy?", "jméno, ulice s číslem, PSČ a obec", "jen křestní jméno a barva domu", "jen den narozenin", "Úplná adresa pomůže doručit dopis správnému člověku."]
  ], { title: "Pozvánka a rozhovor", text: "Napiš rukou pozvánku na společné čtení: koho zveš, kdy, v kolik a kam. Přidej podpis. Seď pohodlně, nech ramena uvolněná a po dopsání zkontroluj čitelnost a úplnost slov. Pak pozvi někoho ústně a nech ho odpovědět." });

  const seedPassage = "Ema zasadila do květináče tři fazole. Květináč postavila na okno a každý den hlínu trochu zalila. Po týdnu vyrostly dva zelené klíčky. Třetí fazole zatím nevyklíčila. Ema si růst rostlinek kreslila do sešitu.";
  const libraryPassage = "Adam si v knihovně vybral knihu o vlacích. Mezi stránkami našel záložku se jménem Klára. Neodnesl si ji domů, ale předal ji paní knihovnici. Ta záložku schovala u pultu, aby si ji Klára mohla vyzvednout.";
  topic("cz3-reading-stories", 3, "czech", "Čtení s porozuměním: fazole a záložka", [
    ...reading(seedPassage, [
      ["Kolik fazolí Ema zasadila?", "tři", "dvě", "pět", "V první větě se píše, že zasadila tři fazole."],
      ["Kolik klíčků vyrostlo po týdnu?", "dva", "tři", "žádný", "Po týdnu vyrostly dva zelené klíčky."],
      ["Co Ema dělala, aby si růst rostlinek zaznamenala?", "Kreslila si ho do sešitu.", "Fotila každý list telefonem.", "Psala dopis knihovnici.", "Poslední věta říká, že si růst kreslila do sešitu."]
    ]),
    ...reading(libraryPassage, [
      ["O čem byla kniha, kterou si Adam vybral?", "o vlacích", "o fazolích", "o hvězdách", "Adam si vybral knihu o vlacích."],
      ["Čí jméno bylo na záložce?", "Klára", "Adam", "Ema", "Na záložce stálo jméno Klára."],
      ["Proč knihovnice nechala záložku u pultu?", "Aby si ji Klára mohla vyzvednout.", "Aby ji Adam vyhodil.", "Aby s ní zalévala květiny.", "Poslední věta vysvětluje, že záložka čeká na Kláru."]
    ])
  ], { title: "Převyprávěj příběh", text: "Vyber si jeden příběh a pověz ho vlastními slovy. Řekni, co se stalo nejdřív, potom a nakonec. Přidej, jak by ses na místě hlavní postavy cítil. Tvůj pocit nemusí být stejný jako pocit spolužáka." });

  const bridgePassage = "Na výletě došli Tereza a děda k potoku. Starý můstek byl zavřený, protože měl prasklé prkno. Děda našel na mapě jinou cestu přes kamenný most. Šli o kousek dál, ale potok přešli bezpečně. U mostu si potom dali svačinu.";
  const paperPassage = "Ve třídě stojí vedle tabule krabice na papíry popsané jen z jedné strany. Děti na jejich prázdnou stranu kreslí nebo počítají. Když je papír popsaný z obou stran, dají ho do nádoby na tříděný papír. Mokré ubrousky do ní nepatří.";
  topic("cz3-reading-information", 3, "czech", "Čtení s porozuměním: výlet a papír", [
    ...reading(bridgePassage, [
      ["Proč byl starý můstek zavřený?", "Měl prasklé prkno.", "Byl celý pod sněhem.", "Vedl do knihovny.", "Text uvádí jako důvod prasklé prkno."],
      ["Jak děda našel jinou cestu?", "Podíval se do mapy.", "Zeptal se knihovnice.", "Přeplaval potok.", "Děda našel cestu přes kamenný most na mapě."],
      ["Co se stalo až po přechodu potoka?", "Tereza a děda si dali svačinu.", "Došli ke starému můstku.", "Zjistili, že můstek je zavřený.", "Svačinu si dali u mostu až po bezpečném přechodu."]
    ]),
    ...reading(paperPassage, [
      ["Kde stojí krabice na papíry popsané jen z jedné strany?", "vedle tabule", "pod mostem", "u potoka", "V první větě stojí, že krabice je vedle tabule."],
      ["K čemu děti používají prázdnou stranu papíru?", "Ke kreslení nebo počítání.", "K mytí rukou.", "K zalévání fazolí.", "Text říká, že na prázdnou stranu kreslí nebo počítají."],
      ["Co podle textu do nádoby na tříděný papír nepatří?", "mokré ubrousky", "papír popsaný z obou stran", "popsaný list ze sešitu", "Poslední věta výslovně upozorňuje na mokré ubrousky."]
    ])
  ]);

  const poem = "Malá kočka tiše spí,\no myšičce asi sní.\nZa oknem se stmívá les,\nu vrat hlídá věrný pes.";
  const fable = "Vrabec se chlubil, že všechno zvládne sám. Když mu vítr odnesl stéblo na hnízdo, nedokázal ho vytáhnout z hustého keře. Sýkora mu nabídla pomoc. Společně stéblo uvolnili. Vrabec poděkoval a příště už se o pomoc nestyděl požádat.";
  topic("cz3-literature", 3, "czech", "Báseň, rým, pohádka a bajka", [
    ["Jak se nazývá jeden řádek básně?", "verš", "kapitola", "obálka", "Jeden řádek básně nazýváme verš."],
    ["Jak se nazývá skupina veršů oddělená od ostatních mezerou?", "sloka", "adresa", "nadpis", "Verše mohou být uspořádané do slok."],
    ["Která dvojice slov se rýmuje?", "les - pes", "kniha - voda", "míč - strom", "Les a pes mají stejně znějící konce."],
    ...reading(poem, [
      ["Kolik veršů má básnička?", "4", "2", "6", "Básnička má čtyři řádky, tedy čtyři verše."],
      ["Která dvojice se rýmuje v prvních dvou verších?", "spí - sní", "kočka - myšičce", "malá - asi", "Na koncích prvních dvou veršů jsou slova spí a sní."]
    ]),
    ...reading(fable, [
      ["Která vlastnost ukazuje, že příběh může být bajka?", "Zvířata jednají jako lidé a příběh přináší poučení.", "Obsahuje adresu obchodu.", "Popisuje přesný návod na výrobu keře.", "V bajce zvířata často mluví a jednají jako lidé."],
      ["Jaké poučení se k příběhu hodí?", "Požádat o pomoc není ostuda.", "Nikdy nikomu nepomáhej.", "Chlubení vyřeší každý problém.", "Vrabec s pomocí sýkory uspěl a naučil se o pomoc požádat."]
    ]),
    ["Co je typické pro pohádku?", "Mohou v ní vystupovat kouzelné bytosti.", "Musí uvádět jízdní řád.", "Musí být vždy návodem na pečení.", "V pohádkách se často objevují kouzla a kouzelné postavy."],
    ["Kdo píše příběhy do knihy?", "spisovatel", "ilustrátor jen kreslící obrázky", "divák v hledišti", "Spisovatel je autor psaného příběhu."],
    ["Kdo vytváří obrázky ke knize?", "ilustrátor", "čtenář vracející knihu", "pošťák", "Obrázky doprovázející text jsou ilustrace a tvoří je ilustrátor."],
    ["Kdo hraje postavu na divadelním jevišti?", "herec", "divák", "knihovník u výpůjčního pultu", "Herec ztvárňuje postavu v divadelním představení."]
  ], { title: "Přednes a malé divadlo", text: "Přečti báseň nahlas klidným hlasem a nadechuj se přirozeně mezi částmi textu. Pak s kamarádem zahrajte rozhovor vrabce a sýkory. Nakresli k bajce vlastní ilustraci a napiš, co se ti v příběhu líbilo nebo nelíbilo." });

  topic("en3-introductions", 3, "english", "Pozdravy, představení a pocity", english([
    ["Co znamená otázka What's your name?", "Jak se jmenuješ?", "Kolik je hodin?", "Kde máš knihu?", "What's your name? se ptá na jméno.", "What's your name?"],
    ["Kterou odpovědí se představíš jako Ema?", "My name is Ema.", "I have a pen.", "It is blue.", "My name is Ema. znamená Jmenuji se Ema.", "My name is Ema."],
    ["Co znamená How old are you?", "Kolik je ti let?", "Jak se jmenuješ?", "Co máš rád?", "How old are you? se ptá na věk.", "How old are you?"],
    ["Jak řekneš Je mi devět let?", "I am nine.", "I have nine cats.", "My name is Nine.", "Věk vyjadřujeme pomocí I am: I am nine.", "I am nine."],
    ["Co znamená I am happy?", "Jsem šťastný.", "Jsem smutný.", "Mám hlad.", "Happy znamená šťastný nebo veselý.", "I am happy."],
    ["Co znamená I am sad?", "Jsem smutný.", "Jsem šťastný.", "Jsem ve škole.", "Sad znamená smutný.", "I am sad."],
    ["Jak pozdravíš anglicky ráno?", "Good morning!", "Good night!", "Goodbye!", "Good morning! znamená Dobré ráno!", "Good morning!"],
    ["Co odpovíš na How are you?, když se máš dobře?", "I'm fine, thank you.", "I am a pencil.", "It is Monday.", "I'm fine, thank you. znamená Mám se dobře, děkuji.", "How are you? I'm fine, thank you."]
  ]), { title: "Krátký rozhovor", text: "S kamarádem se anglicky pozdravte, řekněte si jméno a věk a zeptejte se, jak se máte. Potom si role vyměňte. Poslouchejte se a nechte druhého domluvit." });

  topic("en3-numbers-alphabet", 3, "english", "Čísla do dvaceti, desítky a abeceda", english([
    ["Které číslo znamená eleven?", "11", "7", "12", "Eleven je jedenáct.", "Eleven."],
    ["Které číslo znamená twelve?", "12", "20", "2", "Twelve je dvanáct.", "Twelve."],
    ["Jak se řekne třináct?", "thirteen", "three", "thirty", "Thirteen je třináct, thirty je třicet.", "Thirteen."],
    ["Doplň řadu: fourteen, fifteen, ___.", "sixteen", "six", "sixty", "Po čtrnácti a patnácti následuje šestnáct: sixteen."],
    ["Co znamená seventeen?", "17", "7", "70", "Seventeen znamená sedmnáct.", "Seventeen."],
    ["Co znamená eighteen?", "18", "8", "80", "Eighteen znamená osmnáct.", "Eighteen."],
    ["Co znamená nineteen?", "19", "9", "90", "Nineteen znamená devatenáct.", "Nineteen."],
    ["Které slovo znamená dvacet?", "twenty", "twelve", "two", "Twenty je dvacet.", "Twenty."],
    ["Co znamená thirty?", "30", "13", "3", "Thirty je třicet, thirteen je třináct.", "Thirty."],
    ["Které slovo znamená čtyřicet?", "forty", "fourteen", "four", "Čtyřicet se píše forty.", "Forty."],
    ["Které písmeno následuje v anglické abecedě po B?", "C", "Č", "D", "Anglická abeceda začíná A, B, C, D; písmeno Č neobsahuje."],
    ["Která řada písmen přesně odpovídá napsanému jménu TOM?", "T - O - M", "T - M - O", "M - O - T", "Při hláskování zachováváme pořadí písmen ve jméně."]
  ]));

  topic("en3-family-pronouns", 3, "english", "Rodina, zájmena a am, is, are", english([
    ["Co znamená This is my sister?", "To je moje sestra.", "To je můj bratr.", "To je moje babička.", "Sister je sestra a my znamená můj nebo moje.", "This is my sister."],
    ["Co znamená brother?", "bratr", "otec", "dědeček", "Brother je bratr.", "This is my brother."],
    ["Kterým zájmenem nahradíš jméno dívky Amy?", "she", "he", "it", "She znamená ona, he on a it ono."],
    ["Doplň: I ___ nine.", "am", "is", "are", "Se zájmenem I používáme am."],
    ["Doplň: He ___ my dad.", "is", "am", "are", "Se zájmenem he používáme is."],
    ["Doplň: We ___ a family.", "are", "am", "is", "Se zájmenem we používáme are."],
    ["Co znamená This is your book?", "To je tvoje kniha.", "To je moje kniha.", "To je naše kočka.", "Your zde znamená tvoje.", "This is your book."],
    ["Jak řekneš Oni jsou moji kamarádi?", "They are my friends.", "He is my friend.", "I am your friend.", "They znamená oni a pojí se s are.", "They are my friends."]
  ]));

  topic("en3-classroom", 3, "english", "Ve třídě a školní pokyny", english([
    ["Co znamená Open your book?", "Otevři knihu.", "Zavři dveře.", "Sedni si.", "Open znamená otevři a book kniha.", "Open your book."],
    ["Co znamená Sit down?", "Sedni si.", "Postav se.", "Otevři okno.", "Sit down je pokyn Sedni si.", "Sit down."],
    ["Co znamená Stand up?", "Postav se.", "Napiš své jméno.", "Zavři knihu.", "Stand up je pokyn Postav se.", "Stand up."],
    ["Co znamená Listen, please?", "Poslouchej, prosím.", "Utíkej ven.", "Sněz jablko.", "Listen znamená poslouchej.", "Listen, please."],
    ["Které slovo označuje tužku?", "pencil", "chair", "door", "Pencil je tužka, chair židle a door dveře.", "This is a pencil."],
    ["Co znamená desk?", "školní lavice", "okno", "pastelka", "Desk je psací stůl nebo školní lavice.", "This is my desk."],
    ["Co uděláš při pokynu Close the door?", "Zavřu dveře.", "Otevřu sešit.", "Nakreslím kočku.", "Close the door. znamená Zavři dveře.", "Close the door."]
  ]));

  topic("en3-colours-toys", 3, "english", "Barvy, hračky, množné číslo a a/an", english([
    ["Co znamená a yellow ball?", "žlutý míč", "modrý míč", "žluté auto", "Yellow je žlutý a ball míč.", "It is a yellow ball."],
    ["Které slovo znamená vláček jako hračku?", "train", "doll", "kite", "Train je vlak nebo vláček, doll panenka a kite drak.", "I have a toy train."],
    ["Doplň: one car, two ___.", "cars", "car", "a car", "Pravidelné množné číslo zde tvoříme přidáním s: cars."],
    ["Doplň: one doll, three ___.", "dolls", "doll", "a doll", "Více panenek je dolls."],
    ["Doplň: This is ___ ball.", "a", "an", "two", "Před ball používáme neurčitý člen a."],
    ["Doplň: This is ___ orange kite.", "an", "a", "two", "Orange začíná samohláskovým zvukem, proto an orange kite."],
    ["Co znamená My teddy bear is brown?", "Můj medvídek je hnědý.", "Moje panenka je černá.", "Můj míč je růžový.", "Teddy bear je plyšový medvídek a brown hnědý.", "My teddy bear is brown."]
  ]), { title: "Anglická věta do sešitu", text: "Do sešitu napiš jednu větu podle vzoru: It is a red ball. Slovo red můžeš nahradit slovem blue nebo yellow. Zkontroluj velké I na začátku, mezery mezi slovy a tečku. Větu potom přečti učiteli nebo dospělému a společně ji zkontrolujte." });

  topic("en3-body-have-got", 3, "english", "Části těla a have got", english([
    ["Co znamená I have got two hands?", "Mám dvě ruce.", "Mám dvě hlavy.", "Mám dva nosy.", "Hands jsou ruce.", "I have got two hands."],
    ["Co znamená nose?", "nos", "ucho", "oko", "Nose je nos.", "Touch your nose."],
    ["Co znamená Touch your ears?", "Dotkni se uší.", "Dotkni se kolen.", "Zavři oči.", "Ears jsou uši, touch znamená dotkni se.", "Touch your ears."],
    ["Doplň: I ___ got blue eyes.", "have", "has", "am", "Se zájmenem I říkáme have got."],
    ["Doplň: She ___ got long hair.", "has", "have", "are", "Se zájmenem she říkáme has got."],
    ["Co znamená Have you got a pencil?", "Máš tužku?", "Jsi tužka?", "Líbí se ti tužka?", "Have you got se ptá, jestli něco máš.", "Have you got a pencil?"],
    ["Jak krátce kladně odpovíš na Have you got a ruler?", "Yes, I have.", "Yes, I am.", "Yes, it is.", "Na otázku Have you got...? navazuje Yes, I have.", "Have you got a ruler? Yes, I have."]
  ]));

  topic("en3-food", 3, "english", "Jídlo, like a don't like", english([
    ["Co znamená I like apples?", "Mám rád jablka.", "Nemám rád jablka.", "Mám rád sýr.", "Like vyjadřuje oblibu, apples jsou jablka.", "I like apples."],
    ["Co znamená I don't like milk?", "Nemám rád mléko.", "Mám rád mléko.", "Nemám rád vodu.", "Don't like vyjadřuje, že něco nemáme rádi.", "I don't like milk."],
    ["Jak se zeptáš Máš rád mrkev?", "Do you like carrots?", "Have you got a cat?", "Are you a carrot?", "Do you like...? se ptá na oblibu.", "Do you like carrots?"],
    ["Jak odpovíš kladně na Do you like cheese?", "Yes, I do.", "Yes, I am.", "Yes, I have.", "Na otázku Do you like...? kladně odpovíme Yes, I do.", "Do you like cheese? Yes, I do."],
    ["Jak odpovíš záporně na Do you like fish?", "No, I don't.", "No, I am not.", "No, I haven't.", "Na otázku Do you like...? záporně odpovíme No, I don't.", "Do you like fish? No, I don't."],
    ["Co znamená Bread and water, please?", "Chléb a vodu, prosím.", "Sýr a mléko, prosím.", "Jablko a mrkev, prosím.", "Bread je chléb a water voda.", "Bread and water, please."]
  ]));

  topic("en3-animals-can", 3, "english", "Zvířata a can / can't", english([
    ["Co znamená A fish can swim?", "Ryba umí plavat.", "Ryba umí létat.", "Ryba neumí plavat.", "Can vyjadřuje schopnost, swim znamená plavat.", "A fish can swim."],
    ["Co znamená A cat can't fly?", "Kočka neumí létat.", "Kočka umí létat.", "Kočka neumí běhat.", "Can't znamená neumí nebo nemůže a fly létat.", "A cat can't fly."],
    ["Jak se zeptáš Umíš skákat?", "Can you jump?", "Have you got a ball?", "Are you happy?", "Can you jump? je otázka na schopnost skákat.", "Can you jump?"],
    ["Jak odpovíš kladně na Can you run?", "Yes, I can.", "Yes, I have.", "Yes, I am.", "Na otázku s can odpovíme také pomocí can.", "Can you run? Yes, I can."],
    ["Jak odpovíš záporně na Can you fly?", "No, I can't.", "No, I don't.", "No, I haven't.", "No, I can't. znamená Ne, neumím.", "Can you fly? No, I can't."],
    ["Co znamená I can run and jump?", "Umím běhat a skákat.", "Mám psa a kočku.", "Umím číst a psát.", "Run je běhat, jump skákat a and znamená a.", "I can run and jump."],
    ["Které zvíře označuje rabbit?", "králík", "kachna", "kůň", "Rabbit znamená králík.", "A rabbit can jump."]
  ]));

  topic("en3-home-position", 3, "english", "Doma: in, on, under a there is / are", english([
    ["Co znamená The ball is in the box?", "Míč je v krabici.", "Míč je pod krabicí.", "Míč je na krabici.", "In znamená v, tedy uvnitř.", "The ball is in the box."],
    ["Co znamená The book is on the table?", "Kniha je na stole.", "Kniha je pod stolem.", "Kniha je v tašce.", "On znamená na.", "The book is on the table."],
    ["Co znamená The cat is under the chair?", "Kočka je pod židlí.", "Kočka je na židli.", "Kočka je v kuchyni.", "Under znamená pod.", "The cat is under the chair."],
    ["Co znamená kitchen?", "kuchyně", "ložnice", "zahrada", "Kitchen je kuchyně.", "This is the kitchen."],
    ["Doplň: There ___ a bed in my room.", "is", "are", "am", "U jedné postele použijeme There is."],
    ["Doplň: There ___ two chairs in my room.", "are", "is", "am", "U více židlí použijeme There are."],
    ["Co znamená There is a lamp on the desk?", "Na psacím stole je lampa.", "Pod postelí jsou dvě lampy.", "V kuchyni není stůl.", "There is říká, že někde něco je; lamp je lampa.", "There is a lamp on the desk."],
    ["Text: The toy is under the bed. Kde je hračka?", "pod postelí", "na posteli", "ve skříni", "Under the bed znamená pod postelí.", "The toy is under the bed."]
  ]));

  topic("en3-clothes-weather", 3, "english", "Oblečení a počasí", english([
    ["Co znamená It's raining?", "Prší.", "Svítí slunce.", "Sněží.", "It's raining. znamená Prší.", "It's raining."],
    ["Co znamená It's sunny?", "Je slunečno.", "Je větrno.", "Je chladno.", "Sunny označuje slunečné počasí.", "It's sunny."],
    ["Co znamená It's cold?", "Je chladno.", "Je horko.", "Je pondělí.", "Cold zde znamená chladno.", "It's cold."],
    ["Které slovo označuje kabát?", "coat", "skirt", "shoe", "Coat je kabát.", "This is my coat."],
    ["Co znamená I am wearing a red T-shirt?", "Mám na sobě červené tričko.", "Mám v tašce modrý kabát.", "Mám rád žluté boty.", "I am wearing znamená mám na sobě; T-shirt je tričko.", "I am wearing a red T-shirt."],
    ["Co znamená Put on your shoes?", "Obuj si boty.", "Zavři okno.", "Sundej si čepici.", "Put on znamená obleč si nebo obuj si, shoes jsou boty.", "Put on your shoes."],
    ["Jak se řekne Je větrno?", "It's windy.", "It's sunny.", "It's hot.", "Windy znamená větrno.", "It's windy."]
  ]));

  topic("en3-days-routines", 3, "english", "Dny v týdnu a můj den", english([
    ["Co znamená Monday?", "pondělí", "neděle", "pátek", "Monday je pondělí.", "Today is Monday."],
    ["Který den následuje po Monday?", "Tuesday", "Sunday", "Friday", "Po pondělí je úterý, tedy Tuesday."],
    ["Co znamená Wednesday?", "středa", "sobota", "čtvrtek", "Wednesday je středa.", "Today is Wednesday."],
    ["Co znamená Thursday?", "čtvrtek", "úterý", "pátek", "Thursday je čtvrtek.", "Today is Thursday."],
    ["Která dvojice označuje sobotu a neděli?", "Saturday and Sunday", "Monday and Tuesday", "Thursday and Friday", "Saturday a Sunday jsou víkendové dny.", "Saturday and Sunday."],
    ["Co znamená I get up in the morning?", "Ráno vstávám.", "Večer jdu spát.", "V poledne obědvám.", "Get up znamená vstávat a in the morning ráno.", "I get up in the morning."],
    ["Co znamená I go to school?", "Chodím do školy.", "Jdu spát.", "Hraji si s míčem.", "Go to school znamená chodit do školy.", "I go to school."],
    ["Co znamená I brush my teeth?", "Čistím si zuby.", "Myji si ruce.", "Češu si vlasy.", "Brush my teeth znamená čistím si zuby.", "I brush my teeth."],
    ["Text: On Friday I play football. Kdy hraji fotbal?", "v pátek", "v pondělí", "v neděli", "On Friday znamená v pátek.", "On Friday I play football."]
  ]));

  window.LamiLanguageTopics = topics;
})();
