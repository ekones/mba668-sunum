# STANLEY 1913 · Etkileşimli Pazarlama İlkeleri Web Sunumu

MBA Pazarlama İlkeleri dersi için **Stanley 1913** markası üzerine hazırlanmış, **34 slaytlık etkileşimli HTML/CSS/JS web sunumu**.

## Öne Çıkan Özellikler

- **Bütüncül Akademik Kapsam:** Kotler & Armstrong (*Pazarlama İlkeleri*, 16. baskı, Bölüm 1–7) ve *Pazarlama Planlamasının İlkeleri* (Bölüm 2, Büyüme Stratejileri, s. 85–89) çerçevesinde 12 modül ve 34 slayt.
- **Etkileşimli Modüller:**
  - Tıklanabilir 1913→2026 zaman çizelgesi ve animasyonlu ciro grafiği
  - Etkileşimli 2×2 BCG Kabarcık Matrisi, Yoğun/Bütünleştirici/Çeşitlendirme Büyüme Gezgini, Maslow Piramidi, Rogers Benimseme Çan Eğrisi (`%2,5 · %13,5 · %34 · %34 · %16`) ve 9 markalı Algı Haritası
  - Konuşmacı Notları (`N`), Slayt Izgarası (`G`), Sunum Zamanlayıcısı (`T`), Tam Ekran (`F`) ve PDF/Yazdırma desteği (`Cmd/Ctrl + P`)

## Nasıl Açılır?

1. **Doğrudan Çift Tıklayarak (Sunucusuz / Çevrimdışı):**
   `index.html` dosyasını tarayıcıda doğrudan açabilirsiniz.
2. **Yerel Sunucu ile:**
   ```bash
   python3 -m http.server 8080 --directory /Users/enes/mba-ob/mba-pazarlama/sunum
   # Tarayıcıda: http://localhost:8080
   ```

## Ekip İsmi / Tarih Güncelleme

`presentation-data.js` dosyasının en üstündeki `window.DECK_META` nesnesindeki `presenter` ve `date` alanlarını düzenlemeniz yeterlidir; kapak ve kapanış slaytları otomatik güncellenir.
