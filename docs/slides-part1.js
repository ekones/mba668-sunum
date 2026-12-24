/* ============================================================================
   STANLEY 1913 · Interactive Slides Part 1 (Slides 01–16)
   ============================================================================ */

(function () {
  const M = window.DECK_META || {};

  window.SLIDES_PART1 = [
    /* ======================================================================
       SLIDE 01 · KAPAK (COVER)
       ====================================================================== */
    {
      chapterCode: '00',
      chapter: 'Kapak',
      title: 'STANLEY 1913 · IceFlow™ Flip Straw Pazarlama Analizi',
      summary: 'IceFlow Flip Straw (0,89 L) odaklı bütüncül pazarlama ilkeleri incelemesi',
      theme: 'dark',
      html: `
        <div class="cover-layout">
          <div>
            <div class="cover-kicker anim d1">
              <span>●</span> ${M.course || 'MBA 668 – PAZARLAMA İLKELERİ · PROF. DR. LEYLA ÖZER'}
            </div>
            <h1 class="cover-title anim d2" style="font-size:clamp(38px,4.5vw,58px);">
              STANLEY <span>IceFlow™</span><br/>Flip Straw
            </h1>
            <p class="cover-lead anim d3">
              <strong>Çantada sıfır sızıntı, 48 saat buzlu hidrasyon:</strong> Stanley 1913 çatısı altında
              <strong>IceFlow™ Flip Straw (0,89 L / 30 oz)</strong> ürününün Kotler &amp; Armstrong (Bölüm 1–7)
              ve Stratejik Büyüme Çerçevesi kapsamında bütüncül pazarlama analizi.
            </p>
            <div class="cover-kpis anim d4">
              <div class="cover-kpi">
                <div class="cover-kpi-val" data-count="48" data-suffix=" Sa">0 Sa</div>
                <div class="cover-kpi-lbl">Buzlu (12 sa soğuk) koruma</div>
              </div>
              <div class="cover-kpi">
                <div class="cover-kpi-val" data-count="890" data-suffix=" ml">0 ml</div>
                <div class="cover-kpi-lbl">0,89 L (30 oz) · ~600 g</div>
              </div>
              <div class="cover-kpi">
                <div class="cover-kpi-val" data-count="90" data-prefix="%" data-suffix="">%0</div>
                <div class="cover-kpi-lbl">Geri dönüştürülmüş 18/8 çelik</div>
              </div>
              <div class="cover-kpi">
                <div class="cover-kpi-val" data-count="113" data-suffix=" Yıl">0 Yıl</div>
                <div class="cover-kpi-lbl">1913 mirası · Built for Life®</div>
              </div>
            </div>
            <div class="cover-meta anim d5">
              <span>${M.university || 'Hacettepe Üniversitesi'}</span>
              <span>·</span>
              <span>${M.date || 'Aralık 2026'}</span>
              <span>·</span>
              <button class="badge badge-glass" data-jump="2">Yol Haritasına Geç →</button>
            </div>
          </div>

          <div class="cover-visual-frame product-hero anim d3">
            <span class="cover-hero-pin">● SEÇİLİ ÜRÜN · 0,89 L (30 OZ)</span>
            <img src="assets/products/iceflow.png" alt="Stanley IceFlow Flip Straw 0,89 L Sızdırmaz Pipetli Termos Bardak" />
            <div class="cover-visual-caption">
              <span><strong>IceFlow™ Flip Straw</strong> · Sızdırmaz Pipet · Katlanır Sap</span>
              <span class="mono" style="color:#f3c485;">~2.900–3.499 TL</span>
            </div>
          </div>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 02 · YOL HARİTASI
       ====================================================================== */
    {
      chapterCode: '00',
      chapter: 'Yol Haritası',
      title: 'Ne Konuşacağız?',
      summary: '12 modül · Kotler & Armstrong Bölüm 1–7 ve Büyüme Stratejileri',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">YOL HARİTASI · 12 MODÜL</div>
            <h2 class="slide-title">Ne Konuşacağız?</h2>
            <p class="slide-subtitle">Stanley 1913 çatısı altında <strong>IceFlow™ Flip Straw (0,89 L)</strong> ürününün 12 ana modülde incelenmesi. Herhangi bir modüle tıklayarak doğrudan geçebilirsiniz.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Kotler &amp; Armstrong · 16. Baskı</span>
            <span class="badge badge-copper">12 Modül · 34 Slayt</span>
          </div>
        </div>

        <div class="roadmap-grid anim d2">
          <button class="roadmap-card" data-jump="3">
            <div class="roadmap-num">01</div>
            <div><div class="roadmap-title">Marka &amp; Ürünümüz: IceFlow</div><div class="roadmap-desc">1913’ten 2026’ya Stanley mirası ve portföy içinde IceFlow’un yeri</div></div>
            <div class="roadmap-meta"><span>Slayt 03</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="4">
            <div class="roadmap-num">02</div>
            <div><div class="roadmap-title">İhtiyaç, İstek, Talep</div><div class="roadmap-desc">Pazar = Müşteri + Tüketici, pazar sunumu ve miyopi</div></div>
            <div class="roadmap-meta"><span>Slayt 04</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="5">
            <div class="roadmap-num">03</div>
            <div><div class="roadmap-title">Felsefe, Değer &amp; Sürdürülebilirlik</div><div class="roadmap-desc">Modern vs Toplumsal değerlendirmesi, CLV ve 3 ayak</div></div>
            <div class="roadmap-meta"><span>Slayt 05–07</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="8">
            <div class="roadmap-num">04</div>
            <div><div class="roadmap-title">CRM &amp; Sadakat Grupları</div><div class="roadmap-desc">IceFlow algılanan değeri, TR şikâyetleri, tr.stanley1913.com garanti ve 4 sadakat grubu</div></div>
            <div class="roadmap-meta"><span>Slayt 08–09</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="10">
            <div class="roadmap-num">05</div>
            <div><div class="roadmap-title">Misyon ve Vizyon</div><div class="roadmap-desc">Resmi Stanley misyonu, 4 soru, 5 ölçüt ve rakip misyonları (YETI/Hydro Flask/Thermos)</div></div>
            <div class="roadmap-meta"><span>Slayt 10</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="11">
            <div class="roadmap-num">06</div>
            <div><div class="roadmap-title">BCG &amp; Ansoff Matrisi</div><div class="roadmap-desc">IceFlow = BCG Soru İşareti → Yıldız &amp; Ansoff Ürün Geliştirme konumu</div></div>
            <div class="roadmap-meta"><span>Slayt 11–12</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="13">
            <div class="roadmap-num">07</div>
            <div><div class="roadmap-title">Mikro &amp; Makro Çevre</div><div class="roadmap-desc">6 yakın aktör ve 6 makro gücün stratejik etkileri</div></div>
            <div class="roadmap-meta"><span>Slayt 13–14</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="15">
            <div class="roadmap-num">08</div>
            <div><div class="roadmap-title">SWOT &amp; Stratejik Yanıt</div><div class="roadmap-desc">İç/Dış ayrımı, S+O eşleştirme ve Reaktif vs Proaktif yanıt</div></div>
            <div class="roadmap-meta"><span>Slayt 15–16</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="17">
            <div class="roadmap-num">09</div>
            <div><div class="roadmap-title">PBS &amp; Araştırma Tasarımı</div><div class="roadmap-desc">PBS bilgi akışı, 4 veri yöntemi, Keşifsel→Tanımlayıcı→Nedensel + KVKK</div></div>
            <div class="roadmap-meta"><span>Slayt 17–18</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="19">
            <div class="roadmap-num">10</div>
            <div><div class="roadmap-title">Tüketici Davranışı &amp; Benimseme</div><div class="roadmap-desc">IceFlow alıcısı (Selin, 29), engelleyici inançlar, karar süreci ve Rogers eğrisi</div></div>
            <div class="roadmap-meta"><span>Slayt 19–25</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="26">
            <div class="roadmap-num">11</div>
            <div><div class="roadmap-title">Endüstriyel (B2B) Pazar</div><div class="roadmap-desc">5 fark, türetilmiş talep, 4 alım tipi, satın alma merkezi ve 8 aşama</div></div>
            <div class="roadmap-meta"><span>Slayt 26–28</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="29">
            <div class="roadmap-num">12</div>
            <div><div class="roadmap-title">STP, Algı Haritası &amp; Aksiyonlar</div><div class="roadmap-desc">Bölümleme, hedefleme, algı haritası, 3×3 değer önerisi ve KPI/ROMI</div></div>
            <div class="roadmap-meta"><span>Slayt 29–34</span><span>→</span></div>
          </button>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 03 · ŞİRKET TARİHÇESİ & BÜYÜME EĞRİSİ
       ====================================================================== */
    {
      chapterCode: '01',
      chapter: 'Tarihçe',
      title: 'Stanley 1913 Mirası ve Ürünümüz: IceFlow™ Flip Straw',
      summary: '1913–2026 marka dönüşümü ve 4 ürün ailesi içinde IceFlow (0,89 L) konumu',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">01 · MARKA TARİHÇESİ &amp; ÜRÜNÜMÜZ · ICEFLOW FLIP STRAW</div>
            <h2 class="slide-title">Stanley Mirası ve Ürünümüz: IceFlow™ Flip Straw</h2>
            <p class="slide-subtitle">113 yıllık çelik mirası içinde <strong>IceFlow Flip Straw (0,89 L)</strong> sızdırmaz spor &amp; aktif yaşam giriş kapısıdır. Dönüm noktalarına tıklayın.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Çatı Şirket: PMI Worldwide (HAVI)</span>
            <span class="badge badge-copper">TR Resmî Mağaza: tr.stanley1913.com</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="timeline-strip anim d2">
            <button class="tl-node active" data-inspect-group="tl" data-inspect-key="1913">
              <div class="tl-year">1913</div><div class="tl-short">Çelik Vakum İcadı</div>
            </button>
            <button class="tl-node" data-inspect-group="tl" data-inspect-key="2002">
              <div class="tl-year">2002</div><div class="tl-short">PMI Worldwide</div>
            </button>
            <button class="tl-node" data-inspect-group="tl" data-inspect-key="2017">
              <div class="tl-year">2017</div><div class="tl-short">The Buy Guide Kıvılcımı</div>
            </button>
            <button class="tl-node" data-inspect-group="tl" data-inspect-key="2020">
              <div class="tl-year">2020</div><div class="tl-short">Terence Reilly &amp; Pivot</div>
            </button>
            <button class="tl-node" data-inspect-group="tl" data-inspect-key="2023">
              <div class="tl-year">2023</div><div class="tl-short">Yanan Araba &amp; $750M</div>
            </button>
            <button class="tl-node" data-inspect-group="tl" data-inspect-key="2024">
              <div class="tl-year">2024–26</div><div class="tl-short">Matt Navarro &amp; Küreselleşme</div>
            </button>
          </div>

          <div class="split-55-45 flex-1 anim d3">
            <div style="display:flex; flex-direction:column; gap:12px;">
              <div class="card card-pine" data-inspect-output="tl">
                <div class="tab-panel active" data-inspect-pane="1913">
                  <div class="card-kicker">1913 · GREAT BARRINGTON, ABD</div>
                  <div class="card-title" style="color:#fff; margin-top:4px;">William Stanley Jr. ilk tamamen çelik vakumlu termosu icat etti</div>
                  <p style="margin-top:6px;">Cam hazneli kırılgan termosların yerine çift duvarlı çelik + vakum yalıtımını birleştirerek II. Dünya Savaşı pilotlarından inşaat işçilerine ve kampçılara uzanan <strong>"ömür boyu kırılmaz"</strong> mirası başlattı.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="2002">
                  <div class="card-kicker">2002 · SEATTLE, ABD</div>
                  <div class="card-title" style="color:#fff; margin-top:4px;">Pacific Market International (PMI) satın aldı</div>
                  <p style="margin-top:6px;">Seattle merkezli PMI Worldwide (2021’den beri HAVI Group iştiraki) markayı küresel tedarik ve perakende ağına taşıdı. 2016’da 40 oz Adventure Quencher çıktı ama ilk yıllarda durgun kaldı.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="2017">
                  <div class="card-kicker">2017–2019 · KADIN KİTLENİN KEŞFİ</div>
                  <div class="card-title" style="color:#fff; margin-top:4px;">The Buy Guide blogu Quencher’ı yeniden diriltti</div>
                  <p style="margin-top:6px;">Stanley, Quencher’ı üretimden kaldırmayı planlarken Utah’lı üç kadın girişimcinin (<em>The Buy Guide</em>) 5.000 adetlik toptan siparişi günler içinde tükendi; pazarın asıl potansiyeli ortaya çıktı.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="2020">
                  <div class="card-kicker">2020–2022 · PAZARLAMA DÖNÜŞÜMÜ</div>
                  <div class="card-title" style="color:#fff; margin-top:4px;">Eski Crocs CMO’su Terence Reilly CEO oldu</div>
                  <p style="margin-top:6px;">Outdoor/erkek odağı yanına <strong>kadın yaşam tarzı, pastel renk paletleri, TikTok #WaterTok ve sınırlı üretim (scarcity drop)</strong> stratejisi eklendi. Ciro 2019’daki ~$73M’dan 2022’de ~$402M’a fırladı.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="2023">
                  <div class="card-kicker">KASIM 2023 · VİRAL EFSANE</div>
                  <div class="card-title" style="color:#fff; margin-top:4px;">Yanan arabadan buzları erimeden çıkan bardak &amp; ~$750M ciro</div>
                  <p style="margin-top:6px;">Tamamen yanan bir araçta içi hâlâ buzlu kalan Stanley videosu 90M+ izlendi. Reilly’nin kullanıcıya yeni araç hediye etmesiyle marka tarihinin en yüksek organik erişimine ulaşıldı.</p>
                </div>
                <div class="tab-panel" data-inspect-pane="2024">
                  <div class="card-kicker">2024–2026 · YENİDEN YAPILANMA &amp; DENGELENME</div>
                  <div class="card-title" style="color:#fff; margin-top:4px;">Matt Navarro dönemi: $800M+, Messi, ProTour &amp; Kriz Yönetimi</div>
                  <p style="margin-top:6px;">2024’te ciro $800M’ı aşarken kurşun lehim tartışması ve Aralık 2024’teki 2,6M kapak geri çağırma yaşandı. 2025–26’da <strong>sızdırmaz ProTour, Messi iş birliği, Avrupa/Türkiye büyümesi ve çanta/soğutucu çeşitlendirmesi</strong> öne çıktı.</p>
                </div>
              </div>

              <div class="card flex-1">
                <div class="card-kicker">TAHMİNİ YILLIK CİRO BÜYÜMESİ (USD MİLYON · SEKTÖR VERİLERİ)</div>
                <div class="rev-chart">
                  <div class="rev-col"><div class="rev-val">$73M</div><div class="rev-bar" data-bar-height="12%"></div><div class="rev-yr">2019</div></div>
                  <div class="rev-col"><div class="rev-val">$94M</div><div class="rev-bar" data-bar-height="16%"></div><div class="rev-yr">2020</div></div>
                  <div class="rev-col"><div class="rev-val">$194M</div><div class="rev-bar" data-bar-height="29%"></div><div class="rev-yr">2021</div></div>
                  <div class="rev-col"><div class="rev-val">$402M</div><div class="rev-bar" data-bar-height="55%"></div><div class="rev-yr">2022</div></div>
                  <div class="rev-col"><div class="rev-val">$750M</div><div class="rev-bar highlight" data-bar-height="92%"></div><div class="rev-yr">2023</div></div>
                  <div class="rev-col"><div class="rev-val">$800M+</div><div class="rev-bar highlight" data-bar-height="100%"></div><div class="rev-yr">2024</div></div>
                </div>
              </div>
            </div>

            <div class="prod-gallery-card">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <div class="card-kicker" style="margin:0;">STANLEY PORTFÖYÜNDE ICEFLOW’UN YERİ · TR FİYAT MERDİVENİ</div>
                <span class="badge badge-copper" style="font-size:9.8px;">● ICEFLOW BURADA</span>
              </div>
              <div class="prod-gallery-grid">
                <div class="prod-gallery-tile is-hero">
                  <span class="hero-tile-tag">● SEÇİLİ ÜRÜN</span>
                  <img src="assets/products/iceflow.png" alt="Stanley IceFlow Flip Straw Spor Matarası" />
                  <div class="prod-gallery-info">
                    <div class="prod-gallery-name">IceFlow Flip Straw (0,89 L)</div>
                    <div class="prod-gallery-role">12 sa Soğuk · 48 sa Buz · Sızdırmaz</div>
                    <div class="prod-price-pill">~2.900–3.499 TL</div>
                  </div>
                </div>
                <div class="prod-gallery-tile">
                  <img src="assets/products/quencher-h20.png" alt="Stanley Quencher H2.0 FlowState Tumbler" />
                  <div class="prod-gallery-info">
                    <div class="prod-gallery-name">Quencher H2.0 / ProTour</div>
                    <div class="prod-gallery-role">1,18 L · Büyük Masa/Araç</div>
                    <div class="prod-price-pill">~3.500–4.100 TL</div>
                  </div>
                </div>
                <div class="prod-gallery-tile">
                  <img src="assets/products/classic-legendary.png" alt="Stanley Classic Legendary Vakumlu Termos" />
                  <div class="prod-gallery-info">
                    <div class="prod-gallery-name">Classic Legendary</div>
                    <div class="prod-gallery-role">1,0–1,4 L · Sıcak Çay/Kamp</div>
                    <div class="prod-price-pill">~3.800–5.500 TL</div>
                  </div>
                </div>
                <div class="prod-gallery-tile">
                  <img src="assets/products/cooler.png" alt="Stanley Easy Carry Outdoor Cooler 15.1 L" />
                  <div class="prod-gallery-info">
                    <div class="prod-gallery-name">Outdoor Cooler</div>
                    <div class="prod-gallery-role">15,1 L · Toplu Soğutucu</div>
                    <div class="prod-price-pill">~5.800–9.600 TL</div>
                  </div>
                </div>
              </div>
              <div style="font-size:10.6px; line-height:1.32; color:var(--ink-700); background:rgba(27,59,43,0.06); padding:6px 9px; border-radius:8px;">
                <strong>Neden IceFlow?</strong> Sızdırmaz entegre pipeti, katlanır sapı, ~600 g kompakt gövdesi ve daha erişilebilir fiyatıyla <strong>aktif şehir &amp; spor giriş kapısı</strong>dır <em>(yalnızca soğuk içecek içindir; sıcak içecekte Classic/AeroLight devreye girer)</em>.
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Not: Ciro verileri sektör tahminleri; TR fiyatları tr.stanley1913.com (3.329–3.499 TL; operasyon: Kutupayısı), Boyner &amp; Akakçe (Aralık 2026) taramasıdır.</span>
          <span>Bölüm 01 · Tarihçe</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 04 · İHTİYAÇ, İSTEK, TALEP VE PAZAR
       ====================================================================== */
    {
      chapterCode: '02',
      chapter: 'Temel Kavramlar',
      title: 'İhtiyaç, İstek, Talep ve Pazar',
      summary: 'Pazar = Müşteri + Tüketici · Pazar Sunumu · Pazarlama Miyopisi',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">02 · TEMEL KAVRAMLAR · BÖLÜM 1</div>
            <h2 class="slide-title">İhtiyaç, İstek, Talep ve Pazar</h2>
            <p class="slide-subtitle">Pazarlamacılar ihtiyaç yaratmaz; var olan yoksunluk hissini kültür ve kişilikle isteğe, satın alma gücüyle talebe dönüştürür.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Kitap s. 6–8</span>
            <span class="badge badge-copper">Pazar = Müşteri + Tüketici</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-3 anim d2">
            <div class="card interactive">
              <div class="card-kicker">1 · İHTİYAÇ (YOKSUNLUK HİSSİ)</div>
              <div class="card-title">Temel Fizyolojik &amp; Sosyal Gereksinim</div>
              <p>İnsanın mahrumiyet hissettiği durumdur; <strong>pazarlamacı ihtiyaç yaratmaz</strong>, keşfeder.</p>
              <div class="card card-stone p-12 mt-4">
                <div class="card-kicker">ICEFLOW ÖRNEĞİ (MASLOW)</div>
                <p><strong>Fizyolojik:</strong> Spor, ulaşım ve ofiste gün boyu temiz, soğuk su içebilme. <strong>Sosyal/Saygınlık:</strong> Sağlıklı, aktif topluluğa aidiyet ve kendine özen gösterme.</p>
              </div>
            </div>

            <div class="card interactive">
              <div class="card-kicker">2 · İSTEK (KÜLTÜR &amp; KİŞİLİK)</div>
              <div class="card-title">İhtiyacın Biçimlenmiş Hâli</div>
              <p>İhtiyaçların <strong>kültür ve bireysel kişilik</strong> ile somut ürün/markaya yönelmesidir.</p>
              <div class="card card-stone p-12 mt-4">
                <div class="card-kicker">ICEFLOW FLIP STRAW ÖRNEĞİ</div>
                <p><em>“Spor çantamda tek damla sızdırmayan, koşu bandı ve araç bardaklığına sığan, tek elle içilen ve suyumu 48 saat buzlu tutan bir Stanley IceFlow Flip Straw 0,89 L istiyorum.”</em></p>
              </div>
            </div>

            <div class="card interactive">
              <div class="card-kicker">3 · TALEP (SATIN ALMA GÜCÜ)</div>
              <div class="card-title">Ödeme Gücüyle Desteklenen İstek</div>
              <p>Satın alma gücü ve ödeme istekliliği birleştiğinde istek <strong>talebe</strong> dönüşür.</p>
              <div class="card card-copper p-12 mt-4">
                <div class="card-kicker">ICEFLOW &amp; ENFLASYON YORUMU</div>
                <p>Türkiye’de yetkili satıcıda <strong>~2.900–3.499 TL</strong> bandını ödeyebilen/taksitlendirebilen alıcı talebi oluşturur. <strong>Quencher’dan (~3.500–4.100 TL) daha erişilebilir</strong> olsa da enflasyonda ödeme gücü daraldıkça talep sahte ilanlara kayabilir.</p>
              </div>
            </div>
          </div>

          <div class="grid-2 anim d3">
            <div class="card card-pine">
              <div class="card-kicker">PAZAR = MÜŞTERİ + TÜKETİCİ AYRIMI</div>
              <div class="grid-2 mt-4" style="gap:10px;">
                <div style="background:rgba(255,255,255,0.08); padding:10px 12px; border-radius:10px;">
                  <strong style="color:#f3c485; font-size:13px;">Müşteri (Fiili Alıcı)</strong>
                  <p style="margin-top:3px;">Stanley IceFlow Flip Straw’u hâlihazırda satın alan ve kullanan kişiler (ve diğer Stanley serisi sahipleri).</p>
                </div>
                <div style="background:rgba(255,255,255,0.08); padding:10px 12px; border-radius:10px;">
                  <strong style="color:#f3c485; font-size:13px;">Tüketici (Potansiyel Müşteri)</strong>
                  <p style="margin-top:3px;">Rakip marka (YETI, Owala, Hydro Flask, Decathlon) veya tek kullanımlık pet şişe kullanan, ödeme gücü olan alıcılar.</p>
                </div>
              </div>
              <p style="font-size:11.8px; margin-top:4px; opacity:0.85;">⚠ <strong>Not:</strong> 85 milyon nüfus tek başına pazar değildir; satın alma kararı vermeyen bebekler veya evcil hayvanlar tüketici olamaz.</p>
            </div>

            <div class="card">
              <div class="card-kicker">PAZAR SUNUMU &amp; PAZARLAMA MİYOPİSİ</div>
              <ul class="clean-list mt-4">
                <li><strong>Pazar Sunumu (Ürün + Hizmet + Deneyim):</strong> IceFlow yalnızca çelik bir matara değil; <em>çantada sıfır sızıntı güveni, Built for Life® ömür boyu garanti, tr.stanley1913.com teknik servis güvencesi ve aktif sağlıklı yaşam deneyimi</em> sunar.</li>
                <li><strong>Pazarlama Miyopisi (Miyopluk):</strong> Yalnızca “klasik sıcak kamp termosu üretiyoruz” darlığında kalsaydı spor ve günlük soğuk su pazarını kaçıracaktı. <em>“Hareket hâlinde zahmetsiz soğuk hidrasyon”</em> faydasıyla miyopiyi aştı.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 1, s. 6–8 · Pazar = Müşteri (fiili) + Tüketici (potansiyel)</span>
          <span>Bölüm 02 · Temel Kavramlar</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 05 · BEŞ PAZARLAMA ANLAYIŞI
       ====================================================================== */
    {
      chapterCode: '03',
      chapter: 'Pazarlama Felsefesi',
      title: 'Beş Pazarlama Anlayışı: Stanley Nerede?',
      summary: 'Net değerlendirme: Uygulamada Modern Pazarlama, söylemde toplumsal unsurlar',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">03 · PAZARLAMA FELSEFESİ · BÖLÜM 1</div>
            <h2 class="slide-title">Beş Pazarlama Anlayışı: Stanley Nerede?</h2>
            <p class="slide-subtitle">Stanley’nin temel yönetim felsefesi, diğer anlayışlarla kıyaslaması ve <strong>söylem–gerçek dengesi</strong>.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Modern Pazarlama · Eleştirel Analiz</span>
            <span class="badge badge-copper">Kitap s. 10–13</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="verdict-bar anim d2">
            <div class="verdict-icon">★</div>
            <p><strong>NET KARAR (● ICEFLOW BURADA):</strong> Stanley 1913 ve <strong>IceFlow Flip Straw</strong>, <strong>uygulamada MODERN PAZARLAMA</strong> anlayışına dayanır; %90 geri dönüştürülmüş çelik ile toplumsal unsurlar taşısa da yapısal çelişkiler nedeniyle <strong>tam bir Toplumsal Pazarlama örneği değildir.</strong></p>
          </div>

          <div class="grid-5 anim d3">
            <button class="card interactive" data-inspect-group="phil" data-inspect-key="uretim">
              <div class="card-kicker">01 · DEĞİL</div>
              <div class="card-title">Üretim</div>
              <p>Ucuz, standart ve yaygın üretim odağı.</p>
              <span class="badge badge-stone" style="background:var(--stone-100);color:var(--ink-500);">Neden değil? →</span>
            </button>
            <button class="card interactive" data-inspect-group="phil" data-inspect-key="urun">
              <div class="card-kicker">02 · GEÇMİŞTE KISMEN</div>
              <div class="card-title">Ürün</div>
              <p>“En sağlam ürün kendini satar” odağı.</p>
              <span class="badge badge-stone" style="background:var(--stone-100);color:var(--ink-500);">Neden değil? →</span>
            </button>
            <button class="card interactive" data-inspect-group="phil" data-inspect-key="satis">
              <div class="card-kicker">03 · DEĞİL</div>
              <div class="card-title">Satış</div>
              <p>Agresif satış baskısı, kısa vadeli işlem.</p>
              <span class="badge badge-stone" style="background:var(--stone-100);color:var(--ink-500);">Neden değil? →</span>
            </button>
            <button class="card interactive card-pine selected" data-inspect-group="phil" data-inspect-key="modern">
              <div class="card-kicker">04 · ANA ANLAYIŞ ✓</div>
              <div class="card-title" style="color:#fff;">Modern Pazarlama</div>
              <p>Farklı ihtiyaçlara farklı ürünler; rakipten iyi tatmin.</p>
              <span class="badge badge-copper">● ICEFLOW BURADA</span>
            </button>
            <button class="card interactive card-rose" data-inspect-group="phil" data-inspect-key="toplumsal">
              <div class="card-kicker" style="color:var(--rose-600);">05 · SÖYLEM VS GERÇEK</div>
              <div class="card-title">Toplumsal</div>
              <p>Tüketici + şirket kârı + toplumun uzun dönem refahı.</p>
              <span class="badge badge-rose">Çelişkiyi Gör →</span>
            </button>
          </div>

          <div class="split-55-45 flex-1 anim d4">
            <div class="card" data-inspect-output="phil">
              <div class="tab-panel" data-inspect-pane="uretim">
                <div class="card-kicker">NEDEN ÜRETİM ANLAYIŞI DEĞİL?</div>
                <div class="card-title">Maliyet liderliği ve tek tip ucuzluk hedeflenmiyor</div>
                <p>Stanley düşük maliyetli kitlesel üretimle en ucuz termosu sunmaz; premium fiyatlı, yüksek işçilikli ve sınırlı renk serileriyle değer odaklı çalışır.</p>
              </div>
              <div class="tab-panel" data-inspect-pane="urun">
                <div class="card-kicker">NEDEN ÜRÜN ANLAYIŞI DEĞİL?</div>
                <div class="card-title">2019 öncesi ürün odaklıydı; 2020 sonrası pazardan yola çıktı</div>
                <p>1913–2019 arasında “en sağlam çelik termos kendini satar” düşüncesiyle ürün anlayışına yakındı ve $73M’da sıkıştı. 2020’de tüketicinin <strong>araç bardaklığı uyumu, pipet, estetik renk ve hafiflik</strong> isteklerini dinleyerek modern pazarlamaya geçti.</p>
              </div>
              <div class="tab-panel" data-inspect-pane="satis">
                <div class="card-kicker">NEDEN SATIŞ ANLAYIŞI DEĞİL?</div>
                <p>Aranmayan bir ürünü agresif indirim ve baskıyla satmaya çalışmaz; aksine organik talep, topluluk etkileşimi ve ömür boyu garantiyle uzun dönemli ilişki kurar.</p>
              </div>
              <div class="tab-panel active" data-inspect-pane="modern">
                <div class="card-kicker">NEDEN MODERN PAZARLAMA? (DIŞTAN İÇERİYE BAKIŞ)</div>
                <div class="card-title">Farklı ihtiyaç ve yaşam tarzlarına ayrı ürün serileri</div>
                <ul class="clean-list mt-4">
                  <li><strong>IceFlow = dıştan içeriye tasarım:</strong> Tüketicinin <em>“Quencher çantada sızdırıyor, Classic ise sporda tek elle pratik değil”</em> ihtiyacından doğdu: entegre sızdırmaz flip pipet, katlanır sap ve bardaklık uyumu.</li>
                  <li><strong>Dinleyerek sürekli uyarlama:</strong> ~600 g ağırlık eleştirisine yanıt olarak <em>IceFlow 2.0 AeroLight</em> (%33 daha hafif çelik) geliştirildi; bu doğrudan modern pazarlama refleksidir.</li>
                </ul>
              </div>
              <div class="tab-panel" data-inspect-pane="toplumsal">
                <div class="card-kicker" style="color:var(--rose-600);">NEDEN TAM TOPLUMSAL PAZARLAMA DEĞİL?</div>
                <div class="card-title">“Söylemde Toplumsal, Uygulamada Modern” Çelişkisi</div>
                <p>Toplumsal pazarlama; <strong>tüketici isteği + şirket kârı + toplumun uzun dönem refahını</strong> çelişkisiz dengelemelidir. Tek bir zarar/çelişki varsa tam toplumsal sayılmaz:</p>
                <ul class="clean-list mt-4">
                  <li><strong>Toplumsal unsurlar:</strong> %90 geri dönüştürülmüş çelik, ömür boyu garanti ile tek kullanımlık plastiği azaltma, Take Back geri dönüşüm programı <em>(ABD/küresel)</em>.</li>
                  <li><strong>Yapısal çelişkiler:</strong> Sezonluk renk drop’larının tetiklediği <strong>aşırı tüketim paradoksu</strong> + 2024 kurşun lehim şeffaflık krizi + IceFlow’un yalnızca soğuk içecek kısıtı nedeniyle tüketicinin 2. termos alma gereksinimi.</li>
                </ul>
              </div>
            </div>

            <div class="card card-rose">
              <div class="card-kicker" style="color:var(--rose-600);">STRATEJİK ÇELİŞKİ ÖZETİ</div>
              <div class="card-title">“Ömür Boyu Tek Termos” vs “Koleksiyon Hızlı Modası”</div>
              <ul class="clean-list mt-4">
                <li><strong>Söylem:</strong> <em>“En sürdürülebilir ürün, asla atılmayan ve yenilenmeyen üründür.”</em></li>
                <li><strong>Gerçek Uygulama:</strong> Sürekli sezonluk sınırlı renk lansmanları (FOMO) tüketicinin <strong>kısa dönemli arzusunu</strong> tetikleyerek gereksiz çelik/boya tüketimi yaratıyor.</li>
                <li><strong>Sonuç:</strong> Gerçek toplumsal pazarlamaya geçiş için renk drop’u yerine <strong>modüler kapak/kılıf değişimi</strong> ve tamamen <strong>kurşunsuz vakum mühendisliği</strong> şarttır.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 1, s. 10–13 · Pazarlama Yönetimi Anlayışları: Söylem ve uygulama karşılaştırması</span>
          <span>Bölüm 03 · Pazarlama Felsefesi</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 06 · MÜŞTERİDEN DEĞER ELDE ETMEK
       ====================================================================== */
    {
      chapterCode: '03',
      chapter: 'Müşteri Değeri',
      title: 'Müşteriden Değer Elde Etmek: CLV, Pay ve Varlık',
      summary: '5 adımlı pazarlama süreci · CLV · Müşteri Payı · Müşteri Varlığı (Sermayesi)',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">03 · MÜŞTERİ DEĞERİ · BÖLÜM 1</div>
            <h2 class="slide-title">Müşteriden Değer Elde Etmek</h2>
            <p class="slide-subtitle">Pazarlamanın ilk 4 adımı müşteriye değer yaratır; 5. adım karşılığında satış, kâr ve uzun vadeli müşteri varlığı elde eder.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Kitap s. 6, 22–25</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="step-row anim d2">
            <div class="step-card">
              <span class="step-num">1</span>
              <div class="fw-700" style="font-size:13px;">Pazarı Anla</div>
              <p style="font-size:11.5px;">Hidrasyon, ısı koruma ve stil ihtiyacını keşfet.</p>
            </div>
            <div class="step-card">
              <span class="step-num">2</span>
              <div class="fw-700" style="font-size:13px;">Strateji Kur</div>
              <p style="font-size:11.5px;">STP ile farklı segmentlere ayrı değer önerisi tasarla.</p>
            </div>
            <div class="step-card">
              <span class="step-num">3</span>
              <div class="fw-700" style="font-size:13px;">4P Programı</div>
              <p style="font-size:11.5px;">Bütünleşik ürün, premium fiyat, seçkin kanal ve viral iletişim.</p>
            </div>
            <div class="step-card">
              <span class="step-num">4</span>
              <div class="fw-700" style="font-size:13px;">CRM &amp; İlişki</div>
              <p style="font-size:11.5px;">Ömür boyu garanti ve toplulukla tatmin &amp; delight yarat.</p>
            </div>
            <div class="step-card active" style="background:var(--pine-800); border-color:var(--pine-800); color:#fff;">
              <span class="step-num">5</span>
              <div class="fw-700" style="font-size:13px;">Değer Elde Et</div>
              <p style="font-size:11.5px; color:rgba(255,255,255,0.84);">Tekrar alım, yüksek cüzdan payı ve müşteri sermayesi!</p>
            </div>
          </div>

          <div class="grid-3 flex-1 anim d3">
            <div class="card interactive">
              <div class="card-kicker">1 · YAŞAM BOYU DEĞER (CLV)</div>
              <div class="card-title">IceFlow Giriş Kapısı: 5 Yıllık TR CLV (≈ 3,7×)</div>
              <div class="clv-mini-track">
                <div class="clv-step">
                  <span class="clv-yr">1. YIL</span>
                  <strong>3.600 TL</strong>
                  <span>IceFlow + pipet/taban</span>
                </div>
                <div class="clv-arrow">→</div>
                <div class="clv-step">
                  <span class="clv-yr">2. YIL</span>
                  <strong>7.800 TL</strong>
                  <span>+ Classic/Sıcak (+4.200)</span>
                </div>
                <div class="clv-arrow">→</div>
                <div class="clv-step is-total">
                  <span class="clv-yr">4–5. YIL</span>
                  <strong>11.500 TL</strong>
                  <span>+ Quencher / hediye</span>
                </div>
              </div>
              <ul class="clean-list mt-4">
                <li><strong>Giriş kapısı çarpanı:</strong> ~3.100 TL’lik IceFlow ile markaya giren müşteri, kışın sıcak içecek termosu + hediyeyle 5 yılda <strong>≈ 3,7× değer</strong> bırakır <em>(Cooler hariç)</em>.</li>
                <li><strong>Tavsiye değeri:</strong> Spor/ofis çevresindeki görünürlük yeni müşteri kazanım maliyetini düşürür.</li>
              </ul>
            </div>

            <div class="card interactive">
              <div class="card-kicker">2 · MÜŞTERİ PAYI (CÜZDAN PAYI)</div>
              <div class="card-title">Kategorideki Harcamadan Alınan Pay</div>
              <p>Bir müşterinin tüm içecek ve outdoor saklama harcamasında Stanley’nin payı çapraz satışla büyütülür:</p>
              <ul class="clean-list mt-4">
                <li><strong>Soğuktan sıcağa (doğal çapraz satış):</strong> Yalnızca soğuk tutan <em>IceFlow</em> kullanıcısına kışın sıcak kahve/çay için <em>Classic Legendary</em> veya <em>AeroLight</em> satmak.</li>
                <li><strong>Spordan doğaya:</strong> IceFlow müşterisini yemek termosu, <em>Adventure Cooler</em> ve yedek aksesuarlara taşımak.</li>
              </ul>
            </div>

            <div class="card interactive card-pine">
              <div class="card-kicker">3 · MÜŞTERİ VARLIĞI (SERMAYESİ / DENKLİĞİ)</div>
              <div class="card-title" style="color:#fff;">Geleceği Gösteren Üstün Gösterge</div>
              <p>Mevcut ve potansiyel <strong>tüm müşterilerin yaşam boyu değerlerinin toplamıdır</strong>.</p>
              <ul class="clean-list mt-4">
                <li><strong>Neden pazar payından iyidir?</strong> Pazar payı geçmiş satışları ölçer; müşteri varlığı gelecekteki sadakat ve kâr potansiyelini gösterir.</li>
                <li><strong>Stanley riski:</strong> Yalnızca tek seferlik viral trend alıcılarına dayanmak müşteri varlığını kırılganlaştırır; uzun vadeli kalite ve garanti bu sermayeyi korur.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 1, s. 22–25 · Müşteri varlığı (sermayesi) geleceğe dönük performans ölçütüdür.</span>
          <span>Bölüm 03 · Müşteri Değeri</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 07 · SÜRDÜRÜLEBİLİR PAZARLAMA
       ====================================================================== */
    {
      chapterCode: '03',
      chapter: 'Sürdürülebilirlik',
      title: 'Sürdürülebilir Pazarlama: Üç Ayak ve Eleştirel Denge',
      summary: 'Bugünkü tüketici · İşletme kârlılığı · Gelecek nesiller + dürüst eleştiri',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">03 · PAZARLAMA ANLAYIŞI · SÜRDÜRÜLEBİLİRLİK</div>
            <h2 class="slide-title">Sürdürülebilir Pazarlama: Üç Ayak</h2>
            <p class="slide-subtitle">Bugünkü tüketici ve işletme ihtiyaçlarını karşılarken <strong>gelecek nesillerin</strong> kaynaklarını koruyan sorumlu pazarlama yaklaşımı.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">%90 Geri Dönüştürülmüş Çelik</span>
            <span class="badge badge-copper">Take Back (ABD/Küresel)</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="split-60-40 flex-1">
            <div style="display:flex; flex-direction:column; gap:12px;" class="anim d2">
              <div class="grid-3" style="gap:10px;">
                <div class="card card-stone p-12">
                  <div class="card-kicker">1 · BUGÜNKÜ TÜKETİCİ</div>
                  <div class="fw-700" style="font-size:14px;">Güvenli &amp; Uzun Ömürlü Kullanım</div>
                  <p>BPA-free flip pipet, 48 saat buz koruma, bulaşık makinesinde yıkanabilirlik ve <strong>Built for Life®</strong> garanti ile IceFlow’da uzun ömürlü fayda.</p>
                </div>
                <div class="card card-stone p-12">
                  <div class="card-kicker">2 · İŞLETME SÜREKLİLİĞİ</div>
                  <div class="fw-700" style="font-size:14px;">Kârlı Büyüme &amp; Marka Değeri</div>
                  <p>Yüksek marjlı premium konumlandırma ve 113 yıllık marka mirasıyla 100 yılı aşan ekonomik süreklilik.</p>
                </div>
                <div class="card card-pine p-12">
                  <div class="card-kicker">3 · GELECEK NESİLLER</div>
                  <div class="fw-700" style="font-size:14px; color:#fff;">Çevresel &amp; Sosyal Koruma</div>
                  <p>IceFlow serisinde <strong>%90 geri dönüştürülmüş 18/8 paslanmaz çelik</strong>, spor salonundaki tek kullanımlık pet şişelerin doğrudan ikamesi ve ABD/küresel <em>Take Back</em> <em>(TR’de henüz yok — gelişim alanı)</em>.</p>
                </div>
              </div>

              <div class="card card-rose flex-1">
                <div class="card-kicker" style="color:var(--rose-600);">ELEŞTİREL DEĞERLENDİRME · GERÇEKÇİ SINIRLAR</div>
                <div class="card-title">Sürdürülebilirlik İddiasındaki 3 Risk Noktası</div>
                <ul class="clean-list mt-4">
                  <li><strong>Aşırı Tüketim Paradoksu:</strong> Tek kullanımlık plastiği bitirmek için üretilen çelik bardağın, TikTok koleksiyonculuğu nedeniyle kişi başı 10+ adet alınması çelik ve boya ayak izini büyütüyor.</li>
                  <li><strong>Üretim ve Lojistik Karbon Ayak İzi:</strong> Üretimin ağırlıkla Çin/Asya tesislerinde yapılıp ABD ve Avrupa’ya taşınması lojistik emisyonu doğuruyor; gerçek etki yaşam döngüsü (LCA) verisiyle izlenmeli.</li>
                  <li><strong>Kurşun Algısı &amp; Çift Ürün İhtiyacı:</strong> Çatı markadaki kurşun lehim tartışması (2024) ve IceFlow’un yalnızca soğuk içecek kısıtı nedeniyle tüketicinin ikinci termos alma eğilimi şeffaf sertifika ve modüler kapak gerektirir.</li>
                </ul>
              </div>
            </div>

            <div class="media-card anim d3">
              <img src="assets/outdoor-stanley.jpg" alt="Doğada Stanley vakumlu termos ve kamp kupası" />
              <div class="media-label">
                <strong>Built for Life® Felsefesi:</strong> “En sürdürülebilir ürün, asla çöpe atılmayan üründür.” Ancak bu vaat ancak aşırı tüketimi frenleyen modüler parça stratejisiyle tam tutarlı olur.
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Stanley 1913 Sustainability &amp; Take Back Program · Kotler &amp; Armstrong, Bölüm 1</span>
          <span>Bölüm 03 · Sürdürülebilirlik</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 08 · MİY / CRM
       ====================================================================== */
    {
      chapterCode: '04',
      chapter: 'MİY / CRM',
      title: 'Müşteri İlişkileri Yönetimi (CRM), Tatmin ve İlişki Araçları',
      summary: 'Algılanan değer, Delight (yanan araba), 5 ilişki düzeyi ve kriz CRM’i',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">04 · MİY / CRM · BÖLÜM 1</div>
            <h2 class="slide-title">Müşteri İlişkileri Yönetimi ve Kârlılık</h2>
            <p class="slide-subtitle">Üstün müşteri değeri ve tatmini sağlayarak kârlı ilişkiler kurma ve sürdürme süreci. <strong>Mevcut müşteriyi elde tutmak, yeni kazanmaktan ucuzdur.</strong></p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Tatmin = Performans ≥ Beklenti</span>
            <span class="badge badge-copper">tr.stanley1913.com · Fatura Bazlı Garanti</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-2 anim d2">
            <div class="card card-pine">
              <div class="card-kicker">ALGILANAN MÜŞTERİ DEĞERİ &amp; TATMİN</div>
              <div class="card-title" style="color:#fff;">Algılanan Değer = Algılanan Faydalar − Algılanan Maliyetler</div>
              <p><strong>IceFlow Faydaları:</strong> 12 sa soğuk / 48 sa buz, çantada sıfır sızıntı, katlanır sap, bulaşık makinesi uyumu, ömür boyu garanti.<br/>
                 <strong>Maliyetler:</strong> Fiyat (~2.900–3.499 TL), ~600 g ağırlık, sıcak içecekte kullanılamama, sahte ürün araştırma zahmeti.</p>
              <div style="background:rgba(255,255,255,0.09); padding:10px 12px; border-radius:10px; margin-top:4px;">
                <strong style="color:#f3c485; font-size:12.5px;">Marka Delight’ı &amp; IceFlow Beklentisi:</strong>
                <p style="margin-top:2px;">2023 yanan araba olayındaki CEO yanıtı çatı marka güvenini zirveye taşırken; IceFlow’da tatminin belirleyicisi <strong>çantada sıfır damlama + yazın 48 saat buz</strong> performansının tutmasıdır.</p>
              </div>
            </div>

            <div class="card">
              <div class="card-kicker">BAĞLILIK KURMA ARAÇLARI (3 BOYUT)</div>
              <ul class="clean-list mt-4">
                <li><strong>Finansal Faydalar:</strong> <em>Stanley Club</em> sadakat puanı ve erken drop erişimi <strong>(ABD/küresel D2C)</strong>; <code>tr.stanley1913.com</code>’da resmî sadakat kulübü henüz yok — dönemsel bayi/taksit kampanyaları öne çıkar.</li>
                <li><strong>Sosyal Faydalar:</strong> <em>#WaterTok</em> topluluğu, tüketici kaynaklı pazarlama (UGC) videoları ve Messi / Olivia Rodrigo ortak kültür bağı.</li>
                <li><strong>Yapısal Bağlar:</strong> <em>Built for Life®</em> ömür boyu garanti, yedek parça desteği ve Türkiye’de <strong>tr.stanley1913.com fatura bazlı otomatik garanti &amp; teknik servis portalı</strong> (<code>0850 723 1913</code>).</li>
              </ul>
            </div>
          </div>

          <div class="grid-2 flex-1 anim d3">
            <div class="card">
              <div class="card-kicker">İLİŞKİ DÜZEYLERİ (KİTAPTAN 5 DÜZEY)</div>
              <table class="mini-table mt-4">
                <thead><tr><th>Düzey</th><th>Stanley Uygulaması</th></tr></thead>
                <tbody>
                  <tr><td><strong>Temel</strong></td><td>Pazaryerinden tek seferlik, takipsiz standart satın alma.</td></tr>
                  <tr><td><strong>Tepkisel</strong></td><td><code>tr.stanley1913.com</code> destek hattı (0850 723 1913) &amp; Şikayetvar şikâyet telafisi.</td></tr>
                  <tr><td><strong>Sorumlu</strong></td><td>D2C satış sonrası memnuniyet &amp; ürün değerlendirme e-postaları.</td></tr>
                  <tr><td><strong>Proaktif</strong></td><td>Yeni renk lansmanları, bakım/temizlik ve aksesuar önerileri.</td></tr>
                  <tr><td><strong>Ortaklık</strong></td><td>Starbucks, Target, REI ve büyük kurumsal B2B müşterilerle ortak tasarım.</td></tr>
                </tbody>
              </table>
            </div>

            <div class="card card-copper">
              <div class="card-kicker">ICEFLOW TR GERÇEK ŞİKÂYETLERİ &amp; KRİZ CRM’İ</div>
              <div class="card-title">Şikayetvar Bulguları &amp; Garanti Kapsamı Netliği</div>
              <p>Aralık 2024’teki 2,6M Switchback/Trigger Action kapak geri çağırması <strong>IceFlow’u kapsamasa da</strong> çatı marka güvenini etkiledi; ücretsiz yedek kapak hamlesi kriz CRM’i örneğidir.</p>
              <ul class="clean-list mt-4">
                <li><strong>IceFlow TR Şikâyetleri:</strong> İlk kullanımda <em>pipet açma sertliği, kapak vakum yapması</em>, pazaryerinde sahte IceFlow ve düşme/ezilmenin garanti dışı kalması.</li>
                <li><strong>Türkiye CRM Kanalı:</strong> <code>tr.stanley1913.com</code>’da ek ürün/QR kaydı gerekmeden fatura ile garanti sunuluyor; <strong>gelişim alanı:</strong> isteğe bağlı QR kaydı açıp yedek pipet &amp; bakım rehberi sunmak.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 1, s. 13–21 · Tatmin için kullanım şartı vardır; beklenti çevre, deneyim ve haberlerle oluşur.</span>
          <span>Bölüm 04 · CRM</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 09 · MÜŞTERİ SADAKAT GRUPLARI
       ====================================================================== */
    {
      chapterCode: '04',
      chapter: 'Sadakat Grupları',
      title: 'Müşteri Sadakat Grupları (Kitap s. 24, Şekil 1.5)',
      summary: 'Gerçek Dostlar · Kelebekler · Midyeler (Salyangozlar) · Yabancılar',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">04 · MİY / CRM · KİTAP s. 24, ŞEKİL 1.5</div>
            <h2 class="slide-title">Müşteri Sadakat Grupları</h2>
            <p class="slide-subtitle">Her müşteri, hatta her sadık müşteri iyi bir yatırım değildir. Doğru kârlılık ve sadakat grubuna doğru strateji uygulanmalıdır.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Potansiyel Kârlılık × Sadakat</span>
            <span class="badge badge-copper">4 Müşteri Sadakat Grubu</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="matrix-wrap anim d2">
            <div class="matrix-y">
              <span>DÜŞÜK KÂRLILIK</span>
              <span>POTANSİYEL KÂRLILIK</span>
              <span>YÜKSEK KÂRLILIK</span>
            </div>

            <div class="matrix-cells">
              <div class="m-cell q-qm">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">🦋 Kelebekler</div>
                  <span class="badge badge-slate">Yüksek Kâr · Kısa Sadakat</span>
                </div>
                <p><strong>Kim?</strong> İndirim/kampanya döneminde renkli <strong>IceFlow Flip Straw</strong> alıp ertesi sezon <strong>Owala FreeSip / Hydro Flask’a</strong> geçen trend takipçileri.</p>
                <p><strong>Strateji:</strong> Sadık müşteriye dönüştürmek nadiren başarılı olur; <strong>kaldıkları kısa sürede tam kârla sat</strong>, uzun vadeli sadakat yatırımı yapma.</p>
              </div>

              <div class="m-cell q-cow">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">🤝 Gerçek Dostlar (Gerçek Arkadaşlar)</div>
                  <span class="badge badge-pine">Yüksek Kâr · Uzun Sadakat</span>
                </div>
                <p><strong>Kim?</strong> <strong>IceFlow</strong> ile <code>tr.stanley1913.com</code>’dan markaya girip kışın Classic/AeroLight ve aksesuar ekleyen marka savunucuları ile düzenli kurumsal B2B alıcılar.</p>
                <p><strong>Strateji:</strong> <strong>Sürekli ilişki yatırımı yap;</strong> kayıtlı D2C müşterisine kışlık sıcak termos çapraz satışı, IceFlow 2.0 erken erişimi ve kişiselleştirme sun.</p>
              </div>

              <div class="m-cell q-dog">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">👤 Yabancılar</div>
                  <span class="badge badge-rose">Düşük Kâr · Kısa Sadakat</span>
                </div>
                <p><strong>Kim?</strong> Markaya bağlılığı olmayan, ikinci el/aşırı indirimli ya da taklit alternatifle yetinen, fiyat odaklı tek seferlik alıcılar.</p>
                <p><strong>Strateji:</strong> <strong>Ek ilişki yatırımı yapma;</strong> mümkünse her satıştan temel marjla kâr et, kaynak harcama.</p>
              </div>

              <div class="m-cell q-star">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">🐚 Midyeler (Kitapta: Salyangozlar)</div>
                  <span class="badge badge-copper">Düşük Kâr · Uzun Sadakat</span>
                </div>
                <p><strong>Kim?</strong> Tek bir indirimli IceFlow alıp başka ürün almadan <strong>sürekli ücretsiz pipet/silikon conta/garanti servisi</strong> talep eden sadık ama düşük kârlı kullanıcılar.</p>
                <p><strong>Strateji:</strong> Aksesuar ve yeni seriyle <strong>çapraz satış yap veya garanti dışı parçalarda ücret al</strong>; kârlı hâle gelmiyorsa hizmet maliyetini sınırla / ilişkiyi kes.</p>
              </div>
            </div>

            <div class="matrix-x">
              <span>← KISA VADELİ MÜŞTERİ</span>
              <span>BEKLENEN SADAKAT</span>
              <span>UZUN VADELİ MÜŞTERİ →</span>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 1, s. 24, Şekil 1.5 · Müşteri ilişkileri grupları (Midyeler / Salyangozlar dâhil)</span>
          <span>Bölüm 04 · Sadakat Grupları</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 10 · MİSYON VE VİZYON
       ====================================================================== */
    {
      chapterCode: '05',
      chapter: 'Misyon & Vizyon',
      title: 'Misyon Değerlendirmesi: Pazar Odaklı mı?',
      summary: 'Resmi Stanley misyonu · 4 soru · 5 ölçüt · Rakip misyon kıyası',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">05 · STRATEJİK PLANLAMA · BÖLÜM 2</div>
            <h2 class="slide-title">Misyon ve Vizyon: 4 Soru, 5 Ölçüt &amp; Rakip Kıyası</h2>
            <p class="slide-subtitle">Örgütün varlık amacını belirten misyon <strong>ürün odaklı değil pazar odaklı</strong> olmalıdır; aksi hâlde pazarlama miyopisi doğar.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Pazar Odaklılık Analizi</span>
            <span class="badge badge-copper">Rakip Misyonları Dahil</span>
          </div>
        </div>

        <div class="slide-body" data-tab-group>
          <div class="verdict-bar anim d2">
            <div class="verdict-icon">✦</div>
            <p><strong>STANLEY 1913 RESMİ MİSYONU:</strong> <em>“Kalıcı ürünler ve anlamlı uygulamalar tasarlayıp icat ederek <strong>daha sürdürülebilir, daha az tek kullanımlık bir yaşam ve dünya</strong> yaratmak.”</em> · <strong>Vizyon:</strong> Şantiyeden şehir sokaklarına her gün yola çıkanların insan deneyimini desteklemek.</p>
          </div>

          <div class="tab-bar anim d2">
            <button class="tab-btn active" data-tab-target="m-eval">1 · 4 Soru &amp; 5 Ölçüt Skorkartı</button>
            <button class="tab-btn" data-tab-target="m-myopia">2 · Ürün Odaklı vs Pazar Odaklı</button>
            <button class="tab-btn" data-tab-target="m-comp">3 · Rakip Misyonları Kıyası (YETI · Hydro Flask · Thermos)</button>
          </div>

          <!-- Tab 1: 4 Questions & 5 Criteria -->
          <div class="tab-panel active grid-mode grid-2 flex-1 anim d3" data-tab-panel="m-eval">
            <div class="card">
              <div class="card-kicker">İYİ MİSYONUN 4 TEMEL SORUSU</div>
              <ul class="clean-list mt-4">
                <li><strong>İşimiz nedir?</strong> Kalıcı ve yeniden kullanılabilir ekipmanlarla (<em>ör. spor salonu ve şehirde tek kullanımlık pet şişeyi bitiren IceFlow</em>) tek kullanımlık tüketimi azaltmak.</li>
                <li><strong>Müşterimiz kimdir?</strong> Şantiyeden şehir ofisine, doğadan spor salonuna günlük hareket hâlindeki bireyler ve kurumlar.</li>
                <li><strong>Müşterilerimiz neye değer verir?</strong> Ömür boyu dayanıklılık, üstün ısı yalıtımı, estetik tarz ve çevre duyarlılığı.</li>
                <li><strong>İşimiz ne olmalıdır?</strong> Yalnızca çelik şişe değil, sürdürülebilir mobil yaşam ve hidrasyon deneyimi ekosistemi.</li>
              </ul>
            </div>

            <div class="card card-stone">
              <div class="card-kicker">5 ÖLÇÜTE GÖRE ELEŞTİREL SKORKART</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Pazar Odaklılık (✅ Güçlü):</strong> “Çelik termos üretiriz” demiyor; “daha az tek kullanımlık yaşam” faydasına odaklanıyor.</li>
                <li><strong>2. Ne Çok Dar Ne Çok Geniş (✅ Dengeli):</strong> Soğutucu, çanta ve yemek ekipmanına açılmaya izin veriyor, odağı dağıtmıyor.</li>
                <li><strong>3. Pazar Ortamına Uygun (✅):</strong> Yükselen wellness ve plastik karşıtı çevre duyarlılığıyla tam uyumlu.</li>
                <li><strong>4. Ayırt Edici Yeteneklere Dayalı (✅):</strong> 1913’ten gelen vakum çelik mühendisliği ve <em>Built for Life</em> gücü.</li>
                <li><strong>5. Tüm Paydaşlara Motive Edici (⚠️ Kısmi Eleştiri):</strong> Güçlü amaç sunuyor; ancak aşırı koleksiyon drop’larıyla tutarlılık korunmalı!</li>
              </ul>
            </div>
          </div>

          <!-- Tab 2: Product vs Market Oriented -->
          <div class="tab-panel grid-mode grid-2 flex-1" data-tab-panel="m-myopia">
            <div class="card card-rose">
              <div class="card-kicker" style="color:var(--rose-600);">❌ ÜRÜN ODAKLI MİSYON (PAZARLAMA MİYOPİSİ)</div>
              <div class="card-title">“En sağlam çift duvarlı paslanmaz çelik termosları üretiriz.”</div>
              <p><strong>Neden yanlış?</strong> Yalnızca fiziksel ürüne takılır; tüketici daha hafif bir spor şişesi, yumuşak soğutucu veya kişiselleştirilmiş yaşam tarzı deneyimi istediğinde yeni fırsatları dışlar. 2019 öncesi durgunluk bu dar bakıştan kaynaklanıyordu.</p>
            </div>
            <div class="card card-pine">
              <div class="card-kicker">✅ PAZAR ODAKLI MİSYON (STANLEY &amp; ÖNERİ)</div>
              <div class="card-title" style="color:#fff;">“İnsanların her anında içecek ve yiyeceklerini güvenle taşımasını sağlayan, tek kullanımlık kültürü azaltan ömür boyu yol arkadaşları sunarız.”</div>
              <p><strong>Neden doğru?</strong> Ürün değişse de temel müşteri faydası (ısı koruma, dayanıklılık, sıfır plastik) kalıcıdır; sıcak kamp termosundan <strong>sızdırmaz soğuk spor matarası IceFlow’a</strong> doğal büyüme alanı açar.</p>
            </div>
          </div>

          <!-- Tab 3: Competitor Missions -->
          <div class="tab-panel" data-tab-panel="m-comp">
            <div class="card">
              <div class="card-kicker">RAKİP MİSYONLARIYLA KARŞILAŞTIRMA</div>
              <table class="mini-table mt-4">
                <thead>
                  <tr><th>Marka</th><th>Resmi Misyon / Slogan Özü</th><th>Odak &amp; Stanley’den Farkı</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Stanley 1913</strong></td>
                    <td><em>“Built for Life® — daha sürdürülebilir, daha az tek kullanımlık yaşam.”</em></td>
                    <td>Hem dayanıklı outdoor mirası hem şehir yaşam tarzı + sürdürülebilirlik dengesi.</td>
                  </tr>
                  <tr>
                    <td><strong>YETI</strong></td>
                    <td><em>“Built for the Wild® — vahşi doğada en zorlu koşullara dayanan üstün performans.”</em></td>
                    <td>Çok daha sert, niş, yüksek fiyatlı ekstrem outdoor/avcılık odağı.</td>
                  </tr>
                  <tr>
                    <td><strong>Hydro Flask</strong></td>
                    <td><em>“İnsanları her macera için hidrate ve hazır tutmak; tek kullanımlık plastiği bitirmek.”</em></td>
                    <td>Genç, renkli aktif çevre aktivizmi (Parks For All); miras vurgusu Stanley’den zayıf.</td>
                  </tr>
                  <tr>
                    <td><strong>Thermos</strong></td>
                    <td><em>“Sevilen yiyecek/içeceklerin her yerde keyfini çıkarma özgürlüğü.”</em></td>
                    <td>İşlevsel, aile odaklı ve erişilebilir günlük konfor; yaşam tarzı prestiji düşük.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 2, s. 40–42 · Stanley 1913, YETI (SEC), Hydro Flask &amp; Thermos resmi misyon beyanları</span>
          <span>Bölüm 05 · Misyon &amp; Vizyon</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 11 · BCG (BDG) MATRİSİ
       ====================================================================== */
    {
      chapterCode: '06',
      chapter: 'BCG Matrisi',
      title: 'BCG (BDG) Büyüme–Pazar Payı Matrisi (s. 44–46)',
      summary: 'Pazar liderine göre konumlandırma · Nakit İneği = KORU · Köpek = Hasat/Sat-Kurtul',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">06 · STRATEJİK PLANLAMA · KİTAP s. 44–46</div>
            <h2 class="slide-title">BCG (BDG) Matrisi: Pazar Liderine Göre Portföy</h2>
            <p class="slide-subtitle">Her iş birimi (SİB) <strong>en büyük rakibe (pazar liderine) göre göreceli pazar payı</strong> ve <strong>pazar büyüme oranıyla</strong> konumlanır. Kabarcıklara tıklayın.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-copper">● ICEFLOW: SORU İŞARETİ → YILDIZ</span>
            <span class="badge badge-pine">Nakit İneği: KORU · Köpek: Hasat / Çıkış</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="split-55-45 flex-1">
            <!-- Interactive SVG BCG Matrix -->
            <div class="svg-stage anim d2" style="flex-direction:column; gap:6px;">
              <svg viewBox="0 0 580 412" aria-label="Stanley BCG Matrisi">
                <defs>
                  <marker id="arrStar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#a8611a" />
                  </marker>
                  <marker id="arrQm" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#2a4d69" />
                  </marker>
                  <marker id="arrDog" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#a93f37" />
                  </marker>
                  <marker id="arrCow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 8 5 L 0 9 z" fill="#1b3b2b" />
                  </marker>
                </defs>

                <!-- Quadrants -->
                <rect x="60" y="18" width="248" height="166" rx="12" fill="#fef6e4" stroke="#e09a4a" stroke-opacity="0.45" />
                <rect x="316" y="18" width="248" height="166" rx="12" fill="#edf4fa" stroke="#2a4d69" stroke-opacity="0.38" />
                <rect x="60" y="192" width="248" height="166" rx="12" fill="#e8f4ec" stroke="#25503b" stroke-opacity="0.45" />
                <rect x="316" y="192" width="248" height="166" rx="12" fill="#fceeed" stroke="#c4564d" stroke-opacity="0.4" />

                <!-- Quadrant Titles -->
                <text x="72" y="38" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="800" fill="#a8611a">★ YILDIZLAR (Geliştir / Koru)</text>
                <text x="328" y="38" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="800" fill="#2a4d69">? SORU İŞARETLERİ (Geliştir / Sat)</text>
                <text x="72" y="212" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="800" fill="#1b3b2b">$ NAKİT İNEKLERİ (KORU!)</text>
                <text x="328" y="212" font-family="Bricolage Grotesque,sans-serif" font-size="11.5" font-weight="800" fill="#a93f37">✕ KÖPEKLER (Hasat / Sat-Kurtul)</text>

                <!-- 1.0x Market Leader Divider & Growth Threshold -->
                <line x1="312" y1="14" x2="312" y2="362" stroke="#141f19" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.45" />
                <line x1="56" y1="188" x2="566" y2="188" stroke="#141f19" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.32" />
                <text x="53" y="191" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#5a6c62">%10</text>
                <text x="53" y="30" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#5a6c62">%20+</text>
                <text x="53" y="354" text-anchor="end" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#5a6c62">%0</text>
                <text x="312" y="376" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#141f19">1,0x (Pazar Lideri Eşiği)</text>

                <!-- Axes Labels -->
                <text x="15" y="188" text-anchor="middle" transform="rotate(-90 15 188)" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#5a6c62">PAZAR BÜYÜME ORANI (Düşük → Yüksek)</text>
                <text x="176" y="392" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#1b3b2b">← YÜKSEK GÖRECELİ PAY (2,5x – 1,0x)</text>
                <text x="446" y="392" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="700" fill="#5a6c62">DÜŞÜK GÖRECELİ PAY (1,0x – 0,1x) →</text>

                <!-- Trajectory Arrows (Gidişat Yönleri) -->
                <!-- Quencher: maturing slightly downward toward Cash Cow through open right lane (x=240..298) -->
                <path d="M 234 162 Q 252 192 254 226" fill="none" stroke="#a8611a" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arrStar)" />
                <text x="256" y="241" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#a8611a">Olgunlaşma</text>

                <!-- Classic Legendary: steady leader cash funding flow cleanly below Quencher to Question Mark -->
                <path d="M 174 294 C 282 292, 344 222, 408 132" fill="none" stroke="#1b3b2b" stroke-width="1.5" stroke-dasharray="3 4" opacity="0.52" marker-end="url(#arrCow)" />
                <text x="360" y="170" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#1b3b2b" opacity="0.78">Nakit fonu ↗</text>

                <!-- Soğutucu & AeroLight: moving left toward Stars with 2025-26 investment -->
                <path d="M 404 92 L 330 88" fill="none" stroke="#2a4d69" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arrQm)" />
                <text x="364" y="74" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.2" font-weight="700" fill="#2a4d69">Yıldıza yatırım</text>

                <!-- Switchback & Barware: shrinking down-right toward divestment -->
                <path d="M 488 306 L 526 332" fill="none" stroke="#a93f37" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arrDog)" />
                <text x="518" y="348" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#a93f37">Çıkış / Daralma</text>

                <!-- Clickable Share-Scaled Bubbles -->
                <!-- 1. Quencher: LARGEST (~62% portfolio weight), high share (~1.8x), cooling toward mid-growth -->
                <g class="map-node" data-inspect-group="bcg" data-inspect-key="star" transform="translate(202, 112)">
                  <circle class="ring" r="55" fill="none" stroke="#c77b2c" stroke-width="2" opacity="0.38" />
                  <circle r="48" fill="#c77b2c" />
                  <text y="-10" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="12" font-weight="800" fill="#fff">Quencher</text>
                  <text y="6" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="9.8" fill="#fff3e0">H2.0 &amp; ProTour</text>
                  <text y="22" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.8" font-weight="700" fill="#ffe4bc">~%62 pay</text>
                </g>

                <!-- 2. Classic Legendary: SECOND LARGEST (~22% portfolio weight), highest relative share (~2.5x, far left), mature low growth -->
                <g class="map-node" data-inspect-group="bcg" data-inspect-key="cow" transform="translate(128, 294)">
                  <circle class="ring" r="44" fill="none" stroke="#1b3b2b" stroke-width="2" opacity="0.35" />
                  <circle r="38" fill="#1b3b2b" />
                  <text y="-7" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800" fill="#fff">Classic</text>
                  <text y="7" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" fill="#c8e3d2">Legendary</text>
                  <text y="20" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#a7d7bc">~%22 pay</text>
                </g>

                <!-- 3. IceFlow Flip Straw & AeroLight/Cooler: HERO SELECTED PRODUCT (~12% portfolio weight), high growth, building share vs Owala/Hydro Flask -->
                <g class="map-node active" data-inspect-group="bcg" data-inspect-key="qm" transform="translate(450, 94)">
                  <circle class="ring" r="41" fill="none" stroke="#c77b2c" stroke-width="3" opacity="0.95" />
                  <circle r="34" fill="#2a4d69" />
                  <text y="-6" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="10.2" font-weight="800" fill="#fff">IceFlow ★</text>
                  <text y="7" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="8.2" fill="#d9eaf7">&amp; AeroLight</text>
                  <text y="20" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.2" font-weight="700" fill="#f3c485">~%12 pay</text>
                  <text x="6" y="55" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="800" fill="#a8611a">● ICEFLOW BURADA</text>
                </g>

                <!-- 4. Switchback & Barware: SMALLEST (~4% portfolio weight), low/declining growth, very low share -->
                <g class="map-node" data-inspect-group="bcg" data-inspect-key="dog" transform="translate(468, 294)">
                  <circle class="ring" r="25" fill="none" stroke="#a93f37" stroke-width="2" opacity="0.35" />
                  <circle r="20" fill="#a93f37" />
                  <text y="3" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="800" fill="#fff">~%4</text>
                  <text y="-30" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" font-weight="800" fill="#a93f37">Switchback &amp; Barware</text>
                </g>

                <!-- Legend strip -->
                <text x="60" y="408" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" font-weight="600" fill="#5a6c62">◯ Daire boyutu: Portföy satış/pay ağırlığı (tahmini)   ·   ⇢ Kesikli ok: 2025–26 gidişat yönü</text>
              </svg>
            </div>

            <!-- Right Inspector Panel -->
            <div style="display:flex; flex-direction:column; gap:10px;" class="anim d3">
              <div class="card flex-1" data-inspect-output="bcg">
                <div class="tab-panel" data-inspect-pane="star">
                  <span class="badge badge-copper">★ YILDIZ · STRATEJİ: GELİŞTİR / KORU</span>
                  <div class="card-title mt-8">Quencher H2.0 &amp; Quencher ProTour</div>
                  <div class="bcg-prod-strip is-star">
                    <div class="bcg-prod-item">
                      <img src="assets/products/quencher-h20.png" alt="Stanley Quencher H2.0 FlowState 40 oz" />
                      <div class="bcg-prod-cap">Quencher H2.0 FlowState</div>
                    </div>
                    <div class="bcg-prod-item">
                      <img src="assets/products/quencher-protour.png" alt="Stanley Quencher ProTour Flip Straw 40 oz" />
                      <div class="bcg-prod-cap">Quencher ProTour Flip Straw</div>
                    </div>
                  </div>
                  <ul class="clean-list mt-8">
                    <li><strong>Boyut (~%62 ağırlık) &amp; Konum:</strong> Portföyün en büyük ciro motoru; yaşam tarzı tumbler kategorisinde lider göreceli paya (~1,8x) sahip.</li>
                    <li><strong>Gidişat (↓ Olgunlaşma):</strong> ABD pazarında büyüme yavaşladığı için orta çizgiye yaklaşıyor; gelecekte Nakit İneğine dönüşerek <strong>IceFlow</strong> gibi yeni yıldız adaylarını fonlaması hedeflenir.</li>
                  </ul>
                </div>
                <div class="tab-panel" data-inspect-pane="cow">
                  <span class="badge badge-pine">$ NAKİT İNEĞİ · STRATEJİ: KORU</span>
                  <div class="card-title mt-8">Classic Legendary Vakumlu Termos (1913)</div>
                  <div class="bcg-prod-strip is-cow single">
                    <div class="bcg-prod-item">
                      <img src="assets/products/classic-legendary.png" alt="Stanley Classic Legendary 1.5 QT Hammertone Green" />
                    </div>
                    <div class="bcg-prod-meta">
                      <div class="bcg-prod-meta-title">Classic Legendary 1.5 QT</div>
                      <div class="bcg-prod-meta-sub">İkonik <em>Hammertone Green</em> gövde, çift duvar vakum ve 113 yıllık kesintisiz miras.</div>
                      <div class="bcg-prod-pills">
                        <span class="bcg-prod-pill">~2,5x Göreceli Pay</span>
                        <span class="bcg-prod-pill">Built for Life®</span>
                      </div>
                    </div>
                  </div>
                  <ul class="clean-list mt-8">
                    <li><strong>Boyut (~%22 ağırlık) &amp; Konum:</strong> En sol altta; olgun (~%2–4 büyüme) geleneksel vakumlu termos pazarında Thermos karşısında en yüksek göreceli paya (~2,5x) sahip tartışmasız lider.</li>
                    <li><strong>Gidişat (Sabit Lider → Nakit Fonu):</strong> Konumu <strong>KORU</strong> stratejisiyle korunur; ürettiği düzenli nakit Yıldız (ProTour) ve Soru İşareti (Soğutucu/AeroLight) yatırımlarını fonlar.</li>
                  </ul>
                </div>
                <div class="tab-panel active" data-inspect-pane="qm">
                  <span class="badge badge-copper">● ICEFLOW BURADA · ? SORU İŞARETİ · STRATEJİ: GELİŞTİR (YATIRIM YAP)</span>
                  <div class="card-title mt-8">IceFlow™ Flip Straw (0,89 L) &amp; Aktif Seri</div>
                  <div class="bcg-prod-strip is-qm">
                    <div class="bcg-prod-item">
                      <img src="assets/products/iceflow.png" alt="Stanley IceFlow Flip Straw 0,89 L" />
                      <div class="bcg-prod-cap">IceFlow Flip Straw ★</div>
                    </div>
                    <div class="bcg-prod-item">
                      <img src="assets/products/aerolight.png" alt="Stanley AeroLight Transit" />
                      <div class="bcg-prod-cap">AeroLight / Cooler</div>
                    </div>
                  </div>
                  <ul class="clean-list mt-8">
                    <li><strong>Neden Soru İşareti? (~%12 pay):</strong> Sızdırmaz spor/aktif hidrasyon pazarı hızla büyüyor; ancak bu alt kategoride <strong>Owala FreeSip ve Hydro Flask</strong> karşısında göreceli pay henüz 1,0x’in altında.</li>
                    <li><strong>Strateji &amp; Gidişat (← Yıldıza Yatırım):</strong> Classic’ten gelen nakit fonuyla <strong>IceFlow 2.0 AeroLight</strong>, mağaza/spor salonu denemesi ve QR güveniyle 1,0x üstüne (Yıldız’a) taşınmalıdır.</li>
                  </ul>
                </div>
                <div class="tab-panel" data-inspect-pane="dog">
                  <span class="badge badge-rose">✕ KÖPEK · STRATEJİ: HASAT ET / SAT-KURTUL</span>
                  <div class="card-title mt-8">Eski Switchback / Trigger Action &amp; Niş Barware</div>
                  <div class="bcg-prod-strip is-dog single">
                    <div class="bcg-prod-item">
                      <img src="assets/products/flask-barware.png" alt="Stanley Classic Easy Fill Wide Mouth Flask 8 oz" />
                    </div>
                    <div class="bcg-prod-meta">
                      <div class="bcg-prod-meta-title">Classic Flask Barware &amp; Eski Seriler</div>
                      <div class="bcg-prod-meta-sub">Düşük devirli niş cep matarası / barware ve Aralık 2024 kapak geri çağırması sonrası daralan eski Switchback serisi.</div>
                      <div class="bcg-prod-pills">
                        <span class="bcg-prod-pill">~%4 Portföy Payı</span>
                        <span class="bcg-prod-pill">Hasat / Çıkış</span>
                      </div>
                    </div>
                  </div>
                  <ul class="clean-list mt-8">
                    <li><strong>Boyut (~%4 ağırlık) &amp; Konum:</strong> Portföyün en küçük dilimi; Aralık 2024’teki 2,6M kapak geri çağırması sonrası daralan eski seri ve yavaş büyüyen niş barware ürünleri.</li>
                    <li><strong>Gidişat (↘ Daralma / Çıkış):</strong> Sağ alta geriliyor; yeni yatırım kesilmeli, <strong>Hasat Et / Sat-Kurtul</strong> ile portföy sadeleştirilmelidir.</li>
                  </ul>
                </div>
              </div>

              <div class="card card-stone p-12">
                <div class="card-kicker">YAŞAM DÖNGÜSÜ &amp; VERİ ŞEFFAFLIĞI</div>
                <p style="font-size:11.6px;"><strong>BCG Akışı:</strong> <em>? Soru İşareti → ★ Yıldız → $ Nakit İneği → ✕ Köpek</em>. PMI halka kapalı olduğundan boyutlar (~%62 / %22 / %12 / %4) sektör göstergelerine dayalı <strong>nitel varsayımlardır</strong>.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 2, s. 44–46 · Nakit İneği = KORU · Hasat Et = Geleceği olmayan Köpek ürünler</span>
          <span>Bölüm 06 · BCG Matrisi</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 12 · ANSOFF BÜYÜME MATRİSİ (s. 46–48 & s. 85–89)
       ====================================================================== */
    {
      chapterCode: '06',
      chapter: 'Ansoff Matrisi',
      title: 'Ansoff Matrisi: Ürün / Pazar Genişleme Izgarası',
      summary: '2×2 Ansoff Matrisi (Pazara Nüfuz · Ürün Geliştirme · Pazar Geliştirme · Çeşitlendirme) + Bütünleştirici',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">06 · STRATEJİK PLANLAMA · KİTAP s. 46–48 &amp; s. 85–89</div>
            <h2 class="slide-title">Ansoff Matrisi: Ürün / Pazar Genişleme Izgarası</h2>
            <p class="slide-subtitle">Stanley hangi yollarla büyüyor? <strong>2×2 Ansoff Matrisi</strong> hücrelerine veya alttaki <strong>Bütünleştirici Büyüme</strong> şeridine tıklayarak alt yolları inceleyin.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">← Düşük Risk · Risk Artar →</span>
            <span class="badge badge-copper">● ICEFLOW: ÜRÜN GELİŞTİRME (bac)</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="split-55-45 flex-1">
            <!-- Left: Interactive 2x2 Ansoff Matrix + Integrative Growth Strip -->
            <div class="ansoff-wrap anim d2">
              <div class="ansoff-grid">
                <div class="ansoff-corner">PAZAR ↓<br/>ÜRÜN →</div>
                <div class="ansoff-col-h">MEVCUT ÜRÜN</div>
                <div class="ansoff-col-h">YENİ ÜRÜN</div>

                <div class="ansoff-row-h">MEVCUT PAZAR</div>

                <!-- 1. Pazara Nüfuz (baa) -->
                <button class="ansoff-cell q-pen" data-inspect-group="ansoff" data-inspect-key="baa">
                  <div class="ansoff-cell-top">
                    <span class="card-kicker" style="margin:0;">01 · baa</span>
                    <span class="ansoff-risk">En Düşük Risk</span>
                  </div>
                  <div class="ansoff-cell-title">Pazara Nüfuz</div>
                  <p>IceFlow’da taksit &amp; renk duvarları, spor salonu buz testi, ömür boyu garantiyle <strong>Owala / Hydro Flask</strong> müşterisini çekme.</p>
                  <div class="ansoff-cell-cta">3 alt yolu gör (baaa/baab/baac) →</div>
                </button>

                <!-- 2. Ürün Geliştirme (bac) — ICEFLOW BURADA! -->
                <button class="ansoff-cell q-prod active" data-inspect-group="ansoff" data-inspect-key="bac">
                  <div class="ansoff-cell-top">
                    <span class="card-kicker" style="margin:0;">02 · bac</span>
                    <span class="badge badge-copper" style="font-size:9px; padding:2px 6px;">● ICEFLOW BURADA</span>
                  </div>
                  <div class="ansoff-cell-title">Ürün Geliştirme</div>
                  <p>Mevcut Stanley kitlesine <strong>sızdırmaz flip-straw + katlanır saplı IceFlow (0,89 L)</strong> ve %33 hafif <strong>IceFlow 2.0 AeroLight</strong> inovasyonu.</p>
                  <div class="ansoff-cell-cta">5 alt yolu gör (s. 87–88) →</div>
                </button>

                <div class="ansoff-row-h">YENİ PAZAR</div>

                <!-- 3. Pazar Geliştirme (bab) -->
                <button class="ansoff-cell q-mkt" data-inspect-group="ansoff" data-inspect-key="bab">
                  <div class="ansoff-cell-top">
                    <span class="card-kicker" style="margin:0; color:var(--slate-700);">03 · bab</span>
                    <span class="badge badge-copper" style="font-size:9px; padding:2px 6px;">★ $73M→$800M+ Motoru</span>
                  </div>
                  <div class="ansoff-cell-title">Pazar Geliştirme</div>
                  <p>Outdoor/erkek odağından kadın yaşam tarzı, öğrenci ve B2B’ye; Target/Boyner/Starbucks kanallarına ve Avrupa, Türkiye, LatAm’a açılım.</p>
                  <div class="ansoff-cell-cta">4 alt yolu gör (s. 86–87) →</div>
                </button>

                <!-- 4. Çeşitlendirme (bc) -->
                <button class="ansoff-cell q-div" data-inspect-group="ansoff" data-inspect-key="bc">
                  <div class="ansoff-cell-top">
                    <span class="card-kicker" style="margin:0; color:var(--rose-600);">04 · bc</span>
                    <span class="ansoff-risk" style="color:var(--rose-600);">En Yüksek Risk</span>
                  </div>
                  <div class="ansoff-cell-title">Çeşitlendirme</div>
                  <p><strong>Konsantrik:</strong> Hard/Soft Coolers &amp; kamp pişirme. <strong>Yatay:</strong> All Day çanta &amp; taşıma kılıfı. <em>(Konglomeratif: ✕)</em></p>
                  <div class="ansoff-cell-cta">3 tür &amp; odak kaybı riski →</div>
                </button>
              </div>

              <!-- 5. Bütünleştirici Büyüme (bb) -->
              <button class="ansoff-extra-btn" data-inspect-group="ansoff" data-inspect-key="bb">
                <span><strong>+ Bütünleştirici Büyüme (bb):</strong> Geriye Dikey (PMI/HAVI tedarik) · İleriye Dikey (stanley1913.com D2C) · Yatay (Aladdin)</span>
                <span class="ansoff-risk">3 Yol →</span>
              </button>
            </div>

            <!-- Right: Detailed Sub-path Inspector -->
            <div style="display:flex; flex-direction:column; gap:10px;" class="anim d3">
              <div class="card flex-1" data-inspect-output="ansoff">
                <!-- baa: Pazara Nüfuz -->
                <div class="tab-panel" data-inspect-pane="baa">
                  <span class="badge badge-pine">01 · MEVCUT ÜRÜN × MEVCUT PAZAR · PAZARA NÜFUZ (baa)</span>
                  <div class="card-title mt-8">3 Alt Yol: Kullanım, Rakip &amp; Kullanmayanlar</div>
                  <ul class="clean-list mt-4" style="gap:6px;">
                    <li><strong>baaa · Kullanım hızını artırma (5 yol):</strong> 0,89 L + yedek pipet/kılıf seti; sezonluk renkler &amp; Take Back <em>(ABD/küresel)</em>; buzlu kahve/elektrolit kullanımı; çoklu alım indirimi; Boyner renk duvarları.</li>
                    <li><strong>baab · Rakibin müşterisini çekme (3 yol):</strong> Owala/Hydro Flask’a karşı <em>Built for Life®</em> ömür boyu garanti, 48 sa buz ve katlanır sap farkı; spor salonu deneyim standları. <em>(⚠ Risk: fiyat indirimi misilleme doğurur.)</em></li>
                    <li><strong>baac · Hiç kullanmayanları çekme (3 yol):</strong> Spor/festival buz testi &amp; ters çevirme denemesi; 0,65 L giriş boyu + 6 taksit; pet şişe yerine “günde 2L su rutini” iletişimi.</li>
                  </ul>
                </div>

                <!-- bac: Ürün Geliştirme — DEFAULT ACTIVE FOR ICEFLOW -->
                <div class="tab-panel active" data-inspect-pane="bac">
                  <span class="badge badge-copper">● ICEFLOW BURADA · 02 · YENİ ÜRÜN × MEVCUT PAZAR (bac)</span>
                  <div class="card-title mt-8">IceFlow = Ürün Geliştirme’nin 5 Yolu (s. 87–88)</div>
                  <ul class="clean-list mt-4" style="gap:5px;">
                    <li><strong>1. Yeni özellik &amp; adaptasyon:</strong> Quencher’daki sızdırma sorununu çözen entegre <strong>sızdırmaz flip-straw</strong> ve üstten katlanır taşıma sapı.</li>
                    <li><strong>2. Değiştirme (renk/yüzey):</strong> Klasik yeşil yerine pastel, pembe, mürdüm ve mat spor renk paleti.</li>
                    <li><strong>3. Büyütme / Küçültme:</strong> IceFlow ailesini 0,65 L (20 oz), <strong>0,89 L (30 oz)</strong> ve 1,18 L (40 oz) sürahi/matara boyutlarına yayma.</li>
                    <li><strong>4. İkame / Birleştirme:</strong> <em>IceFlow 2.0 AeroLight</em> bükülmüş çelik ile ~%33 hafifleştirme; kolay açılır yeni kapak.</li>
                    <li><strong>5. Kalite farkı / Ek model:</strong> Spor/koşu odaklı Fast Flow ve Messi GOAT özel IceFlow serisi.</li>
                  </ul>
                  <div class="card card-copper p-12 mt-8">
                    <p style="font-size:11.3px;"><strong>Neden Ürün Geliştirme (Çeşitlendirme Değil)?</strong> IceFlow, Stanley’nin mevcut hidrasyon pazarına geliştirilmiş sızdırmaz bir ürün sunduğu için <strong>Ürün Geliştirme</strong>dir; Çeşitlendirme için hem ürün hem pazar yeni olmalıdır.</p>
                  </div>
                </div>

                <!-- bab: Pazar Geliştirme -->
                <div class="tab-panel" data-inspect-pane="bab">
                  <span class="badge badge-slate">03 · MEVCUT ÜRÜN × YENİ PAZAR · PAZAR GELİŞTİRME (bab)</span>
                  <div class="card-title mt-8">$73M → $800M+ Sıçramasının 4 Ana Yolu</div>
                  <ul class="clean-list mt-4" style="gap:6px;">
                    <li><strong>1. Yeni coğrafi pazarlar:</strong> ABD doygunluğuna (<em>tumbler fatigue</em>) karşı Avrupa, Türkiye, Asya ve Latin Amerika (Messi/mate) açılımı.</li>
                    <li><strong>2. Başka pazar dilimleri:</strong> Geleneksel erkek/outdoor kitlesinden <strong>kadın yaşam tarzı, öğrenci ve B2B kurumsal</strong> dilimlere geçiş (<em>J&amp;J bebek şampuanı örneği</em>).</li>
                    <li><strong>3. Yeni dağıtım kanalları:</strong> Outdoor mağazalarından Target, Sephora, Starbucks, Boyner, Beymen ve D&amp;R’a yayılma.</li>
                    <li><strong>4. Yeni medya:</strong> Outdoor dergilerinden TikTok (#WaterTok), podcast ve yaşam tarzı fenomenlerine geçiş.</li>
                  </ul>
                </div>

                <!-- bc: Çeşitlendirme -->
                <div class="tab-panel" data-inspect-pane="bc">
                  <span class="badge badge-rose">04 · YENİ ÜRÜN × YENİ PAZAR · ÇEŞİTLENDİRME (bc)</span>
                  <div class="card-title mt-8">3 Çeşitlendirme Türü &amp; Odak Kaybı Riski</div>
                  <ul class="clean-list mt-4" style="gap:6px;">
                    <li><strong>1. Konsantrik (Eşmerkezli):</strong> Mevcut yalıtım teknolojisi/outdoor sinerjisiyle <em>Hard/Soft Coolers (soğutucu kutular) ve kamp pişirme setleri</em>.</li>
                    <li><strong>2. Yatay Çeşitlendirme:</strong> Vakum çeliğiyle ilgisiz ama mevcut müşteriye çekici <em>All Day çanta, kılıf ve çapraz askılar</em>.</li>
                    <li><strong>3. Konglomeratif:</strong> İlgisiz sektör (ör. giyim/elektronik) → <strong>Stanley uygulamamalıdır!</strong></li>
                  </ul>
                  <div class="card card-rose p-12 mt-8">
                    <p style="font-size:11.3px;"><strong>⚠ “Her Çorbaya Maydanoz Olma” Riski (s. 89):</strong> Çeşitlendirme vakum/yalıtım ve mobil hidrasyon çekirdek yetkinliğine yakın <em>konsantrik</em> sınırda tutulmalıdır.</p>
                  </div>
                </div>

                <!-- bb: Bütünleştirici -->
                <div class="tab-panel" data-inspect-pane="bb">
                  <span class="badge badge-pine">05 · DİKEY &amp; YATAY · BÜTÜNLEŞTİRİCİ BÜYÜME (bb)</span>
                  <div class="card-title mt-8">Tedarik, Dağıtım ve Sektörel Bütünleşme</div>
                  <ul class="clean-list mt-4" style="gap:7px;">
                    <li><strong>1. Geriye Doğru Dikey (Tedarik Denetimi):</strong> Çatı şirket <em>PMI Worldwide &amp; HAVI</em> gücüyle %90 geri dönüştürülmüş çelik tedarik ve kalite denetimi; Çin dışına alternatif fabrika önerisi.</li>
                    <li><strong>2. İleriye Doğru Dikey (Dağıtım Denetimi):</strong> Aracı bağımlılığını azaltmak için <strong>stanley1913.com / tr.stanley1913.com (D2C)</strong>, <em>Stanley Create</em> kişiselleştirme platformu ve pop-up mağazalar.</li>
                    <li><strong>3. Yatay Bütünleşme (Rakip/Tamamlayıcı):</strong> PMI çatısı altında <em>Aladdin</em> ve <em>Stanley</em>’nin birlikte yönetimi; tamamlayıcı outdoor markalarıyla stratejik ortaklık/satın alma seçenekleri.</li>
                  </ul>
                </div>
              </div>

              <div class="card card-stone p-12">
                <div class="card-kicker">ANSOFF RİSK İLKESİ</div>
                <p style="font-size:11.6px;">Ortak yetkinlik olan <strong>çift duvarlı vakum çelik ve yalıtım mühendisliğinden</strong> uzaklaştıkça (matriste sağa ve aşağıya indikçe) başarısızlık riski hızla artar.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 2, s. 46–48 · Pazarlama Planlamasının İlkeleri, Bölüm 2 (s. 85–89: baa, bab, bac, bb, bc)</span>
          <span>Bölüm 06 · Ansoff Matrisi</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 13 · MİKRO ÇEVRE
       ====================================================================== */
    {
      chapterCode: '07',
      chapter: 'Mikro Çevre',
      title: 'Mikro Çevre: Altı Yakın Aktör — Nasıl Etkiler?',
      summary: 'Şirket · Tedarikçiler · Aracılar · Müşteriler · Rakipler · Kamular',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">07 · PAZARLAMA ÇEVRESİ · BÖLÜM 3</div>
            <h2 class="slide-title">Mikro Çevre: Altı Yakın Aktör</h2>
            <p class="slide-subtitle"><strong>IceFlow Flip Straw (0,89 L)</strong> ürününe hizmet etme yeteneğini doğrudan etkileyen 6 yakın aktör. Özellikle <strong>“Müşteriler ve Rakipler nasıl etkiler?”</strong> yanıtlandı.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Kitap s. 72–75</span>
            <span class="badge badge-copper">Etki Analizi: Müşteriler &amp; Rakipler</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-3 flex-1 anim d2">
            <div class="card">
              <div class="card-kicker">1 · ŞİRKET İÇİ (PMI WORLDWIDE)</div>
              <div class="card-title">Departmanlar Arası Uyum</div>
              <p>Seattle merkezli üst yönetim ve Ar-Ge (<strong>flip-straw sızdırmazlık &amp; IceFlow 2.0 AeroLight</strong> hafiflik mühendisliği), tasarım ve tedarik uyumu; HAVI Group finansal gücü.</p>
            </div>

            <div class="card">
              <div class="card-kicker">2 · TEDARİKÇİLER</div>
              <div class="card-title">Çelik, Kapak &amp; Asya Bağımlılığı</div>
              <p>%90 geri dönüştürülmüş 18/8 çelik, <strong>BPA-free flip pipet mekanizması ve sızdırmaz silikon conta</strong> tedarikçileri. Çin/Asya yoğunlaşması tedarik kesintisi ve gümrük vergisi riski doğurur.</p>
            </div>

            <div class="card">
              <div class="card-kicker">3 · PAZARLAMA ARACILARI</div>
              <div class="card-title">Distribütör, Perakende &amp; Lojistik</div>
              <p>Küreselde Target, REI, Starbucks; Türkiye’de <strong>tr.stanley1913.com</strong> (yetkili distribütör &amp; servis operatörü: <em>Kutupayısı</em>), Boyner, Beymen, D&amp;R, e-ticaret pazaryerleri, denizyolu lojistiği ve taksit sağlayan bankalar.</p>
            </div>

            <div class="card card-pine">
              <div class="card-kicker">4 · MÜŞTERİLER ★ NASIL ETKİLER?</div>
              <div class="card-title" style="color:#fff;">Hem Satış Motoru Hem Kriz Tetikleyicisi</div>
              <p>Spor/pilates, ofis ve öğrenci alıcıları. <strong>Nasıl etkiler?</strong> 48 sa buz ve sızdırmazlık övgüleriyle organik satış büyütürken; Şikayetvar/Trendyol’daki <em>pipet sertliği, vakum yapma, ağırlık</em> ve XRF kurşun yorumlarıyla <strong>IceFlow 2.0 gibi hızlı ürün revizyonlarını</strong> zorunlu kılar.</p>
            </div>

            <div class="card card-copper">
              <div class="card-kicker">5 · RAKİPLER ★ NASIL ETKİLER?</div>
              <div class="card-title">İnovasyon, Fiyat &amp; Güven Baskısı</div>
              <p>IceFlow’un birebir rakibi <strong>Owala FreeSip</strong> (~2.900–3.600 TL, sızdırmaz + kurşunsuz), <strong>Hydro Flask</strong>, <strong>Decathlon Quechua</strong> ve sahte IceFlow satıcıları. <strong>Nasıl etkiler?</strong> IceFlow’u aynı fiyat bandında <em>daha hafif tasarım, kolay pipet ve QR orijinallik</em> savunmasına zorlar.</p>
            </div>

            <div class="card">
              <div class="card-kicker">6 · KAMULAR (7 KAMU GRUBU)</div>
              <div class="card-title">Otoriteler, Medya &amp; Sivil Toplum</div>
              <p><strong>Hükümet/Otorite:</strong> ABD CPSC (2,6M geri çağırma), Ticaret Bakanlığı. <strong>Medya &amp; Sosyal Medya:</strong> TikTok, tüketici incelemecileri. <strong>STK:</strong> Çevre ve tüketici dernekleri. <strong>Finansal:</strong> HAVI.</p>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 3, s. 72–75 · Aktörlerin sadece adı değil, Stanley’yi doğrudan etkileme mekanizmaları gösterildi.</span>
          <span>Bölüm 07 · Mikro Çevre</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 14 · MAKRO ÇEVRE
       ====================================================================== */
    {
      chapterCode: '07',
      chapter: 'Makro Çevre',
      title: 'Makro Çevre: Altı Geniş Güç — Kültür Nasıl Etkiler?',
      summary: 'Demografik · Ekonomik · Doğal · Teknolojik · Politik-Yasal · Kültürel',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">07 · PAZARLAMA ÇEVRESİ · BÖLÜM 3</div>
            <h2 class="slide-title">Makro Çevre: Altı Geniş Güç</h2>
            <p class="slide-subtitle">Mikro çevreyi şekillendiren, çoğu kontrol edilemez toplumsal güçler. Fırsat / Tehdit dengesi ve <strong>“Kültür nasıl etkiler?”</strong> analizi.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Kitap s. 75–92</span>
            <span class="badge badge-copper">Etki Analizi: Kültürel Çevre</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-3 flex-1 anim d2">
            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker">1 · DEMOGRAFİK</span>
                <span class="badge badge-pine">FIRSAT</span>
              </div>
              <div class="card-title">Y &amp; Z Kuşağı · Kentleşme</div>
              <p>Büyükşehirlerde artan beyaz yaka, öğrenci ve tek kişilik hane nüfusu; hareket hâlinde içecek taşıma ve günlük wellness harcamasını büyütüyor.</p>
            </div>

            <div class="card card-rose">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker" style="color:var(--rose-600);">2 · EKONOMİK</span>
                <span class="badge badge-rose">TEHDİT</span>
              </div>
              <div class="card-title">Enflasyon, Döviz Kuru &amp; Alım Gücü</div>
              <p><strong>TÜİK yıllık enflasyonu %30,08 (Kasım 2026)</strong> ve kur baskısı IceFlow’u <strong>~2.900–3.499 TL</strong> bandında tutuyor; Quencher’dan uygun olsa da alım gücü daralan tüketici 6 taksit bekliyor veya sahte ürüne kayıyor.</p>
            </div>

            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker">3 · DOĞAL</span>
                <span class="badge badge-copper">KARMA</span>
              </div>
              <div class="card-title">İklim Krizi &amp; Plastik Atık</div>
              <p><strong>Fırsat:</strong> Aşırı sıcak yazlar soğuk su tutma ihtiyacını, plastik kirliliği yeniden kullanılabilir çelik talebini artırır. <strong>Tehdit:</strong> Çelik madenciliği ve kıtalararası nakliye emisyonu.</p>
            </div>

            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker">4 · TEKNOLOJİK</span>
                <span class="badge badge-pine">FIRSAT</span>
              </div>
              <div class="card-title">Malzeme Ar-Ge’si &amp; Sosyal Ticaret</div>
              <p>Entegre <strong>flip-straw sızdırmazlık</strong>, <em>IceFlow 2.0 AeroLight</em> ince duvarlı bükülmüş çelik (%33 hafiflik), TikTok/Instagram video kanıtı ve NFC/QR orijinallik doğrulama.</p>
            </div>

            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker">5 · POLİTİK – YASAL</span>
                <span class="badge badge-copper">KARMA</span>
              </div>
              <div class="card-title">Plastik Yasakları, Gümrük &amp; CPSC</div>
              <p><strong>Fırsat:</strong> AB/ABD plastik kısıtlamaları. <strong>Tehdit:</strong> <strong>31 Aralık 2025 tarihli AB dışı ithalatta %48’e varan ek gümrük vergisi</strong> (Asya üretim maliyeti), ABD–Çin tarifeleri, CPSC geri çağırma ve sahte ürün denetim zorluğu.</p>
            </div>

            <div class="card card-pine">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker">6 · KÜLTÜREL ★ NASIL ETKİLER?</span>
                <span class="badge badge-copper">BELİRLEYİCİ</span>
              </div>
              <div class="card-title" style="color:#fff;">İnançlar, Alışkanlıklar &amp; Statü</div>
              <p><strong>Temel değerlerin devamlılığı:</strong> Türkiye’de köklü <em>sıcak çay/kahve geleneği</em> yalnızca soğuk içecek tutan <strong>IceFlow’u sınırlar</strong> (kış mevsimselliği). <strong>İkincil değerlerde değişim:</strong> Kentte yükselen <em>pilates/fitness, günde 2L su ve buzlu kahve</em> kültürü IceFlow talebini hızla büyütür.</p>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 3, s. 75–92 · Makro çevre güçleri SWOT analizindeki dışsal Fırsat (O) ve Tehditlere (T) doğrudan girdi sağlar.</span>
          <span>Bölüm 07 · Makro Çevre</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 15 · SWOT ANALİZİ
       ====================================================================== */
    {
      chapterCode: '08',
      chapter: 'SWOT Analizi',
      title: 'SWOT Analizi ve Stratejik Eşleştirme',
      summary: 'İçsel (S/W) ile Dışsal (O/T) net ayrımı + S+O / W+T strateji cümleleri',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">08 · DURUM DEĞERLENDİRMESİ · BÖLÜM 2 &amp; 3</div>
            <h2 class="slide-title">SWOT Analizi: IceFlow™ Flip Straw (0,89 L)</h2>
            <p class="slide-subtitle"><strong>İç çevre (S, W)</strong> Stanley/IceFlow kontrolündedir; <strong>Dış çevre (O, T)</strong> pazardan gelir. Altta 4’lü TOWS stratejilerini inceleyin.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-redline">Enflasyon/Rakip = W değil, T’dir!</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-2 flex-1 anim d2">
            <div class="card" style="border-top:4px solid var(--pine-700);">
              <div class="card-kicker" style="color:var(--pine-700);">S · GÜÇLÜ YÖNLER (İÇSEL · ICEFLOW)</div>
              <ul class="clean-list mt-4">
                <li><strong>Entegre sızdırmaz flip-straw</strong>, katlanır sap, bardaklık uyumu ve bulaşık makinesi kolaylığı.</li>
                <li><strong>12 sa soğuk / 48 sa buz</strong> performansı, %90 geri dönüştürülmüş çelik ve <em>Built for Life®</em> garanti.</li>
                <li>Quencher’a göre daha erişilebilir yetkili TR giriş fiyatı (<strong>~2.900–3.499 TL</strong>).</li>
                <li>113 yıllık Stanley marka prestiji ve Türkiye’de resmî <strong>tr.stanley1913.com</strong> D2C mağaza &amp; servis ağı.</li>
              </ul>
            </div>

            <div class="card" style="border-top:4px solid var(--copper-500);">
              <div class="card-kicker">W · ZAYIF YÖNLER (İÇSEL · ICEFLOW)</div>
              <ul class="clean-list mt-4">
                <li><strong>Yalnızca soğuk içecek kısıtı</strong> (sıcak çay/kahve için kullanılamaz — kış talebi zayıflar).</li>
                <li>~600 g boş ağırlık ve ilk kullanımda <strong>pipet sertliği / kapak vakum yapma</strong> şikâyetleri.</li>
                <li>Quencher’ın viral gölgesinde daha düşük ürün bilinirliği; düşme/ezilmenin garanti dışı kalması.</li>
                <li>Çin/Asya üretim yoğunlaşması ve çatı markadaki 2024 kurşun lehim algı maliyeti.</li>
              </ul>
            </div>

            <div class="card" style="border-top:4px solid var(--slate-700);">
              <div class="card-kicker" style="color:var(--slate-700);">O · FIRSATLAR (DIŞSAL · OLUMLU)</div>
              <ul class="clean-list mt-4">
                <li>Türkiye’de hızla büyüyen <strong>pilates/fitness, soğuk kahve ve şehir içi hidrasyon</strong> kültürü.</li>
                <li>Quencher H2.0’ın sızdırma şikâyetinden kaçan tüketicilerin <em>çantada akıtmayan</em> alternatif arayışı.</li>
                <li>Tek kullanımlık plastik kısıtlamaları ve spor salonu / kurumsal <strong>wellness B2B hediye</strong> pazarı.</li>
                <li>Hafifletilmiş <em>IceFlow 2.0 AeroLight</em> ile kadın ve öğrenci segmentinde pay büyütme imkânı.</li>
              </ul>
            </div>

            <div class="card" style="border-top:4px solid var(--rose-600);">
              <div class="card-kicker" style="color:var(--rose-600);">T · TEHDİTLER (DIŞSAL · OLUMSUZ)</div>
              <ul class="clean-list mt-4">
                <li>Aynı fiyat bandındaki <strong>Owala FreeSip (~2.900–3.600 TL, kurşunsuz &amp; sızdırmaz)</strong> ve Hydro Flask rekabeti.</li>
                <li>Enflasyon (%30,08), <strong>%48’e varan ek gümrük vergisi</strong> ve pazaryerlerinde sahte IceFlow ilanları.</li>
                <li>Türkiye’nin kış aylarında sıcak çay/kahve ağırlıklı içecek alışkanlığı (mevsimsellik).</li>
                <li>Sosyal medyada hızlı trend değişimi ve agresif fiyatlı yerli/ekonomik spor mataraları.</li>
              </ul>
            </div>
          </div>

          <div class="card card-pine anim d3" data-tab-group style="padding:12px 16px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              <span class="card-kicker" style="margin:0;">STRATEJİK EŞLEŞTİRME (ICEFLOW TOWS → AKSİYON)</span>
              <div class="tab-bar">
                <button class="tab-btn active" data-tab-target="sw-so" style="padding:4px 10px; font-size:11px;">S + O (Saldırı)</button>
                <button class="tab-btn" data-tab-target="sw-wo" style="padding:4px 10px; font-size:11px;">W + O (Dönüşüm)</button>
                <button class="tab-btn" data-tab-target="sw-st" style="padding:4px 10px; font-size:11px;">S + T (Koruma)</button>
                <button class="tab-btn" data-tab-target="sw-wt" style="padding:4px 10px; font-size:11px;">W + T (Savunma)</button>
              </div>
            </div>
            <div class="tab-panel active mt-4" data-tab-panel="sw-so">
              <p><strong>S + O Stratejisi:</strong> IceFlow’un tam sızdırmazlık + 48 sa buz + erişilebilir giriş fiyatı (S) öne çıkarılarak büyüyen spor/pilates, kurumsal wellness B2B ve Quencher’dan kaçan sızdırmazlık arayan kitle (O) hedeflenmelidir.</p>
            </div>
            <div class="tab-panel mt-4" data-tab-panel="sw-wo">
              <p><strong>W + O Stratejisi:</strong> ~600 g ağırlık ve düşük bilinirlik zayıflığını (W) aşmak için spor salonları ve Boyner’de <em>IceFlow 2.0 AeroLight</em> (%33 hafif) deneme standları ve 6 taksitli paketler (O) devreye alınmalıdır.</p>
            </div>
            <div class="tab-panel mt-4" data-tab-panel="sw-st">
              <p><strong>S + T Stratejisi:</strong> Owala FreeSip ve sahte ürün tehdidine (T) karşı 113 yıllık marka güvencesi, 48 sa buz kanıtı ve <code>tr.stanley1913.com</code> resmî garantisi (S) <em>“tek seferlik değil ömürlük yatırım”</em> mesajıyla savunulmalıdır.</p>
            </div>
            <div class="tab-panel mt-4" data-tab-panel="sw-wt">
              <p><strong>W + T Stratejisi:</strong> Soğuk-only mevsimselliği, pipet sertliği ve kurşun algısı (W) + Owala/kış daralması tehdidine (T) karşı: kolay açılır kapak, bağımsız kurşunsuz sertifika ve kışın sıcak termos (AeroLight/Classic) çapraz satışı uygulanmalıdır.</p>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 2–3 · SWOT yalnızca liste değil, strateji üreten eşleştirme aracıdır.</span>
          <span>Bölüm 08 · SWOT Analizi</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 16 · ÇEVRESEL DEĞİŞİMLERE STRATEJİK YANIT
       ====================================================================== */
    {
      chapterCode: '08',
      chapter: 'Stratejik Yanıt',
      title: 'Çevresel Değişimlere Yanıt: Reaktif vs Proaktif',
      summary: 'Sonradan uyum (Reaktif) vs Çevreyi önceden şekillendirme (Proaktif)',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">08 · PAZARLAMA ÇEVRESİ · BÖLÜM 3 (s. 93–95)</div>
            <h2 class="slide-title">Çevresel Değişimlere Stratejik Yanıt</h2>
            <p class="slide-subtitle">Firmalar çevreyi kontrol edilemez kabul edip sonradan uyum sağlayabilir (<strong>Reaktif</strong>) ya da çevreyi önceden şekillendirebilir (<strong>Proaktif</strong>).</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-copper">← Çevreye Uyum · Çevreyi Şekillendirme →</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-2 flex-1 anim d2">
            <div class="card card-stone" style="border-left:5px solid var(--rose-500);">
              <div class="card-kicker" style="color:var(--rose-600);">PASİF / REAKTİF YANITLAR (DEĞİŞİM SONRASI UYUM)</div>
              <div class="card-title">Kriz veya Rakip Hamlesi Sonrası Adımlar</div>
              <ul class="clean-list mt-4">
                <li><strong>Aralık 2024 Kapak Geri Çağırma:</strong> Yanık vakaları ve CPSC süreci sonrası 2,6M Switchback/Trigger Action kapağının ücretsiz değiştirilmesi.</li>
                <li><strong>2024 Kurşun Tartışması:</strong> TikTok XRF videoları patladıktan sonra taban mührünün çelik kapak altında güvenli olduğuna dair savunma açıklaması yapılması.</li>
                <li><strong>Owala &amp; Ağırlık Baskısı Sonrası IceFlow 2.0:</strong> Spor kullanıcılarının ~600 g ağırlık ve Owala FreeSip rekabetine yanıt olarak <strong>%33 hafif IceFlow 2.0 AeroLight</strong> güncellemesinin çıkarılması.</li>
                <li><strong>Türkiye Fiyat Uyarlamaları:</strong> Döviz kuru arttıktan sonra liste fiyatlarının güncellenmesi.</li>
              </ul>
            </div>

            <div class="card card-pine" style="border-left:5px solid var(--copper-400);">
              <div class="card-kicker">PROAKTİF YANITLAR (ÇEVREYİ ÖNCEDEN ŞEKİLLENDİRME)</div>
              <div class="card-title" style="color:#fff;">Kural veya Trend Zorunlu Olmadan Öncülük</div>
              <ul class="clean-list mt-4">
                <li><strong>%90+ Geri Dönüştürülmüş Çelik &amp; Take Back (ABD/Küresel):</strong> Yasal zorunluluk gelmeden hurda kaynaklı çelik standardına geçerek döngüsel ekonomi çıtasını yükseltmek.</li>
                <li><strong>Sızdırmaz Spor Kategorisini Erken İnşa:</strong> Quencher sızdırma şikâyetleri büyümeden entegre flip-straw + katlanır saplı <strong>IceFlow</strong> mimarisini pazara sunmak ve #WaterTok hidrasyon kültürünü büyütmek.</li>
                <li><strong>Önerilen Proaktif Hamle (IceFlow TR):</strong> Şikâyet beklemeden <strong>bağımsız kurşunsuz sertifika</strong>, kutu/taban <strong>dinamik QR doğrulama</strong> ve Boyner/spor salonlarında <strong>ters çevirme + pipet deneme standları</strong> kurmak.</li>
              </ul>
            </div>
          </div>

          <div class="verdict-bar anim d3">
            <div class="verdict-icon">⚡</div>
            <p><strong>STRATEJİK ÇIKARIM:</strong> Stanley 2020–2023’te <strong>proaktif</strong> kültür inşasıyla kazandı; 2024’te ise güvenlik ve sızdırmazlıkta <strong>reaktif</strong> kaldı. 2026 ve sonrasında kalıcı liderlik için <em>şeffaf malzeme sertifikasyonu ve sahtecilikle mücadelede yeniden proaktif pozisyona</em> geçmelidir.</p>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 3, s. 93–95 · Hem mevcut reaktif/proaktif olaylar hem geleceğe dönük proaktif öneri</span>
          <span>Bölüm 08 · Stratejik Yanıt</span>
        </div>
      `
    }
  ];
})();
