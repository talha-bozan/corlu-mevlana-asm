# Çorlu Mevlana Aile Sağlığı Merkezi web sitesi

Statik site. Kurulum gerektirmez, yalnızca [Node.js](https://nodejs.org) 22 veya üstü yeterlidir.

## Bilgi değiştirmek

GitHub'da `icerik/site.json` dosyasını açın, kalem simgesine basın, değiştirin, **Commit changes** deyin. Site 1-2 dakikada güncellenir. Hatalı bir saat veya kırık link varsa yayın durur, eski site açık kalır.

| Ne değişecek? | `site.json` içindeki alan |
|---|---|
| Telefon ve e-posta (yalnızca İletişim sayfasında görünür), adres | `telefon`, `eposta`, `adres` |
| Merkezin genel saatleri | `mesai`, `kapali` |
| Hekim ekleme, çıkarma, saatleri | `hekimler`. Saati bilinmiyorsa `"saatler": null` |
| Dış linkler | `linkler`. Mamografi ve HPV linkleri `"goster": true` ile açılır |
| Sayfaların altındaki tarih | `sonGuncelleme`. Her değişiklikte güncelleyin |

Hizmet metinleri `icerik/hizmetler.json` içindedir.

## Bilgisayarda denemek

```
node build.mjs
npx serve dist
```

## Alan adına geçerken

`icerik/site.json` içinde `"yayinda": true` yapın. Bu, siteyi Google'a açar ve 404 sayfasını asıl alan adına göre ayarlar. Bunu alan adı GitHub Pages ayarına eklendikten sonra yapın.

## Lisans

Yazı tipi: Atkinson Hyperlegible Next, SIL Open Font License (`src/varlik/font/LISANS-OFL.txt`). Fotoğraflar merkeze aittir, izinsiz kullanılamaz.
