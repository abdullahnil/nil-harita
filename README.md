# nil-harita

Abdullah Nil'in yayındaki sitelerini ve bu sitelerde paylaşılan sosyal hesapları metro hat haritası biçiminde gösteren
tek dosyalık sayfa (`public/index.html`; bağımlılık ve derleme adımı yok).

- Her alan adı bir hat: abdullahnil.com ve nilhub.net (nil Archive yan hattıyla); sosyal hesaplar ayrı hat.
- **Canlı:** her sitenin ışığı tarayıcıdan yapılan bir istekle yanar (yeşil açık, kırmızı ulaşılamıyor). Sayfa her dakika
  ve sekmeye dönülünce yeniden bakar; "Şimdi kontrol et" elle bakar.
- Sosyal hesaplar başka şirketlerin sitelerinde olduğu için kontrol edilmez (içi boş halka).

## Sınırlar

Başka sitelerin yanıtı tarayıcıda okunamaz (CORS), bu yüzden istek `no-cors` yapılır: yalnızca adrese ulaşılıp
ulaşılamadığı anlaşılır. Cloudflare'in 502 gibi hata sayfaları da "açık" görünür.

## Durak eklemek / çıkarmak

`public/index.html` içindeki `DURAKLAR` dizisine bir satır ekle: `hat`, `x`/`y` (0 0 1240 800 düzleminde, hat çizgisinin
üstünde), `etiket` (`alt` / `ust` / `sag` / `sol`), `ad`, `adres`, `alan`, `aciklama`; dış hesapsa `dis: true`.
Hat çizgileri `HATLAR` içindeki `yol` (SVG path) ile çizilir.

Yönetim panelleri ve iç servisler bilerek haritada yok.

## Önizleme ve yayın

```sh
python3 -m http.server -d public 8792   # http://127.0.0.1:8792/
cf deploy public                        # Cloudflare Workers (statik); adres: https://harita.abdullahnil.com
```

Push otomatik yayınlamaz; değişiklikten sonra `cf deploy public` çalıştır.
