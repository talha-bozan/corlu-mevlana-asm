const GUNLER = [["pazartesi", "Pazartesi"], ["sali", "Salı"], ["carsamba", "Çarşamba"], ["persembe", "Perşembe"], ["cuma", "Cuma"]];

const saatTablosu = (saatler, ad) => `<table><caption class="gizli">${ad} çalışma saatleri</caption>
<thead class="gizli"><tr><th scope="col">Gün</th><th scope="col">Saatler</th></tr></thead><tbody>
${GUNLER.map(([k, gun]) => `<tr><th scope="row">${gun}</th><td>${(saatler[k] || []).map(([b, s]) => `<span>${b} – ${s}</span>`).join(" ") || "Yok"}</td></tr>`).join("\n")}
</tbody></table>`;

const dis = (link, yazi) => `<p><a class="git" href="${link.adres}">${yazi}</a></p>`;

export function sayfalar(site, h) {
  const L = site.linkler;
  const mesai = site.mesai.replace(/\d\d:\d\d – \d\d:\d\d/g, (s) => `<span class="saat">${s}</span>`);
  const kok = site.yayinda ? "/" : site.onizlemeYolu;
  const tarama = [L.mamografi.goster && dis(L.mamografi, "Mamografi sonucu sayfasını aç"), L.hpv.goster && dis(L.hpv, "Smear ve HPV sonucu sayfasını aç")].filter(Boolean);

  return [
    {
      dosya: "index.html", baslik: site.ad,
      aciklama: `${site.ad}: randevu, tahlil sonuçları, hekimler ve çalışma saatleri.`,
      govde: `<section class="giris"><div class="kap giris-ic">
<div><h1>${site.ad}</h1>
<p>${site.adres.satir1}<br>${site.adres.satir2}</p>
<p>${mesai}<br>${site.kapali}</p></div>
<img src="varlik/foto/giris.webp" width="750" height="1000" alt="Merkezin girişi: sıra alma cihazı ve bekleme koltukları" fetchpriority="high">
</div></section>
<div class="kap ana">
<section class="yan"><div><h2>Merkezimiz</h2>
<p>Çorlu Şeyh Sinan Mahallesi’nde aile hekimlerimiz ve aile sağlığı çalışanlarımızla hizmet veriyoruz. Muayene, aşı, tahlil, gebelik ve bebek izlemi, iğne, pansuman ve kanser taramaları merkezimizde yapılır.</p>
<p>Her hastamızı kayıtlı olduğu aile hekimi izler. Böylece hekiminiz sizi, geçmişinizi ve kullandığınız ilaçları bilir.</p></div>
<img src="varlik/foto/koridor.webp" width="750" height="1000" alt="Merkezin koridoru ve hasta odaları"></section>
<section><h2>Hekimlerimiz</h2>
<ul class="isimler">${site.hekimler.map((x) => `<li>${x.ad}</li>`).join("")}</ul></section>
<section class="yan ters"><div><h2>Merkeze geldiğinizde</h2>
<p>T.C. kimlik kartınızı yanınıza alın. Girişteki cihazdan sıra alınca kendi hekiminize yönlendirilirsiniz. Yerdeki kırmızı ayak izleri size yolu gösterir.</p>
<p>Bebek aşıları ve izlemleri ayrı bir odada yapılır.</p></div>
<img src="varlik/foto/bebek-asi.webp" width="750" height="1000" alt="Bebek aşı ve izlem odasının girişi"></section>
<section><h2>Merkeze gelmeden yapabilecekleriniz</h2>
<p>Randevu almak, tahlil sonucuna bakmak veya nöbetçi eczane öğrenmek için merkeze gelmeniz gerekmez.</p>
<ul class="linkler">
<li><a href="randevu-ve-sonuclar.html#randevu">Randevu almak</a></li>
<li><a href="randevu-ve-sonuclar.html#sonuc">Tahlil sonucuna bakmak</a></li>
<li><a href="hekimler-ve-saatler.html">Hekim saatlerini görmek</a></li>
<li><a href="randevu-ve-sonuclar.html#eczane">Nöbetçi eczane bulmak</a></li>
</ul></section>
</div>`,
    },
    {
      dosya: "randevu-ve-sonuclar.html", baslik: "Randevu ve Sonuçlar",
      aciklama: "Randevu alma, tahlil ve tarama sonuçları, aile hekimi sorgulama ve nöbetçi eczane.",
      govde: `<div class="kap"><h1>Randevu ve Sonuçlar</h1>
<section id="randevu"><h2>Randevu</h2>
<p>Randevunuzu 182’yi arayarak veya MHRS sitesinden alabilirsiniz.</p>
${dis(L.mhrs, "MHRS sitesini aç")}</section>
<section id="sonuc"><h2>Tahlil ve kanser tarama sonuçları</h2>
<p>Sonuçlarınızı e-Nabız’da görebilirsiniz. Göremediğiniz sonucu aile hekiminize sorun.</p>
${dis(L.enabiz, "e-Nabız sitesini aç")}${tarama.join("")}</section>
<section id="hekimim"><h2>Aile hekimim kim?</h2>
<p>e-Devlet şifrenizle öğrenebilirsiniz.</p>
${dis(L.hekimim, "e-Devlet sayfasını aç")}</section>
<section id="eczane"><h2>Nöbetçi eczane</h2>
<p>Açılan sayfada Çorlu’yu seçin.</p>
${dis(L.eczane, "Eczacı Odası listesini aç")}</section></div>`,
    },
    {
      dosya: "hekimler-ve-saatler.html", baslik: "Hekimler ve Saatler",
      aciklama: `${site.ad} aile hekimleri ve çalışma saatleri.`,
      govde: `<div class="kap"><h1>Hekimler ve Saatler</h1>
<p><b>${mesai}.</b> ${site.kapali} Hekimlerin saatleri farklı olabilir, izin ve görev nedeniyle değişebilir.</p>
<ul class="hekimler">
${site.hekimler.map((x) => `<li><h2>${x.ad}</h2>
${x.saatler ? saatTablosu(x.saatler, x.ad) : "<p>Çalışma saatleri yakında eklenecek.</p>"}</li>`).join("\n")}
</ul></div>`,
    },
    {
      dosya: "hizmetlerimiz.html", baslik: "Hizmetler",
      aciklama: "Muayene, tahlil, aşı, gebelik izlemi, kanser taraması ve gereken belgeler.",
      govde: `<div class="kap"><h1>Hizmetler</h1>
<p>Okumak istediğiniz başlığa dokunun.</p>
${h.hizmetler.map((x) => `<details id="${x.id}"><summary><h2>${x.ad}</h2></summary>
${x.bolumler.map((b) => `<p>${b.baslik ? `<b>${b.baslik}:</b> ` : ""}${b.metin}</p>`).join("\n")}</details>`).join("\n")}
<details id="belge"><summary><h2>Hangi belge gerekli?</h2></summary>
<p>Bütün işlemler için <b>T.C. kimlik kartınız</b> gerekir. Çoğu işlem aynı gün yapılır.</p>
<p><b>Aile hekimi değiştirme:</b> Ayrıca tercih formu ve dilekçe. İlk kayıt ve değişiklik en geç 1 haftada tamamlanır.</p>
<p><b>Tek hekim raporu:</b> Ayrıca kişisel sağlık bilgi formu.</p>
<p><b>Basit tahliller:</b> En geç 3 günde sonuçlanır.</p></details>
<details id="basvuru"><summary><h2>Bir sorun yaşarsanız</h2></summary>
<p>Belgeleriniz tam olduğu hâlde işleminiz yapılmazsa sırasıyla buralara başvurabilirsiniz.</p>
${h.basvuru.map((b) => `<p><b>${b.ad}</b><br>${b.adres}<br>${b.telefon}</p>`).join("\n")}</details>
</div>`,
    },
    {
      dosya: "iletisim.html", baslik: "İletişim",
      aciklama: `${site.ad} adresi ve merkez hakkında bilgi.`,
      govde: `<div class="kap"><h1>İletişim</h1>
<section><h2>Adres</h2><p>${site.adres.satir1}<br>${site.adres.satir2}</p></section>
<section><h2>Telefon ve e-posta</h2>
<p>Randevu için 182’yi arayın. Merkezimizi yalnızca gerekli durumlarda aramanızı rica ederiz.</p>
<p>Telefon: ${site.telefon}<br>E-posta: ${site.eposta}</p>
<p>T.C. kimlik numaranızı ve sağlık bilgilerinizi e-posta ile göndermeyin.</p></section>
<section id="hakkimizda"><h2>Hakkımızda</h2>
<p>Çorlu Şeyh Sinan Mahallesi’nde aile hekimlerimiz ve aile sağlığı çalışanlarımızla birinci basamak sağlık hizmeti veriyoruz. Amacımız hastalığı başlamadan önlemek ve erken fark etmektir.</p>
<ul class="galeri" id="galeri">${site.galeri.map((g) => `<li><figure><img src="varlik/foto/${g.dosya}" width="${g.en}" height="${g.boy}" alt="" loading="lazy"><figcaption>${g.yazi}</figcaption></figure></li>`).join("\n")}</ul></section>
<section><h2>Gizlilik</h2><p>Bu sitede form, çerez veya ziyaretçi takibi yoktur. Site GitHub Pages üzerinde barındırılır; GitHub güvenlik amacıyla IP adresini kaydedebilir.</p></section></div>`,
    },
    {
      dosya: "404.html", baslik: "Sayfa bulunamadı", dizinleme_yok: true, on: kok,
      aciklama: "Aradığınız sayfa bulunamadı.",
      govde: `<div class="kap"><h1>Bu sayfayı bulamadık</h1><p>Adres değişmiş olabilir.</p><p><a class="git" href="${kok}">Ana sayfaya git</a></p></div>`,
    },
  ];
}
