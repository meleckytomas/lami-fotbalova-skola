const MODES = [
  { id: "math", title: "Matematika", mark: "+", note: "Čísla, příklady a úlohy" },
  { id: "numbers", title: "Čísla a řady", mark: "#", note: "Rozklad a porovnávání" },
  { id: "addition", title: "Sčítání", mark: "+", note: "Rychlé góly s plusy" },
  { id: "subtraction", title: "Odečítání", mark: "-", note: "Přesné střely s minusy" },
  { id: "multiplication", title: "Násobení a dělení", mark: "x", note: "Násobilka a dělení" },
  { id: "wordProblems", title: "Slovní úlohy", mark: "📝", note: "Krátké příběhy z tréninku" },
  { id: "geometry", title: "Geometrie", mark: "△", note: "Tvary, jednotky a čas" },
  { id: "english", title: "Angličtina", mark: "EN", note: "Slovíčka pro 2. a 3. třídu" },
  { id: "czech", title: "Český jazyk", mark: "ČJ", note: "Slova, slabiky a i/y" },
  { id: "science", title: "Prvouka", mark: "?", note: "Svět kolem nás" },
  { id: "music", title: "Hudební výchova", mark: "♪", note: "Rytmus, tóny a nástroje" },
  { id: "art", title: "Výtvarná výchova", mark: "VV", note: "Barvy, tvary a tvoření" },
  { id: "sport", title: "Tělesná výchova", mark: "TV", note: "Pohyb a fair play" },
  { id: "crafts", title: "Pracovní činnosti", mark: "PČ", note: "Materiály, postupy a výrobky" },
  { id: "digital", title: "Digitální dílna", mark: "PC", note: "Dobrovolné objevování" },
  { id: "mix", title: "Mix", mark: "*", note: "Všechno dohromady" }
];

const SUBJECTS = [
  { id: "math", icon: "calculator", title: "Matematika", modes: ["numbers", "addition", "subtraction", "multiplication", "wordProblems", "geometry"], color: "#197a55" },
  { id: "czech", icon: "book-open", title: "Čeština", modes: ["czech"], color: "#bc485c" },
  { id: "english", icon: "messages-square", title: "Angličtina", modes: ["english"], color: "#2469aa" },
  { id: "science", icon: "sprout", title: "Prvouka", modes: ["science"], color: "#678236" },
  { id: "music", icon: "music", title: "Hudební výchova", modes: ["music"], color: "#9051a0" },
  { id: "art", icon: "palette", title: "Výtvarná výchova", modes: ["art"], color: "#b86d16" },
  { id: "sport", icon: "footprints", title: "Tělesná výchova", modes: ["sport"], color: "#337d94" },
  { id: "crafts", icon: "scissors", title: "Pracovní činnosti", modes: ["crafts"], color: "#946444" },
  { id: "digital", icon: "monitor", title: "Digitální dílna", modes: ["digital"], color: "#54699a" },
  { id: "mix", icon: "shuffle", title: "Mix předmětů", modes: [], color: "#766133" }
];

const DIFFICULTIES = [
  { id: "easy", title: "Rozcvička", note: "Menší čísla" },
  { id: "medium", title: "Trénink", note: "Běžné příklady" },
  { id: "hard", title: "Výzva", note: "Větší čísla a více kroků" }
];

const MATCH_LENGTHS = [5, 7, 10];

const SKILLS = [
  { id: "numbers", title: "Čísla a řady", mode: "numbers" },
  { id: "addition", title: "Sčítání", mode: "addition" },
  { id: "subtraction", title: "Odečítání", mode: "subtraction" },
  { id: "multiplication", title: "Násobilka a dělení", mode: "multiplication" },
  { id: "wordProblems", title: "Slovní úlohy", mode: "wordProblems" },
  { id: "geometry", title: "Geometrie a jednotky", mode: "geometry" },
  { id: "english", title: "Angličtina", mode: "english" },
  { id: "czech", title: "Český jazyk", mode: "czech" },
  { id: "science", title: "Prvouka", mode: "science" },
  ...["music", "art", "sport", "crafts", "digital"].map((id) => ({ id, mode: id, title: SUBJECTS.find((s) => s.id === id).title }))
];

const DEFAULT_SHIRT_ID = "academy-shirt";

const DEFAULT_SHIRT = {
  id: DEFAULT_SHIRT_ID,
  type: "shirt",
  name: "Akademický dres",
  text: "Lamiho základní tréninkový dres.",
  colors: ["#ff793f", "#ffffff", "#1864ab"]
};

const KEEPERS = [
  { id: "kuba", name: "Kuba Klidný", note: "Čte střely pomalu a férově.", minStars: 0 },
  { id: "max", name: "Max Skokan", note: "Skáče daleko k tyči.", minStars: 5 },
  { id: "viktor", name: "Viktor Rychlík", note: "Rychlý brankář pro velké zápasy.", minStars: 12 }
];

const CELEBRATIONS = [
  { id: "jump", name: "Výskok radosti", note: "Lami vyskočí a zvedne ruce.", minGoals: 0 },
  { id: "spin", name: "Otočka po gólu", note: "Oslava pro přesné střely.", minGoals: 10 },
  { id: "slide", name: "Skluz po trávě", note: "Finálová oslava před tribunou.", minGoals: 25 },
  { id: "airplane", name: "Letadlo", note: "Lami roztáhne ruce a letí!", academyGoals: 40 },
  { id: "dance", name: "Vítězný taneček", note: "Taneční krok pro tribunu.", academyGoals: 100 },
  { id: "salute", name: "Pozdrav kapitána", note: "Ruka k čelu a úsměv fanouškům.", academyGoals: 200 }
];

const REWARDS = [
  { id: "first-goal", type: "trophy", name: "První gól", text: "Lami má první trefu ve vitríně.", check: (p) => p.totalGoals >= 1 },
  { id: "streak-3", type: "trophy", name: "Super střela", text: "Tři správně za sebou.", check: (p) => p.bestStreak >= 3 },
  { id: "golden-ball", type: "trophy", name: "Zlatý míč", text: "Pět správně za sebou.", check: (p) => p.bestStreak >= 5 },
  { id: "english-rookie", type: "trophy", name: "Anglický střelec", text: "První úspěšný zápas v angličtině.", check: (p) => p.englishMatches >= 1 },
  { id: "czech-reader", type: "trophy", name: "Kapitán češtiny", text: "První zápas v českém jazyce.", check: (p) => p.czechMatches >= 1 },
  { id: "royal-white-shirt", type: "shirt", name: "Královsky bílý dres", text: "Čistý bílý styl bez loga a znaků.", colors: ["#f8fafc", "#dbeafe", "#f59e0b"], check: (p) => p.totalStars >= 3 },
  { id: "blue-red-shirt", type: "shirt", name: "Modro-červený dres", text: "Pruhovaný stadionový styl pro rychlé křídlo.", colors: ["#1d4ed8", "#b91c1c", "#f8fafc"], check: (p) => p.totalStars >= 8 },
  { id: "sky-shirt", type: "shirt", name: "Nebesky modrý dres", text: "Lehký dres pro přesné přihrávky.", colors: ["#7dd3fc", "#ffffff", "#1e293b"], check: (p) => p.totalGoals >= 18 },
  { id: "black-gold-shirt", type: "shirt", name: "Černo-zlatý dres", text: "Finálový styl pro velké zápasy.", colors: ["#111827", "#facc15", "#ffffff"], check: (p) => p.bestStreak >= 7 },
  { id: "spin-celebration", type: "trophy", name: "Otočka po gólu", text: "Odemčená oslava za 10 gólů.", check: (p) => p.totalGoals >= 10 },
  { id: "slide-celebration", type: "trophy", name: "Skluz po trávě", text: "Odemčená oslava za 25 gólů.", check: (p) => p.totalGoals >= 25 },
  { id: "weekly-cup", type: "trophy", name: "Týdenní pohár", text: "Tři dokončené tréninky v jednom týdnu.", check: (p) => weeklyCompletedCount(p) >= 3 },
  { id: "captain", type: "trophy", name: "Kapitán stadionu", text: "Nasbíráno 30 gólů.", check: (p) => p.totalGoals >= 30 }
];

const SHIRTS = [DEFAULT_SHIRT, ...REWARDS.filter((reward) => reward.type === "shirt")];

const ACADEMY_SHIRTS = [
  ["mint", "Mátový blesk", ["#80dfc0", "#fff", "#194a3c"], 8],
  ["sun", "Sluneční kapitán", ["#f4cd45", "#fff", "#225b87"], 18],
  ["cherry", "Třešňová raketa", ["#b83d65", "#fff", "#1b3545"], 30],
  ["ocean", "Oceánský střelec", ["#168baf", "#ade4ed", "#fff"], 45],
  ["forest", "Strážce lesa", ["#176743", "#c7e58b", "#fff"], 65],
  ["silver", "Stříbrná hvězda", ["#d6dee7", "#fff", "#445978"], 90],
  ["coral", "Korálové křídlo", ["#ee7766", "#fff", "#174f5f"], 120],
  ["violet", "Fialový kouzelník", ["#8156a9", "#ebd6ef", "#fff"], 155],
  ["emerald", "Smaragdový šampion", ["#148970", "#fff", "#edc64c"], 195],
  ["legend", "Dres legendy", ["#292b34", "#f4d266", "#fff"], 240]
];
for (const [id, name, colors, target] of ACADEMY_SHIRTS) {
  const reward = { id: `academy-shirt-${id}`, type: "shirt", name, colors, metric: "stars", target,
    text: `${target} hvězd v nové akademii.`, check: (p) => p.academy.stars >= target };
  REWARDS.push(reward);
  SHIRTS.push(reward);
}
for (const target of [10, 25, 50, 100, 175, 275, 400, 600]) {
  REWARDS.push({ id: `academy-goals-${target}`, type: "trophy", name: `Střelec ${target}`, metric: "goals", target,
    text: `${target} gólů v nové akademii.`, check: (p) => p.academy.goals >= target });
}
for (const target of [5, 15, 30, 60, 100]) {
  REWARDS.push({ id: `academy-matches-${target}`, type: "trophy", name: `Pohár za ${target} tréninků`, metric: "matches", target,
    text: `${target} dokončených zápasů v nové akademii.`, check: (p) => p.academy.matches >= target });
}
REWARDS.push({ id: "academy-explorer", type: "trophy", name: "Všestranný kapitán", metric: "subjects", target: 8,
  text: "Vyzkoušej osm různých předmětů.", check: (p) => p.academy.subjects.length >= 8 });
for (const target of [5, 15, 30]) REWARDS.push({ id: `academy-active-${target}`, type: "trophy", name: `Tvůrce ${target}`, metric: "activities", target,
  text: `${target} úkolů mimo obrazovku.`, check: (p) => p.academy.activities >= target });

const LEVELS = [
  { level: 1, name: "Nováček v akademii", xp: 0 },
  { level: 2, name: "Rychlý střelec", xp: 350 },
  { level: 3, name: "Chytrý záložník", xp: 850 },
  { level: 4, name: "Kouzelný křídelník", xp: 1500 },
  { level: 5, name: "Kapitán stadionu", xp: 2400 }
];

const STADIUMS = [
  { name: "Školní hřiště", stars: 0, note: "První tréninky a radost ze hry." },
  { name: "Městský stadion", stars: 5, note: "Fanoušci už znají Vojtovo jméno." },
  { name: "Slunečný stadion", stars: 12, note: "Větší tribuny a jasnější světla." },
  { name: "Velké finále", stars: 22, note: "Finálová aréna pro kapitána." },
  { name: "Lesní aréna", academyStars: 15, note: "Zelené tribuny mezi korunami stromů.", theme: "forest" },
  { name: "Pobřežní stadion", academyStars: 40, note: "Modré tribuny a čerstvý vítr.", theme: "coast" },
  { name: "Večerní derby", academyStars: 80, note: "Zápas pod rozzářenými reflektory.", theme: "night" },
  { name: "Aréna šampionů", academyStars: 140, note: "Zlaté tribuny pro vytrvalé hráče.", theme: "champion" },
  { name: "Vojtův stadion", academyStars: 220, note: "Celá tribuna fandí kapitánovi Vojtovi.", theme: "vojta" }
];

for (let level = 6; level <= 25; level++) LEVELS.push({ level,
  name: ["Opora týmu", "Tvůrce hry", "Hvězda akademie", "Mistr přihrávek", "Legenda stadionu"][Math.floor((level - 6) / 4)],
  xp: 2400 + 600 * (level - 5) + 180 * (level - 5) ** 2 });

const WORDS = [
  ["dog", "pes", "animals", "easy"], ["cat", "kočka", "animals", "easy"], ["bird", "pták", "animals", "easy"],
  ["fish", "ryba", "animals", "easy"], ["horse", "kůň", "animals", "medium"], ["rabbit", "králík", "animals", "medium"],
  ["red", "červená", "colors", "easy"], ["blue", "modrá", "colors", "easy"], ["green", "zelená", "colors", "easy"],
  ["yellow", "žlutá", "colors", "easy"], ["black", "černá", "colors", "medium"], ["white", "bílá", "colors", "medium"],
  ["one", "jedna", "numbers", "easy"], ["two", "dva", "numbers", "easy"], ["three", "tři", "numbers", "easy"],
  ["seven", "sedm", "numbers", "medium"], ["ten", "deset", "numbers", "medium"],
  ["mum", "maminka", "family", "easy"], ["dad", "tatínek", "family", "easy"], ["brother", "bratr", "family", "medium"],
  ["sister", "sestra", "family", "medium"], ["school", "škola", "school", "easy"], ["teacher", "učitel", "school", "medium"],
  ["book", "kniha", "school", "easy"], ["pen", "pero", "school", "easy"], ["pencil", "tužka", "school", "medium"],
  ["apple", "jablko", "food", "easy"], ["banana", "banán", "food", "easy"], ["milk", "mléko", "food", "easy"],
  ["water", "voda", "food", "easy"], ["bread", "chleba", "food", "medium"], ["breakfast", "snídaně", "food", "hard"],
  ["ball", "míč", "toys", "easy"], ["car", "auto", "toys", "easy"], ["train", "vlak", "toys", "medium"],
  ["football", "fotbal", "sport", "medium"], ["goal", "gól", "sport", "medium"], ["team", "tým", "sport", "hard"],
  ["hand", "ruka", "body", "medium"], ["eye", "oko", "body", "medium"], ["head", "hlava", "body", "medium"],
  ["run", "běžet", "verbs", "medium"], ["jump", "skákat", "verbs", "medium"], ["read", "číst", "verbs", "hard"],
  ["write", "psát", "verbs", "hard"]
];

const ENGLISH_QUESTIONS = [
  q("english", "easy", "Co znamená hello?", ["ahoj", "sbohem", "prosím", "děkuji"], "ahoj", "Hello znamená ahoj."),
  q("english", "easy", "Co znamená thank you?", ["děkuji", "ahoj", "pes", "škola"], "děkuji", "Thank you znamená děkuji."),
  q("english", "easy", "Jak řekneš anglicky ahoj?", ["hello", "red", "book", "milk"], "hello", "Ahoj je anglicky hello."),
  q("english", "easy", "Vyber správně poskládanou větu: Já mám míč.", ["I have a ball.", "Have I ball a.", "I ball have a.", "A ball I have."], "I have a ball.", "Správně je I have a ball."),
  q("english", "easy", "Co odpovíš na Hello?", ["Hello!", "Blue.", "Seven.", "Dog."], "Hello!", "Na pozdrav Hello odpovíme třeba Hello!"),
  q("english", "easy", "Doplň: I have a ___.", ["ball", "blue", "jump", "seven"], "ball", "Do věty patří věc: I have a ball."),
  q("english", "easy", "Vyber dvojici, která k sobě patří.", ["dog - pes", "red - pes", "school - mléko", "cat - modrá"], "dog - pes", "Dog znamená pes."),
  q("english", "easy", "Co odpovíš na Thank you?", ["You're welcome.", "I am red.", "Dog.", "Seven."], "You're welcome.", "Na Thank you můžeme odpovědět You're welcome."),
  q("english", "easy", "Vyber správně: Jsem Vojta.", ["I am Vojta.", "I have Vojta.", "I see Vojta.", "I like Vojta."], "I am Vojta.", "Jsem Vojta je I am Vojta."),
  q("english", "medium", "Co znamená I am Vojta?", ["Jsem Vojta.", "Mám Vojtu.", "Vidím Vojtu.", "Ahoj Vojto."], "Jsem Vojta.", "I am Vojta znamená Jsem Vojta."),
  q("english", "medium", "Co znamená I have a ball?", ["Mám míč.", "Jím jablko.", "Čtu knihu.", "Vidím psa."], "Mám míč.", "I have a ball znamená Mám míč."),
  q("english", "medium", "Vyber správný překlad: Mám psa.", ["I have a dog.", "I am a dog.", "I see red.", "I read a book."], "I have a dog.", "Mám psa je anglicky I have a dog."),
  q("english", "medium", "Vyber správně poskládanou větu: Já vidím kočku.", ["I see a cat.", "See I cat a.", "I cat see a.", "A see I cat."], "I see a cat.", "Správně je I see a cat."),
  q("english", "medium", "Co odpovíš na How are you?", ["I'm fine.", "It is red.", "I have seven.", "This is a pen."], "I'm fine.", "Na How are you? můžeme odpovědět I'm fine."),
  q("english", "medium", "Doplň: I like ___.", ["football", "yellow", "seven", "teacher"], "football", "I like football znamená Mám rád fotbal."),
  q("english", "medium", "Vyber správný pokyn.", ["Touch your head!", "Eat your book!", "Read your foot!", "Drink your chair!"], "Touch your head!", "Touch your head znamená Dotkni se hlavy."),
  q("english", "medium", "Vyber správně množné číslo: one dog, two ___.", ["dogs", "dog", "doges", "doggy"], "dogs", "U pravidelného množného čísla přidáme s: dogs."),
  q("english", "hard", "Co znamená Can you jump?", ["Umíš skákat?", "Umíš číst?", "Máš míč?", "Jsi učitel?"], "Umíš skákat?", "Can you jump? znamená Umíš skákat?"),
  q("english", "hard", "Vyber správný překlad: Rád hraju fotbal.", ["I like football.", "I have football.", "I am football.", "I read football."], "I like football.", "Rád hraju fotbal lze jednoduše říct I like football."),
  q("english", "hard", "Vyber správně poskládanou otázku.", ["Can you jump?", "You can jump?", "Jump you can?", "Can jump you?"], "Can you jump?", "Otázka začíná Can: Can you jump?"),
  q("english", "hard", "Mini situace: Potkáš kamaráda. Co řekneš?", ["Hello!", "I am a chair.", "It is milk.", "Seven dogs."], "Hello!", "Při setkání se hodí Hello!"),
  q("english", "hard", "Co znamená I can run and jump?", ["Umím běhat a skákat.", "Mám červený míč.", "Čtu a píšu.", "Jím a piju."], "Umím běhat a skákat.", "I can run and jump znamená Umím běhat a skákat."),
  q("english", "hard", "Vyber správně: Mám rád jablka.", ["I like apples.", "I likes apple.", "I have apple red.", "I am apples."], "I like apples.", "Mám rád jablka je I like apples.")
];

const SCIENCE_QUESTIONS = [
  q("science", "easy", "Kolik má pes nohou?", ["2", "4", "6", "8"], "4", "Pes má čtyři nohy."),
  q("science", "easy", "Které roční období je po zimě?", ["léto", "jaro", "podzim", "zima"], "jaro", "Po zimě přichází jaro."),
  q("science", "easy", "Čím dýcháme?", ["očima", "plícemi", "rukama", "koleny"], "plícemi", "Dýcháme plícemi."),
  q("science", "easy", "Kde se učíme a máme třídu?", ["v obchodě", "ve škole", "v lese", "na nádraží"], "ve škole", "Učíme se ve škole."),
  q("science", "easy", "Které pravidlo platí při přecházení silnice?", ["běžet bez koukání", "rozhlédnout se", "zavřít oči", "stát uprostřed"], "rozhlédnout se", "Před přecházením se rozhlédneme."),
  q("science", "easy", "Kolik měsíců má jeden rok?", ["7", "10", "12", "24"], "12", "Rok má 12 měsíců."),
  q("science", "easy", "Který člen rodiny je rodič?", ["maminka", "spolužák", "soused", "trenér"], "maminka", "Maminka je rodič."),
  q("science", "medium", "Co potřebuje rostlina k růstu?", ["vodu a světlo", "míč", "sešit", "boty"], "vodu a světlo", "Rostlina potřebuje vodu a světlo."),
  q("science", "medium", "Která část těla nám pomáhá vidět?", ["ucho", "oko", "nos", "ruka"], "oko", "Vidíme očima."),
  q("science", "medium", "Které zvíře dává mléko?", ["kachna", "kráva", "ryba", "pták"], "kráva", "Kráva nám dává mléko."),
  q("science", "medium", "Který dopravní prostředek jezdí po kolejích?", ["vlak", "loď", "letadlo", "kolo"], "vlak", "Po kolejích jezdí vlak."),
  q("science", "medium", "Která světová strana je na mapě obvykle nahoře?", ["jih", "sever", "východ", "západ"], "sever", "Na mapě bývá nahoře sever."),
  q("science", "medium", "Co patří do živé přírody?", ["kámen", "strom", "lavice", "silnice"], "strom", "Strom roste, patří do živé přírody."),
  q("science", "medium", "Kdo pomáhá při požáru?", ["hasiči", "pekař", "knihovník", "fotbalista"], "hasiči", "Při požáru pomáhají hasiči."),
  q("science", "medium", "Jak se jmenuje stát, ve kterém žijeme?", ["Česká republika", "Itálie", "Polsko", "Španělsko"], "Česká republika", "Žijeme v České republice."),
  q("science", "hard", "Proč si myjeme ruce?", ["aby byly špinavé", "kvůli bacilům", "aby nerostly", "kvůli barvě"], "kvůli bacilům", "Ruce si myjeme, abychom odstranili bacily."),
  q("science", "hard", "Které zvíře žije ve vodě?", ["kůň", "ryba", "kráva", "slepice"], "ryba", "Ryba žije ve vodě."),
  q("science", "hard", "Co ukazuje mapa?", ["jen pohádky", "místa a cesty", "jen jídlo", "jen počasí"], "místa a cesty", "Mapa ukazuje místa, cesty a krajinu."),
  q("science", "hard", "Která krajina má hodně stromů?", ["les", "parkoviště", "náměstí", "křižovatka"], "les", "Les má hodně stromů."),
  q("science", "hard", "Co je minulost?", ["co se teprve stane", "co se už stalo", "pravá strana", "část těla"], "co se už stalo", "Minulost je to, co se už stalo."),
  q("science", "hard", "Které telefonní číslo voláme při nebezpečí v EU?", ["112", "1500", "333", "800"], "112", "Číslo 112 je tísňová linka.")
];

const GEOMETRY_QUESTIONS = [
  q("geometry", "easy", "Kolik stran má trojúhelník?", ["2", "3", "4", "5"], "3", "Trojúhelník má tři strany."),
  q("geometry", "easy", "Který tvar má čtyři stejně dlouhé strany?", ["kruh", "čtverec", "trojúhelník", "ovál"], "čtverec", "Čtverec má čtyři stejně dlouhé strany."),
  q("geometry", "easy", "Kolik centimetrů má 1 metr?", ["10", "50", "100", "1000"], "100", "1 metr má 100 centimetrů."),
  q("geometry", "easy", "Kolik minut má 1 hodina?", ["30", "45", "60", "100"], "60", "1 hodina má 60 minut."),
  q("geometry", "medium", "Úsečka má délku 5 cm a druhá 3 cm. Kolik cm mají dohromady?", ["7", "8", "9", "10"], "8", "5 cm + 3 cm = 8 cm."),
  q("geometry", "medium", "Obdélník má délky stran 4 cm a 2 cm. Jaký má obvod?", ["6 cm", "8 cm", "12 cm", "16 cm"], "12 cm", "Obvod je 4 + 2 + 4 + 2 = 12 cm."),
  q("geometry", "medium", "Který útvar nemá žádný roh?", ["čtverec", "trojúhelník", "kruh", "obdélník"], "kruh", "Kruh nemá žádný roh."),
  q("geometry", "medium", "Kolik milimetrů má 1 centimetr?", ["5", "10", "100", "1000"], "10", "1 centimetr má 10 milimetrů."),
  q("geometry", "hard", "Čtverec má stranu 6 cm. Jaký má obvod?", ["12 cm", "18 cm", "24 cm", "36 cm"], "24 cm", "Obvod čtverce je 6 + 6 + 6 + 6 = 24 cm."),
  q("geometry", "hard", "Která čára má začátek, ale pokračuje dál?", ["úsečka", "polopřímka", "kruh", "bod"], "polopřímka", "Polopřímka má začátek a pokračuje dál."),
  q("geometry", "hard", "Kolik metrů je 1 kilometr?", ["10", "100", "1000", "10 000"], "1000", "1 kilometr má 1000 metrů."),
  q("geometry", "hard", "Vzor je 5, 10, 15, 20, ?. Které číslo chybí?", ["21", "24", "25", "30"], "25", "Přičítáme vždy 5, další číslo je 25.")
];

const CZECH_QUESTIONS = [
  q("czech", "easy", "Které slovo začíná na písmeno M?", ["máma", "pes", "auto", "kolo"], "máma", "Slovo máma začíná na M."),
  q("czech", "easy", "Kolik slabik má slovo kočka?", ["1", "2", "3", "4"], "2", "Koč-ka má dvě slabiky."),
  q("czech", "easy", "Vyber slovo se dvěma slabikami.", ["les", "škola", "vlak", "dům"], "škola", "Ško-la má dvě slabiky."),
  q("czech", "easy", "Které slovo je napsané správně?", ["pes", "pez", "bes", "pec"], "pes", "Správně píšeme pes."),
  q("czech", "easy", "Doplň správně: ž_rafa", ["i", "y", "í", "ý"], "i", "Po měkkém ž píšeme i: žirafa."),
  q("czech", "easy", "Doplň správně: r_ba", ["i", "y", "í", "ý"], "y", "Po tvrdém r obvykle píšeme y: ryba."),
  q("czech", "easy", "Doplň správně: k_ň", ["u", "ú", "ů", "ou"], "ů", "Uprostřed slova bývá ů: kůň."),
  q("czech", "easy", "Doplň správně: _terý", ["u", "ú", "ů", "ou"], "ú", "Na začátku slova píšeme ú: úterý."),
  q("czech", "easy", "Kolik slov má věta: Lami kopl míč.", ["2", "3", "4", "5"], "3", "Věta má tři slova: Lami, kopl, míč."),
  q("czech", "easy", "Které slovo je jméno osoby?", ["Vojta", "lavice", "míč", "běží"], "Vojta", "Vojta je jméno osoby."),
  q("czech", "easy", "Které slovo se rýmuje se slovem míč?", ["klíč", "brána", "pes", "škola"], "klíč", "Míč a klíč se rýmují."),
  q("czech", "easy", "Vyber správně poskládanou větu.", ["Lami kopl míč.", "Míč Lami kopl.", "Kopl míč Lami.", "Lami míč."], "Lami kopl míč.", "Věta Lami kopl míč dává smysl a má tečku."),
  q("czech", "easy", "Najdi vetřelce: pes, kočka, míč, kůň.", ["pes", "kočka", "míč", "kůň"], "míč", "Pes, kočka a kůň jsou zvířata. Míč je věc."),
  q("czech", "easy", "Oprav začátek věty: vojta běží.", ["Vojta běží.", "vojta běží.", "Vojta běží", "vojta Běží."], "Vojta běží.", "Věta začíná velkým písmenem a končí tečkou."),
  q("czech", "medium", "Doplň správně: m_lý pes", ["a", "e", "i", "o"], "a", "Správně je malý pes."),
  q("czech", "medium", "Které slovo je podstatné jméno?", ["běží", "modrý", "lavice", "rychle"], "lavice", "Lavice je název věci, tedy podstatné jméno."),
  q("czech", "medium", "Které slovo je sloveso?", ["skáče", "veselý", "míč", "škola"], "skáče", "Sloveso říká, co někdo dělá. Skáče je sloveso."),
  q("czech", "medium", "Vyber správné rozdělení na slabiky.", ["la-vi-ce", "lav-ice", "l-a-vice", "lavi-ce"], "la-vi-ce", "Slovo lavice dělíme la-vi-ce."),
  q("czech", "medium", "Doplň správně: ž_žala", ["i", "y", "í", "ý"], "í", "Po měkkém ž píšeme í: žížala."),
  q("czech", "medium", "Doplň správně: ch_ba", ["i", "y", "í", "ý"], "y", "Po tvrdém ch píšeme y: chyba."),
  q("czech", "medium", "Doplň správně: Lami _kočil pro míč.", ["s", "z"], "s", "Správně je skočil, protože jde o pohyb skokem."),
  q("czech", "medium", "Doplň správně: Vojta _vedl ruku.", ["s", "z"], "z", "Správně je zvedl."),
  q("czech", "medium", "Vyber správnou větu.", ["Vojta zkopl míč.", "Vojta skopl míč.", "Vojta skopl branku.", "Vojta zkopl domů."], "Vojta skopl míč.", "Správně je skopl míč, tedy kopl dolů nebo pryč."),
  q("czech", "medium", "Doplň správně: d_vka běží.", ["i", "y", "í", "ý"], "í", "Správně je dívka."),
  q("czech", "medium", "Které slovo je opačné ke slovu malý?", ["velký", "rychlý", "kulatý", "zelený"], "velký", "Opačné slovo k malý je velký."),
  q("czech", "medium", "Vyber větu oznamovací.", ["Kde je míč?", "Lami běží.", "Kopej!", "Hurá!"], "Lami běží.", "Věta oznamovací něco oznamuje."),
  q("czech", "medium", "Jaké znaménko patří za otázku?", [".", "?", "!", ","], "?", "Za otázku píšeme otazník."),
  q("czech", "medium", "Které slovo je nadřazené pro pes, kočka, kůň?", ["zvířata", "barvy", "hračky", "jídlo"], "zvířata", "Pes, kočka a kůň jsou zvířata."),
  q("czech", "medium", "Ve větě „Rychlý Lami běží.“ najdi sloveso.", ["Rychlý", "Lami", "běží", "věta"], "běží", "Sloveso říká, co někdo dělá. Lami běží."),
  q("czech", "medium", "Ve větě „Rychlý Lami běží.“ najdi přídavné jméno.", ["Rychlý", "Lami", "běží", "míč"], "Rychlý", "Přídavné jméno říká jaký. Rychlý Lami."),
  q("czech", "medium", "Vyber správné pořadí příběhu.", ["Lami běží. Lami kopne. Padl gól.", "Padl gól. Lami běží. Lami kopne.", "Lami kopne. Padl gól. Lami běží.", "Lami spí. Padl gól. Lami běží."], "Lami běží. Lami kopne. Padl gól.", "Nejdřív běží, potom kopne, potom padne gól."),
  q("czech", "medium", "Najdi slovo podobného významu ke slovu rychlý.", ["svižný", "pomalý", "malý", "kulatý"], "svižný", "Rychlý a svižný mají podobný význam."),
  q("czech", "medium", "Oprav chybu ve větě.", ["Vojta kopl míč.", "vojta kopl míč.", "Vojta kopl míč", "Vojta kopl Míč."], "Vojta kopl míč.", "Jméno začíná velkým písmenem a věta končí tečkou."),
  q("czech", "hard", "Doplň správně: Vojta má čisté zub_.", ["i", "y", "í", "ý"], "y", "Správně je zuby, protože zub je tvrdé souhláskové slovo."),
  q("czech", "hard", "Která věta začíná velkým písmenem a končí tečkou?", ["lami běží.", "Lami běží", "Lami běží.", "lami běží"], "Lami běží.", "Věta začíná velkým písmenem a končí tečkou."),
  q("czech", "hard", "Které slovo je přídavné jméno?", ["brána", "rychlý", "kopnout", "Lami"], "rychlý", "Přídavné jméno říká, jaký někdo nebo něco je."),
  q("czech", "hard", "Doplň správně: Na hřišti běhal_ děti.", ["i", "y", "a", "o"], "y", "Správně je běhaly děti."),
  q("czech", "hard", "Vyber vyjmenované slovo po B.", ["být", "bít", "bílek", "bílý"], "být", "Být je vyjmenované slovo po B."),
  q("czech", "hard", "Doplň správně: Vojta chce b_t brankářem.", ["i", "y", "í", "ý"], "ý", "Správně je být, vyjmenované slovo po B."),
  q("czech", "hard", "Doplň správně: Lami trefil m_č.", ["i", "y", "í", "ý"], "í", "Správně je míč, píšeme í."),
  q("czech", "hard", "Vyber vyjmenované slovo po L.", ["lyže", "lípa", "list", "lístek"], "lyže", "Lyže patří mezi vyjmenovaná slova po L."),
  q("czech", "hard", "Doplň správně: V zimě pojedeme na l_že.", ["i", "y", "í", "ý"], "y", "Správně je lyže, vyjmenované slovo po L."),
  q("czech", "hard", "Vyber vyjmenované slovo po M.", ["myš", "míč", "miska", "mít"], "myš", "Myš patří mezi vyjmenovaná slova po M."),
  q("czech", "hard", "Doplň správně: Na hřišti běžela m_š.", ["i", "y", "í", "ý"], "y", "Správně je myš, vyjmenované slovo po M."),
  q("czech", "hard", "Vyber vyjmenované slovo po P.", ["pyl", "pila", "písek", "pít"], "pyl", "Pyl patří mezi vyjmenovaná slova po P."),
  q("czech", "hard", "Doplň správně: Včela nese p_l.", ["i", "y", "í", "ý"], "y", "Správně je pyl, vyjmenované slovo po P."),
  q("czech", "hard", "Vyber vyjmenované slovo po S.", ["sýr", "síla", "sítko", "sípá"], "sýr", "Sýr patří mezi vyjmenovaná slova po S."),
  q("czech", "hard", "Doplň správně: Vojta jí s_r.", ["i", "y", "í", "ý"], "ý", "Správně je sýr, vyjmenované slovo po S."),
  q("czech", "hard", "Vyber vyjmenované slovo po V.", ["vysoký", "víno", "vidět", "vítr"], "vysoký", "Vysoký patří mezi vyjmenovaná slova po V."),
  q("czech", "hard", "Doplň správně: Brána je v_soká.", ["i", "y", "í", "ý"], "y", "Správně je vysoká, příbuzné k vyjmenovanému slovu vysoký."),
  q("czech", "hard", "Vyber vyjmenované slovo po Z.", ["jazyk", "zítra", "zima", "zisk"], "jazyk", "Jazyk patří mezi vyjmenovaná slova po Z."),
  q("czech", "hard", "Doplň správně: Český jaz_k.", ["i", "y", "í", "ý"], "y", "Správně je jazyk, vyjmenované slovo po Z."),
  q("czech", "hard", "Co znamená slovo vír?", ["točící se voda nebo vzduch", "noční pták", "část ruky", "druh sýra"], "točící se voda nebo vzduch", "Vír je točící se voda nebo vzduch. Výr je pták."),
  q("czech", "hard", "Doplň správně: Nad lesem letěl v_r.", ["i", "y", "í", "ý"], "ý", "Správně je výr, protože výr je pták."),
  q("czech", "hard", "Vyber větu rozkazovací.", ["Přihraj míč!", "Kde je míč?", "Lami běží.", "Padl gól."], "Přihraj míč!", "Rozkazovací věta může končit vykřičníkem."),
  q("czech", "hard", "Ve větě „Vojta nahrál Lamimu.“ najdi podstatné jméno.", ["Vojta", "nahrál", "Lamimu", "věta"], "Vojta", "Vojta je název osoby, tedy podstatné jméno."),
  q("czech", "hard", "Vyber nejlepší nadpis krátkého příběhu: Lami běžel. Kopl míč. Padl gól.", ["Lamiho gól", "Ztracená kniha", "Výlet do lesa", "Mléko a chleba"], "Lamiho gól", "Příběh je o Lamiho gólu."),
  q("czech", "hard", "Která dvojice jsou protiklady?", ["rychlý - pomalý", "míč - brána", "pes - kočka", "škola - třída"], "rychlý - pomalý", "Rychlý a pomalý jsou protiklady.")
];

const state = {
  screen: "start",
  playerName: "Vojta",
  mode: "math",
  grade: 3,
  topic: "all",
  difficulty: "medium",
  matchLength: 5,
  focusSkill: null,
  specialMode: null,
  challengeKey: null,
  selectedKeeper: "kuba",
  selectedCelebration: "jump",
  currentRound: 0,
  question: null,
  questions: [],
  selectedAnswer: null,
  isLocked: false,
  shot: "",
  attempts: [],
  phase: "ready",
  score: 0,
  goals: 0,
  correct: 0,
  wrong: 0,
  streak: 0,
  bestStreak: 0,
  stars: 0,
  feedback: null,
  newRewards: [],
  usedQuestionKeys: [],
  commentary: "Lami si rovná míč na značku.",
  progress: loadProgress()
};
state.grade = state.progress.grade;
let shotAnimation = null;
let shotTimer = null;
let storageWarning = false;
let notice = "";

function q(category, difficulty, question, options, correctAnswer, explanation) {
  return { category, difficulty, question, options, correctAnswer, explanation };
}

function loadProgress() {
  return window.LamiStorage.load();
}

function saveProgress() {
  storageWarning = !window.LamiStorage.save(state.progress);
  return !storageWarning;
}

function render() {
  document.documentElement.classList.toggle("calm-motion", state.progress.settings.reducedMotion);
  const app = document.querySelector("#app");
  if (app.dataset.screen !== state.screen) window.scrollTo(0, 0);
  app.dataset.screen = state.screen;
  if (state.screen === "start") app.innerHTML = startScreen();
  if (state.screen === "setup") app.innerHTML = setupScreen();
  if (state.screen === "match") app.innerHTML = matchScreen();
  if (state.screen === "end") app.innerHTML = endScreen();
  if (state.screen === "trophies") app.innerHTML = trophiesScreen();
  if (state.screen === "championships") app.innerHTML = championshipsScreen();
  if (state.screen === "curriculum") app.innerHTML = curriculumScreen();
  if (state.screen === "history") app.innerHTML = historyScreen();
  if (window.lucide) window.lucide.createIcons();
  bindEvents();
}

function icon(name) {
  return `<i data-lucide="${name}" aria-hidden="true"></i>`;
}

function gradeSelector() {
  return `<div class="grade-switch" role="group" aria-label="Ročník">${[2, 3].map((grade) => `<button data-grade="${grade}" aria-pressed="${state.grade === grade}" class="${state.grade === grade ? "active" : ""}">${grade}. třída</button>`).join("")}</div>`;
}

function gameItem(id) {
  const index = [...SUBJECTS.map((s) => s.id), "cup", "bolt"].indexOf(id);
  return `<span aria-hidden="true" class="game-item" style="background-position:${index % 4 * 100 / 3}% ${Math.floor(index / 4) * 50}%"></span>`;
}

function shell(content, actions = "") {
  const level = getLevel();
  return `
    <section class="screen">
      <header class="topbar">
        <div class="brand">
          ${gameItem("sport")}
          <h1>Lamiho <span>fotbalová škola</span></h1>
        </div>
        <nav class="main-nav" aria-label="Hlavní nabídka">
          ${[["home", "house", "Hřiště", "start"], ["setup", "circle-play", "Trénink", "setup"], ["curriculum", "book-open", "Učivo", "curriculum"], ["trophies", "trophy", "Odměny", "trophies"], ["history", "chart-no-axes-combined", "Pokrok", "history"]].map(([action, name, label, screen]) => `<button data-action="${action}" ${state.screen === screen ? 'aria-current="page"' : ""}>${icon(name)}<span>${label}</span></button>`).join("")}
        </nav>
        ${actions || `<div class="score-row">
          <span class="score-pill" title="Úroveň ${level.level}: ${level.name}">${gameItem("bolt")}<small>Úr.</small> ${level.level}</span>
          <span class="score-pill" title="Góly celkem"><img src="assets/football.svg" alt="Góly"> ${state.progress.totalGoals}</span>
          <span class="score-pill" title="Hvězdy celkem">${icon("star")} ${state.progress.totalStars}</span>
        </div>`}
      </header>
      ${storageWarning ? `<p class="storage-notice" role="alert">Prohlížeč teď nemůže uložit postup. V přehledu Pokrok si stáhni zálohu.</p>` : ""}
      ${notice ? `<p class="notice" role="status">${escapeHtml(notice)}</p>` : ""}
      ${content}
    </section>
  `;
}

function startScreen() {
  const level = getLevel();
  const next = LEVELS[level.level];
  const match = state.progress.activeMatch;
  return shell(`
    <section class="kickoff">
      <div class="kickoff-copy">
        <h2>Ahoj, <span>Vojto!</span></h2>
        <div class="level-info">
          <strong>${level.name}</strong>
          <span>${next ? `${state.progress.xp - level.xp} / ${next.xp - level.xp} XP` : "Nejvyšší úroveň"}</span>
          ${next ? `<progress value="${state.progress.xp - level.xp}" max="${next.xp - level.xp}" aria-label="Postup do úrovně ${next.level}"></progress>` : ""}
        </div>
        <button class="primary-button play-button" data-action="${match ? "resume" : "setup"}">${icon("play")} ${match ? "Pokračovat" : "Hrát zápas"}</button>
        ${match ? `<p class="resume-note">${match.grade}. třída · ${modeTitle(match.mode)} · ${match.currentRound + 1}/${match.matchLength}</p>` : ""}
      </div>
    </section>
    <section class="training-home">
      <div class="section-heading"><h2>Vyber si trénink</h2>${gradeSelector()}</div>
      <div class="subject-grid">${subjectButtons()}</div>
    </section>
    <div class="home-tracks">
      <section>${gameItem("bolt")}<div><h2>Denní výzva</h2>${dailyChallengeCard()}</div></section>
      <section>${gameItem("cup")}<div><h2>Další odměna</h2>${nextRewardMarkup()}</div></section>
    </div>
    <div class="home-tools"><button class="ghost-button" data-action="weakness">${icon("target")} Ještě procvičit</button><button class="ghost-button" data-action="championships">${icon("medal")} Mistrovství témat</button></div>
  `);
}

function subjectButtons() {
  return SUBJECTS.map((subject) => {
    const active = state.screen === "setup" && (state.mode === subject.id || subject.modes.includes(state.mode));
    const count = topicsFor(subject.id).length;
    const note = subject.id === "digital" ? "Navíc" : subject.id === "mix" ? "8 předmětů" : `${count} ${count === 1 ? "téma" : count < 5 ? "témata" : "témat"}`;
    return `<button class="subject-button ${active ? "selected" : ""}" data-subject="${subject.id}" style="--subject:${subject.color}" ${state.screen === "setup" ? `aria-pressed="${active}"` : ""}>${gameItem(subject.id)}<span><strong>${subject.title}</strong><small>${note}</small></span></button>`;
  }).join("");
}

function topicsFor(mode = state.mode, grade = state.grade) {
  const modes = SUBJECTS.find((subject) => subject.id === mode)?.modes || [mode];
  return window.LamiCurriculum.topics.filter((topic) => topic.grade === grade && (mode === "mix" ? topic.mode !== "digital" : modes.includes(topic.mode)));
}

function setupScreen() {
  const topic = window.LamiCurriculum.topics.find((t) => t.id === state.topic);
  const availableCount = topic?.capacity || topic?.questions?.length;
  const hasMath = state.mode === "mix" || state.mode === "math" || SUBJECTS[0].modes.includes(state.mode);
  return shell(`
    <section class="welcome-row"><div><p class="eyebrow">ROZCVIČKA PŘED ZÁPASEM</p><h2>Co dnes potrénujeme?</h2></div>${gradeSelector()}</section>
    <section class="section-band"><div class="mobile-subject-select"><label for="subject-choice">Předmět</label><select id="subject-choice">${SUBJECTS.map((subject) => `<option value="${subject.id}" ${subject.id === state.mode || subject.modes.includes(state.mode) ? "selected" : ""}>${subject.title}</option>`).join("")}</select></div><div class="subject-grid setup-subject-grid">${subjectButtons()}</div></section>
    <section class="training-settings">
      <div><label for="topic-choice">Téma tréninku</label><select id="topic-choice"><option value="all">${state.mode === "mix" ? "Všechny předměty" : "Všechna témata předmětu"}</option>${topicsFor().map((topic) => `<option value="${topic.id}" ${state.topic === topic.id ? "selected" : ""}>${topic.title}</option>`).join("")}</select>
      ${hasMath ? `<h3>Počítání</h3><div class="chips" role="group" aria-label="Náročnost početních příkladů">${DIFFICULTIES.map((d) => `<button class="chip ${state.difficulty === d.id ? "active" : ""}" data-difficulty="${d.id}" aria-pressed="${state.difficulty === d.id}">${d.title}</button>`).join("")}</div>` : ""}
      <h3>Délka zápasu</h3><div class="chips" role="group" aria-label="Počet střel">${MATCH_LENGTHS.filter((length) => !availableCount || length <= availableCount).map((length) => `<button class="chip ${state.matchLength === length ? "active" : ""}" data-length="${length}" aria-pressed="${state.matchLength === length}">${length} střel</button>`).join("")}</div>${availableCount ? `<p class="mini">V tématu je ${availableCount} různých otázek.</p>` : ""}</div>
      <div><h3>Soupeř v bráně</h3><div class="keeper-options">${KEEPERS.map(keeperCard).join("")}</div></div>
    </section>
    <div class="start-match-band"><span>${state.grade}. třída · ${modeTitle(state.mode)}</span><button class="primary-button" data-action="start">${icon("play")} Začít zápas</button></div>
  `);
}

function attemptsMarkup() {
  const count = state.attempts.length;
  return state.questions.map((_, i) => {
    const result = state.attempts[i];
    const label = result === true ? "Gól" : result === false ? "Chyceno" : i < count ? "Odehráno" : `Střela ${i + 1}`;
    return `<span class="${result === true ? "scored" : result === false ? "caught" : i < count ? "played" : i === count ? "aim" : ""}" title="${label}">${result === true ? '<img src="assets/football.svg" alt="Gól">' : result === false ? icon("hand") : i + 1}</span>`;
  }).join("");
}

function matchScreen() {
  const categoryTitle = modeTitle(state.question.category);
  const compact = state.question.options.every((value) => String(value).length <= 12);
  return shell(`
    <section class="match-layout">
      <div class="match-stage">
        <div class="match-banner"><strong>${icon("map-pin")} ${currentStadium().name}</strong><span>V bráně: ${currentKeeper().name}</span></div>
        ${fieldMarkup()}
        <div class="attempts" aria-label="Přehled střel">${attemptsMarkup()}</div>
        <div class="commentary">${escapeHtml(state.commentary)}</div>
      </div>
      <aside class="panel question-panel">
        <div class="round-label"><strong>Střela ${state.currentRound + 1} z ${state.matchLength}</strong><span>${state.grade}. třída · ${categoryTitle}</span></div>
        <p class="topic-label">${escapeHtml(state.question.topicTitle || categoryTitle)}</p>
        ${questionSupport(state.question)}
        <div class="question-heading"><h2 class="question" tabindex="-1">${escapeHtml(state.question.question)}</h2>${state.question.speak ? `<button class="icon-button" data-action="speak" title="Poslechnout anglicky" aria-label="Poslechnout anglicky">${icon("volume-2")}</button>` : ""}</div>
        <div class="answers ${compact ? "short-answers" : ""}">
          ${state.question.options.map((option) => answerButton(option)).join("")}
        </div>
        <div class="feedback-slot" aria-live="polite">${state.feedback && state.phase !== "shooting" ? feedbackMarkup() : state.phase === "shooting" ? `<p class="shot-label">Lami střílí…</p>` : ""}</div>
        <div class="match-actions">
          ${state.feedback && state.phase !== "shooting" ? `<button class="primary-button" data-action="next">${state.currentRound + 1 === state.matchLength ? "Výsledek zápasu" : "Další střela"} ${icon("arrow-right")}</button>` : ""}
          <button class="text-button" data-action="home">${icon("pause")} Přerušit</button>
        </div>
      </aside>
    </section>
  `, `
    <div class="score-row match-score">
      <span class="score-pill" title="Skóre">${gameItem("bolt")} <b data-stat="score">${state.score}</b></span>
      <span class="score-pill" title="Góly v zápase"><img src="assets/football.svg" alt="Góly"> <b data-stat="goals">${state.goals}</b></span>
      <span class="score-pill" title="Série gólů">${icon("flame")} <b data-stat="streak">${state.streak}</b></span>
      <button class="icon-button" data-action="home" title="Domů · zápas se uloží" aria-label="Domů, uložit rozehraný zápas">${icon("house")}</button>
    </div>
  `);
}

function questionSupport(question) {
  let result = question.passage ? `<p class="reading-passage">${escapeHtml(question.passage)}</p>` : "";
  if (question.numberLine) result += `<div class="number-line" aria-label="Číselná osa">${question.numberLine.map((value) => `<span>${escapeHtml(value)}</span>`).join("")}</div>`;
  if (question.column) result += `<div class="column-sum" aria-label="Příklad pod sebou"><span>${escapeHtml(question.column.a)}</span><span>${escapeHtml(question.column.operator)} ${escapeHtml(question.column.b)}</span><span>?</span></div>`;
  if (question.table) result += `<table class="question-table"><thead><tr>${question.table.headers.map((v) => `<th>${escapeHtml(v)}</th>`).join("")}</tr></thead><tbody>${question.table.rows.map((row) => `<tr>${row.map((v) => `<td>${escapeHtml(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  return result;
}

function strikerArt() {
  return `<svg viewBox="0 0 100 160" fill="#ac6039" stroke="#26223a" stroke-width="2.5" stroke-linejoin="round">
    <g class="support-leg">
      <path d="M33 103l15 3-10 34-13-3z"/><path fill="white" d="M29 119l13 3-5 24-14-3z"/>
      <path fill="#21377f" d="M23 139l15 2 9 8q2 6-7 6l-21-4z"/>
    </g>
    <g class="kick-leg">
      <path d="M51 107l16-3 7 28-14 3z"/><path fill="white" d="M55 120l16-3 6 25-15 3z"/>
      <path fill="#2162b0" d="M61 140l15-3 13 6q6 6 0 8l-27 2z"/>
    </g>
    <path fill="#1e3268" d="M27 88h43l4 24-20 5-6-10-4 9-21-6z"/>
    <g class="wing-left"><path d="M26 56L9 80q-10 6-5 12 9 9 14-4l19-20z"/>
    <path fill="var(--shirt-a)" d="M39 46Q25 43 14 67l15 10 14-14z"/></g>
    <g class="wing-right"><path d="M66 61l16 16q0 11 9 8 10-4 0-14L77 52z"/>
    <path fill="var(--shirt-c)" d="M59 44q17-4 25 14L71 71 60 60z"/></g>
    <path fill="var(--shirt-a)" d="M27 53q14-14 39-7l5 49q-18 7-46 0z"/>
    <path fill="var(--shirt-b)" stroke="none" d="M43 49h26v45q-9 4-26 3z"/>
    <path fill="var(--shirt-c)" stroke="none" d="M52 48l13 2 5 44-18 3z"/>
    <text x="48" y="85" fill="white" font-size="29" text-anchor="middle" paint-order="stroke" font-weight="1000">11</text>
    <path d="M24 28q0 24 26 24t24-30L46 9z"/>
    <path fill="#332031" d="M20 34Q8 31 16 21 9 10 25 11 24 2 38 6 43-2 53 5 64-2 70 9 84 7 81 20 88 30 72 34q-3-7-10 1l-4 8q-28 4-38-9z"/>
    <path fill="none" stroke="#73412e" d="M23 23q-4-10 8-7 2-9 11-4m6-1q8-5 11 3 10-5 13 5M34 28q2-9 14-5"/>
    <ellipse cx="62" cy="36" rx="4" ry="5" stroke="none"/><circle cx="71" cy="35" r="1.5"/>
  </svg>`;
}

function keeperArt() {
  return `<svg viewBox="0 0 100 100" fill="var(--kit,#ffce22)" stroke="#172345" stroke-width="2.5" stroke-linejoin="round">
    <path fill="#243663" d="M36 58h28l14 15-6 19H61l2-14-13-7-14 8 3 12H27l-5-17z"/>
    <path fill="#ff6554" d="M26 88h13v9H18q-5-6 8-9zm35 0h12q14 4 9 9H61z"/>
    <path d="M33 35Q50 29 67 35L89 54l-9 10-14-11 1 11q-15 6-34 0l1-11-14 11-9-10z"/>
    <path class="gloves-open" fill="#fff" d="M10 53Q-5 66 8 73 20 78 23 62zm80 0q15 13 2 20-12 5-15-11z"/>
    <path fill="#fff" d="M46 43l6-3h3v18h-6V46l-3 1z"/>
    <rect x="34" y="6" width="32" height="31" rx="14" fill="#ffbe83"/>
    <path fill="#653333" d="M33 22Q27 8 39 7 46-2 54 4L66 2Q72 14 65 21l-5-9Q52 19 39 15z"/>
    <path stroke-linecap="round" fill="none" d="M43 22v2m14-2v2m-11 5q4 4 8 0"/>
    <g class="gloves-closed">
      <path d="M11 54q-4 23 26 10l-2-12-15 2m69 0q4 23-26 10l2-12 15 2"/>
      <path fill="white" d="M38 46q-15 1-8 20h13zm24 0q15 1 8 20H57z"/>
    </g>
  </svg>`;
}

function fieldMarkup() {
  return `
    <div class="field stadium-${currentStadium().theme || "day"}" aria-hidden="true">
      <div class="terraces"></div>
      <div class="goal"><div class="goal-net"></div></div>
      <div class="score-flash"></div>
      <div class="keeper keeper-${currentKeeper().id}">${keeperArt()}</div>
      <div class="player-wrap"><div class="player celebration-${currentCelebration().id}" style="${playerShirtStyle()}">${strikerArt()}</div></div>
      <div class="ball-shadow"></div><img class="ball" src="assets/football.svg" alt="" />
      <div class="pitch-mark"></div>
      <div class="confetti">
        ${Array.from({ length: 18 }, (_, index) => `<span style="--i:${index}"></span>`).join("")}
      </div>
    </div>
  `;
}

function answerButton(option) {
  const resolved = state.phase === "resolved";
  const answerClass = resolved && sameAnswer(option, state.question.correctAnswer) ? "correct" :
    resolved && sameAnswer(option, state.selectedAnswer) ? "wrong" : "";
  return `<button class="answer-button ${answerClass}" data-answer="${escapeAttr(option)}" ${state.isLocked ? "disabled" : ""}>${escapeHtml(option)}${answerClass === "correct" ? icon("check") : ""}</button>`;
}

function feedbackMarkup() {
  return `
    <div class="feedback ${state.feedback.type}">
      <h3>${escapeHtml(state.feedback.title)}</h3>
      <div>${escapeHtml(state.feedback.message)}</div>
    </div>
  `;
}

function endScreen() {
  return shell(`
    <section class="panel result">
      <div class="result-banner">
        ${gameItem("cup")}
        <div>
          <p class="eyebrow">${state.grade}. TŘÍDA · ${modeTitle(state.mode).toLocaleUpperCase("cs")}</p>
          <h2>Skvělý zápas, Vojto!</h2>
          <div class="stars" aria-label="${state.stars} ze 3 hvězd">${[1,2,3].map(i => `<span class="${i <= state.stars ? "earned" : ""}">${icon("star")}</span>`).join("")}</div>
          <strong>Góly: ${state.goals}/${state.matchLength} · Nejlepší série: ${state.bestStreak} · +${state.score} XP</strong>
        </div>
      </div>
      <div class="attempts">${attemptsMarkup()}</div>
      <p>${endMessage()}</p>
      ${specialResultMarkup()}
      <h3>Dovednosti po zápase</h3>
      <div class="skill-grid compact">${SKILLS.filter((skill) => state.questions.some((question) => question.category === skill.mode)).map(skillCard).join("")}</div>
      ${matchActivityMarkup()}
      ${state.newRewards.length ? `<h3>Nová odměna</h3><div class="trophy-grid">${state.newRewards.map((reward) => rewardCard(reward)).join("")}</div>` : ""}
      <p class="break-note">Hotovo. Dej si chvilku pauzu, Vojto.</p><div class="hero-actions" style="margin-top:16px">
        <button class="primary-button" data-action="setup">Hrát znovu</button>
        <button class="ghost-button" data-action="weakness">Procvičit slabiny</button>
        <button class="ghost-button" data-action="championships">Mistrovství</button>
        <button class="ghost-button" data-action="trophies">Trofeje a stadiony</button>
        <button class="ghost-button" data-action="home">Domů</button>
      </div>
    </section>
  `);
}

function trophiesScreen() {
  return shell(`
    <section class="welcome-row"><div><p class="eyebrow">VOJTOVA SBÍRKA</p><h2>Odměny za poctivý trénink</h2><p class="mini">${state.progress.rewards.length} získaných odměn · nová akademie: ${state.progress.academy.goals} gólů a ${state.progress.academy.stars} hvězd</p></div></section>
    <section class="panel">
      <h2>Vojtovy trofeje</h2>
      <div class="trophy-grid">
        ${REWARDS.filter((reward) => reward.type !== "shirt").map((reward) => rewardCard(reward, !state.progress.rewards.includes(reward.id))).join("")}
      </div>
    </section>
    <section class="panel">
      <h2>Dresovna</h2>
      <div class="trophy-grid">
        ${SHIRTS.map(shirtCard).join("")}
      </div>
    </section>
    <section class="panel">
      <h2>Oslavy gólů</h2>
      <div class="trophy-grid">
        ${CELEBRATIONS.map(celebrationCard).join("")}
      </div>
    </section>
    <section class="panel">
      <h2>Mapa stadionů</h2>
      <div class="stadiums">
        ${STADIUMS.map((stadium, index) => {
          const unlocked = isStadiumUnlocked(stadium);
          const active = index === currentStadiumIndex();
          return `<button class="stadium ${unlocked ? "current" : ""} ${active ? "active-stadium" : ""}" data-stadium="${index}" ${unlocked ? "" : "disabled"} aria-pressed="${active}">
            ${icon("map-pin")}<span>${stadium.name}<small>${stadium.note}</small></span>
            <span>${unlocked ? active ? "Hraješ tady" : "Vybrat" : stadium.academyStars ? `${stadium.academyStars} hvězd nové akademie` : `${stadium.stars} hvězd`}</span>
          </button>`;
        }).join("")}
      </div>
      <div class="hero-actions" style="margin-top:16px">
        <button class="primary-button" data-action="setup">Hrát zápas</button>
        <button class="ghost-button" data-action="home">Domů</button>
      </div>
    </section>
  `);
}

function championshipsScreen() {
  return shell(`
    <section class="panel">
      <div class="section-heading"><h2>Mistrovství témat</h2>${gradeSelector()}</div>
      <p class="mini">Mini turnaj má 5 střel. Stačí hrát krátce a v klidu.</p>
      <div class="select-grid">
        ${SKILLS.map(championshipCard).join("")}
      </div>
      ${legacyProgressMarkup("championships")}
      <div class="hero-actions" style="margin-top:16px">
        <button class="ghost-button" data-action="home">Domů</button>
      </div>
    </section>
  `);
}

function rewardCard(reward, locked = false) {
  return `<div class="trophy ${locked ? "locked" : ""}">
    ${reward.type === "shirt" ? shirtMarkup(reward, locked) : `<div class="trophy-icon">${locked ? icon("lock-keyhole") : gameItem("cup")}</div>`}
    <strong>${reward.name}</strong>
    <p class="mini">${reward.text}</p>${reward.metric && locked ? rewardProgressMarkup(reward) : ""}
  </div>`;
}

function shirtMarkup(reward, locked = false) {
  const colors = locked ? ["#cbd5e1", "#e2e8f0", "#94a3b8"] : reward.colors;
  return `<div class="shirt-preview" style="--c1:${colors[0]};--c2:${colors[1]};--c3:${colors[2]}"><span></span></div>`;
}

function shirtCard(shirt) {
  const unlocked = isShirtUnlocked(shirt);
  const selected = state.progress.selectedShirt === shirt.id;
  return `<button class="trophy shirt-card ${!unlocked ? "locked" : ""} ${selected ? "selected-shirt" : ""}" data-shirt="${shirt.id}" ${!unlocked ? "disabled" : ""}>
    ${shirtMarkup(shirt, !unlocked)}
    <strong>${shirt.name}</strong>
    <p class="mini">${unlocked ? selected ? "Právě oblečený" : "Obléknout" : shirt.text}</p>${!unlocked && shirt.metric ? rewardProgressMarkup(shirt) : ""}
  </button>`;
}

function celebrationCard(celebration) {
  const unlocked = isCelebrationUnlocked(celebration);
  const selected = state.progress.selectedCelebration === celebration.id;
  return `<button class="trophy celebration-card ${!unlocked ? "locked" : ""} ${selected ? "selected-shirt" : ""}" data-celebration="${celebration.id}" ${!unlocked ? "disabled" : ""}>
    <div class="trophy-icon">${icon(unlocked ? "party-popper" : "lock-keyhole")}</div>
    <strong>${celebration.name}</strong>
    <p class="mini">${unlocked ? selected ? "Vybraná oslava" : celebration.note : celebration.academyGoals ? `${celebration.academyGoals} gólů nové akademie` : `${celebration.minGoals} gólů k odemčení.`}</p>
  </button>`;
}

function keeperCard(keeper) {
  const unlocked = state.progress.totalStars >= keeper.minStars;
  const selected = state.selectedKeeper === keeper.id;
  return `<button class="choice-button ${selected ? "selected" : ""}" data-keeper="${keeper.id}" ${!unlocked ? "disabled" : ""}>
    <strong>${keeper.name}</strong>
    <span>${unlocked ? keeper.note : `${keeper.minStars} hvězd k odemčení`}</span>
  </button>`;
}

function championshipCard(skill) {
  const record = state.progress.championships[`${state.grade}:${skill.id}`] || { bestStars: 0, played: 0 };
  return `<button class="choice-button" data-championship="${skill.id}">
    <strong>${skill.title}</strong>
    <span>Nejlepší: ${record.bestStars}/3 hvězdy • hráno ${record.played || 0}x</span>
  </button>`;
}

function dailyChallengeCard() {
  const challenge = getDailyChallenge();
  const done = challenge.done;
  return `<div class="daily-card ${done ? "done" : ""}">
    <strong>${done ? "Pro dnešek splněno!" : `${modeTitle(challenge.mode)} · 5 střel`}</strong>
    <button class="ghost-button" data-action="daily" ${done ? "disabled" : ""}>${done ? icon("check") : icon("play")} ${done ? "Hotovo" : "Hrát"}</button>
  </div>`;
}

function skillCard(skill) {
  const stats = skillStats(skill.id);
  return `<div class="skill-card">
    <strong>${skill.title}</strong>
    <div class="skill-bar"><span style="width:${stats.percent}%"></span></div>
    <p class="mini">${stats.correct}/${stats.total || 0} správně • ${stats.label}</p>
  </div>`;
}

function rewardValue(reward) {
  const value = state.progress.academy[reward.metric];
  return Array.isArray(value) ? value.length : value || 0;
}

function rewardProgressMarkup(reward) {
  const value = Math.min(reward.target, rewardValue(reward));
  return `<div class="reward-progress"><progress value="${value}" max="${reward.target}" aria-label="${escapeAttr(reward.name)}"></progress><span>${value} / ${reward.target}</span></div>`;
}

function nextRewardMarkup() {
  const next = REWARDS.filter((reward) => reward.metric && !state.progress.rewards.includes(reward.id))
    .sort((a, b) => (rewardValue(b) / b.target) - (rewardValue(a) / a.target))[0];
  if (!next) return `<div class="next-reward">Celá sbírka je tvoje!</div>`;
  return `<div class="next-reward"><div><strong>${next.name}</strong> · ${next.text}${rewardProgressMarkup(next)}</div>${next.type === "shirt" ? shirtMarkup(next) : ""}</div>`;
}

function curriculumScreen() {
  const subjects = SUBJECTS.filter((subject) => subject.id !== "mix");
  return shell(`<section class="welcome-row"><div><p class="eyebrow">TRÉNINKOVÝ PLÁN</p><h2>Každé téma je nové hřiště</h2></div>${gradeSelector()}</section>
    <section class="section-band"><div class="curriculum-tabs" role="group" aria-label="Předmět">${subjects.map((s) => `<button class="chip ${state.mode === s.id ? "active" : ""}" data-curriculum-subject="${s.id}" aria-pressed="${state.mode === s.id}">${icon(s.icon)}${s.title}</button>`).join("")}</div>
    <div class="topic-grid">${topicsFor(state.mode === "mix" ? "math" : state.mode).map((topic) => {
      const stats = state.progress.topicStats[topic.id] || { correct: 0, total: 0 };
      const percent = stats.total ? Math.round(stats.correct / stats.total * 100) : 0;
      return `<article class="topic-item"><div><p class="eyebrow">${modeTitle(topic.mode)}${topic.extra ? " · NAVÍC" : ""}</p><h3>${escapeHtml(topic.title)}</h3><p class="mini">${stats.total ? `${stats.correct} / ${stats.total} správně · ${percent} %` : "První trénink tě čeká"}</p></div><div class="topic-actions"><button class="icon-button" data-train-topic="${topic.id}" title="Procvičit: ${escapeAttr(topic.title)}" aria-label="Procvičit: ${escapeAttr(topic.title)}">${icon("play")}</button>${topic.activity ? `<button class="icon-button" data-open-activity="${topic.id}" title="Úkol mimo obrazovku" aria-label="Úkol mimo obrazovku: ${escapeAttr(topic.title)}">${icon("hand")}</button>` : ""}</div></article>`;
    }).join("")}</div></section><details class="source-notes"><summary>Podklady pro rodiče</summary><p>Vycházíme ze ŠVP ZŠ a MŠ Bílovec, Komenského (zveřejněná verze 2024). Některé výstupy škola sdružuje za 1.–3. ročník. Pořadí témat se může v jednotlivých třídách lišit. Digitální dílna a témata označená „navíc“ jsou dobrovolné rozšíření.</p><p>Praktické dovednosti se procvičují také úkoly na papíře, pohybem a rozhovorem. Kvíz sám neověřuje psaní, zpěv ani sportovní výkon.</p><a href="https://www.zsbkom.cz/dokumenty-skoly?action=detail&id=55" target="_blank" rel="noopener">Školní vzdělávací program školy</a></details>`);
}

function activityMarkup(topic) {
  const key = `${currentDateKey()}:${topic.id}`;
  const done = Boolean(state.progress.activityLog[key]);
  return `<div class="activity-task"><span class="activity-icon">${icon("hand")}</span><div><p class="eyebrow">MIMO OBRAZOVKU</p><h3>${escapeHtml(topic.activity.title)}</h3><p>${escapeHtml(topic.activity.text)}</p><button class="ghost-button" data-complete-activity="${topic.id}" ${done ? "disabled" : ""}>${icon(done ? "check" : "circle-check")}${done ? "Dnes vyzkoušeno" : "Vyzkoušel jsem"}</button></div></div>`;
}

function matchActivityMarkup() {
  const topic = state.questions.map((question) => window.LamiCurriculum.topics.find((t) => t.id === question.topic)).find((t) => t?.activity);
  return topic ? activityMarkup(topic) : "";
}

function historyScreen() {
  const history = [...state.progress.history].reverse();
  const next = LEVELS.find((level) => level.xp > state.progress.xp);
  return shell(`<section class="welcome-row"><div><p class="eyebrow">KAŽDÝ TRÉNINK SE POČÍTÁ</p><h2>Vojtův pokrok</h2></div>${gradeSelector()}</section>
    <section class="level-band">${icon("medal")}<div><strong>Úroveň ${getLevel().level} · ${getLevel().name}</strong><p class="mini">${state.progress.xp} XP${next ? ` · další úroveň za ${next.xp - state.progress.xp} XP` : " · nejvyšší úroveň dosažena"}</p>${next ? `<progress max="${next.xp - getLevel().xp}" value="${state.progress.xp - getLevel().xp}" aria-label="Postup na další úroveň"></progress>` : ""}</div></section>
    <section class="section-band"><h2>${state.grade}. třída · přehled dovedností</h2><div class="skill-grid">${SKILLS.map(skillCard).join("")}</div>${legacyProgressMarkup("skills")}</section>
    <section class="section-band"><h2>Poslední zápasy</h2>${history.length ? `<div class="match-history">${history.slice(0, 30).map((match) => `<div class="history-row"><span class="history-icon">${icon("goal")}</span><div><strong>${escapeHtml(match.topicTitle || modeTitle(match.mode))}</strong><p class="mini">${new Date(match.date).toLocaleDateString("cs-CZ")} · ${match.grade}. třída · ${match.goals} / ${match.length} gólů</p></div><span class="history-stars" aria-label="${match.stars} hvězdy">${"★".repeat(match.stars)}${"☆".repeat(3 - match.stars)}</span></div>`).join("")}</div>` : `<p class="empty-state">Nové zápasy se objeví tady. Dosavadní góly, hvězdy a odměny máš stále ve své sbírce.</p>`}</section>
    <details class="parent-settings"><summary>Nastavení a záloha pro rodiče</summary><div class="settings-content"><label><input type="checkbox" data-setting="sound" ${state.progress.settings.sound ? "checked" : ""} /> Zvuk po střele</label><label><input type="checkbox" data-setting="reducedMotion" ${state.progress.settings.reducedMotion ? "checked" : ""} /> Klidnější animace</label><div class="hero-actions"><button class="ghost-button" data-action="export">${icon("download")} Stáhnout zálohu</button><button class="ghost-button" data-action="import">${icon("upload")} Načíst zálohu</button><input id="backup-file" type="file" accept="application/json,.json" hidden /></div><p class="mini">Postup zůstává v tomto prohlížeči. Záloha umožní přenos na jiné zařízení. Načtení spojí získané výsledky a odměny; nic se neodečítá.</p><p class="mini">Historie obsahuje až 100 posledních zápasů od této aktualizace. Staré souhrnné výsledky zůstaly zachované.</p></div></details>`);
}

function legacyProgressMarkup(kind) {
  const entries = Object.entries(state.progress[kind]).filter(([id]) => !id.includes(":"));
  if (!entries.length) return "";
  return `<details class="legacy-progress"><summary>${kind === "skills" ? "Souhrnné dovednosti včetně starších tréninků" : "Dosavadní mistrovství před aktualizací"}</summary><p class="mini">Společné výsledky bez rozlišení ročníku.</p><div class="legacy-grid">${entries.map(([id, stats]) => `<div><strong>${escapeHtml(skillById(id).title)}</strong><p class="mini">${kind === "skills" ? `${Number(stats.correct) || 0} / ${Number(stats.total) || 0} správně` : `${Number(stats.bestStars) || 0} / 3 hvězdy · hráno ${Number(stats.played) || 0}×`}</p></div>`).join("")}</div></details>`;
}

function bindEvents() {
  document.querySelector("#subject-choice")?.addEventListener("change", (event) => {
    state.mode = event.target.value;
    state.topic = "all";
    render();
  });
  document.querySelectorAll("[data-grade]").forEach((button) => button.addEventListener("click", () => {
    state.grade = Number(button.dataset.grade);
    state.progress.grade = state.grade;
    state.topic = "all";
    saveProgress();
    render();
  }));
  document.querySelectorAll("[data-subject], [data-curriculum-subject]").forEach((button) => button.addEventListener("click", () => {
    state.mode = button.dataset.subject || button.dataset.curriculumSubject;
    state.topic = "all";
    if (state.screen === "start") state.screen = "setup";
    render();
  }));
  document.querySelector("#topic-choice")?.addEventListener("change", (event) => {
    state.topic = event.target.value;
    const topic = window.LamiCurriculum.topics.find((t) => t.id === state.topic);
    const capacity = topic?.capacity || topic?.questions?.length;
    if (capacity && state.matchLength > capacity) state.matchLength = 5;
    render();
  });
  document.querySelectorAll("[data-train-topic]").forEach((button) => button.addEventListener("click", () => {
    const topic = window.LamiCurriculum.topics.find((t) => t.id === button.dataset.trainTopic);
    state.mode = topic.mode;
    state.topic = topic.id;
    state.grade = topic.grade;
    state.matchLength = 5;
    state.specialMode = null;
    state.focusSkill = null;
    startGame();
  }));
  document.querySelectorAll("[data-open-activity]").forEach((button) => button.addEventListener("click", () => {
    const topic = window.LamiCurriculum.topics.find((t) => t.id === button.dataset.openActivity);
    const dialog = document.createElement("dialog");
    dialog.className = "activity-dialog";
    dialog.innerHTML = `<button class="icon-button dialog-close" title="Zavřít" aria-label="Zavřít">${icon("x")}</button>${activityMarkup(topic)}`;
    document.body.append(dialog);
    window.lucide?.createIcons();
    dialog.querySelector(".dialog-close").onclick = () => dialog.close();
    dialog.querySelector("[data-complete-activity]").onclick = () => { completeActivity(topic.id); dialog.close(); };
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    dialog.showModal();
  }));
  document.querySelectorAll("[data-complete-activity]").forEach((button) => button.addEventListener("click", () => completeActivity(button.dataset.completeActivity)));
  document.querySelectorAll("[data-stadium]").forEach((button) => button.addEventListener("click", () => {
    state.progress.selectedStadium = Number(button.dataset.stadium);
    saveProgress(); render();
  }));
  document.querySelectorAll("[data-setting]").forEach((input) => input.addEventListener("change", () => {
    state.progress.settings[input.dataset.setting] = input.checked;
    saveProgress();
    document.documentElement.classList.toggle("calm-motion", state.progress.settings.reducedMotion);
  }));
  document.querySelector("#backup-file")?.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error("Soubor je příliš velký.");
      state.progress = window.LamiStorage.merge(state.progress, window.LamiStorage.parseBackup(await file.text()));
      state.grade = state.progress.grade;
      saveProgress();
      notice = "Záloha načtena. Získané výsledky a odměny jsou spojené.";
    } catch (error) { notice = `Zálohu se nepodařilo načíst: ${error.message}`; }
    render();
  });
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => handleAction(button.dataset.action));
  });
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      render();
    });
  });
  document.querySelectorAll("[data-difficulty]").forEach((button) => {
    button.addEventListener("click", () => {
      state.difficulty = button.dataset.difficulty;
      render();
    });
  });
  document.querySelectorAll("[data-length]").forEach((button) => {
    button.addEventListener("click", () => {
      state.matchLength = Number(button.dataset.length);
      render();
    });
  });
  document.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => checkAnswer(parseAnswer(button.dataset.answer)));
  });
  document.querySelectorAll("[data-shirt]").forEach((button) => {
    button.addEventListener("click", () => {
      state.progress.selectedShirt = button.dataset.shirt;
      saveProgress();
      render();
    });
  });
  document.querySelectorAll("[data-celebration]").forEach((button) => {
    button.addEventListener("click", () => {
      state.progress.selectedCelebration = button.dataset.celebration;
      saveProgress();
      render();
    });
  });
  document.querySelectorAll("[data-keeper]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedKeeper = button.dataset.keeper;
      render();
    });
  });
  document.querySelectorAll("[data-championship]").forEach((button) => {
    button.addEventListener("click", () => startChampionship(button.dataset.championship));
  });
}

function handleAction(action) {
  notice = "";
  if (["home", "setup", "curriculum", "trophies", "history", "championships"].includes(action)) {
    if (state.screen === "match") {
      if (state.phase === "shooting") state.phase = "resolved";
      checkpointMatch();
    }
    cancelShot();
    window.speechSynthesis?.cancel();
  }
  if (action === "home") state.screen = "start";
  if (action === "setup") {
    state.specialMode = null;
    state.focusSkill = null;
    state.screen = "setup";
  }
  if (action === "trophies") state.screen = "trophies";
  if (action === "championships") state.screen = "championships";
  if (action === "curriculum") { state.screen = "curriculum"; state.mode = SUBJECTS.find((s) => s.id === state.mode)?.id || SUBJECTS.find((s) => s.modes.includes(state.mode))?.id || "math"; }
  if (action === "history") state.screen = "history";
  if (action === "resume") { resumeMatch(); return; }
  if (action === "speak") { speakQuestion(); return; }
  if (action === "export") { exportProgress(); return; }
  if (action === "import") { document.querySelector("#backup-file").click(); return; }
  if (action === "weakness") {
    startWeaknessTraining();
    return;
  }
  if (action === "daily") {
    startDailyChallenge();
    return;
  }
  if (action === "start") {
    state.specialMode = null;
    state.focusSkill = null;
    startGame();
    return;
  }
  if (action === "next") {
    nextRound();
    return;
  }
  render();
}

function startGame() {
  cancelShot();
  state.currentRound = 0;
  state.attempts = [];
  state.score = 0;
  state.goals = 0;
  state.correct = 0;
  state.wrong = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.stars = 0;
  state.feedback = null;
  state.selectedAnswer = null;
  state.isLocked = false;
  state.shot = "";
  state.phase = "ready";
  state.newRewards = [];
  state.usedQuestionKeys = [];
  const selectedFocusSkill = state.focusSkill;
  state.commentary = pickCommentary("start");
  state.focusSkill = selectedFocusSkill;
  if (state.focusSkill) {
    state.commentary = `Trénink slabin: ${skillById(state.focusSkill).title}. Lami ti kryje záda.`;
  }
  state.questions = prepareMatchQuestions(state.mode, state.difficulty, state.matchLength);
  if (!state.questions.length) {
    state.screen = "setup";
    state.topic = "all";
    notice = "Vyber prosím jiné téma tréninku.";
    render(); return;
  }
  state.matchLength = state.questions.length;
  state.question = state.questions[0];
  state.screen = "match";
  checkpointMatch();
  render();
}

function startWeaknessTraining() {
  const weakSkill = weakestSkill();
  state.mode = weakSkill.mode;
  state.topic = "all";
  state.difficulty = "medium";
  state.matchLength = 5;
  state.focusSkill = weakSkill.id;
  state.specialMode = "weakness";
  state.commentary = `Trénink slabin: ${weakSkill.title}. Lami ti kryje záda.`;
  startGame();
}

function startDailyChallenge() {
  const challenge = getDailyChallenge();
  if (challenge.done) return;
  state.mode = challenge.mode;
  state.topic = "all";
  state.difficulty = challenge.difficulty;
  state.matchLength = 5;
  state.focusSkill = null;
  state.specialMode = "daily";
  state.challengeKey = challenge.key;
  state.commentary = challenge.title;
  startGame();
}

function startChampionship(skillId) {
  const skill = skillById(skillId);
  state.mode = skill.mode;
  state.topic = "all";
  state.difficulty = "medium";
  state.matchLength = 5;
  state.focusSkill = skill.id;
  state.specialMode = "championship";
  state.commentary = `Mistrovství: ${skill.title}. Hraje se na 5 střel.`;
  startGame();
}

function generateQuestion(mode, difficulty) {
  const eligible = topicsFor(mode).filter((topic) => state.topic === "all" ? !topic.extra : topic.id === state.topic);
  return window.LamiCurriculum.generate(randomItem(eligible), difficulty);
}

function prepareMatchQuestions(mode, difficulty, matchLength) {
  const eligible = topicsFor(mode).filter((topic) => state.topic === "all" ? !topic.extra : topic.id === state.topic);
  const recent = state.progress.recentQuestions;
  const candidates = [];
  for (const topic of eligible) {
    if (topic.generate) {
      for (let i = 0; i < matchLength * 8; i++) candidates.push(window.LamiCurriculum.generate(topic, difficulty));
    } else {
      for (const question of topic.questions) candidates.push({ ...question, options: [...question.options], category: topic.mode, topic: topic.id, topicTitle: topic.title, grade: topic.grade, difficulty });
    }
  }
  const unique = [...new Map(candidates.map((question) => [questionKey(question), question])).values()];
  const ordered = shuffle(unique).sort((a, b) => Number(recent.includes(questionKey(a))) - Number(recent.includes(questionKey(b))));
  const result = [];
  // Rotate topics so a broad match does not get swallowed by the largest question bank.
  const topicOrder = shuffle(eligible.map((topic) => topic.id));
  for (let round = 0; result.length < Math.min(matchLength, ordered.length); round++) {
    const topicId = topicOrder[round % topicOrder.length];
    const available = ordered.find((question) => question.topic === topicId && !state.usedQuestionKeys.includes(questionKey(question)))
      || ordered.find((question) => !state.usedQuestionKeys.includes(questionKey(question)));
    if (!available) break;
    state.usedQuestionKeys.push(questionKey(available));
    result.push({ ...available, options: shuffle(available.options) });
  }
  return result;
}

function generateAdditionModeQuestion(difficulty) {
  const generators = difficulty === "easy"
    ? [generateAddition, generateAddition, wordAdditionProblem]
    : [generateAddition, generateAdditionWithParentheses, wordAdditionProblem];
  return randomItem(generators)(difficulty);
}

function generateSubtractionModeQuestion(difficulty) {
  const generators = difficulty === "easy"
    ? [generateSubtraction, generateSubtraction, wordSubtractionProblem]
    : [generateSubtraction, generateAdditionWithParentheses, generateSubtractionWithParentheses, wordSubtractionProblem];
  return randomItem(generators)(difficulty);
}

function generateMultiplicationModeQuestion(difficulty) {
  const generators = difficulty === "easy"
    ? [generateMultiplication, generateMultiplication, generateDivision, wordMultiplicationProblem]
    : [generateMultiplication, generateDivision, generateMultiplyDivideMix, wordMultiplicationProblem, wordDivisionProblem];
  return randomItem(generators)(difficulty);
}

function generateWordProblemModeQuestion(difficulty) {
  const generators = difficulty === "easy"
    ? [wordAdditionProblem, wordSubtractionProblem, wordMultiplicationProblem]
    : [wordAdditionProblem, wordSubtractionProblem, wordMultiplicationProblem, wordDivisionProblem];
  const question = randomItem(generators)(difficulty);
  return { ...question, category: "wordProblems" };
}

function generateAddition(difficulty) {
  const ranges = { easy: [1, 20], medium: [10, 50], hard: [20, 100] };
  const [min, max] = ranges[difficulty];
  const a = rand(min, Math.floor(max * 0.65));
  const b = rand(1, max - a);
  const correct = a + b;
  return q("addition", difficulty, `${a} + ${b} = ?`, numberOptions(correct, difficulty), correct, `${a} + ${b} = ${correct}.`);
}

function generateAdditionWithParentheses(difficulty) {
  const limits = {
    easy: { total: 30, innerMax: 18, outsideMax: 12 },
    medium: { total: 70, innerMax: 45, outsideMax: 25 },
    hard: { total: 100, innerMax: 85, outsideMax: 35 }
  };
  const limit = limits[difficulty];
  const pattern = randomItem(["sub-plus", "plus-sub"]);
  if (pattern === "sub-plus") {
    const a = rand(10, limit.innerMax);
    const b = rand(1, Math.min(a - 1, Math.floor(limit.innerMax / 2)));
    const inner = a - b;
    const c = rand(1, Math.min(limit.outsideMax, limit.total - inner));
    const correct = inner + c;
    return q(
      "addition",
      difficulty,
      `(${a} - ${b}) + ${c} = ?`,
      numberOptions(correct, difficulty),
      correct,
      `Nejdřív závorka: ${a} - ${b} = ${inner}. Potom ${inner} + ${c} = ${correct}.`
    );
  }

  const b = rand(5, limit.outsideMax);
  const c = rand(1, b - 1);
  const inner = b - c;
  const a = rand(10, Math.max(15, limit.total - inner));
  const correct = a + inner;
  return q(
    "addition",
    difficulty,
    `${a} + (${b} - ${c}) = ?`,
    numberOptions(correct, difficulty),
    correct,
    `Nejdřív závorka: ${b} - ${c} = ${inner}. Potom ${a} + ${inner} = ${correct}.`
  );
}

function generateSubtraction(difficulty) {
  const ranges = { easy: [5, 20], medium: [20, 60], hard: [40, 100] };
  const [min, max] = ranges[difficulty];
  const a = rand(min, max);
  const b = rand(1, a - 1);
  const correct = a - b;
  return q("subtraction", difficulty, `${a} - ${b} = ?`, numberOptions(correct, difficulty), correct, `${a} - ${b} = ${correct}.`);
}

function generateSubtractionWithParentheses(difficulty) {
  const limits = {
    easy: { max: 30 },
    medium: { max: 70 },
    hard: { max: 100 }
  };
  const max = limits[difficulty].max;
  const a = rand(Math.floor(max / 2), max);
  const b = rand(8, Math.min(35, a));
  const c = rand(1, b - 1);
  const inner = b - c;
  const correct = a - inner;
  return q(
    "subtraction",
    difficulty,
    `${a} - (${b} - ${c}) = ?`,
    numberOptions(correct, difficulty),
    correct,
    `Nejdřív závorka: ${b} - ${c} = ${inner}. Potom ${a} - ${inner} = ${correct}.`
  );
}

function generateMultiplication(difficulty) {
  const pools = { easy: [1, 2, 5, 10], medium: [2, 3, 4, 5, 6, 10], hard: [2, 3, 4, 5, 6, 7, 8, 9, 10] };
  const a = randomItem(pools[difficulty]);
  const b = rand(1, 10);
  const correct = a * b;
  return q("multiplication", difficulty, `${a} x ${b} = ?`, numberOptions(correct, difficulty), correct, `${a} x ${b} = ${correct}.`);
}

function generateDivision(difficulty) {
  const divisors = {
    easy: [2, 5, 10],
    medium: [2, 3, 4, 5, 6, 10],
    hard: [2, 3, 4, 5, 6, 7, 8, 9, 10]
  };
  const divisor = randomItem(divisors[difficulty]);
  const quotientMax = difficulty === "easy" ? 10 : 12;
  const quotient = rand(1, quotientMax);
  const dividend = divisor * quotient;
  return q(
    "multiplication",
    difficulty,
    `${dividend} : ${divisor} = ?`,
    numberOptions(quotient, difficulty),
    quotient,
    `${dividend} : ${divisor} = ${quotient}, protože ${quotient} x ${divisor} = ${dividend}.`
  );
}

function generateMultiplyDivideMix(difficulty) {
  const factors = {
    easy: [2, 5, 10],
    medium: [2, 3, 4, 5, 6, 10],
    hard: [2, 3, 4, 5, 6, 7, 8, 9, 10]
  };
  const a = randomItem(factors[difficulty]);
  const b = rand(1, difficulty === "hard" ? 10 : 8);
  const product = a * b;
  const correct = product / a;
  return q(
    "multiplication",
    difficulty,
    `(${a} x ${b}) : ${a} = ?`,
    numberOptions(correct, difficulty),
    correct,
    `Nejdřív ${a} x ${b} = ${product}. Potom ${product} : ${a} = ${correct}.`
  );
}

function wordAdditionProblem(difficulty) {
  const max = difficulty === "easy" ? 20 : difficulty === "medium" ? 60 : 100;
  const a = rand(4, Math.floor(max * 0.6));
  const b = rand(2, max - a);
  const correct = a + b;
  return q(
    "addition",
    difficulty,
    `Lami dal v tréninku ${a} gólů a Vojta přidal ${b}. Kolik gólů dali dohromady?`,
    numberOptions(correct, difficulty),
    correct,
    `${a} + ${b} = ${correct}. Počet gólů dohromady: ${correct}.`
  );
}

function wordSubtractionProblem(difficulty) {
  const max = difficulty === "easy" ? 20 : difficulty === "medium" ? 60 : 100;
  const total = rand(8, max);
  const used = rand(2, total - 1);
  const correct = total - used;
  return q(
    "subtraction",
    difficulty,
    `V koši bylo ${total} míčů. Vojta vystřelil ${used}. Kolik míčů zůstalo v koši?`,
    numberOptions(correct, difficulty),
    correct,
    `${total} - ${used} = ${correct}. Zůstalo: ${correct}.`
  );
}

function wordMultiplicationProblem(difficulty) {
  const factors = difficulty === "easy" ? [2, 5, 10] : difficulty === "medium" ? [2, 3, 4, 5, 6, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const bags = rand(2, difficulty === "easy" ? 5 : 9);
  const pieces = randomItem(factors);
  const correct = bags * pieces;
  return q(
    "multiplication",
    difficulty,
    `Počet sáčků: ${bags}. Počet kartiček v jednom sáčku: ${pieces}. Kolik kartiček je to celkem?`,
    numberOptions(correct, difficulty),
    correct,
    `${bags} x ${pieces} = ${correct}. Celkový počet kartiček: ${correct}.`
  );
}

function wordDivisionProblem(difficulty) {
  const divisors = difficulty === "easy" ? [2, 5, 10] : difficulty === "medium" ? [2, 3, 4, 5, 6, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const children = randomItem(divisors);
  const each = rand(2, difficulty === "hard" ? 10 : 8);
  const total = children * each;
  return q(
    "multiplication",
    difficulty,
    `Vojta rozdělil ${total} kartiček do ${children} stejných hromádek. Kolik vyjde na jednu hromádku?`,
    numberOptions(each, difficulty),
    each,
    `${total} : ${children} = ${each}. Na jednu hromádku vyjde ${each}.`
  );
}

function generateEnglish(difficulty) {
  if (Math.random() < 0.8) return generateEnglishPhrase(difficulty);
  const allowed = difficulty === "easy" ? ["easy"] : difficulty === "medium" ? ["easy", "medium"] : ["easy", "medium", "hard"];
  const words = WORDS.filter((word) => allowed.includes(word[3]));
  const word = randomItem(words);
  const askCzech = Math.random() > 0.5;
  const pool = words.filter((item) => item[2] === word[2]);
  const question = askCzech ? `Jak se anglicky řekne ${word[1]}?` : `Co znamená ${word[0]}?`;
  const correct = askCzech ? word[0] : word[1];
  const categoryOptions = pool.map((item) => askCzech ? item[0] : item[1]);
  const fallbackOptions = words.map((item) => askCzech ? item[0] : item[1]);
  const options = textOptions(correct, categoryOptions, fallbackOptions);
  const explanation = askCzech ? `${capitalize(word[1])} se anglicky řekne ${word[0]}.` : `${capitalize(word[0])} znamená ${word[1]}.`;
  return q("english", difficulty, question, options, correct, explanation);
}

function generateEnglishPhrase(difficulty) {
  const allowed = difficulty === "easy" ? ["easy"] : difficulty === "medium" ? ["easy", "medium"] : ["easy", "medium", "hard"];
  return randomItem(ENGLISH_QUESTIONS.filter((item) => allowed.includes(item.difficulty)));
}

function generateScience(difficulty) {
  const allowed = difficulty === "easy" ? ["easy"] : difficulty === "medium" ? ["easy", "medium"] : ["easy", "medium", "hard"];
  return randomItem(SCIENCE_QUESTIONS.filter((item) => allowed.includes(item.difficulty)));
}

function generateGeometry(difficulty) {
  const allowed = difficulty === "easy" ? ["easy"] : difficulty === "medium" ? ["easy", "medium"] : ["easy", "medium", "hard"];
  return randomItem(GEOMETRY_QUESTIONS.filter((item) => allowed.includes(item.difficulty)));
}

function generateCzech(difficulty) {
  const allowed = difficulty === "easy" ? ["easy"] : difficulty === "medium" ? ["easy", "medium"] : ["easy", "medium", "hard"];
  const pool = CZECH_QUESTIONS.filter((item) => allowed.includes(item.difficulty));
  const languageTasks = pool.filter((item) =>
    item.question.includes("větu") ||
    item.question.includes("větě") ||
    item.question.includes("příběh") ||
    item.question.includes("vetřelce") ||
    item.question.includes("sloveso") ||
    item.question.includes("přídavné") ||
    item.question.includes("nadřazené") ||
    item.question.includes("protiklady") ||
    item.question.includes("Oprav")
  );
  return Math.random() < 0.6 && languageTasks.length ? randomItem(languageTasks) : randomItem(pool);
}

function checkAnswer(answer) {
  if (state.screen !== "match" || state.isLocked) return;
  const correct = sameAnswer(answer, state.question.correctAnswer);
  state.isLocked = true;
  state.selectedAnswer = answer;
  state.shot = correct ? "goal-shot" : "save-shot";
  state.phase = "shooting";
  state.attempts.push(correct);
  updateScore(correct);
  updateSkillProgress(state.question.category, correct);
  const topicStats = state.progress.topicStats[state.question.topic] || { correct: 0, total: 0 };
  topicStats.total++;
  if (correct) topicStats.correct++;
  state.progress.topicStats[state.question.topic] = topicStats;
  state.progress.recentQuestions = [...state.progress.recentQuestions.filter((key) => key !== questionKey(state.question)), questionKey(state.question)].slice(-80);
  state.feedback = correct ? {
    type: "success",
    title: "Góóól!",
    message: randomItem([
      "Parádní střela, Vojto!",
      "Lami trefil míč přesně k tyči!",
      "Stadion tleská!",
      "Tohle byla chytrá odpověď!",
      "Lami roztočil vítěznou oslavu!"
    ])
  } : {
    type: "encouragement",
    title: "Nevadí, další střela čeká!",
    message: state.question.explanation
  };
  state.commentary = pickCommentary(correct ? "goal" : "save");
  checkpointMatch();
  document.querySelectorAll("[data-answer]").forEach((button) => {
    button.disabled = true;
    button.classList.toggle("chosen", sameAnswer(button.dataset.answer, answer));
  });
  document.querySelector(".commentary").textContent = "Lami střílí…";
  playShot(correct);
}

function updateScore(correct) {
  if (correct) {
    state.goals += 1;
    state.correct += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.score += 100;
    if (state.streak === 3) state.score += 50;
    if (state.streak === 5) state.score += 100;
    if (state.streak === 7) state.score += 150;
  } else {
    state.wrong += 1;
    state.streak = 0;
    state.score += 10;
  }
}

function nextRound() {
  if (state.screen !== "match" || state.phase !== "resolved") return;
  cancelShot();
  state.currentRound += 1;
  if (state.currentRound >= state.matchLength) {
    endMatch();
    return;
  }
  state.question = state.questions[state.currentRound];
  state.feedback = null;
  state.selectedAnswer = null;
  state.isLocked = false;
  state.shot = "";
  state.phase = "ready";
  state.commentary = pickCommentary("next");
  checkpointMatch();
  render();
  window.scrollTo(0, 0);
  document.querySelector(".question")?.focus({ preventScroll: true });
}

function endMatch() {
  if (state.screen !== "match") return;
  state.score += 50;
  state.stars = calculateStars();
  state.progress.totalGoals += state.goals;
  state.progress.totalStars += state.stars;
  state.progress.xp += state.score;
  state.progress.bestStreak = Math.max(state.progress.bestStreak, state.bestStreak);
  state.progress.academy.goals += state.goals;
  state.progress.academy.stars += state.stars;
  state.progress.academy.matches += 1;
  const subjects = state.questions.map((question) => SUBJECTS.find((subject) => subject.modes.includes(question.category))?.id).filter(Boolean);
  state.progress.academy.subjects = [...new Set([...state.progress.academy.subjects, ...subjects])];
  state.progress.history.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, date: new Date().toISOString(), grade: state.grade,
    mode: state.mode, topic: state.topic, topicTitle: state.topic !== "all" ? state.question.topicTitle : modeTitle(state.mode),
    goals: state.goals, length: state.matchLength, score: state.score, stars: state.stars });
  state.progress.history = state.progress.history.slice(-100);
  state.progress.activeMatch = null;
  if (state.mode === "english") state.progress.englishMatches += 1;
  if (state.mode === "czech") state.progress.czechMatches += 1;
  completeSpecialModes();
  state.newRewards = unlockRewards();
  saveProgress();
  state.screen = "end";
  render();
}

function completeSpecialModes() {
  registerWeeklyTraining();
  if (state.specialMode === "daily") {
    const challenge = getDailyChallenge();
    state.progress.dailyChallenge = {
      key: state.challengeKey || challenge.key,
      done: true,
      stars: state.stars
    };
    state.progress.dailyCompletions[state.challengeKey || challenge.key] = true;
  }
  if (state.specialMode === "championship" && state.focusSkill) {
    const key = `${state.grade}:${state.focusSkill}`;
    const current = state.progress.championships[key] || { bestStars: 0, played: 0 };
    current.played += 1;
    current.bestStars = Math.max(current.bestStars, state.stars);
    state.progress.championships[key] = current;
  }
}

function calculateStars() {
  const ratio = state.correct / state.matchLength;
  if (ratio >= 0.8) return 3;
  if (ratio >= 0.5) return 2;
  return 1;
}

function unlockRewards() {
  const unlocked = [];
  REWARDS.forEach((reward) => {
    if (!state.progress.rewards.includes(reward.id) && reward.check(state.progress)) {
      state.progress.rewards.push(reward.id);
      unlocked.push(reward);
    }
  });
  return unlocked;
}

function updateSkillProgress(category, correct) {
  const skill = skillForCategory(category);
  const current = state.progress.skills[skill.id] || { correct: 0, total: 0 };
  current.total += 1;
  if (correct) current.correct += 1;
  state.progress.skills[skill.id] = current;
  const key = `${state.grade}:${skill.id}`;
  const gradeStats = state.progress.gradeSkills[key] || { correct: 0, total: 0 };
  gradeStats.total++;
  if (correct) gradeStats.correct++;
  state.progress.gradeSkills[key] = gradeStats;
}

function skillForCategory(category) {
  return SKILLS.find((skill) => skill.mode === category) || SKILLS[0];
}

function skillById(id) {
  return SKILLS.find((skill) => skill.id === id) || SKILLS[0];
}

function skillStats(skillId) {
  const stats = state.progress.gradeSkills[`${state.grade}:${skillId}`] || { correct: 0, total: 0 };
  const percent = stats.total ? Math.round((stats.correct / stats.total) * 100) : 0;
  const label = stats.total === 0 ? "čeká na první střelu" : percent >= 80 ? "forma jako kapitán" : percent >= 55 ? "dobrý trénink" : "chce to pár střel";
  return { ...stats, percent, label };
}

function weakestSkill() {
  return SKILLS
    .map((skill) => ({ ...skill, stats: skillStats(skill.id) }))
    .sort((a, b) => {
      const aScore = a.stats.total === 0 ? 45 : a.stats.percent;
      const bScore = b.stats.total === 0 ? 45 : b.stats.percent;
      return aScore - bScore || b.stats.total - a.stats.total;
    })[0];
}

function isShirtUnlocked(shirt) {
  return shirt.id === DEFAULT_SHIRT_ID || state.progress.rewards.includes(shirt.id);
}

function isCelebrationUnlocked(celebration) {
  return celebration.academyGoals ? state.progress.academy.goals >= celebration.academyGoals : state.progress.totalGoals >= celebration.minGoals;
}

function currentShirt() {
  const selected = SHIRTS.find((shirt) => shirt.id === state.progress.selectedShirt);
  return selected && isShirtUnlocked(selected) ? selected : DEFAULT_SHIRT;
}

function currentCelebration() {
  const selected = CELEBRATIONS.find((celebration) => celebration.id === state.progress.selectedCelebration);
  return selected && isCelebrationUnlocked(selected) ? selected : CELEBRATIONS[0];
}

function currentKeeper() {
  const selected = KEEPERS.find((keeper) => keeper.id === state.selectedKeeper);
  return selected || KEEPERS[0];
}

function playerShirtStyle() {
  const colors = currentShirt().colors;
  return `--shirt-a:${colors[0]};--shirt-b:${colors[1]};--shirt-c:${colors[2]};`;
}

function currentStadiumIndex() {
  const selected = state.progress.selectedStadium;
  if (Number.isInteger(selected) && STADIUMS[selected] && isStadiumUnlocked(STADIUMS[selected])) return selected;
  return STADIUMS.reduce((best, stadium, index) => isStadiumUnlocked(stadium) ? index : best, 0);
}

function isStadiumUnlocked(stadium) {
  return stadium.academyStars ? state.progress.academy.stars >= stadium.academyStars : state.progress.totalStars >= stadium.stars;
}

function currentStadium() { return STADIUMS[currentStadiumIndex()]; }

function getDailyChallenge() {
  const date = currentDateKey();
  const key = `${date}:${state.grade}`;
  const mode = SUBJECTS[date.split("-").reduce((sum, part) => sum + Number(part), 0) % 8].id;
  const title = `Denní výzva: 5 střel - ${modeTitle(mode)}`;
  return {
    key,
    title,
    note: "Krátký dnešní trénink bez spěchu.",
    mode,
    difficulty: "medium",
    done: Boolean(state.progress.dailyCompletions[key] || (state.progress.dailyChallenge?.key === key && state.progress.dailyChallenge?.done))
  };
}

function registerWeeklyTraining() {
  const week = currentWeekKey();
  if (state.progress.weeklyCup.week !== week) {
    state.progress.weeklyCup = { week, completed: 0 };
  }
  state.progress.weeklyCup.completed += 1;
}

function weeklyCompletedCount(progress = state.progress) {
  return progress.weeklyCup?.week === currentWeekKey() ? progress.weeklyCup.completed || 0 : 0;
}

function currentDateKey() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Prague" }).format(new Date());
}

function currentWeekKey() {
  const date = new Date(`${currentDateKey()}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
  return date.toISOString().slice(0, 10);
}

function specialResultMarkup() {
  const parts = [];
  if (state.specialMode === "daily") {
    parts.push(`<div class="special-result">Denní výzva splněna. Získané hvězdy: ${state.stars}/3.</div>`);
  }
  if (state.specialMode === "championship" && state.focusSkill) {
    parts.push(`<div class="special-result">Mistrovství ${skillById(state.focusSkill).title}: ${state.stars}/3 hvězdy.</div>`);
  }
  const weekly = weeklyCompletedCount();
  parts.push(`<div class="special-result">Týdenní pohár: ${Math.min(weekly, 3)}/3 tréninky tento týden.</div>`);
  return parts.join("");
}

function pickCommentary(type) {
  const lines = {
    start: [
      "Lami si rovná míč na značku.",
      "Fanoušci jsou připraveni, Vojto.",
      "Krátký rozběh, chytrá hlava, přesná střela."
    ],
    next: [
      "Další střela čeká.",
      "Lami zvedá hlavu a čte hru.",
      "Vojto, v klidu. Přesnost je víc než rychlost."
    ],
    goal: [
      "Komentátor: To byla parádní trefa!",
      "Tribuny vstávají, Lami slaví.",
      "Výborně, tahle odpověď sedla k tyči."
    ],
    save: [
      "Brankář skočil správně, ale další pokus čeká.",
      "Tohle je trénink, nevadí. Lami už chystá další míč.",
      "Dobrá snaha. Teď už víme správné řešení."
    ]
  };
  return randomItem(lines[type]);
}

function getLevel() {
  return LEVELS.reduce((best, level) => state.progress.xp >= level.xp ? level : best, LEVELS[0]);
}

function modeTitle(mode) {
  return MODES.find((item) => item.id === mode)?.title || "Trénink";
}

function questionKey(question) {
  return `${question.topic || question.category}:${question.passage || ""}:${question.question}:${question.correctAnswer}`;
}

function endMessage() {
  if (state.stars === 3) return "Lami posílá velký potlesk. Tohle byl výborný výkon!";
  if (state.stars === 2) return "Hezký zápas. Je vidět, že trénink funguje.";
  return "Zápas je hotový a každý pokus se počítá. Další střela může být gólová.";
}

function numberOptions(correct, difficulty) {
  const spread = difficulty === "easy" ? 5 : difficulty === "medium" ? 8 : 12;
  const values = new Set([correct]);
  while (values.size < 4) {
    const next = Math.max(0, correct + rand(-spread, spread));
    values.add(next);
  }
  return shuffle([...values]);
}

function textOptions(correct, pool, fallbackPool = []) {
  return shuffle([correct, ...shuffle([...new Set([...pool, ...fallbackPool])].filter((value) => value && value !== correct)).slice(0, 3)]);
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(items) {
  return items
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((item) => item.value);
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function parseAnswer(value) {
  const number = Number(value);
  return Number.isNaN(number) || value.trim() === "" ? value : number;
}

function sameAnswer(a, b) {
  return String(a) === String(b);
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function completeActivity(id) {
  const topic = window.LamiCurriculum.topics.find((t) => t.id === id && t.activity);
  if (!topic) return;
  const key = `${currentDateKey()}:${id}`;
  if (state.progress.activityLog[key]) return;
  state.progress.activityLog[key] = true;
  state.progress.academy.activities++;
  state.newRewards = unlockRewards();
  saveProgress();
  notice = "Vyzkoušeno! Tvoření a pohyb patří do tréninku taky.";
  render();
}

function exportProgress() {
  const file = new Blob([JSON.stringify({ format: "lami-backup", version: 2, exportedAt: new Date().toISOString(), progress: state.progress }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `vojta-zaloha-${currentDateKey()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const MATCH_FIELDS = ["mode", "grade", "topic", "difficulty", "matchLength", "focusSkill", "specialMode", "challengeKey", "selectedKeeper", "currentRound", "questions", "selectedAnswer", "isLocked", "score", "goals", "correct", "wrong", "streak", "bestStreak", "feedback", "commentary", "phase", "shot", "attempts"];

function checkpointMatch() {
  if (state.screen !== "match") return;
  state.progress.activeMatch = Object.fromEntries(MATCH_FIELDS.map((key) => [key, state[key]]));
  saveProgress();
}

function resumeMatch() {
  const match = state.progress.activeMatch;
  const valid = match && [2, 3].includes(match.grade) && Number.isInteger(match.currentRound) && match.currentRound >= 0 && match.currentRound < match.questions.length
    && match.matchLength === match.questions.length && match.questions.every((question) => question && typeof question.question === "string" && Array.isArray(question.options)
      && question.options.length >= 2 && question.options.length <= 4 && question.options.some((option) => sameAnswer(option, question.correctAnswer))
      && window.LamiCurriculum.topics.some((topic) => topic.id === question.topic && topic.grade === match.grade));
  if (!valid) {
    state.progress.activeMatch = null;
    saveProgress();
    notice = "Rozehraný zápas nelze obnovit. Získané výsledky zůstaly uložené.";
    render();
    return;
  }
  cancelShot();
  for (const key of MATCH_FIELDS) state[key] = match[key];
  if (!state.attempts) {
    state.attempts = Array(state.currentRound).fill(null);
    if (state.isLocked) state.attempts.push(state.feedback.type === "success");
  }
  state.question = state.questions[state.currentRound];
  state.screen = "match";
  state.phase = state.isLocked ? "resolved" : "ready";
  state.shot = "";
  state.newRewards = [];
  state.progress.grade = state.grade;
  saveProgress();
  render();
}

function cancelShot() {
  clearTimeout(shotTimer);
  shotTimer = null;
  if (shotAnimation) shotAnimation.cancel();
  shotAnimation = null;
}

function playShot(correct) {
  const field = document.querySelector(".match-layout .field");
  if (!field) return;
  if (innerWidth < 781) field.scrollIntoView({ block: "nearest", behavior: "instant" });
  field.classList.add("kicking");
  const ball = field.querySelector(".ball"), goal = field.querySelector(".goal"), keeper = field.querySelector(".keeper");
  const ballRect = ball.getBoundingClientRect(), goalRect = goal.getBoundingClientRect(), keeperRect = keeper.getBoundingClientRect();
  const startX = ballRect.left + ballRect.width / 2, startY = ballRect.top + ballRect.height / 2;
  const side = state.currentRound % 2 ? -1 : 1;
  const jump = goalRect.width * (correct ? -.22 : .14) * side;
  const targetX = correct ? goalRect.left + goalRect.width * (.5 + .31 * side) : keeperRect.left + keeperRect.width / 2 + jump;
  const targetY = correct ? goalRect.top + goalRect.height * .38 : keeperRect.top + keeperRect.height * .55;
  const dx = targetX - startX, dy = targetY - startY;
  const calm = state.progress.settings.reducedMotion || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = calm ? 100 : 950;
  shotAnimation = ball.animate([
    { transform: "translate(0,0) scale(1) rotate(0deg)", offset: 0 },
    { transform: `translate(${dx * 0.33}px,${dy * 0.55 - 35}px) scale(.82) rotate(150deg)`, offset: .35 },
    { transform: `translate(${dx * 0.74}px,${dy - 18}px) scale(.6) rotate(320deg)`, offset: .73 },
    { transform: `translate(${dx}px,${dy}px) scale(.48) rotate(460deg)`, offset: 1 }
  ], { duration, easing: "cubic-bezier(.24,.4,.38,1)", fill: "forwards" });
  keeper.animate([
    { transform: "translateX(-50%) rotate(0deg)", offset: 0 },
    { transform: `translateX(calc(-50% + ${jump}px)) translateY(-8px) rotate(${(correct ? -50 : 16) * side}deg)`, offset: .78 },
    { transform: `translateX(calc(-50% + ${jump}px)) rotate(${(correct ? -38 : 8) * side}deg)`, offset: 1 }
  ], { duration: duration * .85, delay: duration * .15, fill: "forwards" });
  const finish = () => {
    if (state.screen !== "match" || state.phase !== "shooting") return;
    state.phase = "resolved";
    field.classList.add("shot-resolved", state.shot);
    field.querySelector(".score-flash").textContent = correct ? "GÓL!" : "CHYCENO";
    document.querySelector(".attempts").innerHTML = attemptsMarkup();
    document.querySelector(".commentary").textContent = state.commentary;
    document.querySelectorAll("[data-stat]").forEach((node) => { node.textContent = state[node.dataset.stat]; });
    checkpointMatch();
    const feedback = document.querySelector(".feedback-slot");
    feedback.innerHTML = feedbackMarkup();
    document.querySelectorAll("[data-answer]").forEach((button) => {
      button.classList.remove("chosen");
      if (sameAnswer(button.dataset.answer, state.question.correctAnswer)) {
        button.classList.add("correct");
        button.insertAdjacentHTML("beforeend", icon("check"));
      }
      else if (sameAnswer(button.dataset.answer, state.selectedAnswer)) button.classList.add("wrong");
    });
    const next = document.createElement("button");
    next.className = "primary-button";
    next.dataset.action = "next";
    next.innerHTML = `${state.currentRound + 1 === state.matchLength ? "Výsledek zápasu" : "Další střela"} ${icon("arrow-right")}`;
    next.addEventListener("click", nextRound);
    document.querySelector(".match-actions").prepend(next);
    window.lucide?.createIcons();
    clearTimeout(shotTimer);
    if (next.getBoundingClientRect().bottom > innerHeight) {
      // Give the keeper time to land before revealing long explanations.
      shotTimer = setTimeout(() => {
        if (next.isConnected) next.scrollIntoView({ block: "nearest", behavior: calm ? "instant" : "smooth" });
      }, calm ? 0 : 850);
    }
    if (state.progress.settings.sound) playTone(correct);
  };
  shotAnimation.finished.then(finish).catch(() => {});
  shotTimer = setTimeout(finish, duration + 250);
}

function playTone(correct) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContext();
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.045, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + .4);
    gain.connect(context.destination);
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(correct ? 523 : 330, context.currentTime);
    oscillator.frequency.setValueAtTime(correct ? 784 : 392, context.currentTime + .15);
    oscillator.connect(gain); oscillator.start(); oscillator.stop(context.currentTime + .4);
    oscillator.onended = () => context.close();
  } catch { /* Sound is optional on devices that do not support Web Audio. */ }
}

function speakQuestion() {
  if (!("speechSynthesis" in window) || !state.question.speak) {
    notice = "Tento prohlížeč nemá hlasové čtení. Můžeš pokračovat čtením věty.";
    render(); return;
  }
  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(state.question.speak);
  speech.lang = "en-GB";
  speech.rate = .8;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang === "en-GB");
  if (voice) speech.voice = voice;
  speech.onerror = () => { notice = "Hlas teď není dostupný. Můžeš pokračovat čtením věty."; if (state.phase !== "shooting") render(); };
  window.speechSynthesis.speak(speech);
}

window.addEventListener("pagehide", () => { if (state.screen === "match") checkpointMatch(); });
document.addEventListener("visibilitychange", () => { if (document.hidden && state.screen === "match") checkpointMatch(); });
unlockRewards();
render();
