// Siteyi üretir: node build.mjs  ->  dist/
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { sayfaYap, SAYFALAR } from "./src/sablon.mjs";
import { sayfalar } from "./src/sayfalar.mjs";

const yer = (y) => new URL(y, import.meta.url);
const json = async (y) => JSON.parse(await readFile(yer(y), "utf8"));
const site = await json("icerik/site.json");
const hizmet = await json("icerik/hizmetler.json");

// Yazım hatası sessizce yayına gitmesin.
const hatalar = [];
const saatKontrol = (ad, saatler) => {
  for (const [gun, araliklar] of Object.entries(saatler)) {
    if (!["pazartesi", "sali", "carsamba", "persembe", "cuma", "cumartesi", "pazar"].includes(gun)) hatalar.push(`${ad}: bilinmeyen gün "${gun}"`);
    for (const [b, s] of araliklar) if (!/^\d\d:\d\d$/.test(b) || !/^\d\d:\d\d$/.test(s) || b >= s) hatalar.push(`${ad}, ${gun}: hatalı saat ${b}-${s}`);
  }
};
saatKontrol("Merkez", site.mesai);
for (const h of site.hekimler) if (h.saatler) saatKontrol(h.ad, h.saatler);
for (const [yil, gunler] of Object.entries(site.tatiller))
  for (const [t, tur] of Object.entries(gunler)) if (!t.startsWith(yil + "-") || !["tam", "yarim"].includes(tur)) hatalar.push(`Tatil hatalı: ${t} ${tur}`);

await rm(yer("dist/"), { recursive: true, force: true });
await mkdir(yer("dist/"));
await cp(yer("src/varlik/"), yer("dist/varlik/"), { recursive: true });

for (const s of sayfalar(site, hizmet)) await writeFile(yer("dist/" + s.dosya), sayfaYap(site, s));

for (const [eski, yeni] of Object.entries(site.eskiAdresler))
  await writeFile(yer(`dist/${eski}.html`), `<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sayfa taşındı</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.alanAdi}/${yeni.split("#")[0]}"><meta http-equiv="refresh" content="0; url=${yeni}"><p style="font:1.5rem sans-serif;padding:1rem">Bu sayfa taşındı. <a href="${yeni}">Yeni sayfaya git</a></p></html>\n`);

const adres = (d) => `${site.alanAdi}/${d === "index.html" ? "" : d}`;
await writeFile(yer("dist/sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${SAYFALAR.map(([d]) => `<url><loc>${adres(d)}</loc><lastmod>${site.sonGuncelleme}</lastmod></url>`).join("\n")}\n</urlset>\n`);
await writeFile(yer("dist/robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site.alanAdi}/sitemap.xml\n`);

// Bütün iç linkleri ve bölüm hedeflerini kontrol et.
const dosyalar = (await readdir(yer("dist/"), { recursive: true })).map((d) => d.replaceAll("\\", "/"));
const metin = Object.fromEntries(await Promise.all(dosyalar.filter((d) => d.endsWith(".html")).map(async (d) => [d, await readFile(yer("dist/" + d), "utf8")])));
const kok404 = site.yayinda ? "/" : site.onizlemeYolu;
for (const [d, t] of Object.entries(metin)) {
  const linkler = [...t.matchAll(/(?:href|src)="([^"]+)"|url=([^"]+)"|"sayfa":"([^"]+)"/g)].map((m) => m[1] || m[2] || m[3]);
  for (let l of linkler) {
    if (/^(https?:|tel:|mailto:)/.test(l)) continue;
    if (d === "404.html" && l.startsWith(kok404)) l = l.slice(kok404.length) || "./";
    let [dosya, bolum] = l.split("#");
    dosya = dosya === "" ? d : dosya === "./" ? "index.html" : dosya;
    if (!dosyalar.includes(dosya)) hatalar.push(`${d}: kırık link ${l}`);
    else if (bolum && !metin[dosya].includes(`id="${bolum}"`)) hatalar.push(`${d}: bölüm yok ${l}`);
  }
}
if (hatalar.length) { console.error("HATA\n" + hatalar.join("\n")); process.exit(1); }

const yil = String(new Date().getFullYear() + (new Date().getMonth() === 11 ? 1 : 0));
if (!site.tatiller[yil]) console.warn(`UYARI: ${yil} tatilleri icerik/site.json içinde yok, mesai bilgisi o yıl görünmez.`);
console.log(`Tamam: ${Object.keys(metin).length} sayfa üretildi, linkler sağlam.${site.yayinda ? "" : " (Önizleme: arama motorlarına kapalı)"}`);
