import { simge, telLink, yolTarifi, izler } from "./sablon.mjs";

const GUNLER = [["pazartesi", "Pazartesi"], ["sali", "Salı"], ["carsamba", "Çarşamba"], ["persembe", "Perşembe"], ["cuma", "Cuma"], ["cumartesi", "Cumartesi"], ["pazar", "Pazar"]];
const veri = (id, v) => `<script type="application/json" id="${id}">${JSON.stringify(v).replace(/</g, "\\u003c")}</script>`;

const saatTablosu = (saatler, baslik, gunler = GUNLER) => `<table class="saatler"><caption>${baslik}</caption>
<thead class="gizli"><tr><th scope="col">Gün</th><th scope="col">Saatler</th></tr></thead><tbody>
${gunler.map(([k, ad]) => {
    const a = saatler[k] || [];
    return `<tr data-gun="${k}"><th scope="row">${ad}</th><td>${a.length ? a.map(([b, s]) => `<span>${b} – ${s}</span>`).join(" ") : "Kapalı"}</td></tr>`;
  }).join("\n")}
</tbody></table>`;

const bas = (baslik, giris = "") => `<div class="sayfa-bas"><div class="kap"><h1>${baslik}</h1>${giris ? `<p>${giris}</p>` : ""}</div></div>`;

const dis = (link, yazi, site, sinif = "dugme") =>
  `<a class="${sinif}" href="${link.adres}"><span>${yazi}<small>${site} açılır</small></span></a>`;

export function sayfalar(site, h) {
  const L = site.linkler;
  const tel = telLink(site.telefon);
  const araDugme = (yazi = "Hemen Ara") => `<a class="dugme ana" href="${tel}">${simge("telefon")}<span>${yazi}<small>${site.telefon}</small></span></a>`;
  const yolDugme = `<a class="dugme" href="${yolTarifi(site)}">${simge("konum")}<span>Yol Tarifi<small>Google Haritalar açılır</small></span></a>`;

  const isler = [
    ["sonuclar-ve-randevu.html#randevu", "takvim", "Randevu al", "İnternetten veya 182’den"],
    ["sonuclar-ve-randevu.html#sonuc", "tup", "Tahlil sonucuma bak", "e-Nabız ile"],
    ["sonuclar-ve-randevu.html#hekimim", "kisi", "Aile hekimim kim?", "e-Devlet ile"],
    ["sonuclar-ve-randevu.html#eczane", "eczane", "Nöbetçi eczane", "Bugünün listesi"],
    ["calisma-saatleri.html", "saat", "Çalışma saatleri", "Hangi gün, kaça kadar"],
    ["sonuclar-ve-randevu.html#tarama-sonucu", "kurdele", "Kanser tarama sonucu", "Smear, HPV, mamografi"],
  ];

  const arama = [
    ...h.digerArama,
    ...h.hizmetler.map((x) => ({ ad: x.ad, sayfa: `hizmetlerimiz.html#${x.id}`, arama: x.arama })),
  ];

  const isletme = {
    "@context": "https://schema.org", "@type": "MedicalClinic", name: site.ad, url: site.alanAdi + "/",
    telephone: "+9" + site.telefon.replace(/\D/g, ""), email: site.eposta,
    address: { "@type": "PostalAddress", streetAddress: `${site.adres.satir1} No: 269 D: 270E`, addressLocality: "Çorlu", addressRegion: "Tekirdağ", addressCountry: "TR" },
    openingHoursSpecification: Object.entries(site.mesai).flatMap(([g, a]) => a.map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification", opens, closes,
      dayOfWeek: { pazartesi: "Monday", sali: "Tuesday", carsamba: "Wednesday", persembe: "Thursday", cuma: "Friday", cumartesi: "Saturday", pazar: "Sunday" }[g],
    }))),
  };
  isletme.address.streetAddress = `${site.adres.satir1} ${site.adres.satir2.split(",")[0]}`;

  const taramaLinkleri = [
    L.mamografi.goster && dis(L.mamografi, "Mamografi sonucu", "Sağlık Bakanlığı sitesi"),
    L.hpv.goster && dis(L.hpv, "Smear ve HPV sonucu", "Sağlık Bakanlığı sitesi"),
  ].filter(Boolean);

  return [
    {
      dosya: "index.html", baslik: site.ad,
      aciklama: `${site.ad}: randevu, tahlil sonucu, çalışma saatleri, hekimler ve adres. Telefon: ${site.telefon}`,
      bas: `<script type="application/ld+json">${JSON.stringify(isletme).replace(/</g, "\\u003c")}</script>\n`,
      govde: `<section class="giris"><div class="kap giris-ic">
<div class="giris-yazi">
<h1>Çorlu Mevlana Aile Sağlığı Merkezi</h1>
<p class="durum" id="mesai-durumu" hidden><span></span></p>
<p class="giris-adres">${site.adres.satir1}<br>${site.adres.satir2}</p>
<div class="dugmeler">${araDugme()}${yolDugme}</div>
</div>
<img src="varlik/foto/giris.webp" width="750" height="1000" alt="Merkezin girişi: sıra alma cihazı, bekleme koltukları ve yerde kırmızı ayak izleri" fetchpriority="high">
</div></section>
<section class="kap isler" aria-labelledby="is-baslik">
${izler}
<h2 id="is-baslik">Ne yapmak istiyorsunuz?</h2>
<ul class="levhalar">
${isler.map(([u, s, ad, alt]) => `<li><a class="levha" href="${u}">${simge(s)}<span><b>${ad}</b><small>${alt}</small></span></a></li>`).join("\n")}
</ul>
<form id="arama" role="search" data-telefon="${site.telefon}" hidden>
<label for="arama-kutu">Aradığınızı yazın</label>
<div class="arama-satir"><input id="arama-kutu" type="search" autocomplete="off" enterkeyhint="search" placeholder="Örnek: iğne, gebelik, rapor"><button type="submit" class="dugme ana">Bul</button></div>
<p id="arama-durum" role="status"></p>
<ul id="arama-sonuc"></ul>
</form>
</section>
<section class="serit"><div class="kap iki">
<div><h2>Hekimlerimiz</h2>
<ul class="isimler">${site.hekimler.map((x) => `<li>${x.ad}</li>`).join("")}</ul>
<p><a class="dugme" href="hekimlerimiz.html">Hekimlerin saatlerini gör</a></p></div>
<div><h2>Hizmetlerimiz</h2>
<ul class="baglar">${h.hizmetler.map((x) => `<li><a href="hizmetlerimiz.html#${x.id}">${x.ad}</a></li>`).join("")}</ul></div>
</div></section>
<section class="kap bilgi"><h2>Merkeze geldiğinizde</h2>
<p>Girişteki cihazdan T.C. kimlik numaranızla sıra alın. Cihaz sizi kendi aile hekiminize yönlendirir. Yanınızda <a href="hangi-belge.html">T.C. kimlik kartınız</a> olsun.</p></section>
${veri("mesai-verisi", { mesai: site.mesai, tatiller: site.tatiller, hekimler: site.hekimler })}
${veri("arama-verisi", arama)}`,
    },
    {
      dosya: "sonuclar-ve-randevu.html", baslik: "Randevu ve Sonuçlar",
      aciklama: "MHRS randevusu, e-Nabız tahlil sonucu, kanser tarama sonucu, aile hekimi sorgulama ve nöbetçi eczane.",
      govde: `${bas("Randevu ve Sonuçlar", "Aşağıdaki düğmeler sizi ilgili resmi siteye götürür.")}
<div class="kap bloklar">
<section id="randevu" class="blok">${simge("takvim")}<div><h2>Randevu al</h2>
<p>Telefonla almak isterseniz 182’yi arayın, görevli yardımcı olur.</p>
<div class="dugmeler"><a class="dugme ana" href="tel:182">${simge("telefon")}<span>182’yi Ara<small>Telefonla randevu</small></span></a>${dis(L.mhrs, "İnternetten randevu", "MHRS sitesi")}</div></div></section>
<section id="sonuc" class="blok">${simge("tup")}<div><h2>Tahlil sonucuma bak</h2>
<p>Sonuçlar e-Nabız’da görünür. e-Devlet şifrenizle girebilirsiniz. Giremiyorsanız aile hekiminize sorun.</p>
<div class="dugmeler">${dis(L.enabiz, "Tahlil sonucuma bak", "e-Nabız sitesi")}</div></div></section>
<section id="tarama-sonucu" class="blok">${simge("kurdele")}<div><h2>Kanser tarama sonucu</h2>
<p>${taramaLinkleri.length ? "Smear, HPV ve mamografi sonuçlarınıza aşağıdan bakabilirsiniz." : "Smear, HPV ve mamografi sonuçlarınız için e-Nabız’a bakın."} Sonucunuzu göremiyorsanız bizi arayın veya aile hekiminize sorun.</p>
<div class="dugmeler">${taramaLinkleri.join("") || dis(L.enabiz, "e-Nabız’da bak", "e-Nabız sitesi")}${araDugme("Bizi Arayın")}</div></div></section>
<section id="hekimim" class="blok">${simge("kisi")}<div><h2>Aile hekimim kim?</h2>
<p>Kayıtlı olduğunuz hekimi e-Devlet şifrenizle öğrenebilirsiniz.</p>
<div class="dugmeler">${dis(L.hekimim, "Aile hekimimi öğren", "e-Devlet sitesi")}</div></div></section>
<section id="eczane" class="blok">${simge("eczane")}<div><h2>Nöbetçi eczane</h2>
<p>Açılan sayfada Çorlu’yu seçin. Yola çıkmadan önce eczaneyi telefonla arayın.</p>
<div class="dugmeler">${dis(L.eczane, "Nöbetçi eczaneleri gör", "Tekirdağ Eczacı Odası sitesi")}</div></div></section>
</div>`,
    },
    {
      dosya: "calisma-saatleri.html", baslik: "Çalışma Saatleri",
      aciklama: `${site.ad} hafta içi çalışma saatleri ve resmi tatil bilgisi.`,
      govde: `${bas("Çalışma Saatleri")}
<div class="kap dar">
<p class="durum" id="mesai-durumu" hidden><span></span></p>
${saatTablosu(site.mesai, "Merkezimizin saatleri")}
<p>Hafta sonu ve resmi tatillerde kapalıyız. Hekimlerimizin saatleri birbirinden farklı olabilir; bazı günler 19:00’a kadar çalışan veya 15:00’te çıkan hekimimiz vardır.</p>
<div class="dugmeler"><a class="dugme ana" href="hekimlerimiz.html">Kendi hekimimin saatine bak</a>${araDugme("Bizi Arayın")}</div>
<p class="not"><b>Kan vermek için</b> gelecekseniz kan alma saatini önce telefonla sorun.</p>
</div>
${veri("mesai-verisi", { mesai: site.mesai, tatiller: site.tatiller, hekimler: site.hekimler })}`,
    },
    {
      dosya: "hekimlerimiz.html", baslik: "Hekimlerimiz",
      aciklama: `${site.ad} aile hekimleri ve çalışma saatleri.`,
      govde: `${bas("Hekimlerimiz", "Saatler izin veya görev nedeniyle değişebilir. Emin olmak için gelmeden önce arayın.")}
<div class="kap"><div class="dugmeler">${araDugme()}</div>
<ul class="hekimler">
${site.hekimler.map((x) => `<li class="kapi"><h2>${x.ad}</h2><p>Aile hekimi</p>
${x.saatler ? saatTablosu(x.saatler, `<span class="gizli">${x.ad} </span>Çalışma planı`, GUNLER.slice(0, 5)) : `<p class="sorun">Çalışma saatlerini telefonla sorun: <a href="${tel}">${site.telefon}</a></p>`}</li>`).join("\n")}
</ul></div>`,
    },
    {
      dosya: "hizmetlerimiz.html", baslik: "Hizmetlerimiz",
      aciklama: "Muayene, iğne, pansuman, tahlil, aşı, gebelik takibi, kanser taraması ve diğer hizmetler.",
      govde: `${bas("Hizmetlerimiz", "Aradığınız hizmete dokunun.")}
<div class="kap">
<ul class="levhalar">${h.hizmetler.map((x) => `<li><a class="levha" href="#${x.id}">${simge(x.simge)}<span><b>${x.ad}</b><small>${x.kisa}</small></span></a></li>`).join("\n")}</ul>
</div><div class="kap bloklar">
${h.hizmetler.map((x) => `<section id="${x.id}" class="blok">${simge(x.simge)}<div><h2>${x.ad}</h2>
${x.bolumler.map((b) => (b.baslik ? `<h3>${b.baslik}</h3>` : "") + (b.metin ? `<p>${b.metin}</p>` : "") + (b.liste ? `<ul>${b.liste.map((l) => `<li>${l}</li>`).join("")}</ul>` : "")).join("\n")}
${x.id === "koruyucu" ? `<div class="dugmeler">${dis(L.beslenme, "Sağlıklı beslenme", "Sağlık Bakanlığı sitesi")}${dis(L.obezite, "Obezite bilgileri", "Sağlık Bakanlığı sitesi")}</div>` : ""}
${x.id === "kanser-tarama" ? `<div class="dugmeler"><a class="dugme" href="sonuclar-ve-randevu.html#tarama-sonucu">Tarama sonucuma bak</a></div>` : ""}
<p><a href="#icerik">Listeye dön</a></p></div></section>`).join("\n")}
</div>`,
    },
    {
      dosya: "hangi-belge.html", baslik: "Hangi Belge Gerekli?",
      aciklama: "Aile sağlığı merkezinde hangi işlem için hangi belge gerekir, en geç ne zaman tamamlanır.",
      govde: `${bas("Hangi Belge Gerekli?", "Her gelişinizde T.C. kimlik kartınızı yanınıza alın.")}
<div class="kap dar">
<table class="belgeler"><caption>İşleme göre gereken belge ve en geç tamamlanma süresi</caption>
<thead><tr><th scope="col">İşlem</th><th scope="col">Belge</th><th scope="col">En geç</th></tr></thead><tbody>
${h.belgeler.map((b) => `<tr><th scope="row">${b.is}</th><td data-ad="Belge">${b.belge}</td><td data-ad="En geç">${b.sure}</td></tr>`).join("\n")}
</tbody></table>
<h2>Bir sorun yaşarsanız</h2>
<p>Belgeleriniz tam olduğu hâlde işleminiz yapılmazsa veya gecikirse sırasıyla buralara başvurabilirsiniz.</p>
<ol class="basvuru">${h.basvuru.map((b) => `<li><b>${b.ad}</b><br>${b.adres}<br><a class="tel" href="${telLink(b.telefon)}">${b.telefon}</a></li>`).join("")}</ol>
</div>`,
    },
    {
      dosya: "hakkimizda.html", baslik: "Hakkımızda",
      aciklama: `${site.ad} hakkında bilgi ve merkezimizden fotoğraflar.`,
      govde: `${bas("Hakkımızda")}
<div class="kap dar">
<p>Çorlu Şeyh Sinan Mahallesi’nde aile hekimlerimiz ve aile sağlığı çalışanlarımızla birinci basamak sağlık hizmeti veriyoruz. Muayeneden aşıya, gebelik takibinden kanser taramasına kadar sağlığınızı yıllar boyunca aynı ekiple izliyoruz.</p>
<h2>Amacımız</h2><p>Hastalığı başlamadan önlemek, başladıysa erken fark etmek ve herkesin kolayca ulaşabildiği, güvenilir bir hizmet sunmak.</p>
<h2>Nasıl çalışmak istiyoruz?</h2><p>Mesleğimizin etik kurallarına bağlı kalarak, ailelerin daha sağlıklı yaşamasına katkı sağlamak istiyoruz.</p>
</div>
<section id="galeri" class="kap"><h2>Merkezimizden fotoğraflar</h2>
<ul class="galeri">${site.galeri.map((g) => `<li><figure><img src="varlik/foto/${g.dosya}" width="${g.en}" height="${g.boy}" alt="" loading="lazy"><figcaption>${g.yazi}</figcaption></figure></li>`).join("\n")}</ul></section>
<section class="kap"><h2>Resmi kurumlar</h2><div class="dugmeler">${dis(L.ilSaglik, "Tekirdağ İl Sağlık Müdürlüğü", "Müdürlüğün sitesi")}${dis(L.bakanlik, "T.C. Sağlık Bakanlığı", "Bakanlığın sitesi")}</div></section>`,
    },
    {
      dosya: "iletisim.html", baslik: "İletişim",
      aciklama: `Adres: ${site.adres.satir1} ${site.adres.satir2}. Telefon: ${site.telefon}`,
      govde: `${bas("İletişim", "Bize ulaşmanın en hızlı yolu telefondur.")}
<div class="kap bloklar">
<section class="blok">${simge("telefon")}<div><h2>Telefon</h2><p class="buyuk"><a href="${tel}">${site.telefon}</a></p><div class="dugmeler">${araDugme()}</div></div></section>
<section class="blok">${simge("konum")}<div><h2>Adres</h2><p>${site.adres.satir1}<br>${site.adres.satir2}</p><div class="dugmeler">${yolDugme}</div></div></section>
<section class="blok">${simge("mektup")}<div><h2>Mesaj yazın</h2>
<p>Düğmeye dokununca telefonunuzdaki veya bilgisayarınızdaki e-posta uygulaması açılır. Açılmazsa bu adrese kendiniz yazabilirsiniz: <b class="eposta">${site.eposta}</b></p>
<p class="not"><b>T.C. kimlik numaranızı ve sağlık bilgilerinizi e-posta ile göndermeyin.</b> Sağlık sorularınız için arayın veya merkeze gelin.</p>
<div class="dugmeler"><a class="dugme ana" href="mailto:${site.eposta}?subject=${encodeURIComponent("Web sitesinden mesaj")}&amp;body=${encodeURIComponent("Adım soyadım:\r\nTelefonum:\r\n\r\nMesajım:\r\n")}">${simge("mektup")}<span>Mesaj Yaz<small>E-posta uygulaması açılır</small></span></a>
<button class="dugme" type="button" data-kopyala="${site.eposta}" hidden>Adresi kopyala</button></div>
<p id="kopya-durum" role="status"></p></div></section>
<section class="blok">${simge("kalkan")}<div><h2>Gizliliğiniz</h2><p>Bu sitede form, çerez veya ziyaretçi takibi yoktur. Seçtiğiniz yazı boyutu yalnızca kendi cihazınızda saklanır. Site GitHub Pages üzerinde barındırılır; GitHub, güvenlik amacıyla ziyaretçilerin IP adresini kaydedebilir.</p></div></section>
</div>`,
    },
    {
      dosya: "404.html", baslik: "Sayfa bulunamadı", dizinleme_yok: true,
      on: site.yayinda ? "/" : site.onizlemeYolu,
      aciklama: "Aradığınız sayfa bulunamadı.",
      govde: `${bas("Bu sayfayı bulamadık", "Adres değişmiş olabilir. Aradığınızı ana sayfadan bulabilir veya bizi arayabilirsiniz.")}
<div class="kap dar"><div class="dugmeler"><a class="dugme ana" href="${site.yayinda ? "/" : site.onizlemeYolu}">Ana sayfaya git</a>${araDugme("Bizi Arayın")}</div></div>`,
    },
  ];
}
