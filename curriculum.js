(function () {
  "use strict";
  const topics = [];
  const integer = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (list) => list[integer(0, list.length - 1)];
  const item = (question, correctAnswer, explanation, options, extra = {}) => {
    if (!options) {
      const values = new Set([correctAnswer]);
      const offsets = [1, -1, 10, -10, 2, -2, 100, -100];
      for (const offset of offsets) {
        if (correctAnswer + offset >= 0) values.add(correctAnswer + offset);
        if (values.size === 4) break;
      }
      options = [...values];
    }
    return { question, correctAnswer, explanation, options, ...extra };
  };
  const add = (grade, mode, id, title, generate, activity) => topics.push({
    id: `m${grade}-${id}`, grade, mode, title, generate, activity
  });
  for (const grade of [2, 3]) {
    const maximum = grade === 2 ? 100 : 1000;
    const limit = (level) => grade === 2 ? (level === "easy" ? 20 : 100) : (level === "easy" ? 200 : level === "medium" ? 600 : 1000);
    add(grade, "numbers", "place", `Čísla a rozklad do ${maximum}`, (level) => {
      const n = integer(grade === 2 ? 11 : 101, grade === 2 ? Math.min(99, limit(level)) : limit(level));
      if (Math.random() < 0.5) {
        const place = grade === 3 ? pick([10, 100]) : 10;
        const answer = Math.floor(n / place) % 10;
        return item(`Jaká číslice je na místě ${place === 100 ? "stovek" : "desítek"} v čísle ${n}?`, answer, `Číslice na místě ${place === 100 ? "stovek" : "desítek"} je ${answer}.`);
      }
      const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10;
      return item(`${grade === 3 ? `${h} stovek, ` : ""}${t} desítek a ${u} jednotek. Jaké je to číslo?`, n, `${grade === 3 ? `${h * 100} + ` : ""}${t * 10} + ${u} = ${n}.`);
    });
    add(grade, "numbers", "compare", "Porovnávání a číselná osa", (level) => {
      const a = integer(0, limit(level)), b = Math.random() < 0.15 ? a : integer(0, limit(level));
      return item(`Doplň znaménko: ${a} __ ${b}`, a === b ? "=" : a > b ? ">" : "<", `${a} je ${a === b ? "stejné jako" : a > b ? "větší než" : "menší než"} ${b}.`, ["<", "=", ">"]);
    });
    add(grade, "numbers", "series", "Číselné řady, sudá a lichá čísla", (level) => {
      const step = pick(grade === 2 ? [1, 2, 5, 10] : [2, 5, 10, 100]);
      const start = integer(0, Math.max(0, limit(level) - 4 * step));
      const answer = start + 3 * step;
      if (Math.random() < 0.3) {
        const n = integer(1, limit(level));
        return item(`Je číslo ${n} sudé, nebo liché?`, n % 2 ? "Liché" : "Sudé", `Číslo končí číslicí ${n % 10}. Sudá čísla končí 0, 2, 4, 6 nebo 8.`, ["Sudé", "Liché"]);
      }
      return item(`Doplň řadu: ${start}, ${start + step}, ${start + 2 * step}, __`, answer, `Pokaždé přičítáme ${step}. ${start + 2 * step} + ${step} = ${answer}.`);
    });
    add(grade, "addition", "plus", `Sčítání do ${maximum}`, (level) => {
      const a = integer(1, limit(level) - 1), b = integer(1, limit(level) - a);
      return item(`${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}. Zkouška: ${a + b} − ${b} = ${a}.`);
    });
    add(grade, "subtraction", "minus", `Odčítání do ${maximum}`, (level) => {
      const a = integer(2, limit(level)), b = integer(1, a);
      return item(`${a} − ${b} = ?`, a - b, `${a} − ${b} = ${a - b}. Zkouška: ${a - b} + ${b} = ${a}.`);
    });
    add(grade, "addition", "brackets", "Závorky a pořadí počítání", (level) => {
      const max = grade === 2 ? 50 : level === "easy" ? 100 : 300;
      const a = integer(10, max), b = integer(1, a), c = integer(1, max);
      const inside = a - b;
      return item(`(${a} − ${b}) + ${c} = ?`, inside + c, `Nejdřív závorka: ${a} − ${b} = ${inside}. Potom ${inside} + ${c} = ${inside + c}.`);
    });
    add(grade, "multiplication", "times", grade === 2 ? "Násobilka 2, 3, 4, 5 a 10" : "Celá malá násobilka", (level) => {
      const a = pick(grade === 2 ? [2, 3, 4, 5, 10] : level === "easy" ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10]), b = integer(0, 10);
      return item(`${a} × ${b} = ?`, a * b, `${a} × ${b} znamená ${a} skupin po ${b}. Celkem ${a * b}.`);
    });
    add(grade, "multiplication", "divide", "Dělení beze zbytku", (level) => {
      const divisor = pick(grade === 2 ? [2, 3, 4, 5, 10] : level === "easy" ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10]);
      const result = integer(0, 10), n = divisor * result;
      return item(`${n} : ${divisor} = ?`, result, `Hledáme, čím násobit ${divisor}. ${divisor} × ${result} = ${n}, proto ${n} : ${divisor} = ${result}.`);
    });
    add(grade, "wordProblems", "story", "Slovní úlohy: přidat, ubrat, rozdělit", (level) => {
      const kind = integer(0, 3), a = integer(5, grade === 2 ? 30 : limit(level) / 3), b = integer(2, 9);
      if (kind === 0) return item(`Na trénink přišlo ${a} dětí. Pak dorazilo ještě ${b}. Kolik dětí trénuje?`, a + b, `Děti přibyly: ${a} + ${b} = ${a + b}.`);
      if (kind === 1) return item(`V koši bylo ${a + b} míčů. Trenér odnesl ${b} míčů. Kolik jich zůstalo?`, a, `Ubíráme: ${a + b} − ${b} = ${a}.`);
      const groups = integer(2, grade === 2 ? 5 : 9), each = integer(2, 10);
      if (kind === 2) return item(`Trenér připravil ${groups} sáčků. V každém je ${each} kartiček. Kolik kartiček připravil?`, groups * each, `${groups} stejných skupin po ${each}: ${groups} × ${each} = ${groups * each}.`);
      return item(`${groups * each} kartiček rozdělíme rovným dílem mezi ${groups} dětí. Kolik dostane každé dítě?`, each, `${groups * each} : ${groups} = ${each}. Každé dítě dostane ${each} kartiček.`);
    });
    add(grade, "geometry", "units", "Délka, hmotnost a objem", () => {
      const n = integer(1, 9), [unit, smaller, factor] = pick(grade === 2 ? [["m", "cm", 100], ["dm", "cm", 10]] : [["m", "cm", 100], ["dm", "cm", 10], ["cm", "mm", 10], ["kg", "g", 1000], ["l", "dl", 10]]);
      return item(`${n} ${unit} = kolik ${smaller}?`, n * factor, `1 ${unit} = ${factor} ${smaller}, takže ${n} × ${factor} = ${n * factor} ${smaller}.`);
    }, { title: "Změř si hřiště", text: "Na papír narýsuj úsečku dlouhou 5 cm. Pravítkem zkontroluj oba její konce. Požádej dospělého, aby se podíval také." });
    add(grade, "geometry", "clock", "Hodiny, kalendář a čas", () => {
      const hour = integer(1, 11), minutes = pick([15, 30, 45]);
      return item(`Trénink začíná v ${hour}:00 a trvá ${minutes} minut. Kdy skončí?`, `${hour}:${minutes}`, `K celé hodině přidáme ${minutes} minut. Konec je v ${hour}:${minutes}.`, [`${hour}:${minutes}`, `${hour + 1}:00`, `${hour}:00`, `${hour + 1}:${minutes}`]);
    });
    add(grade, "geometry", "shapes", "Útvary, tělesa a souměrnost", () => pick([
      item("Který útvar má tři strany?", "Trojúhelník", "Trojúhelník má tři strany a tři vrcholy.", ["Čtverec", "Trojúhelník", "Kruh", "Obdélník"]),
      item("Které těleso připomíná míč?", "Koule", "Koule je prostorové těleso. Kruh je rovinný útvar.", ["Koule", "Krychle", "Válec", "Kužel"]),
      item("Které těleso má šest stejných čtvercových stěn?", "Krychle", "Krychle má šest čtvercových stěn.", ["Krychle", "Koule", "Válec", "Kužel"]),
      item("Jak se jmenuje rovná čára mezi dvěma krajními body?", "Úsečka", "Úsečka má dva krajní body a můžeme měřit její délku.", ["Úsečka", "Kruh", "Koule", "Křivka"]),
      item("Kolik vrcholů má obdélník?", 4, "Obdélník má čtyři vrcholy.", [3, 4, 5, 6]),
      item("Co rozdělí souměrný obrázek na dvě zrcadlové poloviny?", "Osa souměrnosti", "Při přeložení podle osy souměrnosti se obě poloviny překryjí.", ["Osa souměrnosti", "Barva papíru", "Název obrázku", "Délka tužky"])
    ]), { title: "Zrcadlový dres", text: "Přelož papír napůl. Nakresli polovinu dresu a doplň druhou polovinu jako v zrcadle. Která čára je osou souměrnosti?" });
  }
  add(3, "numbers", "rounding", "Zaokrouhlování a odhady", () => {
    const base = pick([10, 100]), n = integer(101, 949), answer = Math.round(n / base) * base;
    return item(`Zaokrouhli ${n} na ${base === 10 ? "desítky" : "stovky"}.`, answer, `Sledujeme číslici ${base === 10 ? "jednotek" : "desítek"}. Od 5 zaokrouhlujeme nahoru. Výsledek je ${answer}.`, [...new Set([answer, answer + base, Math.max(0, answer - base), n === answer ? answer + 2 * base : n])]);
  });
  add(3, "addition", "written-plus", "Písemné sčítání a zkouška", () => {
    const a = integer(101, 549), b = integer(101, 1000 - a);
    return item(`Sečti pod sebou: ${a} + ${b}`, a + b, `Jednotky: ${a % 10} + ${b % 10}. Desítky a stovky přičti i s přenosem. ${a} + ${b} = ${a + b}. Zkouška: ${a + b} − ${b} = ${a}.`, null, { column: { a, b, operator: "+" } });
  }, { title: "Papír pro kapitána", text: "Napiš pod sebe 268 + 157. Jednotky patří pod jednotky. Spočítej příklad na papíře a zkontroluj jej odčítáním." });
  add(3, "subtraction", "written-minus", "Písemné odčítání a zkouška", () => {
    const a = integer(202, 999), b = integer(101, a - 1);
    return item(`Odečti pod sebou: ${a} − ${b}`, a - b, `${a} − ${b} = ${a - b}. Při počítání od jednotek podle potřeby rozměň desítku či stovku. Zkouška: ${a - b} + ${b} = ${a}.`, null, { column: { a, b, operator: "−" } });
  });
  add(3, "multiplication", "remainder", "Dělení se zbytkem", (level) => {
    const divisor = integer(2, level === "easy" ? 5 : 9), quotient = integer(1, 9), rest = integer(1, divisor - 1), n = divisor * quotient + rest;
    const answer = `${quotient}, zbytek ${rest}`;
    return item(`${n} : ${divisor} = ?`, answer, `${divisor} × ${quotient} = ${divisor * quotient}. Do ${n} zbývá ${rest}. Zbytek je menší než dělitel ${divisor}.`, [answer, `${quotient + 1}, zbytek ${rest}`, `${quotient}, zbytek 0`, `${quotient - 1}, zbytek ${rest}`]);
  });
  add(3, "multiplication", "larger", "Násobení a dělení mimo násobilku", (level) => {
    const a = integer(11, level === "hard" ? 40 : 20), b = integer(2, 5), n = a * b;
    if (Math.random() < 0.5) return item(`${a} × ${b} = ?`, n, `Rozlož ${a} na ${Math.floor(a / 10) * 10} a ${a % 10}. ${Math.floor(a / 10) * 10} × ${b} + ${a % 10} × ${b} = ${n}.`);
    return item(`${n} : ${b} = ?`, a, `Zkouška násobením: ${a} × ${b} = ${n}. Proto ${n} : ${b} = ${a}.`);
  });
  add(3, "multiplication", "order", "Přednost násobení a závorky", () => {
    const a = integer(2, 9), b = integer(2, 9), c = integer(1, 9), bracket = Math.random() < 0.5;
    return bracket
      ? item(`${a} × (${b} + ${c}) = ?`, a * (b + c), `Nejdřív závorka: ${b} + ${c} = ${b + c}. Pak ${a} × ${b + c} = ${a * (b + c)}.`)
      : item(`${a} + ${b} × ${c} = ?`, a + b * c, `Násobení má přednost: ${b} × ${c} = ${b * c}. Pak ${a} + ${b * c} = ${a + b * c}.`);
  });
  add(3, "wordProblems", "two-step", "Slovní úlohy na dva kroky", () => {
    const a = integer(3, 8), b = integer(3, 9), sold = integer(1, a * b - 1);
    return item(`Lami měl ${a} balíčků po ${b} kartičkách. Kamarádům dal ${sold} kartiček. Kolik mu zůstalo?`, a * b - sold, `1. Celkem: ${a} × ${b} = ${a * b}. 2. Zůstalo: ${a * b} − ${sold} = ${a * b - sold}.`);
  });
  add(3, "wordProblems", "comparison", "O kolik a kolikrát více", () => {
    const a = integer(2, 9), times = integer(2, 5), n = a * times;
    const more = Math.random() < 0.5;
    return more
      ? item(`Vojta má ${n} kartiček a Lami ${a}. O kolik kartiček má Vojta více?`, n - a, `„O kolik“ zjistíme odčítáním: ${n} − ${a} = ${n - a}.`)
      : item(`Vojta má ${n} kartiček a Lami ${a}. Kolikrát více kartiček má Vojta?`, times, `„Kolikrát“ zjistíme dělením: ${n} : ${a} = ${times}.`);
  });
  add(3, "wordProblems", "data", "Peníze, tabulky a práce s údaji", () => {
    const price = integer(10, 40), count = integer(2, 4), paid = 200;
    return item(`Ceník: sešit ${price} Kč, tužka 8 Kč. Koupíš ${count} sešity a zaplatíš ${paid} Kč. Kolik dostaneš zpět?`, paid - price * count, `Tužku nekupujeme. Sešity stojí ${count} × ${price} = ${count * price} Kč. Zpět: ${paid} − ${price * count} = ${paid - price * count} Kč.`, null, { table: { headers: ["Zboží", "Cena"], rows: [["Sešit", `${price} Kč`], ["Tužka", "8 Kč"]] } });
  });
  add(3, "geometry", "perimeter", "Obvod sečtením stran", () => {
    const a = integer(2, 12), b = integer(2, 10), result = 2 * a + 2 * b;
    return item(`Obdélník má strany ${a} cm a ${b} cm. Kolik cm měří jeho obvod?`, result, `Sečteme všechny čtyři strany: ${a} + ${b} + ${a} + ${b} = ${result} cm.`);
  });
  add(3, "geometry", "lines", "Bod, přímka, polopřímka a kružnice", () => pick([
    item("Co má jeden počáteční bod a pokračuje jedním směrem bez konce?", "Polopřímka", "Polopřímka má počáteční bod. Na druhou stranu pokračuje bez konce.", ["Polopřímka", "Úsečka", "Bod", "Kružnice"]),
    item("Co pokračuje na obě strany bez konce?", "Přímka", "Přímka nemá krajní body.", ["Přímka", "Úsečka", "Trojúhelník", "Bod"]),
    item("Jak se jmenuje společný bod dvou protínajících se přímek?", "Průsečík", "Místo, kde se přímky protínají, je průsečík.", ["Průsečík", "Obvod", "Průměr", "Délka"]),
    item("Co narýsuje hrot tužky v kružítku při otočení kolem středu?", "Kružnici", "Kružnice je čára. Kruh zahrnuje i vnitřní plochu.", ["Kružnici", "Krychli", "Úsečku", "Polopřímku"]),
    item("Jak se jmenují přímky v rovině, které se nikdy neprotnou?", "Rovnoběžky", "Rovnoběžky mají stále stejnou vzdálenost a neprotnou se.", ["Rovnoběžky", "Různoběžky", "Úsečky", "Kružnice"]),
    item("Jak obvykle označujeme body v geometrii?", "Velkými písmeny", "Body označujeme například A, B nebo C.", ["Velkými písmeny", "Jen barvami", "Jen otazníkem", "Malými číslicemi"])
  ]), { title: "Rýsování pro trenéra", text: "Na papír vyznač body A a B a spoj je pravítkem. Změř úsečku AB. S dospělým si ukaž, jak by pokračovala přímka AB." });
  add(3, "geometry", "clock-more", "Převody času a jízdní řád", () => {
    const hour = integer(8, 17), start = pick([10, 20, 30, 40, 50]), duration = pick([20, 30, 40, 50]);
    const total = hour * 60 + start + duration, result = `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
    return item(`Autobus vyjíždí v ${hour}:${start} a jede ${duration} minut. Kdy přijede?`, result, `Přičteme ${duration} minut. Každých 60 minut tvoří jednu hodinu. Příjezd je ${result}.`, [result, `${hour}:${start}`, `${hour + 2}:${start}`, `${hour + 1}:${String((total + 10) % 60).padStart(2, "0")}`]);
  });
  // These are introduced later in the school SVP; keep them available explicitly.
  for (const topic of topics) {
    if (["m3-rounding", "m3-perimeter"].includes(topic.id)) topic.extra = true;
    if (["m2-shapes", "m3-shapes", "m3-lines"].includes(topic.id)) topic.capacity = 6;
  }
  add(3, "numbers", "axis", "Číselná osa a chybějící číslo", () => {
    const step = pick([1, 10, 100]), start = integer(0, Math.floor(1000 / step) - 4) * step, missing = integer(1, 3);
    const values = Array.from({ length: 5 }, (_, i) => start + i * step);
    return item("Které číslo chybí na číselné ose?", values[missing], `Na ose postupujeme vždy o ${step}. Na prázdné místo patří ${values[missing]}.`, null, { numberLine: values.map((v, i) => i === missing ? "?" : v) });
  });
  window.LamiCurriculum = {
    topics: [...topics, ...(window.LamiLanguageTopics || []), ...(window.LamiWorldTopics || [])],
    generate(topic, difficulty) {
      const question = topic.generate ? topic.generate(difficulty) : pick(topic.questions);
      return { ...question, options: [...question.options], category: topic.mode, grade: topic.grade, topic: topic.id, topicTitle: topic.title, difficulty };
    }
  };
})();
