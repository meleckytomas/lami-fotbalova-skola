# Lamiho Fotbalova Skola

Jednoducha staticka vzdelavaci hra pro procvicovani matematiky, cestiny, anglictiny a prvouky.

Verze 2 pridava samostatne opakovani 2. tridy, ucivo 3. tridy podle SVP ZS Bilovec Komenskeho, dalsi predmety, nove odmeny a historii. Podrobnosti a zdroje: [Ucivo a zmeny](Ucivo-a-zmeny.md).

## Spustit hru

[Otevrit aplikaci na GitHub Pages](https://meleckytomas.github.io/lami-fotbalova-skola/)

## Spusteni lokalne

```bash
python3 -m http.server 8000
```

Potom otevrit:

```txt
http://127.0.0.1:8000/
```

## Publikovani

Projekt je staticky web a muze bezet pres GitHub Pages primo z vetve `main`.

## Testy

Samotna hra nepotrebuje instalaci zavislosti ani sestaveni. Pro vyvojove testy pouzijte Node.js:

```sh
npm install
npm test
npm run test:browser
```

Prohlizecovy test vyzaduje lokalne nainstalovany Google Chrome. Spousti vlastni docasny server a po overeni jej ukonci. Snimky uklada do systemove docasne slozky `lami-qa`.
