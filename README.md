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
