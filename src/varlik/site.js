import { ara, mesaiDurumu, turkiyeSaati } from "./cekirdek.js";

const kok = document.documentElement;
const bul = (s) => document.querySelector(s);
const oku = (id) => { const e = document.getElementById(id); return e ? JSON.parse(e.textContent) : null; };

// Yazı boyutu: yalnızca bu cihazda hatırlanır.
const BOYUTLAR = [100, 115, 130, 150];
let boyut = Math.max(0, BOYUTLAR.indexOf(parseInt(kok.style.fontSize, 10)));
const kucult = bul("[data-boyut='-1']");
const buyut = bul("[data-boyut='1']");
function boyutUygula(yeni) {
  boyut = Math.min(BOYUTLAR.length - 1, Math.max(0, yeni));
  kok.style.fontSize = BOYUTLAR[boyut] + "%";
  kucult.setAttribute("aria-disabled", boyut === 0);
  buyut.setAttribute("aria-disabled", boyut === BOYUTLAR.length - 1);
  try { localStorage.setItem("yaziBoyutu", BOYUTLAR[boyut]); } catch {}
}
if (kucult && buyut) {
  bul(".boyut").hidden = false;
  boyutUygula(boyut);
  kucult.addEventListener("click", () => boyutUygula(boyut - 1));
  buyut.addEventListener("click", () => boyutUygula(boyut + 1));
}

// Mesai bilgisi
const mesai = oku("mesai-verisi");
const levha = bul("#mesai-durumu");
if (mesai && levha) {
  const yenile = () => {
    const d = mesaiDurumu(mesai.mesai, mesai.tatiller, new Date(), mesai.hekimler);
    levha.hidden = !d;
    if (!d) return;
    levha.dataset.durum = d.durum;
    const yazi = levha.querySelector("span");
    if (yazi.textContent !== d.yazi) yazi.textContent = d.yazi;
  };
  yenile();
  setInterval(yenile, 30000);
}

// Tablolarda bugünü işaretle
const bugun = turkiyeSaati(new Date()).gun;
document.querySelectorAll(`tr[data-gun="${bugun}"]`).forEach((tr) => {
  tr.classList.add("bugun");
  tr.querySelector("th").insertAdjacentHTML("beforeend", " <em>bugün</em>");
});

// Arama
const kayitlar = oku("arama-verisi");
const form = bul("#arama");
if (kayitlar && form) {
  form.hidden = false;
  const kutu = form.querySelector("input");
  const liste = bul("#arama-sonuc");
  const durum = bul("#arama-durum");
  let zaman;
  const goster = () => {
    liste.replaceChildren();
    const sorgu = kutu.value.trim();
    if (sorgu.length < 2) { durum.textContent = ""; return []; }
    const bulunan = ara(kayitlar, sorgu);
    for (const k of bulunan) {
      const a = document.createElement("a");
      a.href = k.sayfa;
      a.textContent = k.ad;
      const li = document.createElement("li");
      li.append(a);
      liste.append(li);
    }
    durum.textContent = bulunan.length ? `${bulunan.length} sonuç bulundu` : `Bulamadık. Bizi arayın: ${form.dataset.telefon}`;
    return bulunan;
  };
  kutu.addEventListener("input", () => { clearTimeout(zaman); zaman = setTimeout(goster, 200); });
  form.addEventListener("submit", (o) => {
    o.preventDefault();
    clearTimeout(zaman);
    if (goster().length) liste.querySelector("a").focus();
  });
}

// E-posta adresini kopyala
const kopya = bul("[data-kopyala]");
if (kopya && navigator.clipboard) {
  kopya.hidden = false;
  kopya.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(kopya.dataset.kopyala);
      bul("#kopya-durum").textContent = "Adres kopyalandı";
    } catch {
      bul("#kopya-durum").textContent = "Kopyalanamadı, adresi elle yazın";
    }
  });
}
