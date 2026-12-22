// node --test test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { ara, mesaiDurumu } from "./src/varlik/cekirdek.js";
import { sayfalar } from "./src/sayfalar.mjs";

const json = async (y) => JSON.parse(await readFile(new URL(y, import.meta.url), "utf8"));
const site = await json("icerik/site.json");
const hizmet = await json("icerik/hizmetler.json");
const kayitlar = JSON.parse(sayfalar(site, hizmet)[0].govde.match(/id="arama-verisi">(.*?)<\/script>/)[1]);

test("arama günlük kelimelerle doğru sayfayı bulur", () => {
  for (const [sorgu, sayfa] of [
    ["igne", "#muayene"], ["İĞNE", "#muayene"], ["iğne yaptırmak istiyorum", "#muayene"], ["smear", "#tarama-sonucu"], ["smear testi", "#kanser-tarama"],
    ["tahlilim", "#sonuc"], ["tahlil sonucu", "#sonuc"], ["gebe", "#kadin-gebelik"], ["hamileyim", "#kadin-gebelik"], ["nöbetçi", "#eczane"],
    ["nobetci eczane", "#eczane"], ["rapor", "hangi-belge.html"], ["kan", "#sonuc"], ["grip aşısı", "#asi"], ["doktorlar", "hekimlerimiz.html"], ["telefon", "iletisim.html"],
  ]) {
    const s = ara(kayitlar, sorgu).map((k) => k.sayfa);
    assert.ok(s.some((x) => x.endsWith(sayfa)), `${sorgu} -> ${s.join(", ")}`);
  }
  assert.deepEqual(ara(kayitlar, "zzzz"), []);
  assert.deepEqual(ara(kayitlar, " "), []);
});

test("mesai bilgisi Türkiye saatine göre", () => {
  const d = (utc) => mesaiDurumu(site.mesai, site.tatiller, new Date(utc))?.durum ?? null;
  assert.equal(d("2026-12-23T05:00:00Z"), "acik"); // Çar 08:00
  assert.equal(d("2026-12-23T04:59:00Z"), "ara"); // 07:59
  assert.equal(d("2026-12-23T09:00:00Z"), "ara"); // 12:00 öğle
  assert.equal(d("2026-12-23T10:00:00Z"), "acik"); // 13:00
  assert.equal(d("2026-12-23T14:00:00Z"), "kapali"); // 17:00
  assert.equal(d("2026-12-26T09:00:00Z"), "kapali"); // Cumartesi
  assert.equal(d("2026-12-31T21:30:00Z"), "kapali"); // Türkiye'de 1 Ocak 00:30
  assert.equal(d("2027-01-01T08:00:00Z"), "kapali"); // Yılbaşı
  assert.equal(d("2027-03-08T08:00:00Z"), "acik"); // Arife sabahı
  assert.equal(d("2027-03-08T11:00:00Z"), "kapali"); // Arife öğleden sonra
  const a = mesaiDurumu(site.mesai, site.tatiller, new Date("2026-12-22T15:00:00Z"), site.hekimler); // Salı 18:00
  assert.equal(a.durum, "ara");
  assert.match(a.yazi, /Berat Ergişi/);
  assert.equal(d("2028-02-01T08:00:00Z"), null); // Tatil listesi yok
});
