# Rota İstanbul

İstanbul'daki altı kurgusal etkinliği keşfetmek için Türkçe, mobil uyumlu bir web uygulaması.

![Rota İstanbul ana ekranı](preview.png)

## Tasarım

Etkinlik türleri üstte tek dokunuşla seçilebilir. Her kartta JavaScript ile çizilen özgün bir SVG afiş, tarih, saat ve semt bilgisi bulunur. CSS Grid düzeni ekran genişliğine göre bir, iki veya üç sütuna geçer.

## Çalıştırma

Depoyu indirip `index.html` dosyasını tarayıcıda aç. Kurulum veya API anahtarı gerekmez.

## Denemek için

- Aramaya **besiktas** yaz. Türkçe karakter kullanmadan Beşiktaş'taki gösterimi bulabilirsin.
- Aramayı temizle, **Sergi** filtresini seç ve tarih sırasını değiştir.
- Bir kartı açıp favorilere ekle. Sayfayı yenile ve **Favorilerim** bölümüne bak.

Favoriler tarayıcının yerel depolama alanında saklanır. Cihazlar arasında eşitlenmez. Depolama kapalıysa seçimler sayfa yenilenene kadar korunur.

## Kod yapısı

- `index.html` — sayfa iskeleti ve etkinlik detay penceresi
- `style.css` — renkler, tipografi ve ekran boyutuna göre değişen düzen
- `app.js` — örnek veriler, afişler, filtreler ve favoriler

Yeni bir etkinlik eklerken `events` dizisine bir kayıt ve `shapes` dizisine aynı sırada bir SVG çizimi ekle. Favoriler liste sırasına göre tutulduğundan yeni kayıtları sona ekle.

## Tarih, semt ve takvim

[Canlı demo](https://ozlu554.github.io/rota-istanbul/) · [Telefon görünümü](mobile.jpg)

1. Mayıs 2027 şeridinde 2 Mayıs'ı seç. Tarihler etkinlik listesindeki günlerden üretilir.
2. Kadıköy'ü seç. Arama, kategori, semt ve gün koşullarının tümünü sağlayan kartlar kalır. Filtreleri temizle düğmesi favorilerini silmez.
3. Gece Frekansı kartını aç ve **Takvime ekle** düğmesine bas. İnen .ics dosyasını takvim uygulamanla açabilirsin. Dosya, kurgusal etkinliği [Demo] etiketiyle belirtir. Her etkinlik için 90 dakika ayrılmıştır.

app.js içindeki calendarFile işlevi İstanbul saatini UTC'ye çevirir. Örneğin 21.00 için dosyaya 18.00 UTC yazılır. Bu sayede takvim uygulaması zamanı kendi saat diliminde gösterebilir.

## Tarayıcı testi

Node.js ve Microsoft Edge kurulu bir bilgisayarda proje klasöründe önce `npm install --no-save --package-lock=false playwright`, ardından `node test.cjs` çalıştır. Test geçici bir tarayıcı profili kullanır ve önizleme görsellerini yeniler.
