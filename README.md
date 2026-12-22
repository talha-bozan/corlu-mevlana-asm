# Çorlu Mevlana Aile Sağlığı Merkezi web sitesi

Statik site. Kurulum gerektirmez, yalnızca [Node.js](https://nodejs.org) 22 veya üstü yeterlidir.

## Bilgi değiştirmek

Neredeyse her şey `icerik/site.json` içindedir. GitHub'da dosyayı açın, kalem simgesine basın, değiştirin, **Commit changes** deyin. Site 1-2 dakikada güncellenir. Hatalı bir saat veya kırık link varsa yayın durur, eski site açık kalır.

| Ne değişecek? | Nerede? |
|---|---|
| Telefon, adres, e-posta | `icerik/site.json`: `telefon`, `adres`, `eposta` |
| Merkezin saatleri | `icerik/site.json`: `mesai` |
| Hekim ekleme, çıkarma, saatleri | `icerik/site.json`: `hekimler`. Saati bilinmiyorsa `"saatler": null` yazın, "telefonla sorun" görünür |
| Resmi tatiller | `icerik/site.json`: `tatiller`. Türü `tam` veya `yarim`. **Her aralıkta yeni yılı ekleyin**; eklenmezse ana sayfadaki mesai bilgisi o yıl görünmez |
| Dış linkler | `icerik/site.json`: `linkler`. Bozulan mamografi veya HPV linki `"goster": false` ile gizlenir |
| Hizmet metinleri, belgeler, arama kelimeleri | `icerik/hizmetler.json` |

Her değişiklikte `sonGuncelleme` tarihini de değiştirin; sayfaların altında görünür.

## Bilgisayarda denemek

```
node build.mjs
node --test test.mjs
npx serve dist
```

## Alan adına geçerken

`icerik/site.json` içinde `"yayinda": true` yapın. Bu, siteyi Google'a açar ve 404 sayfasını asıl alan adına göre ayarlar. Bunu alan adı GitHub Pages ayarına eklendikten sonra yapın.

## Lisans

Yazı tipi: Atkinson Hyperlegible Next, SIL Open Font License (`src/varlik/font/LISANS-OFL.txt`). Fotoğraflar merkeze aittir, izinsiz kullanılamaz.
