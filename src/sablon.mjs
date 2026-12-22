// Bütün sayfaların ortak parçaları.

export const kacis = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const telLink = (no) => "tel:+9" + no.replace(/\D/g, "");

const SIMGELER = {
  telefon: '<path d="M7 3h4l2 6-3 2a13 13 0 0 0 6 6l2-3 6 2v4a3 3 0 0 1-3 3A18 18 0 0 1 4 6a3 3 0 0 1 3-3z"/>',
  konum: '<path d="M14 26s9-8.500 9-15a9 9 0 0 0-18 0c0 6.500 9 15 9 15z"/><circle cx="14" cy="11" r="3"/>',
  takvim: '<rect x="4" y="6" width="20" height="18" rx="2"/><path d="M4 12h20M9 3v5M19 3v5M10 18l3 3 5-5"/>',
  tup: '<path d="M10 3h8M11 3v18a3 3 0 0 0 6 0V3M11 14h6"/>',
  kisi: '<circle cx="14" cy="9" r="5"/><path d="M4 25c0-6 4-9 10-9s10 3 10 9"/>',
  eczane: '<rect x="4" y="4" width="20" height="20" rx="3"/><path d="M14 9v10M9 14h10"/>',
  saat: '<circle cx="14" cy="14" r="11"/><path d="M14 7v7l5 3"/>',
  kurdele: '<path d="M8 25 17 9a3.500 3.500 0 1 0-6 0l9 16"/>',
  mektup: '<rect x="3" y="6" width="22" height="16" rx="2"/><path d="m4 8 10 8L24 8"/>',
  belge: '<path d="M7 3h10l5 5v17H7zM17 3v5h5M11 13h7M11 18h7"/>',
  asi: '<path d="m17 4 7 7M20.500 7.500 17 11M10 11l7 7-6 5H5v-6zM12 9l7 7M5 23l-2 2"/>',
  bebek: '<circle cx="14" cy="14" r="10"/><path d="M10 12v1M18 12v1M10 17c2 3 6 3 8 0M14 4c-2 2 0 4 2 3"/>',
  kalp: '<path d="M14 24S3 17 3 10a5.500 5.500 0 0 1 11-2 5.500 5.500 0 0 1 11 2c0 7-11 14-11 14z"/>',
  kalkan: '<path d="M14 3 5 6v8c0 6 4 9 9 11 5-2 9-5 9-11V6zM10 14l3 3 5-6"/>',
  el: '<circle cx="12" cy="5" r="2.500"/><path d="M12 9v8h7l3 7M12 12h6"/><path d="M9 13a7 7 0 1 0 9 9"/>',
  konusma: '<path d="M4 5h20v14H13l-6 5v-5H4zM9 10h10M9 14h7"/>',
};
export const simge = (ad) => {
  if (!SIMGELER[ad]) throw new Error("Simge yok: " + ad);
  return `<svg class="simge" viewBox="0 0 28 28" aria-hidden="true" focusable="false">${SIMGELER[ad]}</svg>`;
};

// Binanın zeminindeki kırmızı yönlendirme izleri.
const iz = '<path d="M9 0c5 0 8 5 7 12-1 6-1 8 0 13 1 6-2 9-6 9s-6-3-6-8c0-6-3-9-3-15C1 4 4 0 9 0z"/>';
export const izler = `<div class="izler" aria-hidden="true">${[0, 1, 2, 3, 4]
  .map((i) => `<svg viewBox="0 0 18 35" style="--i:${i}">${iz}</svg>`).join("")}</div>`;

export const SAYFALAR = [
  ["index.html", "Ana Sayfa"],
  ["sonuclar-ve-randevu.html", "Randevu ve Sonuçlar"],
  ["calisma-saatleri.html", "Çalışma Saatleri"],
  ["hekimlerimiz.html", "Hekimlerimiz"],
  ["hizmetlerimiz.html", "Hizmetlerimiz"],
  ["hangi-belge.html", "Hangi Belge Gerekli?"],
  ["hakkimizda.html", "Hakkımızda"],
  ["iletisim.html", "İletişim"],
];

export const yolTarifi = (site) =>
  "https://www.google.com/maps/dir/?api=1&amp;destination=" + encodeURIComponent(site.haritaArama);

export function sayfaYap(site, s) {
  const on = s.on || "";
  const url = (d) => on + (d === "index.html" ? "./" : d);
  const menu = SAYFALAR.map(([d, ad]) =>
    `<li><a href="${url(d)}"${d === s.dosya ? ' aria-current="page"' : ""}>${ad}</a></li>`).join("\n");
  const tarih = new Date(site.sonGuncelleme + "T12:00:00Z").toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const dizinleme = site.yayinda && !s.dizinleme_yok ? "" : '<meta name="robots" content="noindex">\n';
  const kanonik = s.dizinleme_yok ? "" : `<link rel="canonical" href="${site.alanAdi}/${s.dosya === "index.html" ? "" : s.dosya}">\n`;
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${kacis(s.baslik === site.ad ? site.ad : `${s.baslik} | ${site.ad}`)}</title>
<meta name="description" content="${kacis(s.aciklama)}">
${dizinleme}${kanonik}<meta name="theme-color" content="#0b3438">
<meta property="og:title" content="${kacis(s.baslik)}">
<meta property="og:description" content="${kacis(s.aciklama)}">
<meta property="og:locale" content="tr_TR">
<link rel="icon" href="${on}varlik/simge.svg" type="image/svg+xml">
<link rel="preload" href="${on}varlik/font/latin-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${on}varlik/stil.css">
<script>try{var b=localStorage.getItem("yaziBoyutu");if(b)document.documentElement.style.fontSize=parseInt(b,10)+"%"}catch(e){}</script>
<script type="module" src="${on}varlik/site.js"></script>
${s.bas || ""}</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust">
<div class="kap ust-ic">
<a class="marka" href="${url("index.html")}"><svg viewBox="0 0 18 35" aria-hidden="true">${iz}</svg><span>Çorlu Mevlana<br><b>Aile Sağlığı Merkezi</b></span></a>
<div class="ust-sag">
<div class="boyut" role="group" aria-label="Yazı boyutu" hidden><button type="button" data-boyut="-1" aria-label="Yazıyı küçült">A−</button><button type="button" data-boyut="1" aria-label="Yazıyı büyüt">A+</button></div>
<a class="tum-sayfalar" href="#menu">Tüm sayfalar</a>
</div>
</div>
<nav class="ust-menu" aria-label="Ana menü"><ul class="kap">
${menu}
</ul></nav>
</header>
<main id="icerik" tabindex="-1">
${s.govde}
</main>
<footer class="alt">
<div class="kap alt-ic">
<nav id="menu" aria-label="Tüm sayfalar"><h2>Tüm sayfalar</h2><ul>
${menu}
</ul></nav>
<section><h2>Bize ulaşın</h2>
<p><a href="${telLink(site.telefon)}">${site.telefon}</a></p>
<p>${site.adres.satir1}<br>${site.adres.satir2}</p>
<p class="acil"><a href="tel:112"><b>Acil durumda 112’yi arayın</b></a></p>
</section>
</div>
<div class="kap kunye"><p>Son güncelleme: <time datetime="${site.sonGuncelleme}">${tarih}</time>. Site editörü: ${site.ad}, <a href="mailto:${site.eposta}">${site.eposta}</a></p>
<p>Bu sitedeki bilgiler muayenenin yerini tutmaz.</p></div>
</footer>
<nav class="cubuk" aria-label="Hızlı işlemler">
<a href="${telLink(site.telefon)}">${simge("telefon")}Ara</a>
<a href="${on}sonuclar-ve-randevu.html#randevu">${simge("takvim")}Randevu</a>
<a href="${yolTarifi(site)}">${simge("konum")}Yol Tarifi</a>
</nav>
</body>
</html>
`;
}
