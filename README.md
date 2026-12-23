# STANLEY 1913 · IceFlow™ Flip Straw · Etkileşimli Pazarlama İlkeleri Web Sunumu

MBA 668 Pazarlama İlkeleri dersi için **Stanley 1913** çatısı altında **IceFlow™ Flip Straw (0,89 L / 30 oz)** ürünü odağında hazırlanmış, **34 slaytlık etkileşimli HTML/CSS/JS web sunumu**.

- **Canlı Adres (GitHub Pages):** https://mba668-sunum.eneskocak.com

## Proje Yapısı

```
mba668-sunum/
├── README.md
└── docs/                       # GitHub Pages yayım klasörü (main / docs)
    ├── CNAME                   # mba668-sunum.eneskocak.com
    ├── .nojekyll
    ├── index.html
    ├── styles.css
    ├── deck-engine.js
    ├── presentation-data.js    # Sunum meta verileri (ekip/tarih) ve konuşmacı notları
    ├── slides-part1.js         # Slayt 01–16
    ├── slides-part2.js         # Slayt 17–34
    └── assets/                 # Stüdyo ürün ve marka görselleri
```

## Öne Çıkan Özellikler

- **Bütüncül Akademik Kapsam:** Kotler & Armstrong (*Pazarlama İlkeleri*, 16. baskı, Bölüm 1–7) ve *Pazarlama Planlamasının İlkeleri* (Bölüm 2, Büyüme Stratejileri, s. 85–89) çerçevesinde 12 modül ve 34 slayt.
- **Etkileşimli Modüller:**
  - Tıklanabilir 1913→2026 zaman çizelgesi ve animasyonlu ciro grafiği
  - Pay ağırlığına göre ölçeklenmiş ve 2025–26 gidişat oklarıyla zenginleştirilmiş 2×2 BCG Kabarcık Matrisi, Yoğun/Bütünleştirici/Çeşitlendirme Büyüme Gezgini, Maslow Piramidi, Rogers Benimseme Çan Eğrisi (`%2,5 · %13,5 · %34 · %34 · %16`) ve 9 markalı Algı Haritası
  - Konuşmacı Notları (`N`), Slayt Izgarası (`G`), Sunum Zamanlayıcısı (`T`), Tam Ekran (`F`) ve PDF/Yazdırma desteği (`Cmd/Ctrl + P`)

## Nasıl Açılır?

1. **Doğrudan Çift Tıklayarak (Sunucusuz / Çevrimdışı):**
   `docs/index.html` dosyasını tarayıcıda doğrudan açabilirsiniz.
2. **Yerel Sunucu ile:**
   ```bash
   python3 -m http.server 8080 --directory docs
   # Tarayıcıda: http://localhost:8080
   ```

## Tarih / Meta Veri Güncelleme

`docs/presentation-data.js` dosyasının en üstündeki `window.DECK_META` nesnesindeki `course` ve `date` alanlarını düzenlemeniz yeterlidir; kapak ve kapanış slaytları otomatik güncellenir.
