// Bütün sayfaların ortak parçaları.

const kacis = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Binanın zeminindeki kırmızı yönlendirme izi.
const iz = '<svg viewBox="0 0 18 35" aria-hidden="true"><path d="M9 0c5 0 8 5 7 12-1 6-1 8 0 13 1 6-2 9-6 9s-6-3-6-8c0-6-3-9-3-15C1 4 4 0 9 0z"/></svg>';

export const SAYFALAR = [
  ["index.html", "Ana Sayfa"],
  ["randevu-ve-sonuclar.html", "Randevu ve Sonuçlar"],
  ["hekimler-ve-saatler.html", "Hekimler ve Saatler"],
  ["hizmetlerimiz.html", "Hizmetler"],
  ["iletisim.html", "İletişim"],
];

export function sayfaYap(site, s) {
  const on = s.on || "";
  const url = (d) => on + (d === "index.html" ? (on ? "" : "./") : d);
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
<link rel="icon" href="${on}varlik/simge.svg" type="image/svg+xml">
<link rel="preload" href="${on}varlik/font/latin-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${on}varlik/stil.css">
<script>try{if(localStorage.getItem("buyukYazi"))document.documentElement.classList.add("buyuk")}catch(e){}</script>
<script type="module" src="${on}varlik/site.js"></script>
</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header>
<div class="kap ust">
<a class="marka" href="${url("index.html")}">${iz}<span>Çorlu Mevlana<br><b>Aile Sağlığı Merkezi</b></span></a>
<button class="boyut" type="button" hidden>Yazıyı büyüt</button>
</div>
<nav aria-label="Ana menü"><ul class="kap">
${SAYFALAR.map(([d, ad]) => `<li><a href="${url(d)}"${d === s.dosya ? ' aria-current="page"' : ""}>${ad}</a></li>`).join("\n")}
</ul></nav>
</header>
<main id="icerik" tabindex="-1">
${s.govde}
</main>
<footer><div class="kap">
<p><b>Acil durumda 112’yi arayın.</b></p>
<p class="kunye">Son güncelleme: <time datetime="${site.sonGuncelleme}">${tarih}</time>. Site editörü: ${site.ad} (<a href="${url("iletisim.html")}">iletişim</a>). Bu sitedeki bilgiler muayenenin yerini tutmaz.</p>
</div></footer>
</body>
</html>
`;
}
