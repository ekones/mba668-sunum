/* ============================================================================
   STANLEY 1913 · Interactive Slides Part 2 (Slides 17–34)
   ============================================================================ */

(function () {
  const M = window.DECK_META || {};

  window.SLIDES_PART2 = [
    /* ======================================================================
       SLIDE 17 · PAZARLAMA BİLGİ SİSTEMİ (PBS / MIS)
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
              <p style="font-size:11.2px;">IceFlow için ne bilmeli? (Pipet/vakum şikâyeti, kış mevsimselliği, Owala fiyat makası, sahte etkisi)</p>
            </div>
            <div class="step-card">
              <span class="step-num">2</span>
              <div class="fw-700" style="font-size:12.5px;">İçsel Veriler</div>
              <p style="font-size:11.2px;"><code>tr.stanley1913.com</code> D2C satışları, teknik servis ve garanti/kapak değişim talepleri.</p>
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
                <li><strong>Satış &amp; Stok:</strong> IceFlow renk ve hacim devir hızı (<strong>0,89 L / 30 oz</strong> vs 0,65 L; yaz–kış mevsimselliği).</li>
                <li><strong>Garanti &amp; Servis:</strong> <code>tr.stanley1913.com</code> teknik servis başvuruları (fatura bazlı), yedek pipet/conta talepleri ve iade nedenleri.</li>
                <li><strong>Sadakat:</strong> <em>Stanley Club (ABD/küresel D2C)</em> tekrar alım sıklığı; <code>tr.stanley1913.com</code>’da resmî sadakat kulübü henüz yok.</li>
              </ul>
            </div>

            <div class="card">
              <div class="card-kicker">KAYNAK 2 · PAZARLAMA İSTİHBARATI</div>
              <div class="card-title">Rakip &amp; Çevre Gözlemi</div>
              <ul class="clean-list mt-4">
                <li><strong>Rakip Radarı:</strong> Birebir rakip <strong>Owala FreeSip</strong> (~2.900–3.600 TL) ve Hydro Flask fiyat/stok takibi.</li>
                <li><strong>Sosyal Dinleme:</strong> Trendyol/Boyner <em>IceFlow yorumları</em> (pipet sertliği, vakum, buz süresi) ve Şikayetvar sahte ilan uyarıları.</li>
                <li><strong>Raf Gözlemi:</strong> Boyner, Target ve pazaryeri raf/fiyat taraması.</li>
              </ul>
            </div>

            <div class="card card-copper">
              <div class="card-kicker">YÖNTEM UYARISI &amp; TR VERİ KÖR NOKTASI</div>
              <div class="card-title">İletişim Formu ≠ Anket · Pazaryeri Kör Noktası</div>
              <p><strong>1. Metodoloji:</strong> Web sitesindeki <em>“Bize Ulaşın”</em> veya garanti formu yalnızca <strong>içsel veri kanalıdır</strong>; yapılandırılmış araştırma yerine geçmez.</p>
              <p class="mt-4"><strong>2. Türkiye Kör Noktası:</strong> <code>tr.stanley1913.com</code>’da garanti fatura ile otomatik işlediği ve ürün/QR kaydı bulunmadığı için Trendyol/Boyner alıcıları D2C/CRM veritabanına girmez.</p>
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
       SLIDE 18 · PAZARLAMA ARAŞTIRMASI & TASARIM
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
            <p class="slide-subtitle"><strong>Somut Karar Problemi:</strong> <em>“Yalnızca soğuk içecek kısıtı, pipet sertliği/vakum algısı, sahte şüphesi ve Owala FreeSip rekabeti Türkiye’de <strong>IceFlow Flip Straw (0,89 L)</strong> dönüşümünü nasıl etkiliyor?”</em></p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">3 Aşamalı Araştırma Tasarımı</span>
            <span class="badge badge-copper">KVKK &amp; Örneklem Yanlılığı Dahil</span>
          </div>
        </div>

        <div class="slide-body">
          <!-- 4 Steps Ribbon -->
          <div class="grid-4 anim d2">
            <div class="card card-stone p-12"><div class="card-kicker">ADIM 1</div><div class="fw-700" style="font-size:12.5px;">Problem &amp; Hedef Tanımı</div><p style="font-size:11.3px;">Soğuk-only, pipet, fiyat ve sahte engellerini ölçmek.</p></div>
            <div class="card card-stone p-12"><div class="card-kicker">ADIM 2</div><div class="fw-700" style="font-size:12.5px;">Araştırma Planı</div><p style="font-size:11.3px;">İkincil (Circana/rapor) + Birincil veri, yöntem &amp; tabakalı örneklem.</p></div>
            <div class="card card-stone p-12"><div class="card-kicker">ADIM 3</div><div class="fw-700" style="font-size:12.5px;">Uygulama &amp; Analiz</div><p style="font-size:11.3px;">Saha veri toplama, temizleme ve istatistiksel analiz.</p></div>
            <div class="card card-stone p-12"><div class="card-kicker">ADIM 4</div><div class="fw-700" style="font-size:12.5px;">Yorumlama &amp; Rapor</div><p style="font-size:11.3px;">IceFlow 2.0, mağaza deneme ve QR aksiyon önerileri.</p></div>
          </div>

          <div class="split-55-45 flex-1 anim d3">
            <!-- 3-Stage Research Design -->
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div class="card card-pine flex-1">
                <div class="card-kicker">3 AŞAMALI ARAŞTIRMA TASARIMI (SIRAYLA BAĞLI AKIŞ)</div>
                <div style="display:flex; flex-direction:column; gap:8px; margin-top:6px;">
                  <div style="background:rgba(255,255,255,0.08); padding:9px 12px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12.5px;">1. Keşifsel Araştırma (Hipotez Üretir):</strong>
                    <p style="margin-top:2px;">IceFlow almayı düşünüp vazgeçen veya <strong>Owala FreeSip</strong>’e geçen 24 spor/ofis kullanıcısıyla derinlemesine görüşme &amp; odak grup → Ana bariyerler: sıcak içecek kısıtı, ~600 g ağırlık, pipet sertliği, sahte korkusu.</p>
                  </div>
                  <div style="background:rgba(255,255,255,0.08); padding:9px 12px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12.5px;">2. Tanımlayıcı Araştırma (Sayısal Ölçer):</strong>
                    <p style="margin-top:2px;">Büyükşehirlerde n=600 aktif tüketiciye <strong>yapılandırılmış anket</strong> → 2.900–3.499 TL fiyat eşiği, soğuk-only bariyer ağırlığı, IceFlow vs Owala tercih oranı ve marka bilinirliği ölçülür.</p>
                  </div>
                  <div style="background:rgba(255,255,255,0.08); padding:9px 12px; border-radius:10px;">
                    <strong style="color:#f3c485; font-size:12.5px;">3. Nedensel Araştırma (Neden–Sonuç Test Eder):</strong>
                    <p style="margin-top:2px;">İki benzer Boyner/spor mağazasında <strong>kontrollü A/B deneyi</strong> → “Ters Çevir &amp; Flip Pipeti Dene” standı + önerilen <code>tr.stanley1913.com</code> QR doğrulama etiketi IceFlow dönüşümünü artırıyor mu?</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- 4 Primary Data Methods + Ethics -->
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div class="card p-12">
                <div class="card-kicker">STANLEY GERÇEKTE NE ARAŞTIRIYOR? (MEVCUT BULGULAR &amp; İKİNCİL VERİ)</div>
                <ul class="clean-list mt-4" style="gap:4px;">
                  <li><strong>Gerçek marka içgörüleri:</strong> Spor/hareket kullanıcılarının Quencher sızdırma &amp; ağırlık şikâyeti → <strong>IceFlow Flip Straw</strong> ve <strong>IceFlow 2.0 AeroLight</strong>; Boyner/Şikayetvar yorumları → pipet sertliği/vakum bulgusu.</li>
                  <li><strong>İkincil veri (Circana, TÜİK, Akakçe):</strong> Hızlı ve ucuzdur; ancak Türkiye’ye özel fiyat/güven sorusunu tek başına yanıtlamaz → birincil tasarım şarttır.</li>
                </ul>
              </div>

              <div class="card p-12">
                <div class="card-kicker">4 BİRİNCİL VERİ TOPLAMA YÖNTEMİ</div>
                <div class="grid-2 mt-4" style="gap:6px;">
                  <div class="card card-stone" style="padding:7px 9px; font-size:11.2px;"><strong>Gözlem:</strong> Boyner rafında flip pipeti açma ve ağırlık testi.</div>
                  <div class="card card-stone" style="padding:7px 9px; font-size:11.2px;"><strong>Etnografi:</strong> Spor salonu, koşu bandı ve çantada IceFlow rutini.</div>
                  <div class="card card-stone" style="padding:7px 9px; font-size:11.2px;"><strong>Anket:</strong> Fiyat esnekliği, güven ve tekrar alım niyeti.</div>
                  <div class="card card-stone" style="padding:7px 9px; font-size:11.2px;"><strong>Deney (A/B):</strong> Fiyat/paket veya QR standının satışa etkisi.</div>
                </div>
              </div>

              <div class="card card-rose p-12 flex-1">
                <div class="card-kicker" style="color:var(--rose-600);">VERİ ETİĞİ (KVKK) &amp; ÖRNEKLEM YANLILIĞI</div>
                <p style="font-size:11.4px;"><strong>KVKK:</strong> <code>tr.stanley1913.com</code> D2C ve önerilen QR kayıt verileri açık rıza ve veri minimizasyonuyla işlenir. <strong>Yanlılık uyarısı:</strong> Anketi yalnızca Stanley takipçilerine yapmak seçim yanlılığı yaratır; rakip kullanıcıları ve almayanlar da katılmalıdır.</p>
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
       SLIDE 19 · TÜKETİCİ SATIN ALMA DAVRANIŞI MODELİ (s. 142)
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Tüketici Davranışı',
      title: 'Tüketici Satın Alma Davranışı Modeli (Kitap s. 142)',
      summary: 'Pazarlama & Çevresel Uyaranlar → Alıcının Kara Kutusu → Alıcı Tepkileri',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞI · BÖLÜM 5 (s. 142)</div>
            <h2 class="slide-title">Tüketici Satın Alma Davranışı Modeli</h2>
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
                  <li><strong>Ürün:</strong> <strong>IceFlow Flip Straw 0,89 L</strong> (sızdırmaz pipet, katlanır sap, 48 sa buz, pastel renkler).</li>
                  <li><strong>Fiyat:</strong> <strong>~3.100 TL</strong> + 6 taksit imkânı.</li>
                  <li><strong>Dağıtım:</strong> <code>tr.stanley1913.com</code> resmî online mağaza &amp; Boyner vitrini.</li>
                  <li><strong>Tutundurma:</strong> Fitness/pilates içerikleri, ters çevirme videoları, 1913 dayanıklılık hikâyesi.</li>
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
                <li><strong>Ürün &amp; Marka Seçimi:</strong> Owala FreeSip yerine <em>Stanley IceFlow Flip Straw 0,89 L</em> seçimi.</li>
                <li><strong>Satıcı / Kanal Seçimi:</strong> Sahte IceFlow şüphesi nedeniyle yetkili <em>tr.stanley1913.com / Boyner</em> tercihi.</li>
                <li><strong>Satın Alma Zamanı:</strong> Spor salonuna başlama, yaz başlangıcı veya taksit kampanyası.</li>
                <li><strong>Miktar:</strong> 1 adet IceFlow + yedek pipet / silikon taban koruyucu.</li>
                <li><strong>Marka İlişkisi:</strong> Fatura bazlı garanti güvencesi, spor çevresine tavsiye ve kışın sıcak termos alımı.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 142–143 · 3 sütunun tamamı Stanley satın alma senaryosuna uyarlandı.</span>
          <span>Bölüm 10 · Satın Alma Davranışı Modeli</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 20 · KÜLTÜREL VE SOSYAL FAKTÖRLER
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
                  <p>Türkiye’de köklü <strong>sıcak çay/kahve kültürü</strong> yalnızca soğuk içecek tutan <em>IceFlow’u sınırlarken</em>; kentte yükselen <strong>pilates, fitness ve günde 2L soğuk su (hidrasyon) kültürü</strong> IceFlow talebini doğrudan büyütür.</p>
                </div>
                <div class="card card-copper p-12">
                  <div class="fw-700" style="font-size:13.5px;">2. Alt Kültür <span class="badge badge-copper" style="font-size:9.5px; padding:2px 6px; margin-left:4px;">Coğrafya · Milliyet · Din · Irk</span></div>
                  <p><strong>Coğrafi Bölge:</strong> Ege ve Akdeniz’in uzun sıcak yaz iklimi <em>48 saat buzlu IceFlow</em> ihtiyacını zirveye taşır; soğuk kış iklimi sıcak termosu öne çıkarır. <strong>Milliyet:</strong> Küresel (ABD/Avrupa) gym-hydration kültürü. <em>(Yaş/meslek kişisel faktörlerde ele alınır.)</em></p>
                </div>
                <div class="card card-stone p-12">
                  <div class="fw-700" style="font-size:13.5px;">3. Sosyal Sınıf (Üst · Orta · Alt Ayrımı)</div>
                  <p>Türkiye’de <strong>~2.900–3.499 TL</strong> bandıyla IceFlow ağırlıklı olarak <strong>Orta-Üst ve Üst sosyal sınıfa</strong> hitap eder; 6 taksitle orta sınıf genç profesyoneller ve öğrencilere de ulaşır.</p>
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
                  <p>Spor salonunda, ofiste veya kampüste katlanır sapıyla elde taşınan <strong>IceFlow Flip Straw</strong>, <strong>“aktif, sağlıklı, pratik ve kaliteli yaşayan şehirli”</strong> statüsünü yansıtır.</p>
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
       SLIDE 21 · KİŞİSEL FAKTÖRLER & MÜŞTERİ PERSONASI
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Kişisel Faktörler',
      title: 'Kişisel Faktörler ve Müşteri Personası (s. 151)',
      summary: 'Yaş/Yaşam Döngüsü · Meslek · Ekonomik Durum · AIO · Kişilik + Kurgusal TR Personası',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞINI ETKİLEYEN FAKTÖRLER · BÖLÜM 5 (s. 151)</div>
            <h2 class="slide-title">Kişisel Faktörler: Tipik IceFlow™ Alıcısı Kim?</h2>
            <p class="slide-subtitle">Yaş &amp; aile yaşam döngüsü, meslek, ekonomik durum, <strong>AIO yaşam tarzı</strong> ve benlik imajının somut Türkiye müşteri personası üzerindeki karşılığı.</p>
          </div>
          <div class="head-badges"><span class="badge badge-pine">5 Kişisel Boyut · Yaşam Evresi &amp; Persona</span></div>
        </div>

        <div class="slide-body">
          <div class="split-55-45 flex-1">
            <!-- Left: 5 Personal Factors -->
            <div class="card anim d2">
              <div class="card-kicker">KİŞİSEL FAKTÖRLER (5 BAŞLIK · KİTAP s. 151–153)</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Yaş &amp; Aile Yaşam Döngüsü:</strong> Hayat evresi değiştikçe tercih edilen seri değişir; öğrencide taşınabilir matara, çocuklu ailede piknik soğutucusu ve büyük termos öne çıkar.</li>
                <li><strong>2. Meslek:</strong> Gün boyu hareket hâlindeki hibrit beyaz yaka, sağlık çalışanı, spor eğitmeni ve üniversite öğrencisi <em>(çantada sızdırmazlık &amp; tek elle içim: <strong>IceFlow</strong>)</em>; şantiye/kamp saha çalışanları (Classic).</li>
                <li><strong>3. Ekonomik Durum:</strong> Harcanabilir gelir ve 6 taksit belirleyicidir; IceFlow (~3.100 TL), Quencher (~3.700 TL) yerine <em>daha erişilebilir sızdırmaz Stanley giriş modeli</em> olarak seçilir.</li>
                <li><strong>4. Yaşam Tarzı (AIO):</strong> <em>Aktiviteler</em> (pilates, ofis, kamp, uzun yol), <em>İlgiler</em> (wellness, estetik tasarım), <em>Fikirler</em> (“tek kullanımlık plastiği azaltmalıyım, bir kez iyisini almalıyım”).</li>
                <li><strong>5. Kişilik ve Benlik İmajı:</strong> Ürün benliğin uzantısıdır: IceFlow alıcısı kendini <em>“pratik, dinamik, sağlıklı ve şık”</em> olarak tanımlar.</li>
              </ul>
            </div>

            <!-- Right: Fictional TR Persona + Lifecycle Table -->
            <div style="display:flex; flex-direction:column; gap:10px;" class="anim d3">
              <div class="card card-pine">
                <div class="persona-head">
                  <div class="persona-avatar">S</div>
                  <div>
                    <div class="card-kicker" style="margin:0;">KURGUSAL TÜRKİYE MÜŞTERİ PERSONASI</div>
                    <div class="card-title" style="color:#fff; margin-top:2px;">Selin, 29 · Hibrit Çalışan Ürün Yöneticisi</div>
                  </div>
                </div>
                <div class="persona-tags mt-4">
                  <span>İstanbul · Bekâr</span>
                  <span>Haftada 3 gün pilates</span>
                  <span>Orta-üst gelir · 6 taksit</span>
                  <span>● IceFlow Flip Straw 0,89 L</span>
                </div>
                <p style="margin-top:6px;">Spor çantasında tek damla sızdırmayan, koşu bandı ve araç bardaklığına sığan, Quencher kadar iri olmayan bir matara arıyor. <em>“Pratik, sızdırmaz ve ömürlük”</em> benlik imajıyla <strong>IceFlow 0,89 L’yi (~3.100 TL)</strong> 6 taksitle alıyor.</p>
              </div>

              <div class="card card-stone flex-1 p-12">
                <div class="card-kicker">YAŞAM EVRESİ DEĞİŞİNCE STANLEY MODELİ DE DEĞİŞİR</div>
                <table class="mini-table mt-4">
                  <thead>
                    <tr><th>Yaşam Evresi</th><th>Öncelikli İhtiyaç</th><th>Stanley Yanıtı</th></tr>
                  </thead>
                  <tbody>
                    <tr style="background:rgba(199,123,44,0.12);"><td><strong>18–35 · Aktif Genç / Profesyonel ★</strong></td><td>Spor, çantada sızdırmazlık, tek elle içim</td><td><strong>● IceFlow Flip Straw 0,89 L</strong></td></tr>
                    <tr><td><strong>24–40 · Masa Başı / Araç</strong></td><td>Büyük hacim (1,18 L), moda/stil</td><td>Quencher H2.0 / ProTour</td></tr>
                    <tr><td><strong>30–45 · Çocuklu Aile</strong></td><td>Piknik, uzun yol, çoklu soğutma</td><td>Adventure Cooler + Classic</td></tr>
                    <tr><td><strong>45+ · Olgun / Doğa Sever</strong></td><td>Kırılmazlık, 24–40 sa sıcak çay</td><td>Classic Legendary 1,4 L</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 151–153 · Kişisel faktörler ürün ailesi seçimini doğrudan belirler.</span>
          <span>Bölüm 10 · Kişisel Faktörler</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 22 · PSİKOLOJİK FAKTÖRLER (MASLOW, ALGI, ÖĞRENME & ENGELLEYİCİ İNANÇLAR)
       ====================================================================== */
    {
      chapterCode: '10',
      chapter: 'Psikolojik Faktörler',
      title: 'Psikolojik Faktörler: Maslow, Algı, Öğrenme & İnançlar (s. 153)',
      summary: 'İnteraktif Maslow · 3 Seçici Algı · 5 Adımlı Öğrenme · Destekleyici & Engelleyici İnançlar',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞINI ETKİLEYEN FAKTÖRLER · BÖLÜM 5 (s. 153–157)</div>
            <h2 class="slide-title">Psikolojik Faktörler: Motivasyon, Algı, Öğrenme &amp; İnançlar</h2>
            <p class="slide-subtitle">Solda tıklanabilir <strong>Maslow Piramidi</strong> ve 3 seçici algı süreci; sağda <strong>5 adımlı öğrenme zinciri</strong> ile <strong>engelleyici inançlara Stanley’nin yanıtları</strong>.</p>
          </div>
          <div class="head-badges"><span class="badge badge-pine">Maslow · 3 Algı · Öğrenme · İnanç/Tutum</span></div>
        </div>

        <div class="slide-body">
          <div class="split-45-55 flex-1">
            <!-- Left: Interactive Maslow + Perception -->
            <div style="display:flex; flex-direction:column; gap:10px;" class="anim d2">
              <div class="card card-stone">
                <div class="card-kicker">1 · MOTİVASYON · MASLOW PİRAMİDİ (TIKLAYIN)</div>
                <div class="split-45-55 mt-4" style="gap:10px; align-items:center;">
                  <div class="maslow-stack">
                    <button class="maslow-tier" style="width:58%;" data-inspect-group="maslow" data-inspect-key="m5">5. Kendini Gerçek.</button>
                    <button class="maslow-tier active" style="width:70%;" data-inspect-group="maslow" data-inspect-key="m4">4. Saygınlık (Statü)</button>
                    <button class="maslow-tier" style="width:80%;" data-inspect-group="maslow" data-inspect-key="m3">3. Sosyal (Aidiyet)</button>
                    <button class="maslow-tier" style="width:90%;" data-inspect-group="maslow" data-inspect-key="m2">2. Güvenlik</button>
                    <button class="maslow-tier" style="width:100%;" data-inspect-group="maslow" data-inspect-key="m1">1. Fizyolojik</button>
                  </div>
                  <div class="card p-12" data-inspect-output="maslow">
                    <div class="tab-panel" data-inspect-pane="m1"><strong class="text-pine">1. Fizyolojik:</strong> Gün boyu susuzluk ve sıcak/soğuk içecek ihtiyacı.</div>
                    <div class="tab-panel" data-inspect-pane="m2"><strong class="text-pine">2. Güvenlik:</strong> BPA-free çelik, <strong>çantada sıfır sızıntı (Flip Straw)</strong> ve kırılmama güvencesi.</div>
                    <div class="tab-panel" data-inspect-pane="m3"><strong class="text-pine">3. Sosyal (Aidiyet):</strong> #WaterTok, spor ve kamp topluluklarına ait hissetme.</div>
                    <div class="tab-panel active" data-inspect-pane="m4"><strong class="text-copper">4. Saygınlık (Statü):</strong> Spor salonunda ve ofiste ikonik Stanley IceFlow taşımak modern prestij sağlar.</div>
                    <div class="tab-panel" data-inspect-pane="m5"><strong class="text-pine">5. Kendini Gerçekleştirme:</strong> Doğa/macera tutkusu ve tek kullanımlık karşıtı bilinçli yaşam.</div>
                  </div>
                </div>
              </div>

              <div class="card flex-1 p-12">
                <div class="card-kicker">2 · ALGI (3 SEÇİCİ SÜREÇ)</div>
                <ul class="clean-list mt-4" style="gap:5px;">
                  <li><strong>Seçici Dikkat:</strong> Spor salonunda katlanır saplı renkli IceFlow gövdesi anında fark edilir.</li>
                  <li><strong>Seçici Çarpıtma:</strong> Seven <em>“çantada sızdırmayan kalite”</em>, kuşkucu <em>“sıcak tutmuyor / pipeti sert”</em> diye yorumlar.</li>
                  <li><strong>Seçici Hatırlama:</strong> Çelik kodu değil, <em>48 saat erimeyen buz</em> ve <em>çantada tek damla akıtmaması</em> akılda kalır!</li>
                </ul>
              </div>
            </div>

            <!-- Right: Learning Chain + Beliefs & Attitudes Table -->
            <div style="display:flex; flex-direction:column; gap:10px;" class="anim d3">
              <div class="card p-12">
                <div class="card-kicker">3 · ÖĞRENME ZİNCİRİ (5 ADIM)</div>
                <div class="chain-strip mt-4">
                  <div class="chain-node"><strong>Dürtü</strong><span>Sporda soğuk su</span></div>
                  <div class="chain-sep">→</div>
                  <div class="chain-node"><strong>Uyaran</strong><span>IceFlow 0,89 L</span></div>
                  <div class="chain-sep">→</div>
                  <div class="chain-node"><strong>İpucu</strong><span>Spor salonu / Boyner</span></div>
                  <div class="chain-sep">→</div>
                  <div class="chain-node"><strong>Tepki</strong><span>Satın alma</span></div>
                  <div class="chain-sep">→</div>
                  <div class="chain-node is-accent"><strong>Pekiştirme</strong><span>48 sa buz → 2. seri</span></div>
                </div>
              </div>

              <div class="card flex-1 p-12">
                <div class="card-kicker">4 · İNANÇ VE TUTUMLAR (DESTEKLEYİCİ &amp; ENGELLEYİCİ İNANÇLAR)</div>
                <table class="mini-table belief-table mt-4">
                  <thead>
                    <tr><th>Tüketici İnancı</th><th>Etki</th><th>Stanley’nin Vermesi Gereken Yanıt</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><em>“48 sa buz tutar, çantada sızdırmaz.”</em></td>
                      <td><span class="badge badge-pine" style="font-size:9.5px; padding:2px 6px;">Destekliyor ✓</span></td>
                      <td>Mağazada ters çevirme testi ve <em>Built for Life®</em> ile besle.</td>
                    </tr>
                    <tr>
                      <td><em>“Sıcak çay/kahve konmuyor, kışın atıl.”</em></td>
                      <td><span class="badge badge-rose" style="font-size:9.5px; padding:2px 6px;">Engelliyor ✕</span></td>
                      <td>Soğuk/spor uzmanlığını net konumlandır; kışın sıcak seri çapraz satışı sun.</td>
                    </tr>
                    <tr>
                      <td><em>“Flip pipeti sert ve vakum yapıyor.”</em></td>
                      <td><span class="badge badge-rose" style="font-size:9.5px; padding:2px 6px;">Engelliyor ✕</span></td>
                      <td>Mağazada elle deneme + QR kullanım rehberi + <em>IceFlow 2.0</em> kapak sun.</td>
                    </tr>
                    <tr>
                      <td><em>“Pazaryerinde sahte / kurşun riski.”</em></td>
                      <td><span class="badge badge-rose" style="font-size:9.5px; padding:2px 6px;">Engelliyor ✕</span></td>
                      <td><strong>tr.stanley1913.com anlık QR doğrulama</strong> (öneri) + bağımsız <strong>kurşunsuz sertifika</strong> yayımla.</td>
                    </tr>
                  </tbody>
                </table>
                <p style="font-size:11.3px; margin-top:6px; color:var(--pine-800);"><strong>Kitap İlkesi:</strong> <em>Tutumların değiştirilmesi zordur;</em> marka, tüketicinin mevcut sağlık ve uzun ömür tutumlarına somut kanıtla uyum sağlamalıdır.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 5, s. 153–157 · Tatmin olan Maslow basamağı artık güdülemez; olumsuz inançlar somut kanıtla kırılır.</span>
          <span>Bölüm 10 · Psikolojik Faktörler</span>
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
                  <span class="badge badge-dark">● ICEFLOW ANA TÜR ✓</span>
                </div>
                <p><strong>Yüksek İlgilenim + Markalar Arası Belirgin Fark:</strong> İlk <strong>IceFlow Flip Straw (0,89 L)</strong> alımı pahalı (~2.900–3.499 TL), seyrek alınır ve sağlık/sızdırmazlık riski taşır. Tüketici IceFlow, <strong>Owala FreeSip</strong>, Hydro Flask ve Quencher’ı <strong>48 sa buz, sızdırmazlık, soğuk-only sınırı, ağırlık ve orijinallik</strong> açısından araştırır.</p>
                <p><strong>IceFlow’un Rolü:</strong> Mağazada flip pipet &amp; ters çevirme denemesi, net soğuk-only bilgilendirmesi ve <code>tr.stanley1913.com</code> resmî garanti/QR güvencesi sunmak.</p>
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
            <p class="slide-subtitle">Karmaşık satın alma yapan bir <strong>IceFlow Flip Straw (0,89 L)</strong> alıcısının (Selin’in) baştan sona yolculuğu. Aşamalara tıklayın.</p>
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
                <div class="card card-stone p-12"><strong>İçsel Uyaran:</strong> Spor çantasında eski mataranın su sızdırması veya 1 saat içinde suyun ısınıp plastik kokusu yapması.</div>
                <div class="card card-stone p-12"><strong>Dışsal Uyaran:</strong> Pilates/spor arkadaşında katlanır saplı <strong>IceFlow</strong> görmek, Instagram ters çevirme testi veya Boyner vitrinine rastlamak.</div>
              </div>
            </div>

            <div class="tab-panel" data-inspect-pane="d2">
              <div class="card-kicker">AŞAMA 2 · 4 BİLGİ KAYNAĞI (EKSİKSİZ)</div>
              <div class="grid-4 mt-8">
                <div class="card card-stone p-12"><strong>1. Kişisel:</strong> Arkadaş, aile ve spor/kamp grubu tavsiyeleri.</div>
                <div class="card card-stone p-12"><strong>2. Ticari:</strong> tr.stanley1913.com, Boyner satış danışmanları ve dijital reklamlar.</div>
                <div class="card card-stone p-12"><strong>3. Kamusal:</strong> YouTube 24 saat buz testleri, TikTok incelemeleri, Şikayetvar ve tüketici haberleri.</div>
                <div class="card card-stone p-12"><strong>4. Deneyimsel:</strong> Boyner’de IceFlow’un ~600 g ağırlığını, katlanır sapını ve flip pipet sertliğini elle denemek.</div>
              </div>
            </div>

            <div class="tab-panel" data-inspect-pane="d3">
              <div class="card-kicker">AŞAMA 3 · KARŞILAŞTIRMA KRİTERLERİ</div>
              <div class="card-title mt-4">IceFlow 0,89 L vs Owala FreeSip vs Hydro Flask vs Quencher vs Decathlon</div>
              <p class="mt-4">Tüketici 5 temel kritere ağırlık verir: <strong>(1) Çantada tam sızdırmazlık, (2) 12 sa soğuk / 48 sa buz performansı (ve yalnızca soğuk kısıtının bilinci), (3) ~600 g ağırlık &amp; bardaklık uyumu, (4) tr.stanley1913.com resmî garanti &amp; orijinallik, (5) Fiyat (~2.900–3.499 TL) ve renk.</strong></p>
            </div>

            <div class="tab-panel" data-inspect-pane="d4">
              <div class="card-kicker">AŞAMA 4 · NİYETTEN KARARA GEÇİŞTEKİ 2 ARA FAKTÖR</div>
              <div class="grid-2 mt-8">
                <div class="card card-copper p-12"><strong>Başkalarının Tutumu:</strong> Arkadaşın <em>“Sıcak çay/kahve konmuyor ama sporda hiç akıtmıyor”</em> veya <em>“Sahtesi çok, sadece tr.stanley1913.com veya Boyner’den al”</em> uyarısı kararı şekillendirir.</div>
                <div class="card card-rose p-12"><strong>Beklenmedik Durumsal Faktörler:</strong> İstenen rengin stokta bitmesi, pazaryerinde “sahte olabilir” şüphesi veya kredi kartı taksit/fiyat artışı satın almayı erteleyebilir.</div>
              </div>
            </div>

            <div class="tab-panel" data-inspect-pane="d5">
              <div class="card-kicker">AŞAMA 5 · TATMİN VEYA BİLİŞSEL UYUMSUZLUK</div>
              <div class="grid-2 mt-8">
                <div class="card card-pine p-12">
                  <strong style="color:#f3c485;">Tatmin &amp; Delight:</strong>
                  <p>Performans ≥ beklenti ise memnuniyet doğar; tüketici faturasını saklar, sosyal medyada paylaşır ve tekrar alır.</p>
                </div>
                <div class="card card-copper p-12">
                  <strong>Bilişsel Uyumsuzluğu Azaltma:</strong>
                  <p>Alım sonrası <em>“Orijinal mi / pipeti neden sert?”</em> kaygısı; <strong>tr.stanley1913.com resmî teknik servis hattı, doğru açma/bakım rehberi ve <em>Built for Life®</em> garantisi</strong> (öneri: anlık QR onayı) ile giderilir.</p>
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
      title: 'Yeni Ürün Benimseme: IceFlow™ Flip Straw (s. 162–163)',
      summary: 'IceFlow Flip Straw (0,89 L / 2.0 AeroLight) · 5 Aşama · Rogers Çan Eğrisi (%) · 5 Yayılım Özelliği',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">10 · TÜKETİCİ DAVRANIŞI · KİTAP s. 162–163</div>
            <h2 class="slide-title">Yeni Ürün Benimseme: IceFlow™ Flip Straw (0,89 L)</h2>
            <p class="slide-subtitle">Sızdırmaz spor matarası <strong>IceFlow Flip Straw</strong>’un (ve %33 hafif IceFlow 2.0’ın) pazarda yayılımı: <strong>5 aşama</strong>, <strong>Rogers eğrisi</strong> ve <strong>5 yayılım özelliği</strong>.</p>
          </div>
          <div class="head-badges"><span class="badge badge-copper">● IceFlow TR: Erken Benim. → Erken Çoğ.</span><span class="badge badge-pine">IceFlow 2.0: Yenilikçi / Erken Benim.</span></div>
        </div>

        <div class="slide-body">
          <div class="step-row anim d2">
            <div class="step-card"><span class="step-num">1</span><div class="fw-700" style="font-size:12.5px;">Farkındalık</div><p style="font-size:11px;">Spor salonu, TikTok ve Boyner vitrininde IceFlow’u görür.</p></div>
            <div class="step-card"><span class="step-num">2</span><div class="fw-700" style="font-size:12.5px;">İlgi</div><p style="font-size:11px;">“Çantada sızdırmayan + 48 sa buzlu Stanley” vaadi merak uyandırır.</p></div>
            <div class="step-card"><span class="step-num">3</span><div class="fw-700" style="font-size:12.5px;">Değerlendirme</div><p style="font-size:11px;">Owala FreeSip &amp; Quencher ile fiyat (~3.100 TL), ağırlık ve soğuk kısıtını kıyaslar.</p></div>
            <div class="step-card"><span class="step-num">4</span><div class="fw-700" style="font-size:12.5px;">Deneme</div><p style="font-size:11px;">Mağazada flip pipet açma, katlanır sap ve ters çevirme testi yapar.</p></div>
            <div class="step-card active"><span class="step-num">5</span><div class="fw-700" style="font-size:12.5px;">Benimseme</div><p style="font-size:11px;">Spor/ofis ana matarası olur; düzenli kullanır ve çevresine önerir.</p></div>
          </div>

          <div class="split-55-45 flex-1 anim d3">
            <!-- Interactive SVG Rogers Bell Curve -->
            <div class="svg-stage" style="flex-direction:column; gap:5px; padding:10px 14px;">
              <div class="card-kicker" style="align-self:flex-start; margin:0;">BENİMSEYİCİ KATEGORİLERİ (SEGMENTLERE TIKLAYIN)</div>
              <svg viewBox="0 0 540 198" style="max-height:178px;" aria-label="Rogers Yeni Ürün Benimseme Eğrisi">
                <!-- Clickable Bell curve groups (path + labels together so clicking anywhere selects!) -->
                <g class="rogers-wedge" data-inspect-group="rogers" data-inspect-key="r1">
                  <path d="M 16 158 L 16 146 Q 44 140 68 124 L 68 158 Z" fill="#a8611a" opacity="0.92" />
                  <rect x="16" y="160" width="52" height="38" fill="transparent" />
                  <text x="42" y="175" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="800" fill="#a8611a">%2,5</text>
                  <text x="42" y="189" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Yenilikçi</text>
                </g>

                <g class="rogers-wedge active" data-inspect-group="rogers" data-inspect-key="r2">
                  <path d="M 70 158 L 70 122 Q 112 88 156 42 L 156 158 Z" fill="#c77b2c" opacity="0.94" />
                  <rect x="70" y="160" width="86" height="38" fill="transparent" />
                  <text x="113" y="175" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#c77b2c">%13,5</text>
                  <text x="113" y="189" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Erken Benim.</text>
                </g>

                <g class="rogers-wedge" data-inspect-group="rogers" data-inspect-key="r3">
                  <path d="M 158 158 L 158 41 Q 214 10 272 14 L 272 158 Z" fill="#1b3b2b" opacity="0.94" />
                  <rect x="158" y="160" width="114" height="38" fill="transparent" />
                  <text x="215" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Erken</text>
                  <text x="215" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Çoğunluk</text>
                  <text x="215" y="175" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#1b3b2b">%34</text>
                  <text x="215" y="189" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Erken Çoğ.</text>
                </g>

                <g class="rogers-wedge" data-inspect-group="rogers" data-inspect-key="r4">
                  <path d="M 274 158 L 274 14 Q 332 18 386 64 L 386 158 Z" fill="#31694d" opacity="0.88" />
                  <rect x="274" y="160" width="112" height="38" fill="transparent" />
                  <text x="330" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Geç</text>
                  <text x="330" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Çoğunluk</text>
                  <text x="330" y="175" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#31694d">%34</text>
                  <text x="330" y="189" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Geç Çoğ.</text>
                </g>

                <g class="rogers-wedge" data-inspect-group="rogers" data-inspect-key="r5">
                  <path d="M 388 158 L 388 66 Q 446 128 524 148 L 524 158 Z" fill="#6e7d74" opacity="0.88" />
                  <rect x="388" y="160" width="136" height="38" fill="transparent" />
                  <text x="456" y="175" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800" fill="#5a6c62">%16</text>
                  <text x="456" y="189" text-anchor="middle" font-size="9.5" font-weight="700" fill="#33433a">Geride Kalanlar</text>
                </g>
              </svg>
              <div class="card card-stone" style="width:100%; padding:8px 11px; font-size:12px;" data-inspect-output="rogers">
                <div class="tab-panel" data-inspect-pane="r1"><strong>Yenilikçiler (%2,5):</strong> Lansman dakikasında online kuyruğa giren, risk alan ilk alıcılar ve sıkı Stanley koleksiyonerleri.</div>
                <div class="tab-panel active" data-inspect-pane="r2"><strong>Erken Benimseyenler (%13,5 · Kanaat Önderleri):</strong> #WaterTok, fitness ve outdoor içerik üreticileri; ters çevirme testleriyle %34’lük çoğunluğu ikna ederler.</div>
                <div class="tab-panel" data-inspect-pane="r3"><strong>Erken Çoğunluk (%34):</strong> Yorumları okuyup sızdırmazlık kanıtlandıktan sonra alan bilinçli beyaz yaka ve öğrenciler.</div>
                <div class="tab-panel" data-inspect-pane="r4"><strong>Geç Çoğunluk (%34):</strong> Şüpheci alıcılar; ancak indirim, taksit veya çevrede herkes aldıktan sonra geçer.</div>
                <div class="tab-panel" data-inspect-pane="r5"><strong>Geride Kalanlar (%16):</strong> Gelenekçi kitle; yıllardır kullandığı eski klasik termos veya pet şişeden en son vazgeçenler.</div>
              </div>
              <div class="rogers-verdict">
                <strong>● ICEFLOW BUGÜN NEREDE?</strong> <strong>IceFlow Flip Straw (0,89 L)</strong> Türkiye’de <em>Erken Benimseyenler → Erken Çoğunluk</em> geçişinde (yorum + mağaza pipet denemesi kritik); %33 hafif <strong>IceFlow 2.0 AeroLight</strong> ise <em>Yenilikçi / Erken Benimseyen</em> aşamasında.
              </div>
            </div>

            <!-- 5 Diffusion Characteristics -->
            <div class="card card-pine">
              <div class="card-kicker">YAYILIM HIZINI ETKİLEYEN 5 ÖZELLİK (s. 163)</div>
              <div class="protour-hero-banner">
                <div class="protour-pedestal">
                  <img src="assets/products/iceflow.png" alt="Stanley IceFlow Flip Straw 0,89 L" />
                </div>
                <div class="protour-hero-text">
                  <strong>IceFlow™ Flip Straw (0,89 L / 30 oz)</strong>
                  <span>Entegre sızdırmaz flip pipet · Katlanır sap · 12 sa soğuk / 48 sa buz · ~600 g (%90 geri dön. çelik).</span>
                </div>
              </div>
              <ul class="clean-list mt-4" style="gap:5px;">
                <li><strong>1. Göreli Avantaj:</strong> Quencher H2.0’a göre çantada <em>tam sızdırmazlık</em>, katlanır sap ve ~600 TL daha erişilebilir fiyat.</li>
                <li><strong>2. Uyumluluk (Çift Yönlü):</strong> Spor, koşu bandı ve araç bardaklığına tam uyumlu; ancak <em>sıcak çay/kahve kültürüne uyumsuz</em>.</li>
                <li><strong>3. Karmaşıklık (Düşük):</strong> Tek hareketle açılan flip pipet <em>(ilk kullanımda sertlik alışma gerektirir)</em>.</li>
                <li><strong>4. Denenebilirlik (Geliştirilmeli!):</strong> ~3.100 TL deneme bariyeri → <em>Boyner &amp; spor salonunda ters çevirme/pipet standı</em> önerilir.</li>
                <li><strong>5. Gözlemlenebilirlik (Çok Yüksek!):</strong> Spor salonu, ofis ve sokakta renkli gövde ve sap sürekli görünürlük sağlar.</li>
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
       SLIDE 26 · ENDÜSTRİYEL (B2B) PAZAR: B2C Mİ B2B Mİ?, 5 FARK & TÜRETİLMİŞ TALEP
       ====================================================================== */
    {
      chapterCode: '11',
      chapter: 'Endüstriyel Pazar',
      title: 'B2C mi, B2B mi? 5 Temel Fark ve Türetilmiş Talep',
      summary: 'Net karar: IceFlow öncelikle B2C ürünü · B2B karşılığı · 5 fark · Türetilmiş talep',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">11 · ENDÜSTRİYEL (B2B) PAZAR · BÖLÜM 6 (s. 174–176)</div>
            <h2 class="slide-title">B2C mi, B2B mi? 5 Fark ve Türetilmiş Talep</h2>
            <p class="slide-subtitle">Önce net karar: <strong>IceFlow™ Flip Straw (0,89 L) öncelikle bir B2C (tüketici) ürünüdür</strong>; ancak bayiler, kurumsal wellness alımları ve üretim girdileri yönüyle B2B pazarda da yer alır.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-copper">● ICEFLOW: ÖNCELİKLE B2C</span>
            <span class="badge badge-pine">5 Temel Fark · Türetilmiş Talep</span>
          </div>
        </div>

        <div class="slide-body" style="gap:10px;">
          <!-- Explicit B2C vs B2B Verdict Strip -->
          <div class="grid-2 anim d2" style="gap:10px;">
            <div class="card card-copper" style="padding:9px 13px; gap:3px; border:2px solid var(--copper-500);">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker" style="margin:0;">B2C · TÜKETİCİ PAZARI (ANA PAZAR)</span>
                <span class="badge badge-copper" style="font-size:9.5px; padding:2px 7px;">● ICEFLOW BURADA</span>
              </div>
              <p style="font-size:11.6px;"><strong>Bireysel spor/ofis alıcısı (ör. Selin, 29):</strong> Kendi kullanımı için <code>tr.stanley1913.com</code> veya Boyner’den 1 adet alır (~2.900–3.499 TL); çok sayıda küçük alıcı, kişisel ve duygusal karar.</p>
            </div>
            <div class="card card-pine" style="padding:9px 13px; gap:3px;">
              <div class="card-kicker" style="margin:0;">B2B · ENDÜSTRİYEL PAZAR KARŞILIĞI (ÇİFT YÖNLÜ)</div>
              <p style="font-size:11.6px;"><strong>Satıcı Stanley:</strong> Yetkili bayiler (Boyner, Beymen, D&amp;R) + çalışanlarına toplu <em>logolu IceFlow wellness kiti</em> alan şirketler/spor zincirleri. <strong>Alıcı PMI:</strong> 18/8 çelik, flip pipet, conta ve kalıp tedariki.</p>
            </div>
          </div>

          <div class="split-55-45 flex-1">
            <!-- 5 Differences -->
            <div class="card anim d2" style="padding:11px 14px; gap:4px;">
              <div class="card-kicker">TÜKETİCİ PAZARINDAN (B2C) 5 TEMEL FARK (s. 174–176)</div>
              <ul class="clean-list mt-4" style="gap:4px;">
                <li><strong>1. Daha Az Sayıda Ama Çok Büyük Alıcı:</strong> Tek bir banka, teknoloji şirketi veya perakende zinciri tek sözleşmede binlerce IceFlow alır.</li>
                <li><strong>2. Türetilmiş Talep:</strong> Endüstriyel talep nihai tüketici talebinden doğar: <strong>Tüketicinin IceFlow talebi → PMI’ın %90 geri dönüştürülmüş 18/8 çelik ve flip pipet/conta talebini</strong>; çalışan wellness ilgisi ise <strong>kurumsal B2B siparişini</strong> doğurur.</li>
                <li><strong>3. Esnek Olmayan &amp; Daha Dalgalı Talep:</strong> Çelik fiyatı kısa vadede artsa da üretim sürer (esnek değil); ancak nihai talep %10 yavaşlayınca fabrika hammadde siparişi sert düşer (dalgalı).</li>
                <li><strong>4. Profesyonel &amp; Çok Kişili Karar:</strong> Kurumsal alımda satın alma, İK, sürdürülebilirlik ve üst yönetim birlikte karar verir.</li>
                <li><strong>5. Karmaşık Resmî Süreç &amp; Uzun Vadeli İlişki:</strong> Teknik şartname, FDA/kurşunsuz sertifika, yazılı teklif (RFP) ve yıllık sözleşmeler.</li>
              </ul>
            </div>

            <!-- Two-way B2B Detail -->
            <div style="display:flex; flex-direction:column; gap:9px;" class="anim d3">
              <div class="card card-stone flex-1" style="padding:11px 13px; gap:6px;">
                <div class="card-kicker">ÜRETİCİ ALICI OLARAK PMI NELER SATIN ALIR? (TÜRETİLMİŞ TALEP)</div>
                <div class="grid-2" style="gap:7px;">
                  <div style="background:#fff; border:1px solid var(--line); padding:7px 9px; border-radius:8px;">
                    <strong style="color:var(--pine-800); font-size:11.6px;">Ham Madde</strong>
                    <p style="font-size:11px; margin-top:2px;">%90 geri dönüştürülmüş 18/8 çelik, BPA-free Tritan/PP, silikon conta, toz boya.</p>
                  </div>
                  <div style="background:#fff; border:1px solid var(--line); padding:7px 9px; border-radius:8px;">
                    <strong style="color:var(--pine-800); font-size:11.6px;">Ekipman &amp; Kalıp</strong>
                    <p style="font-size:11px; margin-top:2px;">Vakum kaynak hatları, flip-straw enjeksiyon kalıpları, lazer gravür makineleri.</p>
                  </div>
                  <div style="background:#fff; border:1px solid var(--line); padding:7px 9px; border-radius:8px;">
                    <strong style="color:var(--pine-800); font-size:11.6px;">Ambalaj</strong>
                    <p style="font-size:11px; margin-top:2px;">FSC karton kutular, seri/barkod etiketleri, ihracat kolileri.</p>
                  </div>
                  <div style="background:#fff; border:1px solid var(--line); padding:7px 9px; border-radius:8px;">
                    <strong style="color:var(--pine-800); font-size:11.6px;">Hizmet</strong>
                    <p style="font-size:11px; margin-top:2px;">Denizyolu lojistiği, gıda/kurşun test laboratuvarları, e-tedarik yazılımı.</p>
                  </div>
                </div>
              </div>

              <div class="card" style="padding:9px 13px; gap:3px; border-left:4px solid var(--copper-500);">
                <div class="card-kicker" style="margin:0;">SONRAKİ 2 SLAYTIN ODAK SENARYOSU (SATICI STANLEY B2B)</div>
                <p style="font-size:11.5px;">B2B satın alma tipleri, merkezi ve 8 aşama; <strong>kurumsal bir şirketin / spor zincirinin çalışan wellness programı için toplu logolu IceFlow 0,89 L alımı</strong> üzerinden tutarlı biçimde incelenmiştir.</p>
              </div>
            </div>
          </div>

          <div class="card card-stone p-12 anim d4" style="padding:8px 12px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              <span class="card-kicker" style="margin:0;">TÜRETİLMİŞ TALEP ZİNCİRİ</span>
              <div class="chain-strip" style="flex:1; min-width:520px;">
                <div class="chain-node"><strong>1. Nihai Tüketici</strong><span>IceFlow 0,89 L alır</span></div>
                <div class="chain-sep">→</div>
                <div class="chain-node"><strong>2. Bayi &amp; Kurum</strong><span>Boyner / Kurumsal sipariş</span></div>
                <div class="chain-sep">→</div>
                <div class="chain-node"><strong>3. Üretici (PMI)</strong><span>Kapasite &amp; kalıp planlar</span></div>
                <div class="chain-sep">→</div>
                <div class="chain-node is-accent"><strong>4. Hammadde</strong><span>18/8 çelik &amp; flip pipet/conta talebi</span></div>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 6, s. 174–176 · Net B2C/B2B kararı, 5 fark ve türetilmiş talep zinciri</span>
          <span>Bölüm 11 · Endüstriyel Pazar</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 27 · ENDÜSTRİYEL SATIN ALMA TİPLERİ (4 TİP · TEK TUTARLI SENARYO)
       ====================================================================== */
    {
      chapterCode: '11',
      chapter: 'B2B Alım Tipleri',
      title: 'Endüstriyel Satın Alma Tipleri: Kurumsal IceFlow™ Alımı',
      summary: 'Düz Yeniden · Değiştirilmiş Yeniden · Yeni Görev · Sistem Satın Alma (Anahtar Teslim)',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">11 · ENDÜSTRİYEL SATIN ALMA · KİTAP s. 177</div>
            <h2 class="slide-title">Endüstriyel Satın Alma Tipleri (4 Durum)</h2>
            <p class="slide-subtitle"><strong>Tek tutarlı B2B senaryosu:</strong> Bir şirketin veya spor zincirinin çalışan wellness programı için Stanley’den toplu <strong>logolu IceFlow™ Flip Straw (0,89 L)</strong> satın alması.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">4 Endüstriyel Satın Alma Durumu</span>
            <span class="badge badge-copper">Satıcı Yönü: Kurumsal B2B</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-4 flex-1 anim d2">
            <div class="card interactive" style="border-top:4px solid var(--pine-600);">
              <div class="card-kicker">1 · EN DÜŞÜK RİSK &amp; SÜRE</div>
              <div class="card-title">Düz (Doğrudan) Yeniden Satın Alma</div>
              <p>Alıcının hiçbir değişiklik yapmadan rutin olarak yeniden sipariş vermesidir.</p>
              <div class="card card-stone p-12 mt-4">
                <div class="card-kicker">KURUMSAL ICEFLOW ÖRNEĞİ</div>
                <p>Mevcut kurumsal müşterinin (ör. banka / spor zinciri) her yıl yeni başlayan çalışanlara değişiklik yapmadan aynı şartlarda <strong>500 adet logolu IceFlow 0,89 L</strong> rutin siparişi vermesi.<br/><em style="font-size:10.6px; color:var(--ink-500);">(Üretim yönü: PMI’ın çeyreklik rutin çelik/pipet siparişi.)</em></p>
              </div>
            </div>

            <div class="card interactive" style="border-top:4px solid var(--copper-500);">
              <div class="card-kicker">2 · ORTA RİSK &amp; PAZARLIK</div>
              <div class="card-title">Değiştirilmiş Yeniden Satın Alma</div>
              <p>Ürün özellikleri, fiyat, teslim koşulları veya tedarikçinin güncellenmek istenmesidir.</p>
              <div class="card card-copper p-12 mt-4">
                <div class="card-kicker">KURUMSAL ICEFLOW ÖRNEĞİ</div>
                <p>Çalışanların <em>~600 g ağırlık ve pipet sertliği</em> geri bildirimi üzerine şirketin yeni dönemde <strong>%33 hafif IceFlow 2.0 AeroLight</strong> modeline geçmek, yeni kurumsal iskonto ve teslimat vadesi pazarlığı yapmak istemesi.</p>
              </div>
            </div>

            <div class="card interactive" style="border-top:4px solid var(--rose-600);">
              <div class="card-kicker" style="color:var(--rose-600);">3 · EN YÜKSEK RİSK &amp; KATILIMCI</div>
              <div class="card-title">Yeni Görev</div>
              <p>Bir ürün veya hizmetin ilk kez alınması; en geniş araştırma, en uzun süreç ve en kalabalık satın alma merkezi.</p>
              <div class="card card-rose p-12 mt-4">
                <div class="card-kicker" style="color:var(--rose-600);">KURUMSAL ICEFLOW ÖRNEĞİ</div>
                <p>Bir teknoloji şirketinin veya fitness zincirinin ilk kez başlattığı plastik azaltma &amp; çalışan wellness programı için <strong>3.000 adet logolu IceFlow 0,89 L</strong> alımına çıkması (Stanley vs Owala/Hydro Flask ihalesi).</p>
              </div>
            </div>

            <div class="card interactive card-pine" style="border-top:4px solid var(--copper-400);">
              <div class="card-kicker">4 · ANAHTAR TESLİM ÇÖZÜM ★</div>
              <div class="card-title" style="color:#fff;">Sistem Satın Alma</div>
              <p>Sorunun tüm çözümünü parça parça değil, <strong>tek satıcıdan anahtar teslim paket</strong> olarak almaktır.</p>
              <div style="background:rgba(255,255,255,0.1); padding:10px 12px; border-radius:10px; margin-top:4px;">
                <div class="card-kicker">KURUMSAL ICEFLOW ÖRNEĞİ</div>
                <p>Şirketin ürün, baskı ve dağıtımı ayrı ayrı yönetmek yerine Stanley B2B’den <strong>“IceFlow 0,89 L + Stanley Create lazer logo + yedek pipet + özel kutu + çalışan adresine kargo + resmî garanti”</strong> paketini tek elden alması.</p>
              </div>
            </div>
          </div>

          <div class="verdict-bar anim d3">
            <div class="verdict-icon">⇄</div>
            <p><strong>STRATEJİK B2B NOTU:</strong> Satıcı olarak Stanley, <strong>Yeni Görev</strong> alımı yapan kurumsal şirketlere <em>anahtar teslim (Sistem Satın Alma)</em> lazer baskı + kutulama + teslimat paketi sunarak fiyat rekabetinden ayrışır ve sonraki yıllarda bu müşteriyi <strong>Düz Yeniden Alım</strong> döngüsüne bağlar.</p>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 6, s. 177 · 4 endüstriyel satın alma tipinin tamamı tek tutarlı kurumsal IceFlow senaryosunda işlendi.</span>
          <span>Bölüm 11 · B2B Alım Tipleri</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 28 · SATIN ALMA MERKEZİ (5 ROL) & 8 AŞAMALI SÜREÇ (TEK SENARYO)
       ====================================================================== */
    {
      chapterCode: '11',
      chapter: 'Merkez & Süreç',
      title: 'Satın Alma Merkezi (5 Rol) ve 8 Aşamalı B2B Süreci',
      summary: 'Senaryo: Bir şirketin çalışan wellness programı için 3.000 adet logolu IceFlow alımı (Yeni Görev)',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">11 · ENDÜSTRİYEL SATIN ALMA · KİTAP s. 178–181</div>
            <h2 class="slide-title">Satın Alma Merkezi ve 8 Aşamalı Süreç</h2>
            <p class="slide-subtitle"><strong>Senaryo (Yeni Görev):</strong> Bir teknoloji şirketinin / bankanın çalışan wellness ve sıfır-plastik programı için ilk kez <strong>3.000 adet logolu IceFlow™ Flip Straw (0,89 L)</strong> satın alması.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-copper">5 Satın Alma Merkezi Rolü · 8 Aşama</span>
          </div>
        </div>

        <div class="slide-body" style="gap:11px;">
          <!-- 5 Buying Center Roles -->
          <div class="grid-5 anim d2" style="gap:9px;">
            <div class="card" style="padding:9px 11px; gap:3px;">
              <div class="card-kicker">ROL 1</div>
              <div class="fw-700" style="font-size:12.8px;">Kullanıcılar</div>
              <p style="font-size:11px; line-height:1.32;">Şirket çalışanları (hibrit ofis &amp; spor). <em class="text-pine">“Çantamda akıtmadan gün boyu taşır mıyım?”</em></p>
            </div>
            <div class="card" style="padding:9px 11px; gap:3px;">
              <div class="card-kicker">ROL 2</div>
              <div class="fw-700" style="font-size:12.8px;">Etkileyiciler</div>
              <p style="font-size:11px; line-height:1.32;">İK / Çalışan Deneyimi, İSG &amp; Sürdürülebilirlik ekibi. <em class="text-pine">“Kurşunsuz sertifika ve %90 geri dön. çelik tam mı?”</em></p>
            </div>
            <div class="card" style="padding:9px 11px; gap:3px;">
              <div class="card-kicker">ROL 3</div>
              <div class="fw-700" style="font-size:12.8px;">Satın Almacılar</div>
              <p style="font-size:11px; line-height:1.32;">Kurumsal Satın Alma Departmanı. <em class="text-pine">“Birim fiyat, vade, lazer baskı ve teslimat eşdeğer mi?”</em></p>
            </div>
            <div class="card" style="padding:9px 11px; gap:3px;">
              <div class="card-kicker">ROL 4</div>
              <div class="fw-700" style="font-size:12.8px;">Karar Vericiler</div>
              <p style="font-size:11px; line-height:1.32;">Genel Müdür, CFO veya İK Direktörü. <em class="text-pine">“Bütçeye ve işveren markası prestijimize değer mi?”</em></p>
            </div>
            <div class="card card-pine" style="padding:9px 11px; gap:3px; border:2px solid var(--copper-400);">
              <div class="card-kicker">ROL 5 ★ KRİTİK</div>
              <div class="fw-700" style="font-size:12.8px; color:#fff;">Kapı Bekçileri</div>
              <p style="font-size:11px; line-height:1.32;">Yönetici asistanı, sekreter, ihale ön eleme. <em style="color:#f3c485;">“Stanley teklifini üst yönetime iletmeli miyim?”</em></p>
            </div>
          </div>

          <!-- 8 Stages -->
          <div class="card anim d3" style="padding:13px 15px; gap:8px;">
            <div class="card-kicker">8 AŞAMALI ENDÜSTRİYEL SATIN ALMA SÜRECİ (3.000 ADET LOGOLU ICEFLOW WELLNESS ALIMI)</div>
            <div class="grid-4" style="gap:9px;">
              <div class="stage8-card stage8-early"><div class="stage8-head"><span class="stage8-num">01</span><span>Sorunun Tanınması</span></div><p>Ofiste pet şişe tüketimi yüksek; İK kalıcı ve prestijli sıfır-plastik wellness hediyesi arıyor.</p></div>
              <div class="stage8-card stage8-early"><div class="stage8-head"><span class="stage8-num">02</span><span>Genel İhtiyaç Tanımı</span></div><p>3.000 çalışan için çantada sızdırmaz, ömür boyu dayanıklı, kurumsal logolu matara ihtiyacı.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">03</span><span>Ürün Spesifikasyonu</span></div><p>0,89 L hacim, %90 geri dön. 18/8 çelik, BPA-free/kurşunsuz sertifika, lazer logo ve 48 sa buz kriteri.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">04</span><span>Tedarikçi Araştırması</span></div><p>Stanley Türkiye B2B (<code>tr.stanley1913.com</code>), Owala, Hydro Flask ve promosyon tedarikçilerinin taranması.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">05</span><span>Teklif İsteme (RFP)</span></div><p>Birim fiyat, lazer gravür + kutu maliyeti, teslim süresi ve fiziksel numune IceFlow talebi.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">06</span><span>Tedarikçi Seçimi</span></div><p>Sadece en düşük fiyat değil; 1913 prestiji, Built for Life® garanti, kurşunsuz sertifika ve teslim güveni.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">07</span><span>Sipariş Rutini</span></div><p>3.000 adetlik teslim takvimi, kalite kabul protokolü, çalışan adresine kargo ve kurumsal fatura/garanti kapsamı.</p></div>
              <div class="stage8-card"><div class="stage8-head"><span class="stage8-num">08</span><span>Performans Değerlendirme</span></div><p>Çalışan memnuniyet anketi, hasarlı/iade oranı ve ertesi yıl Düz Yeniden Alım sözleşme yenileme kararı.</p></div>
            </div>
          </div>

          <div class="verdict-bar anim d4" style="padding:10px 15px;">
            <div class="verdict-icon" style="width:32px; height:32px; font-size:15px;">💡</div>
            <p style="font-size:12.5px;"><strong>SÜPER B2B HAMLESİ:</strong> Satıcı Stanley B2B ekibi <strong>ücretsiz numune IceFlow ve lazer tasarım danışmanlığıyla 1. ve 2. aşamaya erken girerse</strong>, 3. aşamadaki teknik şartnameyi kendi kalite üstünlüğüne (<em>48 sa buz, sızdırmaz flip-straw, %90 geri dön. çelik</em>) göre şekillendirme avantajı kazanır.</p>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 6, s. 178–182 · Yeni görevde 8 adımın tamamı yaşanır; düz yeniden alımda çoğu atlanır, değiştirilmişte yalnızca değişen koşullar tekrarlanır.</span>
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
            <span class="badge badge-copper">● ICEFLOW SEGMENTİ: AKTİF &amp; SIZDIRMAZ</span><span class="badge badge-pine">4 Ana Değişken · 5 Davranışsal</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-3 anim d2">
            <div class="card p-12">
              <div class="card-kicker">1 · COĞRAFİ BÖLÜMLEME</div>
              <ul class="clean-list mt-4">
                <li><strong>Bölge &amp; Yoğunluk:</strong> İstanbul, Ankara, İzmir gibi büyükşehirler ve spor/ofis yoğunluğu yüksek kent merkezleri.</li>
                <li><strong>İklim (● IceFlow):</strong> Ege/Akdeniz gibi uzun sıcak yaz iklimleri <em>48 sa buzlu IceFlow</em>’da en yüksek talebi üretir.</li>
              </ul>
            </div>

            <div class="card p-12">
              <div class="card-kicker">2 · DEMOGRAFİK BÖLÜMLEME</div>
              <ul class="clean-list mt-4">
                <li><strong>Yaş (● IceFlow):</strong> 18–38 yaş arası aktif genç profesyoneller ve üniversite öğrencileri (kadın &amp; erkek dengeli).</li>
                <li><strong>Gelir &amp; Eğitim:</strong> Orta-üst / üst gelir (~2.900–3.499 TL veya 6 taksitle erişilebilir premium segment).</li>
              </ul>
            </div>

            <div class="card p-12">
              <div class="card-kicker">3 · PSİKOGRAFİK BÖLÜMLEME</div>
              <ul class="clean-list mt-4">
                <li><strong>Sosyal Sınıf:</strong> Orta-üst ve üst sosyal sınıf.</li>
                <li><strong>Yaşam Tarzı (● IceFlow):</strong> Fitness/pilates/koşu yapan, gün boyu hareketli, pratik ve sıfır-plastik bilinci yüksek bireyler.</li>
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
                <p style="font-size:11.3px; margin-top:3px;"><strong>● IceFlow faydası:</strong> Çantada tam sızdırmazlık, tek elle flip pipet, 48 sa buz, katlanır sap, bulaşık makinesi kolaylığı.</p>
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
                <p style="font-size:11.3px; margin-top:3px;"><em>Güçlü sadıklar</em> (Stanley Club [küresel] / koleksiyoner), <em>değişken sadıklar</em> (Owala geçişkenleri), <em>sadık olmayanlar</em>.</p>
              </div>
            </div>
          </div>

          <div class="card card-stone p-12 anim d4" style="gap:6px;">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
              <span class="card-kicker" style="margin:0;">ETKİLİ BÖLÜMÜN 5 KRİTERİ (s. 208) · STANLEY KANITI</span>
              <span class="badge badge-copper" style="font-size:10px;">En Belirleyici Değişken: Davranışsal (Fayda &amp; Vesile)</span>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <span class="badge badge-pine">✓ 1. Ölçülebilir (gelir/yaş verisi)</span>
              <span class="badge badge-pine">✓ 2. Ulaşılabilir (Boyner/dijital)</span>
              <span class="badge badge-pine">✓ 3. Yeterli Büyüklükte (kentli/B2B)</span>
              <span class="badge badge-pine">✓ 4. Farklılaştırılabilir (ayrı mesaj)</span>
              <span class="badge badge-pine">✓ 5. Uygulanabilir (her bölüme seri)</span>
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
            <p class="slide-subtitle"><strong>Stanley markası</strong> tüm pazarda <em>Farklılaştırılmış Pazarlama</em> uygular; seçili ürünümüz <strong>IceFlow Flip Straw (0,89 L)</strong> ise 3. segmentte derinleşir.</p>
          </div>
          <div class="head-badges"><span class="badge badge-copper">● ICEFLOW: SEGMENT 03 AMİRALİ</span><span class="badge badge-pine">← Geniş · Dar →</span></div>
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
            <div class="card interactive is-hero-seg">
              <div class="seg-prod-stage">
                <img src="assets/products/iceflow.png" alt="Stanley IceFlow Flip Straw 0,89 L" />
                <img src="assets/products/aerolight.png" alt="Stanley AeroLight Transit" />
              </div>
              <div class="card-kicker" style="color:var(--copper-600);">● ICEFLOW BURADA · SEGMENT 03</div>
              <div class="card-title">Sporcular &amp; Aktif Şehirli</div>
              <p><strong>Amiral Ürün:</strong> <strong>IceFlow Flip Straw (0,89 L)</strong> &amp; 2.0 AeroLight</p>
              <p><strong>Mesaj:</strong> <em>“Çantada sıfır sızıntı, sporda ve yolda 48 saat buzlu hidrasyon.”</em></p>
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
                  <li><strong>2. Fiyat Sinyali:</strong> IceFlow’un <strong>~2.900–3.499 TL</strong> bandı premium kalite sinyali verirken Quencher’dan daha erişilebilir giriş sunar.</li>
                  <li><strong>3. Ürün Tasarımı &amp; Ambalaj:</strong> Entegre flip-straw, üstten katlanır taşıma sapı, daraltılmış bardaklık tabanı ve canlı spor renkleri.</li>
                  <li><strong>4. Mağaza / Kanal Deneyimi:</strong> <code>tr.stanley1913.com</code>, Target, Beymen ve Boyner seçkin rafları (vs sahte pazaryerinin algı aşındırması).</li>
                  <li><strong>5. Reklam &amp; Ünlü Yüzler:</strong> Messi, Olivia Rodrigo, Starbucks ve Barbie iş birlikleri.</li>
                  <li><strong>6. Kullanıcı Yorumları &amp; Viral Kanıt:</strong> Yanan araba videosu (+ güven) vs XRF kurşun testi (− endişe).</li>
                </ul>
              </div>

              <div class="card card-pine p-12" data-inspect-output="pmap">
                <div class="tab-panel active" data-inspect-pane="stanley-ice">
                  <div class="pmap-prod-row">
                    <div class="pmap-thumb"><img src="assets/products/iceflow.png" alt="Stanley IceFlow Flip Straw 0,89 L" /></div>
                    <div>
                      <div class="card-kicker">● SEÇİLİ ÜRÜN · STANLEY ICEFLOW FLIP STRAW (0,89 L)</div>
                      <p style="margin-top:3px;"><strong>Sağ Üst (~2.900–3.499 TL):</strong> Quencher’dan daha erişilebilir fiyatta tam sızdırmaz spor matarası. Birebir rakip: aynı fiyat bandındaki <em>Owala FreeSip</em>.</p>
                    </div>
                  </div>
                </div>
                <div class="tab-panel" data-inspect-pane="stanley-q">
                  <div class="pmap-prod-row">
                    <div class="pmap-thumb"><img src="assets/products/quencher-protour.png" alt="Stanley Quencher ProTour" /></div>
                    <div>
                      <div class="card-kicker">STANLEY QUENCHER H2.0 / PROTOUR (~3.500–4.100 TL)</div>
                      <p style="margin-top:3px;"><strong>Sağ Üst (Yaşam Tarzı İkonu):</strong> Daha büyük (1,18 L) ve yüksek fiyatlı; H2.0 sızdırma açığını IceFlow ve ProTour kapatıyor.</p>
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
            <div class="svg-stage anim d3" style="flex-direction:column; gap:5px; padding:10px 14px;">
              <svg viewBox="0 0 560 406" style="max-height:380px;" aria-label="Stanley ve Rakipleri Algı Haritası">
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
                <text x="280" y="401" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="700" fill="#5a6c62">TEMEL İŞLEV · DÜŞÜK PRESTİJ</text>
                <text x="52" y="192" text-anchor="start" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#5a6c62">UYGUN FİYAT</text>
                <text x="510" y="192" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#a8611a">PREMİUM FİYAT</text>
                <!-- Real TR TL Scale Ticks along X Axis -->
                <text x="84" y="217" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.8" font-weight="700" fill="#5a6c62">500 TL</text>
                <text x="190" y="217" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.8" font-weight="700" fill="#5a6c62">1.500 TL</text>
                <rect x="252" y="206" width="56" height="14" rx="4" fill="#ffffff" opacity="0.92" />
                <text x="280" y="217" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.8" font-weight="700" fill="#141f19">2.500 TL</text>
                <text x="386" y="217" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.8" font-weight="700" fill="#a8611a">3.500 TL</text>
                <text x="486" y="217" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.8" font-weight="700" fill="#a8611a">5.000 TL+</text>

                <!-- Brand Nodes -->
                <g class="map-node active" data-inspect-group="pmap" data-inspect-key="stanley-ice" transform="translate(352, 82)">
                  <circle class="ring" r="33" fill="none" stroke="#c77b2c" stroke-width="3.2" />
                  <circle r="27" fill="#1b3b2b" />
                  <text y="-2" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">STANLEY</text>
                  <text y="10" text-anchor="middle" font-size="8.8" font-weight="700" fill="#f3c485">IceFlow ★</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="stanley-q" transform="translate(420, 74)">
                  <circle class="ring" r="24" fill="none" stroke="#25503b" stroke-width="2" opacity="0.35" />
                  <circle r="20" fill="#25503b" />
                  <text y="-1" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fff">Stanley</text>
                  <text y="9" text-anchor="middle" font-size="7.6" fill="#f3c485">Quencher</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="stanley-c" transform="translate(446, 128)">
                  <circle class="ring" r="23" fill="none" stroke="#1b3b2b" stroke-width="2" opacity="0.35" />
                  <circle r="19" fill="#2c5e45" />
                  <text y="-1" text-anchor="middle" font-size="8.2" font-weight="800" fill="#fff">Stanley</text>
                  <text y="9" text-anchor="middle" font-size="7.8" fill="#d7eee0">Classic</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="yeti" transform="translate(486, 72)">
                  <circle class="ring" r="23" fill="none" stroke="#2a4d69" stroke-width="2" opacity="0.35" />
                  <circle r="19" fill="#2a4d69" />
                  <text y="4" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff">YETI</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="hydro" transform="translate(384, 152)">
                  <circle class="ring" r="22" fill="none" stroke="#31694d" stroke-width="2" opacity="0.35" />
                  <circle r="18" fill="#478063" />
                  <text y="-1" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">Hydro</text>
                  <text y="9" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fff">Flask</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="owala" transform="translate(306, 126)">
                  <circle class="ring" r="23" fill="none" stroke="#c4564d" stroke-width="2" opacity="0.4" />
                  <circle r="19" fill="#c4564d" />
                  <text y="4" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">Owala</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="thermos" transform="translate(216, 154)">
                  <circle class="ring" r="24" fill="none" stroke="#5a6c62" stroke-width="2" opacity="0.35" />
                  <circle r="20" fill="#5a6c62" />
                  <text y="-1" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Thermos</text>
                  <text y="9" text-anchor="middle" font-size="7.5" fill="#e6efe9">/ Contigo</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="quechua" transform="translate(142, 258)">
                  <circle class="ring" r="30" fill="none" stroke="#6e7d74" stroke-width="2" opacity="0.35" />
                  <circle r="25" fill="#6e7d74" />
                  <text y="-2" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">Decathlon</text>
                  <text y="9" text-anchor="middle" font-size="7.5" fill="#eef3f0">Quechua</text>
                </g>

                <g class="map-node" data-inspect-group="pmap" data-inspect-key="fake" transform="translate(114, 336)">
                  <circle class="ring" r="29" fill="none" stroke="#a93f37" stroke-width="2" opacity="0.35" />
                  <circle r="24" fill="#b86b65" />
                  <text y="-2" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">İsimsiz /</text>
                  <text y="9" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Sahte</text>
                </g>
              </svg>
              <div class="pmap-meta-note">
                <strong>IceFlow Savunma Boşluğu:</strong> ~3.100 TL bandında tam sızdırmaz + 48 sa buz + bağımsız kurşunsuz sertifikalı + ömür boyu garantili kolay pipetli alan. · <em>Yatay eksen Aralık 2026 TR taraması; dikey eksen nitel grup değerlendirmesidir (anket verisi değildir).</em>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 7, s. 218 · Algıyı etkileyen 6 unsur, TR fiyat eksenli konumlandırma haritası ve pazar boşluğu</span>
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
            <p><strong>ICEFLOW KONUMLANDIRMA İFADESİ (KİTAP KALIBI):</strong> <em>“Spor salonundan şehir içi ulaşıma gün boyu hareket hâlinde olan, çantasında tek damla sızıntı istemeyen aktif tüketiciler için <strong>Stanley IceFlow™ Flip Straw (0,89 L)</strong>, entegre sızdırmaz pipeti, katlanabilir sapı ve 48 saat buz tutan 1913 vakum çeliği sayesinde <strong>en dayanıklı ve pratik aktif hidrasyon matarasıdır</strong>.”</em></p>
          </div>

          <div class="grid-2 anim d3">
            <!-- 3 Positioning Levels -->
            <div class="card">
              <div class="card-kicker">MARKA KONUMLANDIRMANIN 3 DÜZEYİ</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Ürün Özellikleri (En Kolay Taklit Edilen):</strong> 0,89 L %90 geri dönüştürülmüş 18/8 çelik, flip-straw kapak, katlanır sap, daraltılmış taban.</li>
                <li><strong>2. Arzulanan Faydalar (Orta Düzey):</strong> Çantada sıfır sızıntı, tek elle su içme, 12 sa soğuk / 48 sa buz, bulaşık makinesi kolaylığı.</li>
                <li><strong>3. Güçlü İnançlar ve Değerler (En Güçlü · Taklidi En Zor ★):</strong> <em>“Hareket hâlinde sağlıklı, plastikten arınmış ve ömür boyu süren bilinçli yaşam.”</em></li>
              </ul>
            </div>

            <!-- Visual 3x3 Value Proposition Matrix (Kotler Fig. 7.4) -->
            <div class="card card-copper" style="padding:11px 14px; gap:6px;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
                <span class="card-kicker" style="margin:0;">5 DEĞER ÖNERİSİ · 3×3 FİYAT × FAYDA MATRİSİ</span>
                <span class="badge badge-pine" style="font-size:9.5px; padding:2px 7px;">IceFlow: Daha Fazlasına Daha Fazla</span>
              </div>
              <div class="vp-matrix">
                <div class="vp-corner">FAYDA ↓ / FİYAT →</div>
                <div class="vp-col-h">Daha Pahalı</div>
                <div class="vp-col-h">Aynı Fiyat</div>
                <div class="vp-col-h">Daha Ucuz</div>

                <div class="vp-row-h">Daha Çok</div>
                <div class="vp-cell vp-stanley"><strong>★ IceFlow / YETI</strong><span>Daha fazlasına daha fazla</span></div>
                <div class="vp-cell vp-win"><strong>Owala FreeSip</strong><span>Daha fazlasına aynı fiyat</span></div>
                <div class="vp-cell vp-win"><strong>Zor sürdürülebilir</strong><span>Daha fazlasına daha az</span></div>

                <div class="vp-row-h">Aynı</div>
                <div class="vp-cell vp-lose">Değer kaybı</div>
                <div class="vp-cell vp-mid">Eşdeğer teklif</div>
                <div class="vp-cell vp-win"><strong>Thermos / Contigo</strong><span>Aynısına daha az</span></div>

                <div class="vp-row-h">Daha Az</div>
                <div class="vp-cell vp-lose">Değer kaybı</div>
                <div class="vp-cell vp-lose">Değer kaybı</div>
                <div class="vp-cell vp-win"><strong>Decathlon / Giriş</strong><span>Daha azına çok daha az</span></div>
              </div>
              <p style="font-size:11px; line-height:1.35;"><strong>⚠ IceFlow Riskleri:</strong> Aynı fiyattaki Owala FreeSip’in kurşunsuz/hafiflik atağı, enflasyonda fiyat hassasiyeti, sahte ilanlar ve sıcak içecek kısıtı bu konumu zorlar.</p>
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
                <p style="font-size:11.3px;">Entegre sızdırmaz <strong>flip-straw</strong> kapak, katlanır sap, 48 sa buzlu vakum çelik, %90 geri dön. malzeme &amp; <em>IceFlow 2.0</em> hafifliği.</p>
              </div>
              <div class="card card-stone p-12">
                <div class="card-kicker">DESTEKLEYİCİ</div>
                <div class="fw-700" style="font-size:13.5px;">2. Hizmet</div>
                <p style="font-size:11.3px;">Built for Life® ömür boyu garanti, ücretsiz kapak değişimi ve <code>tr.stanley1913.com</code> teknik servis desteği.</p>
              </div>
              <div class="card card-stone p-12">
                <div class="card-kicker">DESTEKLEYİCİ</div>
                <div class="fw-700" style="font-size:13.5px;">3. İmaj</div>
                <p style="font-size:11.3px;">113 yıllık miras, kanatlı ayı sembolü, Messi &amp; Starbucks iş birlikleri.</p>
              </div>
              <div class="card card-stone p-12">
                <div class="card-kicker">DESTEKLEYİCİ</div>
                <div class="fw-700" style="font-size:13.5px;">4. Kanal</div>
                <p style="font-size:11.3px;"><code>tr.stanley1913.com</code>, Target, Beymen, Boyner ve REI seçkin dağıtım kapsamı.</p>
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
      title: 'IceFlow™ Flip Straw İçin Öncelikli Stratejik Aksiyonlar',
      summary: 'IceFlow bulgularına bağlı 4 somut aksiyon · Kavram · Ölçülebilir KPI & ROMI',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">SONUÇ · ICEFLOW FLIP STRAW STRATEJİK ÖNERİLERİ · KPI &amp; ROMI</div>
            <h2 class="slide-title">IceFlow™ Flip Straw İçin 4 Öncelikli Aksiyon</h2>
            <p class="slide-subtitle">Havada kalan genel öneriler yerine her aksiyon <strong>[Analiz Bulgusu → Somut Hamle → Kavram → Ölçülebilir Gösterge]</strong> zincirine bağlandı.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">ROMI = Net Pazarlama Getirisi / Yatırım</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-2 flex-1 anim d2">
            <div class="card interactive" style="border-left:5px solid var(--rose-500);">
              <div class="card-kicker" style="color:var(--rose-600);">AKSİYON 01 · GÜVEN &amp; SAHTE ICEFLOW KALKANI</div>
              <div class="card-title">Kurşunsuz Sertifika + Anlık Dinamik QR Doğrulama (Yeni)</div>
              <p><strong>Bulgu:</strong> Pazaryerlerindeki sahte IceFlow ilanları, kurşun algısı ve fatura bazlı garantide ürün doğrulama eksikliği algılanan riski artırıyor.</p>
              <p><strong>Aksiyon:</strong> Bağımsız <em>kurşunsuz vakum sertifikası</em> yayımlamak + <code>tr.stanley1913.com</code> üzerinden kutu/taban anlık QR orijinallik doğrulaması başlatmak.</p>
              <div class="mt-4"><span class="badge badge-pine">Kavram: Proaktif Yanıt &amp; Algı</span> <span class="badge badge-copper">KPI: QR aktivasyon oranı, güven skoru</span></div>
            </div>

            <div class="card interactive" style="border-left:5px solid var(--pine-700);">
              <div class="card-kicker">AKSİYON 02 · OWALA KARŞI HAMLESİ &amp; DENENEBİLİRLİK</div>
              <div class="card-title">Spor Salonu/Boyner Deneme Standı + IceFlow 2.0 Geçişi</div>
              <p><strong>Bulgu:</strong> İlk kullanımda pipet sertliği/vakum şikâyetleri, ~600 g ağırlık ve aynı fiyattaki Owala FreeSip BCG’de Yıldız’a geçişi frenliyor.</p>
              <p><strong>Aksiyon:</strong> Boyner ve spor salonlarında “ters çevir &amp; tek elle dene” standı + %33 hafif <strong>IceFlow 2.0 AeroLight</strong> ve QR bakım rehberini yaygınlaştırmak.</p>
              <div class="mt-4"><span class="badge badge-pine">Kavram: Benimseme &amp; Ürün Geliştirme</span> <span class="badge badge-copper">KPI: Deneme→satış, şikâyet azalışı</span></div>
            </div>

            <div class="card interactive" style="border-left:5px solid var(--copper-500);">
              <div class="card-kicker">AKSİYON 03 · KIŞ MEVSİMSELLİĞİNİ ÇAPRAZ SATIŞA ÇEVİRME</div>
              <div class="card-title">Soğuktan Sıcağa CLV Köprüsü &amp; Türkiye Take Back</div>
              <p><strong>Bulgu:</strong> IceFlow’un yalnızca soğuk içecek kısıtı kış talebini daraltırken, sezonluk renk drop’ları sürdürülebilirlik söylemiyle çelişiyor.</p>
              <p><strong>Aksiyon:</strong> QR kayıtlı IceFlow sahiplerine sonbaharda <em>AeroLight/Classic sıcak termos %15 çapraz satış</em> + modüler yedek pipet/taban + TR Take Back döngüsü.</p>
              <div class="mt-4"><span class="badge badge-pine">Kavram: CLV, Müşteri Payı &amp; Sürdürülebilirlik</span> <span class="badge badge-copper">KPI: 2. ürün dönüşümü, CLV, geri dönüşüm</span></div>
            </div>

            <div class="card interactive" style="border-left:5px solid var(--slate-700);">
              <div class="card-kicker" style="color:var(--slate-700);">AKSİYON 04 · PAZARYERİ CRM KÖR NOKTASI &amp; KURUMSAL WELLNESS</div>
              <div class="card-title">İsteğe Bağlı QR Kaydına Ücretsiz Yedek Pipet + B2B Sistem Alım</div>
              <p><strong>Bulgu:</strong> Mevcutta ürün kaydı gerekmediğinden Trendyol/Boyner alıcıları <code>tr.stanley1913.com</code> CRM’ine girmiyor (PBS kör noktası); kurumsal wellness pazarı hızla büyüyor.</p>
              <p><strong>Aksiyon:</strong> Kutu içi isteğe bağlı QR kaydı yapana ücretsiz yedek pipet teşviki (CRM kazanımı) + şirket ve spor kulüplerine <em>logolu IceFlow anahtar teslim</em> B2B paketi.</p>
              <div class="mt-4"><span class="badge badge-pine">Kavram: PBS/CRM &amp; B2B Sistem Alım</span> <span class="badge badge-copper">KPI: Pazaryeri QR kaydı, B2B ciro payı, ROMI</span></div>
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
                  <li><strong>Stanley 1913 Resmi Yayınlar:</strong> <em>IceFlow™ Flip Straw Tumbler 0,89 L (30 oz) &amp; IceFlow 2.0 AeroLight</em> teknik özellikleri, Mission, <em>Built for Life®</em> ve %90 Recycled Steel (stanley1913.com).</li>
                  <li><strong>ABD Tüketici Ürün Güvenliği Komisyonu (CPSC, Aralık 2024):</strong> 2,6 Milyon Switchback &amp; Trigger Action Kapak Geri Çağırma Bülteni.</li>
                  <li><strong>Fast Company, Fortune, Forbes &amp; Modern Retail (2024–2026):</strong> Stanley ciro büyümesi ($73M→$800M+), Terence Reilly → Matt Navarro liderlik geçişi, kurşun lehim davaları ve Owala/YETI rekabeti.</li>
                  <li><strong>PR Newswire (Kasım 2024):</strong> Lionel Messi × Stanley 1913 iş birliği ve Quencher ProTour Flip Straw lansmanı.</li>
                  <li><strong>Rakip Resmi Beyanları:</strong> YETI (SEC Filings), Hydro Flask &amp; Thermos resmi misyon belgeleri.</li>
                  <li><strong>Türkiye Pazarı &amp; Makro Veriler (Aralık 2026):</strong> <code>tr.stanley1913.com</code> resmî TR mağaza &amp; garanti portalı (operasyon/distribütör: Kutupayısı), Boyner, Trendyol, Akakçe, Cimri &amp; Şikayetvar <em>IceFlow 0,89 L</em> taraması; TÜİK Kasım 2026 TÜFE (%30,08) ve 31 Aralık 2025 ilave gümrük vergisi kararı.</li>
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
                <div class="card-title" style="color:#fff; margin-top:2px;">STANLEY 1913 · IceFlow™ Flip Straw (0,89 L)</div>
                <p style="margin-top:3px;">${M.course || 'MBA 668 – Pazarlama İlkeleri · Prof. Dr. Leyla Özer'}<br/>${M.university || 'Hacettepe Üniversitesi'} · ${M.date || 'Aralık 2026'}</p>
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
