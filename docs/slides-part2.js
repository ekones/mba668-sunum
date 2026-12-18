/* ============================================================================
   STANLEY 1913 · Interactive Slides Part 2 (Slides 18–34)
   ============================================================================ */

(function () {
  const M = window.DECK_META || {};

  window.SLIDES_PART2 = [
    /* ======================================================================
       SLIDE 18 · PAZARLAMA BİLGİ SİSTEMİ (PBS / MIS)
       ====================================================================== */
    {
      chapterCode: '09',
      chapter: 'Bilgi Yönetimi',
      title: 'Pazarlama Bilgi Sistemi (PBS / MIS) ve Yöntem Akışı',
      summary: 'Bilgi ihtiyacı → 3 kaynak → analiz → doğru karar alıcıya zamanında dağıtım',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">09 · PAZARLAMA BİLGİ YÖNETİMİ · BÖLÜM 4 (s. 106–125)</div>
            <h2 class="slide-title">Pazarlama Bilgi Sistemi (PBS) ve Yöntem</h2>
            <p class="slide-subtitle">PBS; karar alıcıların bilgi ihtiyacını değerlendiren, gerekli bilgiyi <strong>3 kaynaktan</strong> geliştiren ve <strong>zamanında dağıtan insan, ekipman ve prosedürlerdir</strong>.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">3 Bilgi Kaynağı + Yöntem Akışı</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="step-row anim d2">
            <div class="step-card active">
              <span class="step-num">1</span>
              <div class="fw-700" style="font-size:12.5px;">Bilgi İhtiyacını Belirle</div>
              <p style="font-size:11.2px;">Yöneticiler ne bilmeli? (Sızdırma oranı, sahte etkisi, fiyat eşiği, stok devir hızı)</p>
            </div>
            <div class="step-card">
              <span class="step-num">2</span>
              <div class="fw-700" style="font-size:12.5px;">İçsel Veriler</div>
              <p style="font-size:11.2px;">stanley1913.com D2C satışları, garanti/kapak değişim talepleri, Kutupayısı QR kayıtları.</p>
            </div>
            <div class="step-card">
              <span class="step-num">3</span>
              <div class="fw-700" style="font-size:12.5px;">Pazarlama İstihbaratı</div>
              <p style="font-size:11.2px;">Owala/YETI fiyat ve ürün takibi, TikTok/Reddit duygu analizi, pazaryeri sahte ilan taraması.</p>
            </div>
            <div class="step-card">
              <span class="step-num">4</span>
              <div class="fw-700" style="font-size:12.5px;">Pazarlama Araştırması</div>
              <p style="font-size:11.2px;">Belirli karar problemleri için yapılandırılmış odak grup, anket ve kontrollü A/B deneyleri.</p>
            </div>
            <div class="step-card" style="background:var(--pine-800); border-color:var(--pine-800); color:#fff;">
              <span class="step-num" style="background:var(--copper-500);">5</span>
              <div class="fw-700" style="font-size:12.5px;">Analiz &amp; Zamanında Dağıtım</div>
              <p style="font-size:11.2px; color:rgba(255,255,255,0.85);">Veri temizlenir, CRM/BI panelinde analiz edilir ve Ar-Ge, Fiyatlama ve Distribütör yöneticisine haftalık raporlanır.</p>
            </div>
          </div>

          <div class="grid-3 flex-1 anim d3">
            <div class="card">
              <div class="card-kicker">KAYNAK 1 · İÇSEL VERİLER</div>
              <div class="card-title">Şirket İçi Dijital Ayak İzi</div>
              <ul class="clean-list mt-4">
                <li><strong>Satış &amp; Stok:</strong> Renk/boyut bazlı tükenme hızı (40 oz vs 30 oz vs 20 oz).</li>
                <li><strong>Garanti &amp; Servis:</strong> Kutupayısı QR aktivasyonları, iade nedenleri ve 2,6M kapak değişim verisi.</li>
                <li><strong>Sadakat:</strong> Stanley Club tekrar alım sıklığı.</li>
              </ul>
            </div>

            <div class="card">
              <div class="card-kicker">KAYNAK 2 · PAZARLAMA İSTİHBARATI</div>
              <div class="card-title">Rakip &amp; Çevre Gözlemi</div>
              <ul class="clean-list mt-4">
                <li><strong>Rakip Radarı:</strong> Owala FreeSip lansmanları, YETI Rambler fiyatları ve Hydro Flask kampanyaları.</li>
                <li><strong>Sosyal Dinleme:</strong> #WaterTok trendleri, XRF kurşun testleri ve Şikayetvar sahte satıcı uyarıları.</li>
                <li><strong>Raf Gözlemi:</strong> Boyner, Target ve pazaryeri raf/fiyat taraması.</li>
              </ul>
            </div>

            <div class="card card-copper">
              <div class="card-kicker">YÖNTEM &amp; METODOLOJİ UYARISI</div>
              <div class="card-title">İletişim Formu ≠ Anket!</div>
              <p>Web sitesindeki <em>“Bize Ulaşın”</em> veya garanti kayıt formu yalnızca <strong>geri bildirim ve içsel veri kanalıdır</strong>; yapılandırılmış pazarlama araştırması yerine geçmez.</p>
              <p class="mt-4"><strong>Yöntem İlkesi:</strong> Bilgi ihtiyacı tanımlanmadan toplanan veri yığını değil; <em>doğru karar alıcıya doğru zamanda ulaşan eyleme dönük içgörü</em> PBS’yi oluşturur.</p>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Önerilen PBS modeli · Kotler &amp; Armstrong, Bölüm 4, s. 106–125 · Bilgi ihtiyacı → toplama → analiz → zamanında dağıtım</span>
          <span>Bölüm 09 · Bilgi Yönetimi</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 19 · PAZARLAMA ARAŞTIRMASI & TASARIM
       ====================================================================== */
    {
      chapterCode: '09',
      chapter: 'Araştırma Tasarımı',
      title: 'Ne Araştırıyor? Yöntemler ve 3 Aşamalı Tasarım',
      summary: '4 adımlı süreç · 4 birincil veri yöntemi · Keşifsel → Tanımlayıcı → Nedensel + KVKK',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">09 · PAZARLAMA ARAŞTIRMASI · BÖLÜM 4 (s. 111–130)</div>
            <h2 class="slide-title">Araştırma Tasarımı: Ne Araştırıyor &amp; Hangi Yöntemle?</h2>
            <p class="slide-subtitle"><strong>Somut Karar Problemi:</strong> <em>“Sızdırma şikâyetleri, kurşun algısı, sahte ürün endişesi ve yüksek fiyat Türkiye’de Stanley dönüşümünü nasıl etkiliyor?”</em></p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">3 Aşamalı Araştırma Tasarımı</span>
            <span class="badge badge-copper">KVKK &amp; Örneklem Yanlılığı Dahil</span>
          </div>
        </div>

        <div class="slide-body">
          <!-- 4 Steps Ribbon -->
          <div class="grid-4 anim d2">
            <div class="card card-stone p-12"><div class="card-kicker">ADIM 1</div><div class="fw-700" style="font-size:12.5px;">Problem &amp; Hedef Tanımı</div><p style="font-size:11.3px;">Fiyat, güven ve sızdırmazlık engellerini ölçmek.</p></div>
            <div class="card card-stone p-12"><div class="card-kicker">ADIM 2</div><div class="fw-700" style="font-size:12.5px;">Araştırma Planı</div><p style="font-size:11.3px;">İkincil (Circana/rapor) + Birincil veri, yöntem &amp; tabakalı örneklem.</p></div>
            <div class="card card-stone p-12"><div class="card-kicker">ADIM 3</div><div class="fw-700" style="font-size:12.5px;">Uygulama &amp; Analiz</div><p style="font-size:11.3px;">Saha veri toplama, temizleme ve istatistiksel analiz.</p></div>
            <div class="card card-stone p-12"><div class="card-kicker">ADIM 4</div><div class="fw-700" style="font-size:12.5px;">Yorumlama &amp; Rapor</div><p style="font-size:11.3px;">Fiyat, ProTour ve QR güven aksiyon önerilerinin sunumu.</p></div>
          </div>

          <div class="split-55-45 flex-1 anim d3">
            <!-- 3-Stage Research Design -->
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div class="card card-pine flex-1">
                <div class="card-kicker">3 AŞAMALI ARAŞTIRMA TASARIMI (SIRAYLA BAĞLI AKIŞ)</div>
                <div style="display:flex; flex-direction:column; gap:8px; margin-top:6px;">
                  <div style="background:rgba(255,255,255,0.08); padding:9px 12px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12.5px;">1. Keşifsel Araştırma (Hipotez Üretir):</strong>
                    <p style="margin-top:2px;">Stanley almayı düşünüp vazgeçen veya Owala’ya geçen 24 tüketiciyle <strong>derinlemesine görüşme, odak grup ve etnografik gözlem</strong> → Ana bariyer hipotezleri: sızdırma, ağırlık, sahte korkusu.</p>
                  </div>
                  <div style="background:rgba(255,255,255,0.08); padding:9px 12px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12.5px;">2. Tanımlayıcı Araştırma (Sayısal Ölçer):</strong>
                    <p style="margin-top:2px;">Büyükşehirlerde n=600 tüketiciye <strong>yapılandırılmış anket</strong> → Fiyat eşiği, kurşun haberinin güvene etkisi, ProTour sızdırmazlık tercih oranı ve marka bilinirliği ölçülür.</p>
                  </div>
                  <div style="background:rgba(255,255,255,0.08); padding:9px 12px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12.5px;">3. Nedensel Araştırma (Neden–Sonuç Test Eder):</strong>
                    <p style="margin-top:2px;">İki benzer mağazada / e-ticarette <strong>kontrollü A/B deneyi</strong> → “Anında QR Orijinallik &amp; Ömür Boyu Garanti” standı veya 20 oz giriş fiyatı dönüşüm oranını istatistiksel olarak artırıyor mu?</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 4 Primary Data Methods + Ethics -->
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div class="card">
                <div class="card-kicker">4 BİRİNCİL VERİ TOPLAMA YÖNTEMİ</div>
                <div class="grid-2 mt-4" style="gap:8px;">
                  <div class="card card-stone p-12"><strong>Gözlem:</strong> Boyner/D&amp;R rafında müşterinin kapağı çevirip ağırlığını test etme davranışı.</div>
                  <div class="card card-stone p-12"><strong>Etnografik Gözlem:</strong> Kullanıcının araba bardaklığında, ofiste ve çantada gerçek taşıma rutini.</div>
                  <div class="card card-stone p-12"><strong>Anket:</strong> Tutum, fiyat esnekliği, marka güveni ve tekrar alım niyeti.</div>
                  <div class="card card-stone p-12"><strong>Deney (A/B):</strong> İki farklı fiyat/paket veya garanti mesajının satışa etkisi.</div>
                </div>
              </div>

              <div class="card card-rose flex-1">
                <div class="card-kicker" style="color:var(--rose-600);">VERİ ETİĞİ &amp; METODOLOJİ KALKANI</div>
                <ul class="clean-list mt-4">
                  <li><strong>KVKK &amp; Açık Rıza:</strong> Kutupayısı QR kayıt ve D2C verileri ancak açık rıza ve veri minimizasyonuyla analiz edilebilir.</li>
                  <li><strong>Örneklem Yanlılığı Uyarısı:</strong> Anketi yalnızca mevcut Stanley takipçilerine yapmak <em>seçim yanlılığı</em> yaratır; rakip kullanıcıları ve almayanlar mutlaka örnekleme katılmalıdır!</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 4, s. 111–130 · İkincil veri (Circana, sektör raporları) + Birincil araştırma planı</span>
          <span>Bölüm 09 · Pazarlama Araştırması</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 20 · TÜKETİCİNİN KARA KUTUSU (s. 142)
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Tüketici Davranışı',
      title: 'Tüketicinin Kara Kutusu (Kitap s. 142)',
      summary: 'Pazarlama & Çevresel Uyaranlar → Alıcının Kara Kutusu → Alıcı Tepkileri',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞI · BÖLÜM 5 (s. 142)</div>
            <h2 class="slide-title">Tüketicinin Kara Kutusu Modeli</h2>
            <p class="slide-subtitle">Pazarlama ve çevre uyaranları alıcının zihnine girer; kişisel özellikler ve karar süreci bunları işleyerek gözlemlenebilir satın alma tepkisine dönüştürür.</p>
          </div>
          <div class="head-badges"><span class="badge badge-pine">Kitap s. 142–143</span></div>
        </div>

        <div class="slide-body">
          <div class="grid-3 flex-1 anim d2">
            <div class="card">
              <div class="card-kicker">1 · UYARANLAR (GİRDİ)</div>
              <div class="card-title">Pazarlama (4P) + Çevresel Uyaranlar</div>
              <div class="card card-stone p-12 mt-4">
                <strong>Pazarlama Uyaranları (4P)</strong>
                <ul class="clean-list mt-4">
                  <li><strong>Ürün:</strong> 40 oz Quencher ProTour sızdırmaz kapak, pastel renkler.</li>
                  <li><strong>Fiyat:</strong> 2.400 TL + 6 taksit imkânı.</li>
                  <li><strong>Dağıtım:</strong> Boyner vitrini / Kutupayısı yetkili mağaza.</li>
                  <li><strong>Tutundurma:</strong> Messi reklamı, #WaterTok videoları, yanan araba hikâyesi.</li>
                </ul>
              </div>
              <div class="card card-stone p-12 mt-4">
                <strong>Diğer (Çevresel) Uyaranlar</strong>
                <p>Yaz sıcakları, kur/enflasyon gündemi, sağlıklı yaşam/su içme kültürü, plastik karşıtı yasal eğilimler.</p>
              </div>
            </div>

            <div class="card card-pine">
              <div class="card-kicker">2 · ALICININ KARA KUTUSU (İŞLEME)</div>
              <div class="card-title" style="color:#fff;">Özellikler + Karar Süreci</div>
              <p>Aynı reklamı gören iki tüketicinin farklı tepki vermesinin nedeni kara kutudur:</p>
              <div style="background:rgba(255,255,255,0.08); padding:11px 13px; border-radius:10px; margin-top:6px;">
                <strong style="color:#f3c485; font-size:12.5px;">Alıcının 4 Özellik Grubu</strong>
                <p style="margin-top:3px;">• Kültürel (kültür, alt kültür, sosyal sınıf)<br/>• Sosyal (referans grupları, aile, statü)<br/>• Kişisel (yaş/döngü, meslek, gelir, AIO)<br/>• Psikolojik (Maslow, algı, öğrenme, inanç)</p>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:11px 13px; border-radius:10px; margin-top:6px;">
                <strong style="color:#f3c485; font-size:12.5px;">5 Aşamalı Satın Alma Karar Süreci</strong>
                <p style="margin-top:3px;">İhtiyaç farkı → Bilgi toplama → Değerlendirme → Satın alma kararı → Satın alma sonrası değerlendirme.</p>
              </div>
            </div>

            <div class="card card-copper">
              <div class="card-kicker">3 · ALICI TEPKİLERİ (ÇIKTI)</div>
              <div class="card-title">Gözlemlenebilir Tercih &amp; İlişki</div>
              <ul class="clean-list mt-4">
                <li><strong>Ürün &amp; Marka Seçimi:</strong> Owala yerine <em>Stanley Quencher ProTour 40 oz Rose Quartz</em> seçimi.</li>
                <li><strong>Satıcı / Kanal Seçimi:</strong> Sahte şüphesi nedeniyle bilinmeyen pazaryeri yerine yetkili <em>Boyner / Kutupayısı</em> tercihi.</li>
                <li><strong>Satın Alma Zamanı:</strong> Yeni sezon renk drop’u veya yaz başlangıcı.</li>
                <li><strong>Miktar:</strong> 1 adet + silikon taban aksesuarı (veya aile/hediye için 2 adet).</li>
                <li><strong>Marka İlişkisi:</strong> QR garanti kaydı, sosyal medya paylaşımı ve tekrar alım.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 142–143 · 3 sütunun tamamı Stanley satın alma senaryosuna uyarlandı.</span>
          <span>Bölüm 10 · Tüketicinin Kara Kutusu</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 21 · KÜLTÜREL VE SOSYAL FAKTÖRLER
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Kültürel & Sosyal',
      title: 'Kültürel ve Sosyal Faktörler (s. 143, 147)',
      summary: 'Kültür · Alt Kültür (coğrafya/milliyet/din) · Sosyal Sınıf · Grup · Aile · Roller & Statü',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞINI ETKİLEYEN FAKTÖRLER · BÖLÜM 5</div>
            <h2 class="slide-title">Kültürel ve Sosyal Faktörler</h2>
            <p class="slide-subtitle">Satın alma kararının toplumsal çerçevesi: <strong>Kültür, Alt Kültür, Sosyal Sınıf</strong> ile <strong>Referans Grupları, Aile ve Roller/Statü</strong>.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Alt Kültür: Coğrafya · Milliyet · Din · Irk</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-2 flex-1 anim d2">
            <!-- Kültürel -->
            <div class="card" style="border-top:4px solid var(--pine-800);">
              <div class="card-kicker" style="color:var(--pine-800);">KÜLTÜREL FAKTÖRLER (3 BOYUT)</div>
              <div style="display:flex; flex-direction:column; gap:10px; margin-top:4px;">
                <div class="card card-stone p-12">
                  <div class="fw-700" style="font-size:13.5px;">1. Kültür (Temel Değerler ve Alışkanlıklar)</div>
                  <p>Türkiye’de köklü <strong>dışarıda çay, piknik ve kamp kültürü</strong> Classic Legendary’yi doğal kılar; küresel <strong>sağlıklı yaşam ve düzenli su içme (hidrasyon) kültürü</strong> Quencher talebini besler.</p>
                </div>
                <div class="card card-copper p-12">
                  <div class="fw-700" style="font-size:13.5px;">2. Alt Kültür <span class="badge badge-copper" style="font-size:9.5px; padding:2px 6px; margin-left:4px;">Coğrafya · Milliyet · Din · Irk</span></div>
                  <p><strong>Coğrafi Bölge:</strong> Ege ve Akdeniz’in uzun sıcak yaz iklimi soğuk tutma ihtiyacını artırır; Karadeniz/doğa rotaları kamp termosunu öne çıkarır. <strong>Milliyet:</strong> Arjantin/Uruguay <em>mate çayı</em> alt kültürü (Messi koleksiyonunun çıkış noktası). <em>(Yaş ve meslek temelli gruplar kişisel faktörlerde ele alınır.)</em></p>
                </div>
                <div class="card card-stone p-12">
                  <div class="fw-700" style="font-size:13.5px;">3. Sosyal Sınıf (Üst · Orta · Alt Ayrımı)</div>
                  <p>Türkiye’de 1.800–3.500 TL fiyat bandıyla Stanley ağırlıklı olarak <strong>Orta-Üst ve Üst sosyal sınıfa</strong> (yüksek gelir, eğitimli kentli profesyoneller) hitap eder.</p>
                </div>
              </div>
            </div>

            <!-- Sosyal -->
            <div class="card" style="border-top:4px solid var(--copper-500);">
              <div class="card-kicker">SOSYAL FAKTÖRLER (3 BOYUT)</div>
              <div style="display:flex; flex-direction:column; gap:10px; margin-top:4px;">
                <div class="card card-stone p-12">
                  <div class="fw-700" style="font-size:13.5px;">1. Gruplar ve Sosyal Ağlar (Referans &amp; Kanaat Önderi)</div>
                  <p><strong>Üyelik &amp; Referans Grupları:</strong> Pilates/spor salonu çevresi, ofis arkadaşları, outdoor/kamp kulüpleri ve <em>#WaterTok</em> topluluğu. <strong>Kanaat Önderleri:</strong> Lionel Messi, Olivia Rodrigo, yaşam tarzı ve kamp içerik üreticileri (ağızdan ağıza etki).</p>
                </div>
                <div class="card card-stone p-12">
                  <div class="fw-700" style="font-size:13.5px;">2. Aile (Etkileyici · Alıcı · Kullanıcı Rolleri)</div>
                  <p>Gençler/çocuklar TikTok etkisiyle <strong>etkileyici</strong>, ebeveynler ödeme yapan <strong>alıcı</strong> rolündedir. Ayrıca Anneler/Babalar Günü ve mezuniyet hediyesinde aile içi satın alma belirleyicidir.</p>
                </div>
                <div class="card card-pine p-12">
                  <div class="fw-700" style="font-size:13.5px; color:#fff;">3. Roller ve Statü (Statü Sembolü)</div>
                  <p>Ofiste, kafede veya kampüste elde taşınan Stanley Quencher <strong>“modern, kendine özen gösteren, trend takipçisi”</strong> statüsünü; kampta Classic Legendary ise <strong>“deneyimli doğa insanı”</strong> rolünü yansıtır.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 143–150 · Alt kültür (coğrafya/milliyet/din) ve sosyal sınıf ayrımı</span>
          <span>Bölüm 10 · Kültürel &amp; Sosyal Faktörler</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 22 · KİŞİSEL VE PSİKOLOJİK FAKTÖRLER (İNTERAKTİF MASLOW)
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Kişisel & Psikolojik',
      title: 'Kişisel ve Psikolojik Faktörler (s. 151, 153)',
      summary: 'Yaş/Yaşam Döngüsü · Meslek · Eko · AIO · İnteraktif Maslow · Algı · Öğrenme · İnanç',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞINI ETKİLEYEN FAKTÖRLER · BÖLÜM 5</div>
            <h2 class="slide-title">Kişisel ve Psikolojik Faktörler</h2>
            <p class="slide-subtitle">Hem <strong>Yaş &amp; Aile Yaşam Döngüsü</strong> hem <strong>AIO Yaşam Tarzı</strong>; sağda tıklanabilir <strong>Maslow Piramidi</strong>, Algı, Öğrenme ve İnançlar.</p>
          </div>
          <div class="head-badges"><span class="badge badge-pine">AIO · Maslow · Algı · Öğrenme</span></div>
        </div>

        <div class="slide-body">
          <div class="grid-2 flex-1 anim d2">
            <!-- Kişisel -->
            <div class="card">
              <div class="card-kicker">KİŞİSEL FAKTÖRLER (5 BAŞLIK)</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Yaş &amp; Aile Yaşam Döngüsü:</strong> 18–25 bekâr/öğrenci → <em>Quencher / IceFlow</em>; 25–40 çocuklu genç aile → <em>Adventure soğutucu &amp; piknik termosu</em>; 45+ olgun/emekli → <em>Classic Legendary</em>.</li>
                <li><strong>2. Meslek:</strong> Saha mühendisi, inşaat/asker/kamp rehberi (kırılmazlık odaklı Classic) vs masa başı beyaz yaka, doktor/hemşire ve üniversite öğrencisi (gün boyu masa üstü hidrasyon: Quencher).</li>
                <li><strong>3. Ekonomik Durum:</strong> Harcanabilir gelir ve kredi kartı taksit olanağı talebi belirler; enflasyonda fiyat hassasiyeti artınca tüketiciler 20 oz küçük boya veya sahte ürüne kayabilir.</li>
                <li><strong>4. Yaşam Tarzı (AIO):</strong> <em>Aktiviteler</em> (pilates, kamp, uzun yol, ofis), <em>İlgiler</em> (wellness, tasarım, moda), <em>Fikirler</em> (“tek kullanımlık plastiği azaltmalıyım, bir kez iyisini almalıyım”).</li>
                <li><strong>5. Kişilik ve Benlik İmajı:</strong> Ürün benliğin uzantısıdır: “dayanıklı/maceracı” veya “estetik/bilinçli” kimlik.</li>
              </ul>
            </div>

            <!-- Psikolojik -->
            <div class="card card-stone">
              <div class="card-kicker">PSİKOLOJİK FAKTÖRLER (4 BAŞLIK · MASLOW’A TIKLAYIN)</div>
              <div class="split-45-55 mt-4" style="gap:10px; align-items:center;">
                <div class="maslow-stack">
                  <button class="maslow-tier" style="width:58%;" data-inspect-group="maslow" data-inspect-key="m5">5. Kendini Gerçekleştirme</button>
                  <button class="maslow-tier active" style="width:70%;" data-inspect-group="maslow" data-inspect-key="m4">4. Saygınlık (Statü)</button>
                  <button class="maslow-tier" style="width:80%;" data-inspect-group="maslow" data-inspect-key="m3">3. Sosyal (Aidiyet)</button>
                  <button class="maslow-tier" style="width:90%;" data-inspect-group="maslow" data-inspect-key="m2">2. Güvenlik</button>
                  <button class="maslow-tier" style="width:100%;" data-inspect-group="maslow" data-inspect-key="m1">1. Fizyolojik</button>
                </div>
                <div class="card p-12" data-inspect-output="maslow">
                  <div class="tab-panel" data-inspect-pane="m1"><strong class="text-pine">1. Fizyolojik:</strong> Susuzluk ve sıcak/soğuk içecek ihtiyacı.</div>
                  <div class="tab-panel" data-inspect-pane="m2"><strong class="text-pine">2. Güvenlik:</strong> BPA-free gıda çeliği, dökülmeme (ProTour) ve kırılmama güvencesi.</div>
                  <div class="tab-panel" data-inspect-pane="m3"><strong class="text-pine">3. Sosyal (Aidiyet):</strong> #WaterTok, spor ve kamp topluluklarına ait hissetme.</div>
                  <div class="tab-panel active" data-inspect-pane="m4"><strong class="text-copper">4. Saygınlık (Statü):</strong> Ofiste/kampüste ikonik premium Stanley taşımak prestij ve beğeni sağlar.</div>
                  <div class="tab-panel" data-inspect-pane="m5"><strong class="text-pine">5. Kendini Gerçekleştirme:</strong> Doğa/macera tutkusu ve çevreye duyarlı bilinçli tüketim.</div>
                </div>
              </div>

              <ul class="clean-list mt-8">
                <li><strong>Algı (3 Seçici Süreç):</strong> <em>Seçici dikkat</em> (ikonik kulp &amp; pastel renk), <em>Seçici çarpıtma</em> (“tabanda kurşun var = zehirli” önyargısı), <em>Seçici hatırlama</em> (yanan arabadan buzlu çıkan Stanley!).</li>
                <li><strong>Öğrenme Zinciri:</strong> <em>Dürtü</em> (soğuk su isteği) → <em>Uyarıcı/İpucu</em> (arkadaş tavsiyesi/vitrin) → <em>Tepki</em> (satın alma) → <em>Pekiştirme</em> (48 saat buz performansı → 2. ürün alımı!).</li>
                <li><strong>İnanç ve Tutumlar:</strong> “Stanley ömür boyu bozulmaz” ve “tek kullanımlık plastik zararlıdır” inançları olumlu tutumu güçlendirir.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 151–157 · Tatmin olan Maslow basamağı artık güdülemez, bir üst basamak öne çıkar.</span>
          <span>Bölüm 10 · Kişisel &amp; Psikolojik Faktörler</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 23 · SATIN ALMA DAVRANIŞI TÜRLERİ (s. 158)
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Satın Alma Tipi',
      title: 'Satın Alma Davranışı Türleri (Kitap s. 158)',
      summary: 'Yüksek/Düşük İlgilenim × Markalar Arası Fark · Ana tür: Karmaşık Satın Alma',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞI · KİTAP s. 158</div>
            <h2 class="slide-title">Satın Alma Davranışı Türleri</h2>
            <p class="slide-subtitle"><strong>Tüketici ilgilenim düzeyi</strong> ve <strong>markalar arası algılanan farka</strong> göre 4 tür: Ana tür seçildi ve diğer 3 tür tek tek elendi.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">İlgilenim Düzeyi × Algılanan Marka Farkı</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="matrix-wrap anim d2">
            <div class="matrix-y">
              <span>DÜŞÜK İLGİLENİM</span>
              <span>İLGİLENİM DÜZEYİ</span>
              <span>YÜKSEK İLGİLENİM</span>
            </div>

            <div class="matrix-cells">
              <div class="m-cell q-cow active" style="border-width:2.5px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">★ Karmaşık Satın Alma</div>
                  <span class="badge badge-dark">STANLEY ANA TÜR ✓</span>
                </div>
                <p><strong>Yüksek İlgilenim + Markalar Arası Belirgin Fark:</strong> İlk Stanley alımı pahalı (2.000–3.500 TL), seyrek alınır, sağlık/ısı performansı ve benliği yansıtma riski yüksektir. Tüketici Stanley, YETI, Owala ve ucuz termosları <strong>ısı tutma süresi, sızdırmazlık, garanti ve orijinallik</strong> açısından araştırır.</p>
                <p><strong>Stanley’nin Rolü:</strong> Teknik performans kanıtları, Kutupayısı QR doğrulama ve karşılaştırmalı içerik sunmak.</p>
              </div>

              <div class="m-cell q-star">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">Uyumsuzluk (Tutarsızlık) Azaltıcı</div>
                  <span class="badge badge-copper">İKİNCİL SENARYO</span>
                </div>
                <p><strong>Yüksek İlgilenim + Az Fark Algısı:</strong> Teknik farkları bilmeden yalnızca “kaliteli çelik termos” arayıp yüksek fiyat ödeyen tüketici alım sonrası <em>“Acaba orijinal mi, bu paraya değdi mi?”</em> kaygısı yaşar.</p>
                <p><strong>Neden ana tür değil?</strong> Çoğu alıcı Stanley ile sıradan termos arasında belirgin tasarım/garanti farkı algılar. Yine de <strong>ömür boyu garanti</strong> satış sonrası uyumsuzluğu azaltır.</p>
              </div>

              <div class="m-cell q-qm">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">Çeşit Arayan Satın Alma</div>
                  <span class="badge badge-slate">KOLEKSİYONER GEÇİŞİ</span>
                </div>
                <p><strong>Düşük İlgilenim + Belirgin Fark:</strong> Markaya zaten güvenen ve bütçesi elverişli mevcut kullanıcının sırf <strong>yeni pastel renk veya Barbie/Messi iş birliği</strong> denemek için 2.–3. bardağı almasıdır.</p>
                <p><strong>Neden ana tür değil?</strong> İlk alımda fiyat ve sağlık riski nedeniyle düşük ilgilenimli değildir.</p>
              </div>

              <div class="m-cell q-dog">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">Alışkanlık Hâlinde Satın Alma</div>
                  <span class="badge badge-rose">DEĞİLDİR ✕</span>
                </div>
                <p><strong>Düşük İlgilenim + Az Fark:</strong> Tuz, klasik makarna veya günlük su şişesi gibi ucuz, sık ve düşünmeden yapılan rutin alımlardır.</p>
                <p><strong>Neden kesinlikle değil?</strong> Stanley yüksek fiyatlı, uzun ömürlü ve benliği ifade eden dayanıklı bir üründür; düşük ilgilenimle rutin alınmaz.</p>
              </div>
            </div>

            <div class="matrix-x">
              <span>← MARKALAR ARASI BELİRGİN FARK</span>
              <span>ALGILANAN MARKA FARKI</span>
              <span>MARKALAR ARASI AZ FARK →</span>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 158 · Geçiş yorumu: İlk alımda Karmaşık olan davranış, memnuniyetle sonraki renk alımlarında Çeşit Arayan’a evrilebilir.</span>
          <span>Bölüm 10 · Satın Alma Davranışı</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 24 · 5 AŞAMALI SATIN ALMA KARAR SÜRECİ (s. 159–161)
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Karar Süreci',
      title: '5 Aşamalı Satın Alma Karar Süreci (s. 159–161)',
      summary: 'İhtiyaç → Bilgi Toplama (4 kaynak) → Değerlendirme → Karar → Satın Alma Sonrası',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞI · KİTAP s. 159–161</div>
            <h2 class="slide-title">5 Aşamalı Satın Alma Karar Süreci</h2>
            <p class="slide-subtitle">Karmaşık satın alma yapan bir Stanley tüketicisinin baştan sona yolculuğu. Aşamalara tıklayarak detayları açın.</p>
          </div>
          <div class="head-badges"><span class="badge badge-pine">4 Bilgi Kaynağı &amp; Bilişsel Uyumsuzluk</span></div>
        </div>

        <div class="slide-body">
          <div class="step-row anim d2">
            <button class="step-card active" data-inspect-group="dec" data-inspect-key="d1">
              <span class="step-num">1</span>
              <div class="fw-700" style="font-size:13px;">İhtiyacın Farkına Varılması</div>
              <p style="font-size:11.3px;">İçsel &amp; dışsal uyaran</p>
            </button>
            <button class="step-card" data-inspect-group="dec" data-inspect-key="d2">
              <span class="step-num">2</span>
              <div class="fw-700" style="font-size:13px;">Bilgi Toplama</div>
              <p style="font-size:11.3px;">4 bilgi kaynağı</p>
            </button>
            <button class="step-card" data-inspect-group="dec" data-inspect-key="d3">
              <span class="step-num">3</span>
              <div class="fw-700" style="font-size:13px;">Alternatif Değerlendirme</div>
              <p style="font-size:11.3px;">Özellik &amp; marka inancı</p>
            </button>
            <button class="step-card" data-inspect-group="dec" data-inspect-key="d4">
              <span class="step-num">4</span>
              <div class="fw-700" style="font-size:13px;">Satın Alma Kararı</div>
              <p style="font-size:11.3px;">Tutum &amp; durumsal engel</p>
            </button>
            <button class="step-card" data-inspect-group="dec" data-inspect-key="d5">
              <span class="step-num">5</span>
              <div class="fw-700" style="font-size:13px;">Satın Alma Sonrası</div>
              <p style="font-size:11.3px;">Tatmin vs Uyumsuzluk</p>
            </button>
          </div>

          <div class="card flex-1 anim d3" data-inspect-output="dec">
            <div class="tab-panel active" data-inspect-pane="d1">
              <div class="card-kicker">AŞAMA 1 · MEVCUT İLE ARZU EDİLEN DURUM FARKI</div>
              <div class="card-title mt-4">İçsel ve Dışsal Uyaranlarla Tetiklenme</div>
              <div class="grid-2 mt-8">
                <div class="card card-stone p-12"><strong>İçsel Uyaran:</strong> Gün içinde suyun ısınması, kahvenin soğuması veya eski mataranın koku/sızdırma yapması.</div>
                <div class="card card-stone p-12"><strong>Dışsal Uyaran:</strong> Ofis arkadaşının masasında pastel Quencher görmek, TikTok’ta buz testi videosuna veya Boyner vitrinine rastlamak.</div>
              </div>
            </div>

            <div class="tab-panel" data-inspect-pane="d2">
              <div class="card-kicker">AŞAMA 2 · 4 BİLGİ KAYNAĞI (EKSİKSİZ)</div>
              <div class="grid-4 mt-8">
                <div class="card card-stone p-12"><strong>1. Kişisel:</strong> Arkadaş, aile ve spor/kamp grubu tavsiyeleri.</div>
                <div class="card card-stone p-12"><strong>2. Ticari:</strong> stanley1913.com, Kutupayısı, Boyner satış danışmanları ve reklamlar.</div>
                <div class="card card-stone p-12"><strong>3. Kamusal:</strong> YouTube 24 saat buz testleri, TikTok incelemeleri, Şikayetvar ve tüketici haberleri.</div>
                <div class="card card-stone p-12"><strong>4. Deneyimsel:</strong> Mağazada bardağı eline alıp ağırlığını, kulp ergonomisini ve kapağını bizzat denemek.</div>
              </div>
            </div>

            <div class="tab-panel" data-inspect-pane="d3">
              <div class="card-kicker">AŞAMA 3 · KARŞILAŞTIRMA KRİTERLERİ</div>
              <div class="card-title mt-4">Stanley vs YETI vs Owala vs Hydro Flask vs Decathlon</div>
              <p class="mt-4">Tüketici 5 temel kritere ağırlık verir: <strong>(1) Soğuk/sıcak tutma saati, (2) Sızdırmazlık (ProTour vs H2.0), (3) Araç bardaklığı uyumu &amp; ağırlık, (4) Ömür boyu garanti &amp; orijinallik güvencesi, (5) Fiyat ve estetik renk seçenekleri.</strong></p>
            </div>

            <div class="tab-panel" data-inspect-pane="d4">
              <div class="card-kicker">AŞAMA 4 · NİYETTEN KARARA GEÇİŞTEKİ 2 ARA FAKTÖR</div>
              <div class="grid-2 mt-8">
                <div class="card card-copper p-12"><strong>Başkalarının Tutumu:</strong> Yakın arkadaşın <em>“Benimki çantada sızdırdı, ProTour al”</em> ya da <em>“Sadece yetkili satıcıdan al”</em> uyarısı seçilen modeli ve kanalı değiştirir.</div>
                <div class="card card-rose p-12"><strong>Beklenmedik Durumsal Faktörler:</strong> İstenen rengin stokta bitmesi, pazaryerinde “sahte olabilir” şüphesi veya kredi kartı taksit/fiyat artışı satın almayı erteleyebilir.</div>
              </div>
            </div>

            <div class="tab-panel" data-inspect-pane="d5">
              <div class="card-kicker">AŞAMA 5 · TATMİN VEYA BİLİŞSEL UYUMSUZLUK</div>
              <div class="grid-2 mt-8">
                <div class="card card-pine p-12">
                  <strong style="color:#f3c485;">Tatmin &amp; Delight:</strong>
                  <p>Performans ≥ beklenti ise memnuniyet doğar; tüketici QR garanti kaydını yapar, sosyal medyada paylaşır ve tekrar alır.</p>
                </div>
                <div class="card card-copper p-12">
                  <strong>Bilişsel Uyumsuzluğu Azaltma:</strong>
                  <p>Yüksek fiyat sonrası <em>“Değdi mi / orijinal mi?”</em> kaygısı; <strong>Kutupayısı anlık QR orijinallik onayı, <em>Built for Life®</em> ömür boyu garanti</strong> ve sorunlu kapakta ücretsiz değişim ile giderilir.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 159–161 · Her 5 aşama ve 4 bilgi kaynağı somut Stanley yolculuğuna uyarlandı.</span>
          <span>Bölüm 10 · Karar Süreci</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 25 · YENİ ÜRÜN BENİMSEME SÜRECİ (s. 162–163)
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Benimseme Süreci',
      title: 'Yeni Ürün Benimseme Süreci (s. 162–163)',
      summary: 'Örnek: Quencher ProTour Flip Straw · 5 Aşama · Rogers Çan Eğrisi (%) · 5 Yayılım Özelliği',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞI · KİTAP s. 162–163</div>
            <h2 class="slide-title">Yeni Ürün Benimseme: Quencher ProTour Flip Straw</h2>
            <p class="slide-subtitle">Sızdırmaz kapaklı yeni nesil Quencher ProTour’un pazarda yayılımı: <strong>5 aşama</strong>, yüzdeleriyle <strong>Rogers benimseyicileri</strong> ve <strong>5 yayılım özelliği</strong>.</p>
          </div>
          <div class="head-badges"><span class="badge badge-pine">Benimseyici Yüzdeleri Dahil</span></div>
        </div>

        <div class="slide-body">
          <div class="step-row anim d2">
            <div class="step-card"><span class="step-num">1</span><div class="fw-700" style="font-size:12.5px;">Farkındalık</div><p style="font-size:11px;">Messi &amp; TikTok lansmanıyla sızdırmaz ProTour’u duyar.</p></div>
            <div class="step-card"><span class="step-num">2</span><div class="fw-700" style="font-size:12.5px;">İlgi</div><p style="font-size:11px;">“Çantada dökülmeyen Quencher” vaadi merak uyandırır.</p></div>
            <div class="step-card"><span class="step-num">3</span><div class="fw-700" style="font-size:12.5px;">Değerlendirme</div><p style="font-size:11px;">Klasik H2.0 ve Owala FreeSip ile fiyat/ağırlık kıyaslar.</p></div>
            <div class="step-card"><span class="step-num">4</span><div class="fw-700" style="font-size:12.5px;">Deneme</div><p style="font-size:11px;">Mağazada ters çevirme testi / 30 gün iade güvencesi ile dener.</p></div>
            <div class="step-card active"><span class="step-num">5</span><div class="fw-700" style="font-size:12.5px;">Benimseme</div><p style="font-size:11px;">Günlük ana matara hâline gelir; çevresine önerir.</p></div>
          </div>

          <div class="split-55-45 flex-1 anim d3">
            <!-- Interactive SVG Rogers Bell Curve -->
            <div class="svg-stage" style="flex-direction:column; gap:8px;">
              <div class="card-kicker" style="align-self:flex-start;">BENİMSEYİCİ KATEGORİLERİ (SEGMENTLERE TIKLAYIN)</div>
              <svg viewBox="0 0 540 218" aria-label="Rogers Yeni Ürün Benimseme Eğrisi">
                <!-- Clickable Bell curve groups (path + labels together so clicking anywhere selects!) -->
                <g class="rogers-wedge" data-inspect-group="rogers" data-inspect-key="r1">
                  <path d="M 16 158 L 16 146 Q 44 140 68 124 L 68 158 Z" fill="#a8611a" opacity="0.92" />
                  <rect x="16" y="160" width="52" height="44" fill="transparent" />
                  <text x="42" y="176" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="800" fill="#a8611a">%2,5</text>
                  <text x="42" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Yenilikçi</text>
                </g>

                <g class="rogers-wedge active" data-inspect-group="rogers" data-inspect-key="r2">
                  <path d="M 70 158 L 70 122 Q 112 88 156 42 L 156 158 Z" fill="#c77b2c" opacity="0.94" />
                  <rect x="70" y="160" width="86" height="44" fill="transparent" />
                  <text x="113" y="176" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#c77b2c">%13,5</text>
                  <text x="113" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Erken Benim.</text>
                </g>

                <g class="rogers-wedge" data-inspect-group="rogers" data-inspect-key="r3">
                  <path d="M 158 158 L 158 41 Q 214 10 272 14 L 272 158 Z" fill="#1b3b2b" opacity="0.94" />
                  <rect x="158" y="160" width="114" height="44" fill="transparent" />
                  <text x="215" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Erken</text>
                  <text x="215" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Çoğunluk</text>
                  <text x="215" y="176" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#1b3b2b">%34</text>
                  <text x="215" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Erken Çoğ.</text>
                </g>

                <g class="rogers-wedge" data-inspect-group="rogers" data-inspect-key="r4">
                  <path d="M 274 158 L 274 14 Q 332 18 386 64 L 386 158 Z" fill="#31694d" opacity="0.88" />
                  <rect x="274" y="160" width="112" height="44" fill="transparent" />
                  <text x="330" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Geç</text>
                  <text x="330" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Çoğunluk</text>
                  <text x="330" y="176" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#31694d">%34</text>
                  <text x="330" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Geç Çoğ.</text>
                </g>

                <g class="rogers-wedge" data-inspect-group="rogers" data-inspect-key="r5">
                  <path d="M 388 158 L 388 66 Q 446 128 524 148 L 524 158 Z" fill="#6e7d74" opacity="0.88" />
                  <rect x="388" y="160" width="136" height="44" fill="transparent" />
                  <text x="456" y="176" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#5a6c62">%16</text>
                  <text x="456" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Geride Kalanlar</text>
                </g>
              </svg>
              <div class="card card-stone p-12" style="width:100%;" data-inspect-output="rogers">
                <div class="tab-panel" data-inspect-pane="r1"><strong>Yenilikçiler (%2,5):</strong> Lansman dakikasında online kuyruğa giren, risk alan ilk alıcılar ve sıkı Stanley koleksiyonerleri.</div>
                <div class="tab-panel active" data-inspect-pane="r2"><strong>Erken Benimseyenler (%13,5 · Kanaat Önderleri):</strong> #WaterTok, fitness ve outdoor içerik üreticileri; ters çevirme testleriyle %34’lük çoğunluğu ikna ederler.</div>
                <div class="tab-panel" data-inspect-pane="r3"><strong>Erken Çoğunluk (%34):</strong> Yorumları okuyup sızdırmazlık kanıtlandıktan sonra alan bilinçli beyaz yaka ve öğrenciler.</div>
                <div class="tab-panel" data-inspect-pane="r4"><strong>Geç Çoğunluk (%34):</strong> Şüpheci alıcılar; ancak indirim, taksit veya çevrede herkes aldıktan sonra geçer.</div>
                <div class="tab-panel" data-inspect-pane="r5"><strong>Geride Kalanlar (%16):</strong> Gelenekçi kitle; yıllardır kullandığı eski klasik termos veya pet şişeden en son vazgeçenler.</div>
              </div>
            </div>

            <!-- 5 Diffusion Characteristics -->
            <div class="card card-pine">
              <div class="card-kicker">YAYILIM HIZINI ETKİLEYEN 5 ÖZELLİK (s. 163)</div>
              <div class="protour-hero-banner">
                <div class="protour-pedestal">
                  <img src="assets/products/quencher-protour.png" alt="Stanley Quencher ProTour Flip Straw 40 oz" />
                </div>
                <div class="protour-hero-text">
                  <strong>Quencher ProTour Flip Straw (40 oz)</strong>
                  <span>Entegre katlanır sızdırmaz kapak · İkonik Quencher ergonomisiyle çanta uyumlu yeni nesil inovasyon.</span>
                </div>
              </div>
              <ul class="clean-list mt-4" style="gap:5px;">
                <li><strong>1. Göreli Avantaj:</strong> Klasik Quencher’a göre çantada tam <em>sızdırmazlık</em> ve tek elle içim konforu.</li>
                <li><strong>2. Uyumluluk:</strong> Daraltılmış tabanıyla araç bardaklığına ve mevcut yaşam rutinine tam uyum.</li>
                <li><strong>3. Karmaşıklık (Düşük):</strong> Karmaşık kurulum gerektirmez; tek hareketle açılan flip-straw.</li>
                <li><strong>4. Denenebilirlik (Geliştirilmeli!):</strong> Yüksek fiyat deneme bariyeridir → <em>Mağazada sızdırmazlık test standı ve 30 gün memnuniyet iadesi</em> önerilir.</li>
                <li><strong>5. Gözlemlenebilirlik (Çok Yüksek!):</strong> Sokakta, ofiste ve sosyal medyada elde taşındıkça sürekli görünürlük sağlar.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 162–163 · 5 aşama, 5 kategori (%’leriyle) ve 5 yayılım özelliği eksiksiz işlendi.</span>
          <span>Bölüm 10 · Yeni Ürün Benimseme</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 26 · ENDÜSTRİYEL (B2B) PAZAR: 5 FARK & NELER
       ====================================================================== */
    {
      chapterCode: '11',
      chapter: 'Endüstriyel Pazar',
      title: 'B2B Pazar: 5 Temel Fark, Türetilmiş Talep ve Neler Alınır?',
      summary: 'Tüketici pazarından 5 fark · Türetilmiş talep · Çift yönlü B2B (Alıcı & Satıcı Stanley)',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">11 · ENDÜSTRİYEL (B2B) PAZAR · BÖLÜM 6 (s. 174–176)</div>
            <h2 class="slide-title">Endüstriyel Pazar: 5 Fark, Türetilmiş Talep &amp; Neler?</h2>
            <p class="slide-subtitle">Başka ürün üretmek, işletmek veya yeniden satmak için alım yapan örgütler pazarı. Stanley hem <strong>endüstriyel alıcı</strong> hem <strong>endüstriyel satıcıdır</strong>.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">B2C’den 5 Temel Fark</span>
            <span class="badge badge-copper">Türetilmiş Talep &amp; Çift Yönlü B2B</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="split-55-45 flex-1">
            <!-- 5 Differences -->
            <div class="card anim d2">
              <div class="card-kicker">TÜKETİCİ PAZARINDAN (B2C) 5 TEMEL FARK (s. 174–176)</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Daha Az Sayıda Ama Çok Büyük Alıcı:</strong> Tek bir perakende zinciri (Target / Boyner) veya kurumsal banka tek sözleşmede binlerce adet alır.</li>
                <li><strong>2. Türetilmiş Talep:</strong> Endüstriyel talep nihai tüketici talebinden doğar: <strong>Tüketicinin Stanley termos talebi → Stanley’nin 18/8 geri dönüştürülmüş paslanmaz çelik ve silikon conta talebini</strong>; çalışan/müşteri talebi ise <strong>şirketlerin logolu B2B siparişini</strong> doğurur.</li>
                <li><strong>3. Esnek Olmayan &amp; Daha Dalgalı Talep:</strong> Çelik fiyatı kısa vadede artsa da üretim sürer (esnek değil); ancak nihai tüketici talebi %10 yavaşlayınca fabrika hammadde siparişi sert düşer (hızlandıran etki / dalgalı).</li>
                <li><strong>4. Profesyonel &amp; Çok Kişili Karar:</strong> Eğitimli satın almacılar, mühendisler ve kalite uzmanları birlikte karar verir.</li>
                <li><strong>5. Karmaşık Resmî Süreç &amp; Uzun Vadeli İlişki:</strong> Teknik şartname, kalite sertifikası (FDA/ISO), ihale ve çok yıllık tedarik sözleşmeleri.</li>
              </ul>
            </div>

            <!-- Two-way B2B: What Stanley Buys & Sells -->
            <div style="display:flex; flex-direction:column; gap:10px;" class="anim d3">
              <div class="card card-pine flex-1">
                <div class="card-kicker">ALICI OLARAK STANLEY (PMI) NELER SATIN ALIR?</div>
                <div class="grid-2 mt-4" style="gap:8px;">
                  <div style="background:rgba(255,255,255,0.08); padding:9px 11px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12px;">Ham Madde</strong>
                    <p style="font-size:11.5px; margin-top:2px;">%90 geri dönüştürülmüş 304 (18/8) paslanmaz çelik, BPA-free Tritan/PP, silikon conta, toz boya.</p>
                  </div>
                  <div style="background:rgba(255,255,255,0.08); padding:9px 11px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12px;">Ekipman &amp; Kalıp</strong>
                    <p style="font-size:11.5px; margin-top:2px;">Vakum kaynak hatları, kapak enjeksiyon kalıpları, lazer gravür makineleri.</p>
                  </div>
                  <div style="background:rgba(255,255,255,0.08); padding:9px 11px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12px;">Ambalaj</strong>
                    <p style="font-size:11.5px; margin-top:2px;">FSC karton kutular, barkod/QR etiketleri, ihracat kolileri.</p>
                  </div>
                  <div style="background:rgba(255,255,255,0.08); padding:9px 11px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12px;">Hizmet</strong>
                    <p style="font-size:11.5px; margin-top:2px;">Konteyner deniz lojistiği, gıda/kurşun test laboratuvarları, e-tedarik yazılımı.</p>
                  </div>
                </div>
              </div>

              <div class="card card-copper">
                <div class="card-kicker">SATICI OLARAK STANLEY’NİN B2B PAZARLARI</div>
                <p><strong>Yeniden Satıcılar (Bayiler):</strong> Target, REI, Starbucks, Kutupayısı, Boyner, Beymen. <strong>Kurumsal &amp; Kurum Alıcıları:</strong> Çalışan hoş geldin kiti / özel logolu toplu hediye alan teknoloji şirketleri, bankalar, üniversiteler ve glamping/oteller.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 6, s. 174–176 · 5 fark ve çift yönlü türetilmiş talep açıkça gösterildi.</span>
          <span>Bölüm 11 · Endüstriyel Pazar</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 27 · ENDÜSTRİYEL SATIN ALMA TİPLERİ (4 TİP)
       ====================================================================== */
    {
      chapterCode: '11',
      chapter: 'B2B Alım Tipleri',
      title: 'Endüstriyel Satın Alma Tipleri: 4 Durum Ayrı Örneklerle',
      summary: 'Düz Yeniden · Değiştirilmiş Yeniden · Yeni Görev · Sistem Satın Alma (Anahtar Teslim)',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">11 · ENDÜSTRİYEL SATIN ALMA · KİTAP s. 177</div>
            <h2 class="slide-title">Endüstriyel Satın Alma Tipleri (4 Durum)</h2>
            <p class="slide-subtitle">Düz yeniden alımdan <strong>Sistem Satın Alma</strong>ya (anahtar teslim çözüm) kadar 4 temel durumun her biri somut Stanley örnekleriyle incelendi.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">4 Endüstriyel Satın Alma Durumu</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-4 flex-1 anim d2">
            <div class="card interactive" style="border-top:4px solid var(--pine-600);">
              <div class="card-kicker">1 · EN DÜŞÜK RİSK &amp; SÜRE</div>
              <div class="card-title">Düz (Doğrudan) Yeniden Satın Alma</div>
              <p>Alıcının hiçbir değişiklik yapmadan rutin olarak yeniden sipariş vermesidir.</p>
              <div class="card card-stone p-12 mt-4">
                <div class="card-kicker">STANLEY ÖRNEĞİ</div>
                <p><strong>Alıcı PMI:</strong> Onaylı tedarikçiden her çeyrek aynı spesifikasyonda 18/8 çelik rulo ve karton koli siparişi.<br/><strong>Bayi (B2B):</strong> Kutupayısı’nın Classic Legendary stok yenilemesi.</p>
              </div>
            </div>

            <div class="card interactive" style="border-top:4px solid var(--copper-500);">
              <div class="card-kicker">2 · ORTA RİSK &amp; PAZARLIK</div>
              <div class="card-title">Değiştirilmiş Yeniden Satın Alma</div>
              <p>Ürün özellikleri, fiyat, teslim koşulları veya tedarikçinin güncellenmek istenmesidir.</p>
              <div class="card card-copper p-12 mt-4">
                <div class="card-kicker">STANLEY ÖRNEĞİ</div>
                <p><strong>2024–25 Revizyonu:</strong> Kurşunsuz vakum sızdırmazlık malzemesine ve %90 geri dönüştürülmüş çelik sertifikasına geçerken fiyat/spesifikasyon revizyonu; ya da Aralık 2024 sonrası ısıya dayanıklı yeni kapak reçinesi tedariki.</p>
              </div>
            </div>

            <div class="card interactive" style="border-top:4px solid var(--rose-600);">
              <div class="card-kicker" style="color:var(--rose-600);">3 · EN YÜKSEK RİSK &amp; KATILIMCI</div>
              <div class="card-title">Yeni Görev</div>
              <p>Bir ürün veya hizmetin ilk kez alınması; en geniş araştırma, en uzun süreç ve en kalabalık satın alma merkezi.</p>
              <div class="card card-rose p-12 mt-4">
                <div class="card-kicker" style="color:var(--rose-600);">STANLEY ÖRNEĞİ</div>
                <p><strong>Fabrika:</strong> Sızdırmaz ProTour Flip Straw kapağı için ilk kez yeni enjeksiyon kalıp/üretim hattı alımı.<br/><strong>Kurumsal Müşteri:</strong> Bir bankanın çalışanlarına ilk kez 5.000 adet logolu Stanley siparişi.</p>
              </div>
            </div>

            <div class="card interactive card-pine" style="border-top:4px solid var(--copper-400);">
              <div class="card-kicker">4 · ANAHTAR TESLİM ÇÖZÜM ★</div>
              <div class="card-title" style="color:#fff;">Sistem Satın Alma</div>
              <p>Sorunun tüm çözümünü parça parça değil, <strong>tek satıcıdan anahtar teslim paket</strong> olarak almaktır.</p>
              <div style="background:rgba(255,255,255,0.1); padding:10px 12px; border-radius:10px; margin-top:4px;">
                <div class="card-kicker">STANLEY ÖRNEĞİ</div>
                <p><strong>Üretimde:</strong> Tek tedarikçiden vakum kaynak + otomatik sızdırmazlık testi + paketleme otomasyon hattı.<br/><strong>Kurumsal B2B’de:</strong> Şirketin <em>termos + lazer logo baskı + özel kutu + çalışan adresine kargo</em> paketini tek elden alması.</p>
              </div>
            </div>
          </div>

          <div class="verdict-bar anim d3">
            <div class="verdict-icon">⇄</div>
            <p><strong>STRATEJİK B2B NOTU:</strong> Satıcı olarak Stanley, <strong>Yeni Görev</strong> alımı yapan kurumsal şirketlere <em>anahtar teslim (Sistem Satın Alma)</em> lazer baskı + kutulama + teslimat paketi sunarak rakiplerinden ayrışır ve sonraki yıllarda bu müşteriyi <strong>Düz Yeniden Alım</strong> döngüsüne bağlar.</p>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 6, s. 177 · 4 endüstriyel satın alma tipinin her biri somut Stanley örnekleriyle gösterildi.</span>
          <span>Bölüm 11 · B2B Alım Tipleri</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 28 · SATIN ALMA MERKEZİ (5 ROL) & 8 AŞAMALI SÜREÇ
       ====================================================================== */
    {
      chapterCode: '11',
      chapter: 'Merkez & Süreç',
      title: 'Satın Alma Merkezi (5 Rol) ve 8 Aşamalı B2B Süreci',
      summary: 'Kullanıcı · Etkileyici · Satın Almacı · Karar Verici · KAPI BEKÇİSİ + 8 aşama',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">11 · ENDÜSTRİYEL SATIN ALMA · KİTAP s. 178–181</div>
            <h2 class="slide-title">Satın Alma Merkezi ve 8 Aşamalı Süreç</h2>
            <p class="slide-subtitle">Senaryo: <strong>(A) Stanley’nin yeni kurşunsuz vakum/kapak tedarikçisi seçimi</strong> veya <strong>(B) Büyük bir şirketin 5.000 adet kurumsal Stanley alımı</strong>.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-copper">5 Satın Alma Merkezi Rolü · 8 Aşama</span>
          </div>
        </div>

        <div class="slide-body" style="gap:11px;">
          <!-- 5 Buying Center Roles -->
          <div class="grid-5 anim d2" style="gap:9px;">
            <div class="card" style="padding:10px 12px; gap:4px;">
              <div class="card-kicker">ROL 1</div>
              <div class="fw-700" style="font-size:13px;">Kullanıcılar</div>
              <p style="font-size:11.3px; line-height:1.35;">Ürünü fiilen kullananlar: Fabrika üretim hattı çalışanları / Kurumsal hediyeyi kullanacak personel.</p>
            </div>
            <div class="card" style="padding:10px 12px; gap:4px;">
              <div class="card-kicker">ROL 2</div>
              <div class="fw-700" style="font-size:13px;">Etkileyiciler</div>
              <p style="font-size:11.3px; line-height:1.35;">Teknik şartnameyi çizenler: Malzeme/kalite mühendisleri (FDA/CPSC) / İK ve Kurumsal İletişim.</p>
            </div>
            <div class="card" style="padding:10px 12px; gap:4px;">
              <div class="card-kicker">ROL 3</div>
              <div class="fw-700" style="font-size:13px;">Satın Almacılar</div>
              <p style="font-size:11.3px; line-height:1.35;">Teklif toplayıp sözleşme ve fiyat pazarlığı yürüten Satın Alma Departmanı.</p>
            </div>
            <div class="card" style="padding:10px 12px; gap:4px;">
              <div class="card-kicker">ROL 4</div>
              <div class="fw-700" style="font-size:13px;">Karar Vericiler</div>
              <p style="font-size:11.3px; line-height:1.35;">Nihai bütçe ve tedarikçi onayını veren Tedarik Direktörü, CFO veya Genel Müdür.</p>
            </div>
            <div class="card card-pine" style="padding:10px 12px; gap:4px; border:2px solid var(--copper-400);">
              <div class="card-kicker">ROL 5 ★ KRİTİK</div>
              <div class="fw-700" style="font-size:13px; color:#fff;">Kapı Bekçileri</div>
              <p style="font-size:11.3px; line-height:1.35;">Satıcı temsilcisinin bilgi ve randevu akışını süzen <strong>yönetici asistanı, sekreter ve şartname ön eleme sorumlusu</strong>.</p>
            </div>
          </div>

          <!-- 8 Stages -->
          <div class="card anim d3" style="padding:13px 15px; gap:8px;">
            <div class="card-kicker">8 AŞAMALI ENDÜSTRİYEL SATIN ALMA SÜRECİ (ÖRNEK: YENİ KURŞUNSUZ KAPAK/VAKUM TEDARİKÇİSİ)</div>
            <div class="grid-4" style="gap:9px;">
              <div class="stage8-card stage8-early"><div class="stage8-head"><span class="stage8-num">01</span><span>Sorunun Tanınması</span></div><p>CPSC güvenlik/kurşun hassasiyeti veya yeni ProTour kapağı ihtiyacı.</p></div>
              <div class="stage8-card stage8-early"><div class="stage8-head"><span class="stage8-num">02</span><span>Genel İhtiyaç Tanımı</span></div><p>Yıllık milyon adet kapasite, ısı dayanımı ve sıfır kurşun hedefi.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">03</span><span>Ürün Spesifikasyonu</span></div><p>Ar-Ge: 18/8 %90 geri dönüştürülmüş çelik, FDA/BPA-free, sızdırmazlık toleransı.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">04</span><span>Tedarikçi Araştırması</span></div><p>Asya, Avrupa ve Amerika’da sertifikalı üreticilerin taranması.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">05</span><span>Teklif İsteme (RFP)</span></div><p>Birim fiyat, kalıp maliyeti, teslim süresi ve laboratuvar numunesi talebi.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">06</span><span>Tedarikçi Seçimi</span></div><p>Yalnızca en düşük fiyat değil; kalite tutarlılığı, etik üretim ve zamanında teslimat.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">07</span><span>Sipariş Rutini</span></div><p>Çeyreklik teslim takvimi, kalite kontrol protokolü ve garanti koşulları.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">08</span><span>Performans Değerlendirme</span></div><p>Hata/iade oranı, teslimat sadakati ve sözleşme yenileme kararı.</p></div>
            </div>
          </div>

          <div class="verdict-bar anim d4" style="padding:10px 15px;">
            <div class="verdict-icon" style="width:32px; height:32px; font-size:15px;">💡</div>
            <p style="font-size:12.5px;"><strong>SÜPER B2B HAMLESİ:</strong> Satıcı firma (Stanley B2B ekibi) <strong>ücretsiz numune ve lazer tasarım danışmanlığıyla 1. ve 2. aşamaya erken girerse</strong>, 3. aşamadaki teknik şartnameyi kendi kalite üstünlüğüne göre şekillendirme avantajı kazanır.</p>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 6, s. 178–182 · E-tedarik (e-procurement) portallarıyla kurumsal teklif süreci hızlandırılmalıdır.</span>
          <span>Bölüm 11 · Merkez &amp; Süreç</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 29 · PAZAR BÖLÜMLEME DEĞİŞKENLERİ
       ====================================================================== */
    {
      chapterCode: '12',
      chapter: 'Pazar Bölümleme',
      title: 'Pazar Bölümleme Değişkenleri ve 5 Davranışsal Boyut',
      summary: 'Coğrafi · Demografik · Psikografik · Davranışsal (5 alt değişken) + 5 kriter',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">12 · STP · BÖLÜM 7 (s. 200–208)</div>
            <h2 class="slide-title">Pazar Bölümleme Değişkenleri</h2>
            <p class="slide-subtitle">Heterojen pazarı homojen gruplara ayırma süreci (<strong>pazar bölümleme</strong>): 4 ana değişken ve <strong>5 davranışsal alt boyut</strong> tek tek incelendi.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">4 Ana Değişken · 5 Davranışsal Alt Boyut</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-3 anim d2">
            <div class="card p-12">
              <div class="card-kicker">1 · COĞRAFİ BÖLÜMLEME</div>
              <ul class="clean-list mt-4">
                <li><strong>Bölge &amp; Ülke:</strong> ABD ana pazar + Avrupa, Latin Amerika (mate) ve Türkiye büyükşehirleri (İstanbul, Ankara, İzmir).</li>
                <li><strong>İklim &amp; Yoğunluk:</strong> Sıcak kıyı bölgeleri (buzlu Quencher) vs dağ/kamp rotaları (Classic termos).</li>
              </ul>
            </div>

            <div class="card p-12">
              <div class="card-kicker">2 · DEMOGRAFİK BÖLÜMLEME</div>
              <ul class="clean-list mt-4">
                <li><strong>Yaş &amp; Cinsiyet:</strong> 18–35 kadın/genç (Quencher), 25–55+ erkek &amp; outdoor (Classic/Master), çocuklu aileler (piknik/soğutucu).</li>
                <li><strong>Gelir &amp; Eğitim:</strong> Orta-üst / üst gelir, üniversite öğrencisi ve beyaz yaka profesyoneller.</li>
              </ul>
            </div>

            <div class="card p-12">
              <div class="card-kicker">3 · PSİKOGRAFİK BÖLÜMLEME</div>
              <ul class="clean-list mt-4">
                <li><strong>Sosyal Sınıf:</strong> Orta-üst ve üst sosyal sınıf.</li>
                <li><strong>Yaşam Tarzı &amp; Kişilik:</strong> Wellness/pilates estetiği arayanlar, sürdürülebilir sıfır-plastik bilinci taşıyanlar ve doğa/macera tutkunları.</li>
              </ul>
            </div>
          </div>

          <!-- Highlighted 5 Behavioral Sub-variables -->
          <div class="card card-pine flex-1 anim d3">
            <div class="card-kicker">4 · DAVRANIŞSAL BÖLÜMLEME · 5 ALT DEĞİŞKEN</div>
            <div class="grid-5 mt-4" style="gap:8px;">
              <div style="background:rgba(255,255,255,0.08); padding:10px; border-radius:10px;">
                <strong style="color:#f3c485; font-size:12px;">① Vesile / Durum</strong>
                <p style="font-size:11.3px; margin-top:3px;">Ofis masası, sabah kahvesi, pilates/spor, uzun araç yolculuğu, hafta sonu kampı, Anneler/Babalar Günü hediyesi.</p>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:10px; border-radius:10px;">
                <strong style="color:#f3c485; font-size:12px;">② Aranan Fayda</strong>
                <p style="font-size:11.3px; margin-top:3px;">48 saat buz/sıcak tutma, çantada sızdırmazlık (ProTour), hafiflik (AeroLight), ömür boyu dayanıklılık, prestij.</p>
              </div>
              <div style="background:rgba(224,154,74,0.22); border:1px solid rgba(243,196,133,0.45); padding:10px; border-radius:10px;">
                <strong style="color:#ffe2b8; font-size:12px;">③ Kullanıcı Durumu ★</strong>
                <p style="font-size:11.3px; margin-top:3px;"><em>Hiç kullanmayan</em> (pet şişe), <em>eski</em> (eski Classic sahibi), <em>potansiyel</em> (Owala/YETI kullanan), <em>ilk kez</em> ve <em>düzenli</em> kullanıcı.</p>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:10px; border-radius:10px;">
                <strong style="color:#f3c485; font-size:12px;">④ Kullanım Oranı</strong>
                <p style="font-size:11.3px; margin-top:3px;"><em>Az:</em> yalnızca tatil/kampta kullanan.<br/><em>Orta:</em> spor günleri.<br/><em>Yoğun:</em> günde 2–3L su içen (40/64 oz).</p>
              </div>
              <div style="background:rgba(255,255,255,0.08); padding:10px; border-radius:10px;">
                <strong style="color:#f3c485; font-size:12px;">⑤ Sadakat Durumu</strong>
                <p style="font-size:11.3px; margin-top:3px;"><em>Güçlü sadıklar</em> (Stanley Club / koleksiyoner), <em>değişken sadıklar</em> (renk/Owala geçişkenleri), <em>sadık olmayanlar</em>.</p>
              </div>
            </div>
          </div>

          <div class="card card-stone p-12 anim d4" style="flex-direction:row; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
            <span class="card-kicker" style="margin:0;">ETKİLİ BÖLÜMÜN 5 KRİTERİ (s. 208):</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <span class="badge badge-pine">1. Ölçülebilir</span>
              <span class="badge badge-pine">2. Ulaşılabilir</span>
              <span class="badge badge-pine">3. Yeterli Büyüklükte</span>
              <span class="badge badge-pine">4. Farklılaştırılabilir</span>
              <span class="badge badge-pine">5. Uygulanabilir</span>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 7, s. 200–208 · Vesile, Fayda, Kullanıcı Durumu, Kullanım Oranı ve Sadakat Durumu ayrı ayrı değerlendirildi.</span>
          <span>Bölüm 12 · Pazar Bölümleme</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 30 · HEDEFLEME STRATEJİSİ
       ====================================================================== */
    {
      chapterCode: '12',
      chapter: 'Hedefleme',
      title: 'Hedefleme Stratejisi: Farklılaştırılmış Pazarlama',
      summary: 'Genişten dara 4 düzey · Seçim + diğer 3 stratejinin elenmesi · 4 hedef segment',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">12 · STP · HEDEF PAZAR SEÇİMİ · BÖLÜM 7</div>
            <h2 class="slide-title">Hedefleme Stratejisi: Farklılaştırılmış (+ Mikro Uzantı)</h2>
            <p class="slide-subtitle">Stanley her segmente ayrı seri ve mesaj sunar. Kitap kuralı gereği <strong>diğer stratejilere neden girmediği</strong> de açıkça elendi.</p>
          </div>
          <div class="head-badges"><span class="badge badge-pine">← Geniş Hedef · Dar Hedef →</span></div>
        </div>

        <div class="slide-body">
          <div class="grid-4 anim d2">
            <div class="card card-stone p-12">
              <div class="card-kicker">1 · DEĞİL ✕</div>
              <div class="fw-700" style="font-size:13.5px;">Farklılaştırılmamış (Kitlesel)</div>
              <p style="font-size:11.5px;">Tüm pazara tek ürün ve tek mesaj sunmaz; 14 oz’dan 64 oz’a, kamptan ofise farklı seriler üretir.</p>
            </div>
            <div class="card card-pine p-12" style="border:2px solid var(--copper-400);">
              <div class="card-kicker">2 · ANA STRATEJİ ✓</div>
              <div class="fw-700" style="font-size:13.5px; color:#fff;">Farklılaştırılmış (Bölümlenmiş)</div>
              <p style="font-size:11.5px;">Her bölüme özel ürün, renk ve iletişim sunar. <strong>Avantaj:</strong> Yüksek satış. <strong>Risk:</strong> Yüksek stok/pazarlama maliyeti.</p>
            </div>
            <div class="card card-stone p-12">
              <div class="card-kicker">3 · GEÇMİŞTE ÖYLEYDİ ✕</div>
              <div class="fw-700" style="font-size:13.5px;">Yoğunlaştırılmış (Niş)</div>
              <p style="font-size:11.5px;">2019 öncesi sadece outdoor nişindeydi; tek nişe sıkışma riskini (trend/enflasyonda daralma) aşmak için çıktı.</p>
            </div>
            <div class="card card-copper p-12">
              <div class="card-kicker">4 · KISMİ UZANTI ⚡</div>
              <div class="fw-700" style="font-size:13.5px;">Mikro Pazarlama</div>
              <p style="font-size:11.5px;"><strong>Stanley Create</strong> ile kişiye/kuruma özel lazer isim ve logo baskısı bireysel mikro uzantı; Arjantin mate serisi yerel uyarlama örneğidir.</p>
            </div>
          </div>

          <div class="grid-4 flex-1 anim d3">
            <div class="card interactive">
              <div class="seg-prod-stage">
                <img src="assets/products/quencher-h20.png" alt="Stanley Quencher H2.0" />
                <img src="assets/products/quencher-protour.png" alt="Stanley Quencher ProTour" />
              </div>
              <div class="card-kicker">SEGMENT 01</div>
              <div class="card-title">Kentli Wellness &amp; Yaşam Tarzı</div>
              <p><strong>Ürün:</strong> Quencher H2.0 &amp; ProTour Flip Straw</p>
              <p><strong>Mesaj:</strong> <em>“Gün boyu buz gibi stil, artık çantada da tam sızdırmaz.”</em></p>
            </div>
            <div class="card interactive">
              <div class="seg-prod-stage">
                <img src="assets/products/classic-legendary.png" alt="Stanley Classic Legendary" />
                <img src="assets/products/cooler.png" alt="Stanley Outdoor Cooler" />
              </div>
              <div class="card-kicker">SEGMENT 02</div>
              <div class="card-title">Outdoor, Kamp &amp; Saha Çalışanları</div>
              <p><strong>Ürün:</strong> Classic Legendary, Master Series, Adventure Cooler</p>
              <p><strong>Mesaj:</strong> <em>“1913’ten beri en zorlu koşullarda ömür boyu dayanıklı.”</em></p>
            </div>
            <div class="card interactive">
              <div class="seg-prod-stage">
                <img src="assets/products/iceflow.png" alt="Stanley IceFlow Flip Straw" />
                <img src="assets/products/aerolight.png" alt="Stanley AeroLight Transit" />
              </div>
              <div class="card-kicker">SEGMENT 03</div>
              <div class="card-title">Sporcular &amp; Aktif Şehirli</div>
              <p><strong>Ürün:</strong> IceFlow, AeroLight &amp; Lionel Messi Koleksiyonu</p>
              <p><strong>Mesaj:</strong> <em>“Tüy kadar hafif, antrenmanda yüksek performans.”</em></p>
            </div>
            <div class="card interactive">
              <div class="seg-prod-stage">
                <img src="assets/products/aerolight.png" alt="Stanley Kurumsal AeroLight" />
                <img src="assets/products/flask-barware.png" alt="Stanley Classic Flask Hediye" />
              </div>
              <div class="card-kicker">SEGMENT 04</div>
              <div class="card-title">Kurumsal B2B &amp; Hediye</div>
              <p><strong>Ürün:</strong> Stanley Create özel logolu toplu kurumsal setler</p>
              <p><strong>Mesaj:</strong> <em>“Markanızı ömür boyu masalarda yaşatan prestijli hediye.”</em></p>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 7, s. 209–214 · Seçilen stratejinin avantajı, maliyet riski ve elenen diğer 3 düzey açıkça gösterildi.</span>
          <span>Bölüm 12 · Hedefleme</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 31 · ALGIYI ETKİLEYENLER & İNTERAKTİF ALGI HARİTASI (s. 218)
       ====================================================================== */
    {
      chapterCode: '12',
      chapter: 'Algı Haritası',
      title: 'Algıyı Etkileyen Unsurlar ve İnteraktif Algı Haritası',
      summary: 's. 218 algıyı etkileyen 6 unsur + 9 markalı tıklanabilir konumlandırma haritası',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">12 · STP · ALGI HARİTASI · KİTAP s. 218</div>
            <h2 class="slide-title">Algıyı Etkileyen Unsurlar ve Algı Haritası</h2>
            <p class="slide-subtitle">Ürünün konumu, tüketicinin ürünü rakiplerine göre zihninde nasıl tanımladığıdır. Haritadaki marka noktalarına tıklayın.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Algı Unsurları &amp; Konumlandırma Haritası</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="split-40-60 flex-1">
            <!-- Left: What shapes perception (s. 218) -->
            <div style="display:flex; flex-direction:column; gap:10px;" class="anim d2">
              <div class="card flex-1">
                <div class="card-kicker">ALGIYI NELER ETKİLER? (KİTAP s. 218 · 6 UNSUR)</div>
                <ul class="clean-list mt-4">
                  <li><strong>1. Marka İmajı &amp; Miras:</strong> 1913 kuruluş yılı, kanatlı ayı logosu ve <em>Built for Life®</em> ömür boyu garanti vaadi.</li>
                  <li><strong>2. Fiyat Sinyali:</strong> 1.800–3.500 TL bandı yüksek kalite ve statü beklentisi oluşturur.</li>
                  <li><strong>3. Ürün Tasarımı &amp; Ambalaj:</strong> İkonik büyük kulp, Hammertone yeşil doku ve sınırlı pastel renkler.</li>
                  <li><strong>4. Mağaza / Kanal Deneyimi:</strong> Target, Beymen, Boyner ve Kutupayısı rafları (vs sahte pazaryerinin algı aşındırması).</li>
                  <li><strong>5. Reklam &amp; Ünlü Yüzler:</strong> Messi, Olivia Rodrigo, Starbucks ve Barbie iş birlikleri.</li>
                  <li><strong>6. Kullanıcı Yorumları &amp; Viral Kanıt:</strong> Yanan araba videosu (+ güven) vs XRF kurşun testi (− endişe).</li>
                </ul>
              </div>

              <div class="card card-pine p-12" data-inspect-output="pmap">
                <div class="tab-panel active" data-inspect-pane="stanley-q">
                  <div class="pmap-prod-row">
                    <div class="pmap-thumb"><img src="assets/products/quencher-protour.png" alt="Stanley Quencher ProTour" /></div>
                    <div>
                      <div class="card-kicker">SEÇİLİ MARKA · STANLEY QUENCHER / PROTOUR</div>
                      <p style="margin-top:3px;"><strong>Sağ Üst (Premium · Yüksek Prestij &amp; Dayanıklılık):</strong> Yaşam tarzı ikonu + 1913 mühendisliği. En büyük tehdit: sol-üstten yaklaşan <em>Owala</em>.</p>
                    </div>
                  </div>
                </div>
                <div class="tab-panel" data-inspect-pane="stanley-c">
                  <div class="pmap-prod-row">
                    <div class="pmap-thumb"><img src="assets/products/classic-legendary.png" alt="Stanley Classic Legendary" /></div>
                    <div>
                      <div class="card-kicker">SEÇİLİ MARKA · STANLEY CLASSIC LEGENDARY</div>
                      <p style="margin-top:3px;"><strong>Üst-Orta Sağ:</strong> Saf dayanıklılık ve 113 yıllık outdoor otoritesi; YETI’ye göre daha erişilebilir fiyatlı miras lideri.</p>
                    </div>
                  </div>
                </div>
                <div class="tab-panel" data-inspect-pane="yeti">
                  <div class="card-kicker">RAKİP · YETI</div>
                  <p style="margin-top:3px;"><strong>En Sağ Üst:</strong> Ekstrem dayanıklılık ve en yüksek fiyat (“Built for the Wild”); yaşam tarzı/renk modasında Stanley’nin gerisinde.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="owala">
                  <div class="card-kicker">RAKİP · OWALA (EN HIZLI YÜKSELEN TEHDİT)</div>
                  <p style="margin-top:3px;"><strong>Orta-Yüksek Değer · Daha Erişilebilir Fiyat:</strong> Patentli sızdırmaz FreeSip kapağı ve “tamamen kurşunsuz” mesajıyla Z kuşağını çekiyor.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="hydro">
                  <div class="card-kicker">RAKİP · HYDRO FLASK</div>
                  <p style="margin-top:3px;"><strong>Sağ Üst (Stanley’nin yakın komşusu):</strong> 2012’den beri kurşunsuz, çevreci ve renkli spor/kampüs markası.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="thermos">
                  <div class="card-kicker">RAKİP · THERMOS &amp; CONTIGO</div>
                  <p style="margin-top:3px;"><strong>Sol Üst / Orta:</strong> Güvenilir, işlevsel, makul fiyatlı aile/ofis termosları; statü/moda algısı düşük.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="quechua">
                  <div class="card-kicker">RAKİP · DECATHLON QUECHUA</div>
                  <p style="margin-top:3px;"><strong>Sol Orta (Ekonomik · İşlevsel):</strong> Fiyat/performans odaklı giriş seviyesi kamp/spor matarası.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="fake">
                  <div class="card-kicker">TEHDİT · İSİMSİZ / SAHTE TERMOSLAR</div>
                  <p style="margin-top:3px;"><strong>Sol Alt:</strong> Çok ucuz, zayıf yalıtımlı, koku/sağlık riski taşıyan garantisiz ürünler; orijinal Stanley algısına zarar verir.</p>
                </div>
              </div>
            </div>

            <!-- Right: Interactive SVG Perceptual Map -->
            <div class="svg-stage anim d3">
              <svg viewBox="0 0 560 410" aria-label="Stanley ve Rakipleri Algı Haritası">
                <!-- Background Quadrants -->
                <rect x="48" y="34" width="232" height="168" fill="#f2f7f4" />
                <rect x="280" y="34" width="232" height="168" fill="#fef6e6" />
                <rect x="48" y="202" width="232" height="168" fill="#f7f5ef" />
                <rect x="280" y="202" width="232" height="168" fill="#fceeed" />

                <!-- Axes -->
                <line x1="280" y1="26" x2="280" y2="380" stroke="#141f19" stroke-width="2" />
                <line x1="36" y1="202" x2="526" y2="202" stroke="#141f19" stroke-width="2" />
                <!-- Arrows -->
                <polygon points="280,18 274,30 286,30" fill="#141f19" />
                <polygon points="280,388 274,376 286,376" fill="#141f19" />
                <polygon points="534,202 522,196 522,208" fill="#141f19" />
                <polygon points="28,202 40,196 40,208" fill="#141f19" />

                <!-- Axis Titles -->
                <text x="280" y="13" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="12" font-weight="800" fill="#1b3b2b">YÜKSEK PERFORMANS · DAYANIKLILIK &amp; PRESTİJ</text>
                <text x="280" y="403" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="700" fill="#5a6c62">TEMEL İŞLEV · DÜŞÜK PRESTİJ</text>
                <text x="52" y="192" text-anchor="start" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700" fill="#5a6c62">UYGUN FİYAT</text>
                <text x="510" y="192" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700" fill="#a8611a">PREMİUM FİYAT</text>

                <!-- Brand Nodes -->
                <g class="map-node active" data-inspect-group="pmap" data-inspect-key="stanley-q" transform="translate(415, 80)">
                  <circle class="ring" r="34" fill="none" stroke="#c77b2c" stroke-width="3" />
                  <circle r="28" fill="#1b3b2b" />
                  <text y="-2" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">STANLEY</text>
                  <text y="11" text-anchor="middle" font-size="9" fill="#f3c485">Quencher</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="stanley-c" transform="translate(362, 118)">
                  <circle class="ring" r="24" fill="none" stroke="#1b3b2b" stroke-width="2" opacity="0.35" />
                  <circle r="20" fill="#25503b" />
                  <text y="-1" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Stanley</text>
                  <text y="9" text-anchor="middle" font-size="8" fill="#d7eee0">Classic</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="yeti" transform="translate(474, 72)">
                  <circle class="ring" r="25" fill="none" stroke="#2a4d69" stroke-width="2" opacity="0.35" />
                  <circle r="21" fill="#2a4d69" />
                  <text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">YETI</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="hydro" transform="translate(418, 146)">
                  <circle class="ring" r="23" fill="none" stroke="#31694d" stroke-width="2" opacity="0.35" />
                  <circle r="19" fill="#478063" />
                  <text y="-1" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Hydro</text>
                  <text y="9" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Flask</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="owala" transform="translate(306, 98)">
                  <circle class="ring" r="24" fill="none" stroke="#c4564d" stroke-width="2" opacity="0.4" />
                  <circle r="20" fill="#c4564d" />
                  <text y="4" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">Owala</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="thermos" transform="translate(216, 154)">
                  <circle class="ring" r="24" fill="none" stroke="#5a6c62" stroke-width="2" opacity="0.35" />
                  <circle r="20" fill="#5a6c62" />
                  <text y="-1" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Thermos</text>
                  <text y="9" text-anchor="middle" font-size="7.5" fill="#e6efe9">/ Contigo</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="quechua" transform="translate(142, 232)">
                  <circle class="ring" r="30" fill="none" stroke="#6e7d74" stroke-width="2" opacity="0.35" />
                  <circle r="25" fill="#6e7d74" />
                  <text y="-2" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">Decathlon</text>
                  <text y="9" text-anchor="middle" font-size="7.5" fill="#eef3f0">Quechua</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="fake" transform="translate(114, 326)">
                  <circle class="ring" r="29" fill="none" stroke="#a93f37" stroke-width="2" opacity="0.35" />
                  <circle r="24" fill="#b86b65" />
                  <text y="-2" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">İsimsiz /</text>
                  <text y="9" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Sahte</text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 7, s. 218 · Algıyı etkileyen 6 unsur ve 2 eksenli konumlandırma haritası</span>
          <span>Bölüm 12 · Algı Haritası</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 32 · KONUMLANDIRMA STRATEJİSİ & s. 218 TEK ANA FARKLILAŞTIRMA ARACI
       ====================================================================== */
    {
      chapterCode: '12',
      chapter: 'Konumlandırma',
      title: 'Konumlandırma Stratejisi ve Tek Ana Farklılaştırma Aracı',
      summary: 'Konumlandırma ifadesi · 3 düzey · Değer önerisi koşulları · s. 218 ana araç: ÜRÜN',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">12 · KONUMLANDIRMA · KİTAP s. 218–222</div>
            <h2 class="slide-title">Konumlandırma, Değer Önerisi &amp; Farklılaştırma Aracı</h2>
            <p class="slide-subtitle">Farklılaştırma stratejisi (s. 218): 5 araç arasından odaklanmış <strong>tek bir ana farklılaştırma aracı</strong> seçilir; diğer araçlar destekleyici rol üstlenir.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-copper">Ana Farklılaştırma Aracı: ÜRÜN (s. 218)</span>
          </div>
        </div>

        <div class="slide-body">
          <!-- Positioning Statement -->
          <div class="verdict-bar anim d2">
            <div class="verdict-icon">◎</div>
            <p><strong>KONUMLANDIRMA İFADESİ (KİTAP KALIBI):</strong> <em>“Hem şehir temposunda hem doğada tarzından ve performansından ödün vermeyen bilinçli tüketiciler için <strong>Stanley</strong>, 1913’ten gelen çift duvarlı vakum çelik mühendisliği ve ömür boyu garantisi sayesinde <strong>en dayanıklı yaşam tarzı termos markasıdır</strong>.”</em></p>
          </div>

          <div class="grid-2 anim d3">
            <!-- 3 Positioning Levels -->
            <div class="card">
              <div class="card-kicker">MARKA KONUMLANDIRMANIN 3 DÜZEYİ</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Ürün Özellikleri (En Kolay Taklit Edilen):</strong> 18/8 çelik, 40 oz hacim, daraltılmış taban, flip-straw kapak.</li>
                <li><strong>2. Arzulanan Faydalar (Orta Düzey):</strong> 48 saat buzlu su, sızdırmaz taşıma, tek kullanımlık plastikten kurtulma.</li>
                <li><strong>3. Güçlü İnançlar ve Değerler (En Güçlü · Taklidi En Zor ★):</strong> <em>“Ömür boyu süren gerçek kalite, at-kullan kültürüne karşı bilinçli bir yaşam duruşu.”</em></li>
              </ul>
            </div>

            <!-- Value Proposition + When "More for More" Fails -->
            <div class="card card-copper">
              <div class="card-kicker">5 DEĞER ÖNERİSİ &amp; RİSK KOŞULLARI</div>
              <div class="fw-700" style="font-size:14.5px; color:var(--pine-900);">Stanley = “Daha Fazlasına Daha Fazla” (More for More)</div>
              <p><strong>Neden uygun?</strong> 113 yıllık prestij, üstün yalıtım, ömür boyu garanti ve ikonik tasarım karşılığında premium fiyat.</p>
              <p class="mt-4"><strong>⚠ Ne zaman uygulanamaz / riskli olur?</strong> (1) Türkiye enflasyonunda fiyat hassasiyeti arttığında, (2) Kurumsal B2B ihalelerde alıcı yalnızca en düşük birim fiyata baktığında, (3) <strong>Owala</strong> gibi rakipler <em>“Daha fazlasına aynı/daha az”</em> (sızdırmaz &amp; daha ucuz) saldırısı yaptığında ve sahte ürünler farkı bulanıklaştırdığında.</p>
            </div>
          </div>

          <!-- s. 218 Single Primary Differentiation Tool Selector -->
          <div class="card flex-1 anim d4">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
              <span class="card-kicker" style="margin:0;">FİRMA NEYİ FARKLILAŞTIRABİLİR? (KİTAP s. 218 · 5 ARAÇ — BİRİNİ SEÇ!)</span>
              <span class="badge badge-pine">Ana Araç: ÜRÜN · Diğerleri Destekleyici</span>
            </div>
            <div class="grid-5 mt-4" style="gap:8px;">
              <div class="card card-pine p-12" style="border:2px solid var(--copper-400);">
                <div class="card-kicker">ANA ARAÇ ★</div>
                <div class="fw-700" style="font-size:14px; color:#fff;">1. ÜRÜN</div>
                <p style="font-size:11.3px;">1913 çift duvarlı vakum çelik teknolojisi, %90 geri dönüştürülmüş malzeme, ikonik kulp &amp; ProTour sızdırmaz kapak.</p>
              </div>
              <div class="card card-stone p-12">
                <div class="card-kicker">DESTEKLEYİCİ</div>
                <div class="fw-700" style="font-size:13.5px;">2. Hizmet</div>
                <p style="font-size:11.3px;">Built for Life® ömür boyu garanti, ücretsiz kapak değişimi ve Kutupayısı QR destek.</p>
              </div>
              <div class="card card-stone p-12">
                <div class="card-kicker">DESTEKLEYİCİ</div>
                <div class="fw-700" style="font-size:13.5px;">3. İmaj</div>
                <p style="font-size:11.3px;">113 yıllık miras, kanatlı ayı sembolü, Messi &amp; Starbucks iş birlikleri.</p>
              </div>
              <div class="card card-stone p-12">
                <div class="card-kicker">DESTEKLEYİCİ</div>
                <div class="fw-700" style="font-size:13.5px;">4. Kanal</div>
                <p style="font-size:11.3px;">Target, Beymen, Boyner, REI ve stanley1913.com seçkin dağıtım kapsamı.</p>
              </div>
              <div class="card card-stone p-12">
                <div class="card-kicker">SINIRLI ROL</div>
                <div class="fw-700" style="font-size:13.5px;">5. Personel</div>
                <p style="font-size:11.3px;">Fiziksel kendi mağazası sınırlı olduğundan ağırlıkla yetkili satıcı eğitimleriyle desteklenir.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 7, s. 218–222 · Odaklanmış ana farklılaştırma aracı ÜRÜN; Hizmet ve İmaj destekleyici konumdadır.</span>
          <span>Bölüm 12 · Konumlandırma</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 33 · SONUÇ · STRATEJİK ÖNCELİKLİ AKSİYONLAR (KPI & ROMI)
       ====================================================================== */
    {
      chapterCode: '12',
      chapter: 'Öncelikli Aksiyonlar',
      title: 'Stanley İçin Öncelikli Stratejik Aksiyonlar',
      summary: '[Bulgu → Somut Aksiyon → Ders Kavramı → Ölçülebilir KPI & ROMI]',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">SONUÇ · STRATEJİK ÖNERİLER · KPI &amp; ROMI</div>
            <h2 class="slide-title">Stanley İçin 4 Öncelikli Aksiyon Planı</h2>
            <p class="slide-subtitle">Havada kalan genel öneriler yerine her aksiyon <strong>[Analiz Bulgusu → Somut Hamle → Kavram → Ölçülebilir Gösterge]</strong> zincirine bağlandı.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">ROMI = Net Pazarlama Getirisi / Yatırım</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-2 flex-1 anim d2">
            <div class="card interactive" style="border-left:5px solid var(--rose-500);">
              <div class="card-kicker" style="color:var(--rose-600);">AKSİYON 01 · GÜVEN &amp; SAHTE ÜRÜN KALKANI</div>
              <div class="card-title">Kurşunsuz Sertifika + Dinamik NFC/QR Doğrulama</div>
              <p><strong>Bulgu:</strong> 2024 kurşun tartışması ve Türkiye pazaryerlerindeki sahte Stanley ilanları algılanan riski yükseltiyor.</p>
              <p><strong>Aksiyon:</strong> Tüm yeni üretimde bağımsız laboratuvar <em>kurşunsuz vakum</em> belgesi + kutu/taban anlık QR orijinallik doğrulama (Kutupayısı entegre).</p>
              <div class="mt-4"><span class="badge badge-pine">Kavram: Proaktif Yanıt &amp; Algı</span> <span class="badge badge-copper">KPI: QR aktivasyon oranı, güven skoru</span></div>
            </div>

            <div class="card interactive" style="border-left:5px solid var(--pine-700);">
              <div class="card-kicker">AKSİYON 02 · SIZDIRMAZLIK &amp; OWALA KARŞI HAMLESİ</div>
              <div class="card-title">ProTour Yaygınlaştırma &amp; Eski Kapak Dönüşüm Kiti</div>
              <p><strong>Bulgu:</strong> Klasik Quencher H2.0 sızdırma şikâyeti Owala FreeSip’e müşteri kaybettiriyor.</p>
              <p><strong>Aksiyon:</strong> Mağazalarda “ters çevir test et” deneyim standı + mevcut H2.0 sahiplerine uyumlu sızdırmaz yedek kapak modülü sunmak.</p>
              <div class="mt-4"><span class="badge badge-pine">Kavram: Ürün Geliştirme &amp; Pazara Nüfuz</span> <span class="badge badge-copper">KPI: Tekrar alım, NPS, ROMI</span></div>
            </div>

            <div class="card interactive" style="border-left:5px solid var(--copper-500);">
              <div class="card-kicker">AKSİYON 03 · SÖYLEM–GERÇEK UYUMU (SÜRDÜRÜLEBİLİRLİK)</div>
              <div class="card-title">Aşırı Renk Drop’u Yerine Modüler Aksesuar &amp; Take Back</div>
              <p><strong>Bulgu:</strong> Sınırlı renk FOMO’su “ömür boyu tek termos” misyonuyla çelişiyor.</p>
              <p><strong>Aksiyon:</strong> Yeni termos almak yerine değiştirilebilir silikon taban/askı/kapak koleksiyonu + Türkiye’de <em>eski termosu getir, %20 indirimle yenile</em> (Take Back) döngüsü.</p>
              <div class="mt-4"><span class="badge badge-pine">Kavram: Sürdürülebilir Pazarlama &amp; CLV</span> <span class="badge badge-copper">KPI: Geri dönüşüm adedi, cüzdan payı</span></div>
            </div>

            <div class="card interactive" style="border-left:5px solid var(--slate-700);">
              <div class="card-kicker" style="color:var(--slate-700);">AKSİYON 04 · TÜRKİYE FİYAT ERİŞİMİ &amp; B2B BÜYÜMESİ</div>
              <div class="card-title">14–20 oz Giriş Fiyat Testi + Özel B2B Kurumsal Ekibi</div>
              <p><strong>Bulgu:</strong> Enflasyon bireysel talebi daraltırken kurumsal B2B hediye pazarı yüksek hacimli büyüme fırsatı sunuyor.</p>
              <p><strong>Aksiyon:</strong> A/B fiyat deneyiyle 14–20 oz giriş serisi konumlandırma + kurumsal şirketlere <em>Sistem Satın Alma</em> (lazer baskı + kutu + teslimat) sunan ayrı B2B satış ekibi.</p>
              <div class="mt-4"><span class="badge badge-pine">Kavram: Nedensel Araştırma &amp; B2B</span> <span class="badge badge-copper">KPI: B2B ciro payı, dönüşüm, ROMI</span></div>
            </div>
          </div>

          <div class="card card-stone p-12 anim d3">
            <p style="font-size:11.8px;"><strong>Akademik Dürüstlük Notu:</strong> PMI Worldwide şirket içi finansal verileri kamuya açık olmadığından kesin yüzdesel KPI/ROMI hedefi uydurulmamış; her aksiyon için ölçüm metriği tanımlanmıştır.</p>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 2 &amp; 7 · Her aksiyon analiz bulgusuna, pazarlama kavramına ve ölçülebilir KPI’a bağlandı.</span>
          <span>Sonuç · Öncelikli Aksiyonlar</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 34 · KAYNAKÇA & TEŞEKKÜRLER
       ====================================================================== */
    {
      chapterCode: '12',
      chapter: 'Kaynakça & Kapanış',
      title: 'Kaynakça ve Teşekkürler',
      summary: 'Akademik kaynaklar, resmi şirket/CPSC verileri ve soru-cevap kapanışı',
      theme: 'dark',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">KAYNAKÇA &amp; KAPANIŞ</div>
            <h2 class="slide-title" style="color:#fff;">Kaynaklar ve Teşekkürler</h2>
            <p class="slide-subtitle">Tüm teorik çerçeveler Kotler &amp; Armstrong (16. baskı) ile pazarlama planlaması literatürüne; tüm Stanley olguları doğrulanmış kamuya açık kaynaklara dayanmaktadır.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-glass">STANLEY 1913 · Pazarlama Analizi</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="split-60-40 flex-1">
            <div class="card card-glass anim d2" style="justify-content:space-between;">
              <div>
                <div class="card-kicker">AKADEMİK &amp; SEKTÖREL KAYNAKÇA</div>
                <ul class="clean-list mt-4" style="gap:7px;">
                  <li><strong>Kotler, P. &amp; Armstrong, G.</strong> <em>Pazarlama İlkeleri (Principles of Marketing)</em>, 16. baskı, Bölüm 1–7, s. 2–229.</li>
                  <li><strong>Pazarlama Planlamasının İlkeleri:</strong> Bölüm 2, <em>Yoğun, Bütünleştirici ve Çeşitlendirici Büyüme Stratejileri</em> (baa, bab, bac, bb, bc), s. 85–89.</li>
                  <li><strong>Stanley 1913 (PMI Worldwide) Resmi Yayınlar:</strong> Mission, <em>Built for Life®</em>, %90 Recycled Stainless Steel &amp; Take Back Program (stanley1913.com).</li>
                  <li><strong>ABD Tüketici Ürün Güvenliği Komisyonu (CPSC, Aralık 2024):</strong> 2,6 Milyon Switchback &amp; Trigger Action Kapak Geri Çağırma Bülteni.</li>
                  <li><strong>Fast Company, Fortune, Forbes &amp; Modern Retail (2024–2026):</strong> Stanley ciro büyümesi ($73M→$800M+), Terence Reilly → Matt Navarro liderlik geçişi, kurşun lehim davaları ve Owala/YETI rekabeti.</li>
                  <li><strong>PR Newswire (Kasım 2024):</strong> Lionel Messi × Stanley 1913 iş birliği ve Quencher ProTour Flip Straw lansmanı.</li>
                  <li><strong>Rakip Resmi Beyanları:</strong> YETI (SEC Filings), Hydro Flask &amp; Thermos resmi misyon belgeleri.</li>
                  <li><strong>Türkiye Pazarı:</strong> Kutupayısı resmi distribütör garanti/QR sistemi (kutupayisi.com), Boyner, Beymen &amp; Şikayetvar kayıtları.</li>
                </ul>
              </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:12px;" class="anim d3">
              <div class="media-card flex-1" style="min-height:180px;">
                <img src="assets/outdoor-stanley.jpg" alt="Stanley 1913 Built for Life kapanış" />
                <div class="media-label">
                  <strong>STANLEY 1913 · BUILT FOR LIFE®</strong><br/>
                  Dinlediğiniz için teşekkürler — sorularınızı bekliyorum!
                </div>
              </div>
              <div class="card card-glass" style="padding:14px 16px;">
                <div class="card-kicker">SUNUM BİLGİSİ</div>
                <div class="card-title" style="color:#fff; margin-top:2px;">STANLEY 1913 · Pazarlama Analizi</div>
                <p style="margin-top:3px;">${M.course || 'MBA · Pazarlama İlkeleri'} · ${M.date || 'Aralık 2026'}</p>
                <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
                  <button class="badge badge-copper" data-jump="1">↺ Başa Dön</button>
                  <button class="badge badge-glass" onclick="document.getElementById('gridToggleBtn').click()">▤ Tüm Slaytlar (G)</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ];
})();
