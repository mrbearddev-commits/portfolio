# MR BEARD DEVELOPER STUDIO — Portfolio Website (GitHub Pages)

Ucretsiz, statik, GitHub Pages'e hazir portfoy sitesi. Build yok, backend yok.

## Icerik
- `index.html` — tek sayfa site (Hero, Oyunlar, Studyo, Gizlilik, Iletisim)
- `assets/css/style.css` — tum tasarim (koyu tema, logodaki kirmizi X + yesil O)
- `assets/js/games.js` — OYUNLARI BURADAN DUZENLE (baslik, aciklama, magaza linki, gorsel)
- `assets/js/main.js` — EN/TR dil degisimi, filtre, arama, modal, iletisim formu
- `assets/img/logo-dark.jpg` / `logo-light.jpg` — senin logolarin
- `assets/games/*.webp` — 4 oyun kapak gorseli (placeholder, kendi screenshot'larinla degistir)

## Oyunlar (su an ekli)
1. Doodle Match — Casual Puzzle (Google Play + App Store)
2. Beard Strike: Top-Down Royale — Battle Royale + 5v5 + Bomba Imha (Google Play + App Store)
3. Forest Maze: Escape — Birinci sahis labirent (Google Play + App Store)
4. WuXing: Elemental Quest — Hikaye odakli 3D (Steam)

Yeni oyun eklemek icin: `assets/js/games.js` icine ayni formatta bir obje ekle + gorseli `assets/games/` altina koy.

## Magaza linklerini baglama (ONEMLI)
`assets/js/games.js` icinde her oyunda:
```js
stores:{googlePlay:"#", appStore:"#", steam:null}
```
`#` yerine gercek linki yaz:
- Google Play: https://play.google.com/store/apps/details?id=PAKET_ADIN
- App Store: https://apps.apple.com/app/idAPP_ID
- Steam: https://store.steampowered.com/app/APP_ID

Butonlar otomatik olarak o linke gider. `#` kalirsa buton bir yere gitmez.

## Privacy / Terms / Data Deletion
Bu sitenin ve TUM oyunlarin yasal sayfalari icin tek merkez kullaniliyor:

**https://mrbearddev-commits.github.io/web/**

- Footer'daki Privacy / Terms / Data Deletion butonlari buraya gidiyor.
- Her oyun kartindaki "Privacy" butonu da buraya gidiyor.
- Oyun detay modalindaki Privacy butonu da buraya gidiyor.

Play Console ve App Store Connect'e oyun eklerken:
- Privacy Policy URL: `https://mrbearddev-commits.github.io/web/`
- Support / Contact Email: `mr.beard.dev@gmail.com`
- Website URL: bu portfoy sitesinin GitHub Pages adresi

## GitHub Pages'e Yayinlama (2 dakika)

### Secenek A — Yeni repo (onerilen, portfoy icin temiz)
1. GitHub'da yeni repo ac: ornegin `mrbeard-portfolio` (Public)
2. Bu zip'in ICINDEKILERI (klasoru degil, icindeki dosyalari) repoya yukle: `index.html`, `assets/`, `.nojekyll`
3. Repo > Settings > Pages > Branch: `main` / `/ (root)` > Save
4. Adresin: `https://KULLANICI_ADIN.github.io/mrbeard-portfolio/`

### Secenek B — Kullanici sitesi (ana adres)
Repo adi `KULLANICI_ADIN.github.io` olursa adres `https://KULLANICI_ADIN.github.io/` olur. Ayni adimlar.

### Secenek C — Mevcut `web` reposunun yanina
Eger `mrbearddev-commits.github.io/web/` zaten ayri bir repo ise, bu portfoyu AYRI repo yap. `web` reposunu bozma — o yasal merkez olarak kalsin.

## Kendi gorsellerinle degistirme
- Logo: `assets/img/logo-dark.jpg` ve `logo-light.jpg` dosyalarini ayni isimle degistir.
- Oyun kapagi: `assets/games/doodle-match.webp` vb. dosyayi kendi screenshot / key art'inla degistir (ayni isim kalirsa kod degismez). En iyi boyut: 1200x800.

## Dil
Site varsayilan Ingilizce acilir, sag ustten TR'ye gecilir. Secim tarayicida saklanir. Metinler `assets/js/main.js` icindeki `T` objesinde, oyun metinleri `assets/js/games.js` icinde (en/tr).

## Notlar
- Site tamamen statik, ucretsiz GitHub Pages'te calisir.
- Iletisim formu `mailto:` ile calisir, sunucu gerekmez.
- Google Play / App Store logolari icin resmi badge gorsellerini kullanacaksan, Google / Apple'in brand kurallarina gore `assets/img/` altina ekleyip `index.html` icindeki store-badge kismini guncelle.
