// Tarayıcıda ve testlerde ortak kullanılan, ekrana dokunmayan hesaplar.

const HARF = { ı: "i", ğ: "g", ü: "u", ş: "s", ö: "o", ç: "c", â: "a", î: "i", û: "u" };

export function sade(metin) {
  return metin
    .toLocaleLowerCase("tr")
    .replace(/[ığüşöçâîû]/g, (h) => HARF[h])
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const BOS = new Set(["ve", "icin", "bir", "ne", "zaman", "nasil", "var", "mi", "yaptirma", "yaptirmak", "istiyorum", "almak", "bakmak"]);

// Her yazılan kelime, kayıttaki bir kelimenin başıyla eşleşmeli (ekler de tolere edilir: "tahlilim" -> "tahlil").
export function ara(kayitlar, sorgu) {
  let kelimeler = sade(sorgu).split(" ").filter(Boolean);
  const anlamli = kelimeler.filter((k) => !BOS.has(k));
  if (anlamli.length) kelimeler = anlamli;
  if (!kelimeler.length || kelimeler.join("").length < 2) return [];
  return kayitlar
    .map((kayit, sira) => {
      const adlar = sade(kayit.ad).split(" ");
      const digerleri = sade(kayit.arama).split(" ");
      let puan = 0;
      let bulunan = 0;
      for (const k of kelimeler) {
        const uyar = (x) => x.startsWith(k) || (x.length >= 3 && k.startsWith(x));
        if (adlar.some(uyar)) { puan += 3; bulunan++; }
        else if (digerleri.some(uyar)) { puan += 2; bulunan++; }
      }
      return { kayit, sira, puan, bulunan };
    })
    .filter((s) => s.bulunan > 0)
    .sort((a, b) => b.bulunan - a.bulunan || b.puan - a.puan || a.sira - b.sira)
    .filter((s, _, hepsi) => s.bulunan === hepsi[0].bulunan)
    .slice(0, 6)
    .map((s) => s.kayit);
}

const GUNLER = { Mon: "pazartesi", Tue: "sali", Wed: "carsamba", Thu: "persembe", Fri: "cuma", Sat: "cumartesi", Sun: "pazar" };

export function turkiyeSaati(an) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Istanbul", hourCycle: "h23", weekday: "short",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
    }).formatToParts(an).map((x) => [x.type, x.value])
  );
  return { gun: GUNLER[p.weekday], tarih: `${p.year}-${p.month}-${p.day}`, yil: p.year, saat: `${p.hour}:${p.minute}` };
}

// Tatil listesi girilmemiş bir yılda null döner: emin değilsek hiçbir şey yazmayız.
export function mesaiDurumu(mesai, tatiller, an, hekimler = []) {
  const { gun, tarih, yil, saat } = turkiyeSaati(an);
  if (!tatiller[yil]) return null;
  const tatil = tatiller[yil][tarih];
  if (tatil === "tam") return { durum: "kapali", yazi: "Bugün resmi tatil, kapalıyız" };
  let araliklar = mesai[gun] || [];
  if (tatil === "yarim") araliklar = araliklar.slice(0, 1);
  if (!araliklar.length) return { durum: "kapali", yazi: "Bugün kapalıyız" };
  const simdiki = araliklar.findIndex(([bas, son]) => saat >= bas && saat < son);
  if (simdiki >= 0) return { durum: "acik", yazi: `Şu an mesai saati içindeyiz. Bitiş: ${araliklar[simdiki][1]}` };
  const sonraki = araliklar.find(([bas]) => saat < bas);
  if (sonraki) {
    const ogle = saat >= araliklar[0][1];
    return { durum: "ara", yazi: `${ogle ? "Şu an öğle arasındayız" : "Henüz açılmadık"}. Başlangıç: ${sonraki[0]}` };
  }
  // Merkez mesaisi bitse de akşama kadar kalan hekim olabilir.
  const kalan = tatil ? [] : hekimler.filter((h) => (h.saatler?.[gun] || []).some(([bas, son]) => saat >= bas && saat < son));
  if (kalan.length) return { durum: "ara", yazi: `Akşam mesaisi: yalnızca ${kalan.map((h) => h.ad).join(", ")}` };
  return { durum: "kapali", yazi: "Bugünkü mesai bitti" };
}
