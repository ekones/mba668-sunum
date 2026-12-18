/* ============================================================================
   STANLEY 1913 · Interactive Slides Part 1 (Slides 01–17)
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
      title: 'STANLEY 1913 · Pazarlama İlkeleri Analizi',
      summary: '113 yıllık çelik mirastan küresel yaşam tarzı ikonuna',
      theme: 'dark',
      html: `
        <div class="cover-layout">
          <div>
            <div class="cover-kicker anim d1">
              <span>●</span> ${M.course || 'MBA · PAZARLAMA İLKELERİ'}
            </div>
            <h1 class="cover-title anim d2">
              STANLEY <span>1913</span>
            </h1>
            <p class="cover-lead anim d3">
              <strong>113 yıllık çelik termos mirasından</strong> küresel yaşam tarzı ikonuna:
              Kotler &amp; Armstrong Pazarlama İlkeleri (Bölüm 1–7) ve Stratejik Büyüme Çerçevesi
              kapsamında bütüncül pazarlama analizi.
            </p>
            <div class="cover-kpis anim d4">
              <div class="cover-kpi">
                <div class="cover-kpi-val" data-count="113" data-suffix=" Yıl">0 Yıl</div>
                <div class="cover-kpi-lbl">1913’ten beri vakum çelik</div>
              </div>
              <div class="cover-kpi">
                <div class="cover-kpi-val" data-count="800" data-prefix="$" data-suffix="M+">$0M+</div>
                <div class="cover-kpi-lbl">2024 tahmini yıllık ciro</div>
              </div>
              <div class="cover-kpi">
                <div class="cover-kpi-val" data-count="90" data-prefix="%" data-suffix="">%0</div>
                <div class="cover-kpi-lbl">Geri dönüştürülmüş çelik</div>
              </div>
              <div class="cover-kpi">
                <div class="cover-kpi-val" data-count="11" data-suffix="×">0×</div>
                <div class="cover-kpi-lbl">2019–2024 ciro büyümesi</div>
              </div>
            </div>
            <div class="cover-meta anim d5">
              <span>${M.date || 'Aralık 2026'}</span>
              <span>·</span>
              <button class="badge badge-glass" data-jump="2">Yol Haritasına Geç →</button>
            </div>
          </div>

          <div class="cover-visual-frame anim d3">
            <img src="assets/hero-stanley.jpg" alt="Stanley 1913 Classic vakumlu termos ve Quencher bardak" />
            <div class="cover-visual-caption">
              <span><strong>Classic Legendary (1913)</strong> × <strong>Quencher H2.0 (2020+)</strong></span>
              <span class="mono" style="color:#f3c485;">BUILT FOR LIFE®</span>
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
            <p class="slide-subtitle">Stanley 1913 pazarlama analizinin 12 ana bölümü. Herhangi bir modüle tıklayarak ilgili bölüme doğrudan geçebilirsiniz.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Kotler &amp; Armstrong · 16. Baskı</span>
            <span class="badge badge-copper">12 Modül · 34 Slayt</span>
          </div>
        </div>

        <div class="roadmap-grid anim d2">
          <button class="roadmap-card" data-jump="3">
            <div class="roadmap-num">01</div>
            <div><div class="roadmap-title">Stanley Tarihçesi</div><div class="roadmap-desc">1913 icadından $73M → $800M+ dönüşüme ve 2025–26 stabilizasyona</div></div>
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
            <div><div class="roadmap-title">CRM &amp; Sadakat Grupları</div><div class="roadmap-desc">Delight, 2,6M kapak krizi ve 4 müşteri sadakat grubu</div></div>
            <div class="roadmap-meta"><span>Slayt 08–09</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="10">
            <div class="roadmap-num">05</div>
            <div><div class="roadmap-title">Misyon, Vizyon &amp; 4P</div><div class="roadmap-desc">4 soru, 5 ölçüt, rakip misyonları (YETI/Hydro Flask/Thermos) ve 4P</div></div>
            <div class="roadmap-meta"><span>Slayt 10–11</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="12">
            <div class="roadmap-num">06</div>
            <div><div class="roadmap-title">BCG &amp; Büyüme Stratejileri</div><div class="roadmap-desc">Pazar liderine göre BCG portföyü, Yoğun, Bütünleştirici &amp; Çeşitlendirme</div></div>
            <div class="roadmap-meta"><span>Slayt 12–13</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="14">
            <div class="roadmap-num">07</div>
            <div><div class="roadmap-title">Mikro &amp; Makro Çevre</div><div class="roadmap-desc">6 yakın aktör ve 6 makro gücün stratejik etkileri</div></div>
            <div class="roadmap-meta"><span>Slayt 14–15</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="16">
            <div class="roadmap-num">08</div>
            <div><div class="roadmap-title">SWOT &amp; Stratejik Yanıt</div><div class="roadmap-desc">İç/Dış ayrımı, S+O eşleştirme ve Reaktif vs Proaktif yanıt</div></div>
            <div class="roadmap-meta"><span>Slayt 16–17</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="18">
            <div class="roadmap-num">09</div>
            <div><div class="roadmap-title">PBS &amp; Araştırma Tasarımı</div><div class="roadmap-desc">PBS bilgi akışı, 4 veri yöntemi, Keşifsel→Tanımlayıcı→Nedensel + KVKK</div></div>
            <div class="roadmap-meta"><span>Slayt 18–19</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="20">
            <div class="roadmap-num">10</div>
            <div><div class="roadmap-title">Tüketici Davranışı &amp; Benimseme</div><div class="roadmap-desc">Kara kutu, 4 faktör, yüksek ilgilenim, karar süreci ve Rogers eğrisi</div></div>
            <div class="roadmap-meta"><span>Slayt 20–25</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="26">
            <div class="roadmap-num">11</div>
            <div><div class="roadmap-title">Endüstriyel (B2B) Pazar</div><div class="roadmap-desc">5 fark, türetilmiş talep, 4 alım tipi, satın alma merkezi ve 8 aşama</div></div>
            <div class="roadmap-meta"><span>Slayt 26–28</span><span>→</span></div>
          </button>
          <button class="roadmap-card" data-jump="29">
            <div class="roadmap-num">12</div>
            <div><div class="roadmap-title">STP, Algı Haritası &amp; Aksiyonlar</div><div class="roadmap-desc">Bölümleme, hedefleme, algı haritası, farklılaştırma ve KPI/ROMI</div></div>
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
      title: '1913’ten 2026’ya: Stanley’nin İki Hayat Hikâyesi',
      summary: 'Kuruluş, PMI Worldwide, Quencher viral patlaması ve küresel dönüşüm',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">01 · ŞİRKET TARİHÇESİ</div>
            <h2 class="slide-title">1913’ten 2026’ya: İki Hayatlı Marka</h2>
            <p class="slide-subtitle">Bir asırlık işçi ve kamp termosu, 2020 sonrası nasıl küresel bir yaşam tarzı ikonuna dönüştü? Yıllara tıklayarak dönüm noktalarını inceleyin.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Çatı Şirket: PMI Worldwide (HAVI)</span>
            <span class="badge badge-copper">TR Distribütörü: Kutupayısı</span>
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
                <div class="card-kicker" style="margin:0;">4 TEMEL ÜRÜN AİLESİ · GERÇEK PORTFÖY</div>
                <span class="badge badge-pine" style="font-size:10px;">Stanley 1913</span>
              </div>
              <div class="prod-gallery-grid">
                <div class="prod-gallery-tile">
                  <img src="assets/products/classic-legendary.png" alt="Stanley Classic Legendary 1.5 QT Vakumlu Termos" />
                  <div class="prod-gallery-info">
                    <div class="prod-gallery-name">Classic Legendary</div>
                    <div class="prod-gallery-role">1913 Mirası · Outdoor</div>
                  </div>
                </div>
                <div class="prod-gallery-tile">
                  <img src="assets/products/quencher-h20.png" alt="Stanley Quencher H2.0 FlowState Tumbler" />
                  <div class="prod-gallery-info">
                    <div class="prod-gallery-name">Quencher H2.0</div>
                    <div class="prod-gallery-role">Yaşam Tarzı · Viral Motor</div>
                  </div>
                </div>
                <div class="prod-gallery-tile">
                  <img src="assets/products/iceflow.png" alt="Stanley IceFlow Flip Straw Spor Matarası" />
                  <div class="prod-gallery-info">
                    <div class="prod-gallery-name">IceFlow Flip Straw</div>
                    <div class="prod-gallery-role">Spor &amp; Aktif Hareket</div>
                  </div>
                </div>
                <div class="prod-gallery-tile">
                  <img src="assets/products/cooler.png" alt="Stanley Easy Carry Outdoor Cooler 16 QT" />
                  <div class="prod-gallery-info">
                    <div class="prod-gallery-name">Outdoor Cooler</div>
                    <div class="prod-gallery-role">Kamp &amp; Soğutucu Büyüme</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Not: PMI Worldwide (HAVI) halka açık olmadığından ciro rakamları Fast Company, Fortune ve Modern Retail sektör tahminleridir.</span>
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
                <div class="card-kicker">STANLEY ÖRNEĞİ (MASLOW)</div>
                <p><strong>Fizyolojik:</strong> Gün boyu temiz, soğuk su veya sıcak kahve/çay içebilme. <strong>Sosyal/Saygınlık:</strong> Aktif topluluğa aidiyet ve kendine özen gösterme.</p>
              </div>
            </div>

            <div class="card interactive">
              <div class="card-kicker">2 · İSTEK (KÜLTÜR &amp; KİŞİLİK)</div>
              <div class="card-title">İhtiyacın Biçimlenmiş Hâli</div>
              <p>İhtiyaçların <strong>kültür ve bireysel kişilik</strong> ile somut ürün/markaya yönelmesidir.</p>
              <div class="card card-stone p-12 mt-4">
                <div class="card-kicker">STANLEY ÖRNEĞİ</div>
                <p><em>“Araç bardaklığıma sığan, suyumu 48 saat buzlu tutan, estetik pastel renkli bir Stanley Quencher 40 oz ya da kampta çayımı 24 saat sıcak tutan Classic termos istiyorum.”</em></p>
              </div>
            </div>

            <div class="card interactive">
              <div class="card-kicker">3 · TALEP (SATIN ALMA GÜCÜ)</div>
              <div class="card-title">Ödeme Gücüyle Desteklenen İstek</div>
              <p>Satın alma gücü ve ödeme istekliliği birleştiğinde istek <strong>talebe</strong> dönüşür.</p>
              <div class="card card-copper p-12 mt-4">
                <div class="card-kicker">STANLEY &amp; ENFLASYON YORUMU</div>
                <p>Türkiye’de 1.800–3.500 TL bandını ödeyebilen/taksitlendirebilen alıcı talebi oluşturur. <strong>Enflasyonda istek sürse de ödeme gücü azaldığı için orijinal talep daralır</strong> ve imitasyona kayar.</p>
              </div>
            </div>
          </div>

          <div class="grid-2 anim d3">
            <div class="card card-pine">
              <div class="card-kicker">PAZAR = MÜŞTERİ + TÜKETİCİ AYRIMI</div>
              <div class="grid-2 mt-4" style="gap:10px;">
                <div style="background:rgba(255,255,255,0.08); padding:10px 12px; border-radius:10px;">
                  <strong style="color:#f3c485; font-size:13px;">Müşteri (Fiili Alıcı)</strong>
                  <p style="margin-top:3px;">Stanley markasını hâlihazırda satın alan ve kullanan kişiler (ör. Quencher / Classic sahibi).</p>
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
                <li><strong>Pazar Sunumu (Ürün + Hizmet + Deneyim):</strong> Stanley yalnızca çelik bir kap satmaz; <em>ömür boyu garanti, kişiselleştirme (Stanley Create), renk koleksiyonu ve “Built for Life” yaşam deneyimi</em> sunar.</li>
                <li><strong>Pazarlama Miyopisi (Miyopluk):</strong> Yalnızca “çelik termos üretiyoruz” vizyonunda kalsaydı klasik erkek/kamp nişinde sıkışacaktı. Müşterinin <em>“gün boyu konforlu hidrasyon ve stil”</em> faydasına odaklanarak miyopiyi aştı.</li>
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
            <p><strong>NET KARAR:</strong> Stanley, <strong>uygulamada MODERN PAZARLAMA</strong> anlayışını benimsemekte; söylem ve malzeme tarafında ise <strong>toplumsal/sürdürülebilir unsurlar</strong> taşımaktadır. Ancak iş modelindeki yapısal çelişkiler nedeniyle <strong>tam bir Toplumsal Pazarlama örneği değildir.</strong></p>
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
              <span class="badge badge-copper">STANLEY BURADA</span>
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
                  <li><strong>Farklı segment = farklı ürün:</strong> Outdoor/kampçıya <em>Classic Legendary</em>, ofis/araç kullanıcısına <em>Quencher H2.0</em>, sızdırmazlık isteyene <em>Quencher ProTour Flip Straw</em>, hafiflik isteyene <em>AeroLight</em>, sporcuya <em>IceFlow</em>.</li>
                  <li><strong>Tüketiciyi dinleyerek uyarlama:</strong> Sızdırma şikâyetleri üzerine 2024 sonunda flip-straw sızdırmaz ProTour geliştirildi; bu tipik dıştan içeriye modern pazarlama refleksidir.</li>
                </ul>
              </div>
              <div class="tab-panel" data-inspect-pane="toplumsal">
                <div class="card-kicker" style="color:var(--rose-600);">NEDEN TAM TOPLUMSAL PAZARLAMA DEĞİL?</div>
                <div class="card-title">“Söylemde Toplumsal, Uygulamada Modern” Çelişkisi</div>
                <p>Toplumsal pazarlama; <strong>tüketici isteği + şirket kârı + toplumun uzun dönem refahını</strong> çelişkisiz dengelemelidir. Tek bir zarar/çelişki varsa tam toplumsal sayılmaz:</p>
                <ul class="clean-list mt-4">
                  <li><strong>Toplumsal unsurlar:</strong> %90 geri dönüştürülmüş çelik, ömür boyu garanti ile tek kullanımlık plastiği azaltma, Take Back geri dönüşüm programı.</li>
                  <li><strong>Yapısal çelişkiler:</strong> Sınırlı renk drop’larıyla (Target/Starbucks) bir tüketicinin 15–30 termos biriktirmesi (<strong>aşırı tüketim paradoksu</strong>) + 2024 kurşun lehim şeffaflık krizi.</li>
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
              <div class="card-title">Bir Müşterinin İlişki Boyunca Toplam Değeri</div>
              <p>Dayanıklı bir termos tek seferlik görünse de Stanley CLV’yi yüksek tutar:</p>
              <ul class="clean-list mt-4">
                <li><strong>Tekrar alım &amp; farklı boylar:</strong> Ofis için 40 oz Quencher + spor için IceFlow + seyahat için AeroLight.</li>
                <li><strong>Aksesuar &amp; hediyeleşme:</strong> Yedek pipet, silikon taban koruyucu, taşıma askısı ve aile/arkadaşa hediye alımları.</li>
                <li><strong>Tavsiye değeri:</strong> Memnun kullanıcının çevresine yarattığı organik ağızdan ağıza etki.</li>
              </ul>
            </div>

            <div class="card interactive">
              <div class="card-kicker">2 · MÜŞTERİ PAYI (CÜZDAN PAYI)</div>
              <div class="card-title">Kategorideki Harcamadan Alınan Pay</div>
              <p>Bir müşterinin tüm içecek ve outdoor saklama harcamasında Stanley’nin payı çapraz satışla büyütülür:</p>
              <ul class="clean-list mt-4">
                <li><strong>İçecekten yemeğe:</strong> Termos müşterisine yemek termosu, French Press ve kamp pişirme seti satmak.</li>
                <li><strong>Evden doğaya:</strong> Quencher kullanıcısını yazın <em>Adventure Cooler</em> soğutucu ve taşıma çantasına taşımak.</li>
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
            <span class="badge badge-copper">Take Back Programı</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="split-60-40 flex-1">
            <div style="display:flex; flex-direction:column; gap:12px;" class="anim d2">
              <div class="grid-3" style="gap:10px;">
                <div class="card card-stone p-12">
                  <div class="card-kicker">1 · BUGÜNKÜ TÜKETİCİ</div>
                  <div class="fw-700" style="font-size:14px;">Güvenli &amp; Uzun Ömürlü Kullanım</div>
                  <p>BPA-free kapaklar, saatlerce ısı koruma ve <strong>Built for Life®</strong> ömür boyu garanti ile tüketiciye kalıcı fayda.</p>
                </div>
                <div class="card card-stone p-12">
                  <div class="card-kicker">2 · İŞLETME SÜREKLİLİĞİ</div>
                  <div class="fw-700" style="font-size:14px;">Kârlı Büyüme &amp; Marka Değeri</div>
                  <p>Yüksek marjlı premium konumlandırma ve 113 yıllık marka mirasıyla 100 yılı aşan ekonomik süreklilik.</p>
                </div>
                <div class="card card-pine p-12">
                  <div class="card-kicker">3 · GELECEK NESİLLER</div>
                  <div class="fw-700" style="font-size:14px; color:#fff;">Çevresel &amp; Sosyal Koruma</div>
                  <p>Quencher serisinde <strong>%90+ hurda kaynaklı geri dönüştürülmüş 18/8 çelik</strong>, tek kullanımlık plastik şişe ikamesi ve <em>Stanley 1913 Take Back</em> geri dönüşüm döngüsü.</p>
                </div>
              </div>

              <div class="card card-rose flex-1">
                <div class="card-kicker" style="color:var(--rose-600);">ELEŞTİREL DEĞERLENDİRME · GERÇEKÇİ SINIRLAR</div>
                <div class="card-title">Sürdürülebilirlik İddiasındaki 3 Risk Noktası</div>
                <ul class="clean-list mt-4">
                  <li><strong>Aşırı Tüketim Paradoksu:</strong> Tek kullanımlık plastiği bitirmek için üretilen çelik bardağın, TikTok koleksiyonculuğu nedeniyle kişi başı 10+ adet alınması çelik ve boya ayak izini büyütüyor.</li>
                  <li><strong>Üretim ve Lojistik Karbon Ayak İzi:</strong> Üretimin ağırlıkla Çin/Asya tesislerinde yapılıp ABD ve Avrupa’ya taşınması lojistik emisyonu doğuruyor; gerçek etki yaşam döngüsü (LCA) verisiyle izlenmeli.</li>
                  <li><strong>Kurşun Lehim &amp; Kapak Atığı:</strong> Vakum tabanında kurşun lehim kullanımı ve 2024’te 2,6M kapağın değişimi, malzeme şeffaflığı ve geri dönüşüm zorunluluğunu artırdı.</li>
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
            <span class="badge badge-copper">Kutupayısı QR Garanti</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-2 anim d2">
            <div class="card card-pine">
              <div class="card-kicker">ALGILANAN MÜŞTERİ DEĞERİ &amp; TATMİN</div>
              <div class="card-title" style="color:#fff;">Algılanan Değer = Algılanan Faydalar − Algılanan Maliyetler</div>
              <p><strong>Faydalar:</strong> 24–48 saat ısı/buz koruma, kırılmaz çelik, ömür boyu garanti, estetik statü.<br/>
                 <strong>Maliyetler:</strong> Yüksek fiyat (1.800–3.500 TL), ağırlık, sahte ürün araştırma zahmeti.</p>
              <div style="background:rgba(255,255,255,0.09); padding:10px 12px; border-radius:10px; margin-top:4px;">
                <strong style="color:#f3c485; font-size:12.5px;">Delight (Sevinç) Örneği — Kasım 2023:</strong>
                <p style="margin-top:2px;">Aracı yanan müşterinin buzları erimeyen Stanley videosuna CEO’nun bizzat yanıt verip yeni araç + yeni termos hediye etmesi beklentiyi fersah fersah aşarak <strong>marka savunuculuğu</strong> yarattı.</p>
              </div>
            </div>

            <div class="card">
              <div class="card-kicker">BAĞLILIK KURMA ARAÇLARI (3 BOYUT)</div>
              <ul class="clean-list mt-4">
                <li><strong>Finansal Faydalar:</strong> <em>Stanley Club</em> sadakat programı, puan biriktirme, yeni drop’lara erken erişim ve dönemsel set indirimleri.</li>
                <li><strong>Sosyal Faydalar:</strong> <em>#WaterTok</em> topluluğu, tüketici kaynaklı pazarlama (UGC) videoları ve Messi / Olivia Rodrigo ortak kültür bağı.</li>
                <li><strong>Yapısal Bağlar:</strong> <em>Built for Life®</em> ömür boyu garanti, ücretsiz yedek parça desteği ve Türkiye’de <strong>Kutupayısı barkod/QR garanti kayıt sistemi</strong>.</li>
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
                  <tr><td><strong>Tepkisel</strong></td><td>Kutupayısı / Stanley destek hattı &amp; Şikayetvar şikâyet telafisi.</td></tr>
                  <tr><td><strong>Sorumlu</strong></td><td>D2C satış sonrası memnuniyet &amp; ürün değerlendirme e-postaları.</td></tr>
                  <tr><td><strong>Proaktif</strong></td><td>Yeni renk lansmanları, bakım/temizlik ve aksesuar önerileri.</td></tr>
                  <tr><td><strong>Ortaklık</strong></td><td>Starbucks, Target, REI ve büyük kurumsal B2B müşterilerle ortak tasarım.</td></tr>
                </tbody>
              </table>
            </div>

            <div class="card card-copper">
              <div class="card-kicker">KRİZDE CRM &amp; TÜRKİYE ERİŞİLEBİLİRLİĞİ</div>
              <div class="card-title">Aralık 2024: 2,6 Milyon Kapak Geri Çağırma Süreci</div>
              <p>Switchback ve Trigger Action termoslarında sıcaklıkla kapak gevşemesi riski çıkınca Stanley, gönüllü geri çağırma başlatıp <strong>tüm kullanıcılara ücretsiz yeni kapak</strong> gönderdi.</p>
              <ul class="clean-list mt-4">
                <li><strong>Türkiye CRM Kanalı:</strong> Yetkili distribütör <em>Kutupayısı</em> web portalı üzerinden QR/fatura kaydı, garanti incelemesi ve orijinallik doğrulaması.</li>
                <li><strong>Gelişim Alanı:</strong> Türkiye’de sahte ürün mağdurlarının şikâyetlerinin (Şikayetvar) hızla yetkili satıcı yönlendirmesi ve eğitim içeriğiyle yönetilmesi.</li>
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
                <p><strong>Kim?</strong> Target/Starbucks sınırlı Quencher drop’larını veya büyük kampanyaları kovalayıp ertesi sezon <strong>Owala / Hydro Flask’a</strong> geçen trend takipçileri.</p>
                <p><strong>Strateji:</strong> Sadık müşteriye dönüştürmek nadiren başarılı olur; <strong>kaldıkları kısa sürede tam kârla sat</strong>, uzun vadeli sadakat yatırımı yapma.</p>
              </div>

              <div class="m-cell q-cow">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <div class="card-title">🤝 Gerçek Dostlar (Gerçek Arkadaşlar)</div>
                  <span class="badge badge-pine">Yüksek Kâr · Uzun Sadakat</span>
                </div>
                <p><strong>Kim?</strong> Birden fazla Stanley serisine (Classic + Quencher + Cooler) sahip, aksesuar alan, çevresine tavsiye eden marka savunucuları ve düzenli kurumsal B2B müşteriler.</p>
                <p><strong>Strateji:</strong> <strong>Sürekli ilişki yatırımı yap;</strong> Stanley Club ayrıcalıkları, yeni ProTour serilerine erken erişim ve kişiselleştirme ile gerçek hayrana dönüştür.</p>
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
                <p><strong>Kim?</strong> Yıllar önce tek bir indirimli termos alıp başka ürün almadan <strong>sürekli ücretsiz kapak/conta/garanti servisi</strong> talep eden sadık ama düşük kârlı kullanıcılar.</p>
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
                <li><strong>İşimiz nedir?</strong> Kalıcı ve yeniden kullanılabilir içecek/yiyecek ekipmanlarıyla tek kullanımlık tüketimi azaltmak.</li>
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
              <p><strong>Neden doğru?</strong> Ürün değişse de temel müşteri faydası (sıcak/soğuk koruma, dayanıklılık, sürdürülebilir yaşam) kalıcıdır; yeni kategorilere (ProTour, AeroLight, Cooler, B2B) doğal büyüme alanı açar.</p>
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
       SLIDE 11 · PAZARLAMA KARMASI (4P)
       ====================================================================== */
    {
      chapterCode: '05',
      chapter: '4P Karması',
      title: 'Stanley’de Bütünleşik Pazarlama Karması (4P)',
      summary: 'Ürün · Fiyat · Dağıtım · Tutundurma uyumu',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">05 · STRATEJİK PLANLAMA · BÖLÜM 2</div>
            <h2 class="slide-title">Stanley’de Bütünleşik Pazarlama Karması (4P)</h2>
            <p class="slide-subtitle">Stratejinin kâğıt üstünde kalmaması için 4P’nin birbiriyle tam tutarlı çalışması şarttır.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Kitap s. 54–55</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-4 flex-1 anim d2">
            <div class="card interactive">
              <div class="card-kicker">PRODUCT · ÜRÜN</div>
              <div class="card-title">Geniş &amp; Katmanlı Portföy</div>
              <ul class="clean-list mt-4">
                <li><strong>Quencher H2.0 &amp; ProTour:</strong> 14–64 oz yaşam tarzı &amp; yeni sızdırmaz flip-straw kapak.</li>
                <li><strong>Classic Legendary:</strong> 1913 mirası vakumlu termoslar.</li>
                <li><strong>IceFlow &amp; AeroLight:</strong> Spor ve %33 daha hafif şehir serisi.</li>
                <li><strong>Adventure:</strong> Soğutucu, yemek termosu, kamp pişirme + <strong>Built for Life</strong> garanti.</li>
              </ul>
              <div class="prod-mini-row">
                <div class="prod-mini-cell">
                  <img src="assets/products/quencher-h20.png" alt="Quencher H2.0" />
                  <span>Quencher</span>
                </div>
                <div class="prod-mini-cell">
                  <img src="assets/products/classic-legendary.png" alt="Classic Legendary" />
                  <span>Classic</span>
                </div>
                <div class="prod-mini-cell">
                  <img src="assets/products/iceflow.png" alt="IceFlow" />
                  <span>IceFlow</span>
                </div>
                <div class="prod-mini-cell">
                  <img src="assets/products/cooler.png" alt="Adventure Cooler" />
                  <span>Cooler</span>
                </div>
              </div>
            </div>

            <div class="card interactive">
              <div class="card-kicker">PRICE · FİYAT</div>
              <div class="card-title">Değere Dayalı Premium</div>
              <ul class="clean-list mt-4">
                <li><strong>Küresel aralık:</strong> $30–$65+ (özel iş birliklerinde daha yüksek).</li>
                <li><strong>Türkiye pazarı:</strong> ~1.600–3.800 TL bandı; döviz kuru ve ithalat vergilerine duyarlı.</li>
                <li><strong>Fiyat psikolojisi:</strong> Yüksek fiyat, <em>“ömür boyu dayanıklılık ve prestij”</em> kalite sinyali taşır; agresif indirim marka imajını aşındırır.</li>
              </ul>
            </div>

            <div class="card interactive">
              <div class="card-kicker">PLACE · DAĞITIM</div>
              <div class="card-title">Seçici Çok Kanallı Ağ</div>
              <ul class="clean-list mt-4">
                <li><strong>Küresel:</strong> stanley1913.com (D2C), Target, REI, Dick’s Sporting Goods, Starbucks co-branded mağazalar.</li>
                <li><strong>Türkiye:</strong> Yetkili distribütör <strong>Kutupayısı</strong>, Boyner, Beymen, D&amp;R, yetkili outdoor mağazaları ve resmi e-ticaret mağazaları.</li>
                <li><strong>Kanal riski:</strong> Yetkisiz pazaryeri satıcılarındaki sahte ürünler 4P bütünlüğünü bozar.</li>
              </ul>
            </div>

            <div class="card interactive card-pine">
              <div class="card-kicker">PROMOTION · TUTUNDURMA</div>
              <div class="card-title" style="color:#fff;">Kültürel &amp; Viral İletişim</div>
              <ul class="clean-list mt-4">
                <li><strong>Influencer &amp; #WaterTok:</strong> Organik kullanıcı içerikleri ve mikro-kanaat önderleri.</li>
                <li><strong>Küresel iş birlikleri:</strong> Lionel Messi (2024+), Olivia Rodrigo, Barbie, LoveShackFancy, Starbucks.</li>
                <li><strong>Halkla İlişkiler (PR):</strong> 2023 yanan araba videosuna anında CEO yanıtı ile rekor kazanılmış medya (earned media).</li>
              </ul>
            </div>
          </div>

          <div class="verdict-bar copper anim d3">
            <div class="verdict-icon">⚖</div>
            <p><strong>4P TUTARLILIK KURALI:</strong> Premium ürün (Ürün) ve yüksek fiyat (Fiyat), ancak orijinalliği garanti eden seçkin kanallarla (Dağıtım) ve güven veren iletişimle (Tutundurma) birleştiğinde sürdürülebilir değer yaratır.</p>
          </div>
        </div>

        <div class="slide-foot">
          <span>Kotler &amp; Armstrong, Bölüm 2, s. 54–55 · Türkiye dağıtım verileri: Kutupayısı, Boyner, Beymen</span>
          <span>Bölüm 05 · 4P Karması</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 12 · BCG (BDG) MATRİSİ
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
            <span class="badge badge-pine">Pazar Liderine Göre Göreceli Pay</span>
            <span class="badge badge-copper">Nakit İneği: KORU · Köpek: Hasat / Çıkış</span>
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
                <path d="M 174 294 C 282 292, 344 222, 418 136" fill="none" stroke="#1b3b2b" stroke-width="1.5" stroke-dasharray="3 4" opacity="0.52" marker-end="url(#arrCow)" />
                <text x="366" y="170" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#1b3b2b" opacity="0.78">Nakit fonu ↗</text>

                <!-- Soğutucu & AeroLight: moving left toward Stars with 2025-26 investment -->
                <path d="M 410 92 L 330 88" fill="none" stroke="#2a4d69" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arrQm)" />
                <text x="364" y="74" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.2" font-weight="700" fill="#2a4d69">Yıldıza yatırım</text>

                <!-- Switchback & Barware: shrinking down-right toward divestment -->
                <path d="M 488 306 L 526 332" fill="none" stroke="#a93f37" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#arrDog)" />
                <text x="518" y="348" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#a93f37">Çıkış / Daralma</text>

                <!-- Clickable Share-Scaled Bubbles -->
                <!-- 1. Quencher: LARGEST (~65% portfolio weight), high share (~1.8x), cooling toward mid-growth -->
                <g class="map-node active" data-inspect-group="bcg" data-inspect-key="star" transform="translate(202, 112)">
                  <circle class="ring" r="57" fill="none" stroke="#c77b2c" stroke-width="2.5" opacity="0.92" />
                  <circle r="50" fill="#c77b2c" />
                  <text y="-10" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="12.5" font-weight="800" fill="#fff">Quencher</text>
                  <text y="6" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="10" fill="#fff3e0">H2.0 &amp; ProTour</text>
                  <text y="22" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700" fill="#ffe4bc">~%65 pay</text>
                </g>

                <!-- 2. Classic Legendary: SECOND LARGEST (~22% portfolio weight), highest relative share (~2.5x, far left), mature low growth -->
                <g class="map-node" data-inspect-group="bcg" data-inspect-key="cow" transform="translate(128, 294)">
                  <circle class="ring" r="44" fill="none" stroke="#1b3b2b" stroke-width="2" opacity="0.35" />
                  <circle r="38" fill="#1b3b2b" />
                  <text y="-7" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="11" font-weight="800" fill="#fff">Classic</text>
                  <text y="7" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="9.5" fill="#c8e3d2">Legendary</text>
                  <text y="20" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#a7d7bc">~%22 pay</text>
                </g>

                <!-- 3. Soğutucu & AeroLight: MEDIUM-SMALL (~9% portfolio weight), high growth, low relative share vs YETI -->
                <g class="map-node" data-inspect-group="bcg" data-inspect-key="qm" transform="translate(446, 94)">
                  <circle class="ring" r="34" fill="none" stroke="#2a4d69" stroke-width="2" opacity="0.35" />
                  <circle r="29" fill="#2a4d69" />
                  <text y="-4" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="9.2" font-weight="800" fill="#fff">Soğutucu</text>
                  <text y="8" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="8.5" fill="#d9eaf7">&amp; AeroLight</text>
                  <text y="45" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#2a4d69">~%9 pay</text>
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
                <div class="tab-panel active" data-inspect-pane="star">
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
                    <li><strong>Boyut (~%65 ağırlık) &amp; Konum:</strong> Portföyün en büyük ciro motoru; yaşam tarzı tumbler kategorisinde lider göreceli paya (~1,8x) sahip.</li>
                    <li><strong>Gidişat (↓ Olgunlaşma):</strong> ABD pazarında büyüme yavaşladığı için orta çizgiye yaklaşıyor; <strong>ProTour sızdırmaz kapak ve Avrupa/Türkiye açılımıyla</strong> pay korunup gelecekteki güçlü Nakit İneğine dönüşmesi hedeflenir.</li>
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
                <div class="tab-panel" data-inspect-pane="qm">
                  <span class="badge badge-slate">? SORU İŞARETİ · STRATEJİ: GELİŞTİR veya SAT-KURTUL</span>
                  <div class="card-title mt-8">Soft Coolers / Soğutucular &amp; AeroLight Transit</div>
                  <div class="bcg-prod-strip is-qm">
                    <div class="bcg-prod-item">
                      <img src="assets/products/cooler.png" alt="Stanley Easy Carry Outdoor Cooler 16 QT" />
                      <div class="bcg-prod-cap">Easy Carry Outdoor Cooler</div>
                    </div>
                    <div class="bcg-prod-item">
                      <img src="assets/products/aerolight.png" alt="Stanley AeroLight Transit Bottle 16 oz" />
                      <div class="bcg-prod-cap">AeroLight Transit (%33 Hafif)</div>
                    </div>
                  </div>
                  <ul class="clean-list mt-8">
                    <li><strong>Boyut (~%9 ağırlık) &amp; Konum:</strong> Hızlı büyüyen hafif matara ve soğutucu pazarında yüksek dikey konumda; ancak lider <strong>YETI’ye göre</strong> göreceli pay henüz düşük (&lt;1,0x).</li>
                    <li><strong>Gidişat (← Yıldıza Doğru):</strong> 2025–26 çeşitlendirme yatırımlarıyla sola (1,0x eşiğinin üzerine) taşınmaya çalışılıyor; hedefe ulaşmayan alt serilerden çıkılmalıdır.</li>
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
                <div class="card-kicker">VERİ ŞEFFAFLIĞI &amp; YÖNTEM NOTU</div>
                <p style="font-size:11.8px;">PMI Worldwide halka kapalı olduğundan ürün bazlı kesin ciro payı açıklanmamaktadır; daire boyutları (~%65 / %22 / %9 / %4) ve gidişat yönleri sektör göstergelerine dayalı <strong>nitel varsayımlardır</strong>.</p>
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
       SLIDE 13 · ANSOFF & BÜYÜME STRATEJİLERİ (s. 85–89)
       ====================================================================== */
    {
      chapterCode: '06',
      chapter: 'Büyüme Stratejileri',
      title: 'İşletme Büyüme Stratejileri (Ansoff & Alt Yollar)',
      summary: 'Pazara Nüfuz (baaa/baab/baac) · Pazar Geliştirme · Ürün Geliştirme · Bütünleştirici · Çeşitlendirme',
      html: `
        <div class="slide-head anim d1">
          <div>
            <div class="slide-kicker">06 · STRATEJİK BÜYÜME · ANSOFF &amp; BÜYÜME MATRİSİ</div>
            <h2 class="slide-title">İşletme Büyüme Stratejileri (Tam Alt Yollar)</h2>
            <p class="slide-subtitle">Yoğun büyüme (Pazara Nüfuz, Pazar Geliştirme, Ürün Geliştirme), Bütünleştirici büyüme ve Çeşitlendirme stratejilerinin <strong>tüm alt yolları</strong> sekmelerde etkileşimli sunulmuştur.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-pine">Yoğun · Bütünleştirici · Çeşitlendirici</span>
          </div>
        </div>

        <div class="slide-body" data-tab-group>
          <div class="tab-bar anim d2">
            <button class="tab-btn active" data-tab-target="f-baa">baa · Pazara Nüfuz (3 Alt Yol)</button>
            <button class="tab-btn" data-tab-target="f-bab">bab · Pazar Geliştirme (4 Yol)</button>
            <button class="tab-btn" data-tab-target="f-bac">bac · Ürün Geliştirme (5 Yol)</button>
            <button class="tab-btn" data-tab-target="f-bb">bb · Bütünleştirici (3 Yol)</button>
            <button class="tab-btn" data-tab-target="f-bc">bc · Çeşitlendirme (3 Tür + Risk)</button>
          </div>

          <!-- baa: Pazara Nüfuz -->
          <div class="tab-panel active grid-mode grid-3 flex-1 anim d3" data-tab-panel="f-baa">
            <div class="card">
              <div class="card-kicker">baaa · KULLANIM MİKTARINI / HIZINI ARTIRMA (5 YOL)</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Satın alma birimini büyütme:</strong> 64 oz büyük boy, çiftli aile/kamp setleri ve aksesuar paketleri.</li>
                <li><strong>2. Modası geçmeyi hızlandırma:</strong> Sezonluk trend renkler ve eski termosu getirip yenide indirim (Take Back).</li>
                <li><strong>3. Yeni kullanım alanları duyurma:</strong> Sadece su değil; buzlu kahve, smoothie, protein shake, kamp çayı.</li>
                <li><strong>4. Fazla kullanım indirimi:</strong> 2+ ürün veya kurumsal çoklu alımda kademeli fiyat avantajı.</li>
                <li><strong>5. Dağıtım &amp; sergilemeyi artırma:</strong> Boyner/Target/Starbucks içinde özel Stanley renk duvarları.</li>
              </ul>
            </div>

            <div class="card card-copper">
              <div class="card-kicker">baab · RAKİBİN MÜŞTERİSİNİ ÇEKME = RAKİBE DAVRANIŞ (3 YOL)</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Avantaj sağlama:</strong> Rakiplerde sınırlı garantiye karşı <em>Built for Life®</em> ömür boyu garanti ve yedek kapak desteği.</li>
                <li><strong>2. Belirgin marka farklılaştırması:</strong> 1913 mirası + ikonik kulp + sızdırmaz ProTour ile Owala/Hydro Flask’tan ayrışma.</li>
                <li><strong>3. Tutundurma çabalarını artırma:</strong> Messi / Starbucks lansmanları ve mağaza deneyim standları.</li>
              </ul>
              <div style="margin-top:auto; padding:8px 10px; border-radius:8px; background:rgba(169,63,55,0.1); font-size:11.5px; color:var(--rose-600);">
                <strong>⚠ Stratejik Risk:</strong> Agresif fiyat/promosyon <strong>rakipte (Owala/YETI) misilleme</strong> doğurur; durgun pazarda pay kolay büyümez.
              </div>
            </div>

            <div class="card">
              <div class="card-kicker">baac · HİÇ KULLANMAYANLARI ÇEKME (3 YOL)</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Parasız eşantiyon / deneme:</strong> Spor salonu, festival ve mağaza etkinliklerinde buz tutma testi &amp; hediye pipet/aksesuar (Turyağ Yayla mantığı).</li>
                <li><strong>2. Fiyatı düzenleme:</strong> 14 oz / 20 oz daha erişilebilir giriş boyları ve taksit seçenekleri.</li>
                <li><strong>3. Yeni kullanım yolları duyurma:</strong> Pet şişe kullananlara <em>“günde 2 litre su içme rutini”</em> ve ofis ergonomisi reklamı.</li>
              </ul>
            </div>
          </div>

          <!-- bab: Pazar Geliştirme -->
          <div class="tab-panel grid-mode grid-2 flex-1" data-tab-panel="f-bab">
            <div class="card card-pine">
              <div class="card-kicker">bab · MEVCUT ÜRÜN · YENİ PAZAR (4 YOL — s. 86–87)</div>
              <div class="card-title" style="color:#fff;">Stanley’nin $73M → $800M+ Sıçramasının Ana Motoru</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Yeni coğrafi pazarlar açma:</strong> ABD dışına Avrupa, Asya, Latin Amerika ve Türkiye pazarında derinleşme (2025–26 odağı).</li>
                <li><strong>2. Başka pazar dilimlerini çekme:</strong> Geleneksel outdoor/erkek kitlesinden <strong>kadın yaşam tarzı, üniversite öğrencisi ve B2B kurumsal</strong> dilimlere geçiş (J&amp;J bebek şampuanı örneği!).</li>
                <li><strong>3. Diğer dağıtım kanallarına girme:</strong> Outdoor dükkanlarından Target, Sephora, Starbucks, Boyner, Beymen ve D&amp;R’a yayılma.</li>
                <li><strong>4. Kullanılan dışındaki medyada reklam:</strong> Outdoor dergilerinden TikTok (#WaterTok), podcast ve yaşam tarzı fenomenlerine geçiş.</li>
              </ul>
            </div>
            <div class="card card-stone">
              <div class="card-kicker">STRATEJİK YORUM</div>
              <div class="card-title">ABD Doygunluğuna Karşı Uluslararası Pazar Geliştirme</div>
              <p>2024 sonunda ABD tumbler pazarında doygunluk (tumbler fatigue) hissedilince CEO Matt Navarro, mevcut Quencher ve Classic ürünlerini <strong>Avrupa, Latin Amerika (Messi/mate) ve Asya</strong> pazarlarına taşıyarak büyümeyi korudu.</p>
            </div>
          </div>

          <!-- bac: Ürün Geliştirme -->
          <div class="tab-panel grid-mode grid-2 flex-1" data-tab-panel="f-bac">
            <div class="card">
              <div class="card-kicker">bac · YENİ / GELİŞTİRİLMİŞ ÜRÜN · MEVCUT PAZAR (5 YOL — s. 87–88)</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Yeni özellik &amp; adaptasyon:</strong> Sızdırma şikâyetine yanıt olarak entegre <strong>Quencher ProTour Flip Straw</strong> sızdırmaz kapak.</li>
                <li><strong>2. Değiştirme (renk, form, yüzey):</strong> Hammertone yeşil yerine pastel, metalik, mat ve iş birliği (Barbie, Olivia Rodrigo) yüzeyleri.</li>
                <li><strong>3. Büyütme / Küçültme:</strong> Aynı Quencher formunu 14 oz (mini), 20 oz, 30 oz, 40 oz ve 64 oz boyutlara yayma.</li>
                <li><strong>4. İkame / Birleştirme:</strong> <em>AeroLight</em> bükülmüş çelik ile %33 hafifleştirme; French Press + vakumlu termos birleştirmesi.</li>
                <li><strong>5. Kalite farklılıkları / Ek model:</strong> <em>Master Series</em> (kalın çelik, ekstrem yalıtım) ve <em>Messi GOAT</em> özel koleksiyonu.</li>
              </ul>
            </div>
            <div class="card card-copper">
              <div class="card-kicker">STRATEJİK AYRIM</div>
              <div class="card-title">Ürün Geliştirme mi, Çeşitlendirme mi?</div>
              <p>Yeni çıkarılan <strong>Quencher ProTour</strong> veya <strong>AeroLight</strong> mevcut içecek/termos müşterisine sunulduğu için <strong>Ürün Geliştirme</strong>dir. Çeşitlendirme olabilmesi için <strong>HEM ürünün HEM müşteri pazarının yeni</strong> olması gerekir!</p>
            </div>
          </div>

          <!-- bb: Bütünleştirici -->
          <div class="tab-panel grid-mode grid-3 flex-1" data-tab-panel="f-bb">
            <div class="card">
              <div class="card-kicker">1 · GERİYE DOĞRU DİKEY</div>
              <div class="card-title">Tedarik Kaynaklarının Denetimi</div>
              <p>Çatı şirket <strong>PMI Worldwide &amp; HAVI</strong>’nin tedarik zinciri gücüyle geri dönüştürülmüş çelik tedarikini ve kalite standartlarını doğrudan denetlemesi; Çin dışına alternatif fabrika/tedarikçi entegrasyonu önerisi.</p>
            </div>
            <div class="card card-pine">
              <div class="card-kicker">2 · İLERİYE DOĞRU DİKEY</div>
              <div class="card-title" style="color:#fff;">Dağıtımın Denetimi</div>
              <p>Toptancı ve perakendeciye bağımlılığı azaltmak için <strong>stanley1913.com (D2C)</strong> doğrudan satış kanalını, <em>Stanley Create</em> kişiselleştirme platformunu ve küresel pop-up marka mağazalarını genişletmesi.</p>
            </div>
            <div class="card">
              <div class="card-kicker">3 · YATAY BÜTÜNLEŞME</div>
              <div class="card-title">Rakiplerle İş Birliği / Satın Alma</div>
              <p>PMI Worldwide çatısı altında Aladdin ve Stanley markalarının birlikte yönetilmesi; tamamlayıcı outdoor ekipman markalarıyla olası stratejik ortaklık/satın alma seçenekleri.</p>
            </div>
          </div>

          <!-- bc: Çeşitlendirme -->
          <div class="tab-panel grid-mode grid-2 flex-1" data-tab-panel="f-bc">
            <div class="card">
              <div class="card-kicker">bc · ÇEŞİTLENDİREREK BÜYÜME (YENİ ÜRÜN · YENİ PAZAR — EN RİSKLİ!)</div>
              <ul class="clean-list mt-4">
                <li><strong>1. Konsantrik (Eşmerkezli) Çeşitlendirme:</strong> Mevcut yalıtım teknolojisi veya outdoor pazarlama sinerjisiyle yeni kategori → <em>Hard/Soft Coolers (soğutucu kutular) ve kamp pişirme setleri</em>.</li>
                <li><strong>2. Yatay Çeşitlendirme:</strong> Vakum çelik teknolojisiyle ilgisiz ama mevcut müşteriye çekici ürün → <em>All Day çanta, termos kılıfı, çapraz askı (carry-all) ve aksesuarlar</em>.</li>
                <li><strong>3. Konglomeratif Çeşitlendirme:</strong> Mevcut teknoloji, ürün ve pazarla ilgisi olmayan alan (ör. giyim veya elektronik) → Stanley uygulamamalıdır!</li>
              </ul>
            </div>
            <div class="card card-rose">
              <div class="card-kicker" style="color:var(--rose-600);">STRATEJİK RİSK UYARISI (s. 89)</div>
              <div class="card-title">“Her Çorbaya Maydanoz Olma” Riski!</div>
              <p>2025–26’da Quencher doygunluğunu aşmak için çanta, spor ekipmanı ve soğutucuya aynı anda agresifçe açılmak <strong>kaynak dağılmasına ve marka odak kaybına</strong> yol açabilir.</p>
              <p class="mt-4"><strong>Öneri:</strong> Çeşitlendirme mutlaka vakum/yalıtım ve mobil hidrasyon çekirdek yetkinliğine yakın <em>konsantrik</em> sınırda tutulmalıdır.</p>
            </div>
          </div>
        </div>

        <div class="slide-foot">
          <span>Pazarlama Planlamasının İlkeleri, Bölüm 2 (s. 85–89: baa, bab, bac, bb, bc) &amp; Kotler &amp; Armstrong, Bölüm 2</span>
          <span>Bölüm 06 · Büyüme Stratejileri</span>
        </div>
      `
    },

    /* ======================================================================
       SLIDE 14 · MİKRO ÇEVRE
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
            <p class="slide-subtitle">Firmanın müşterilerine hizmet etme yeteneğini doğrudan etkileyen yakın çevre. Özellikle <strong>“Müşteriler ve Rakipler nasıl etkiler?”</strong> sorusu yanıtlandı.</p>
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
              <p>Seattle merkezli üst yönetim, Ar-Ge (sızdırmaz ProTour kapağı), tasarım, tedarik ve pazarlama ekiplerinin uyumu; HAVI Group finansal desteğiyle hızlı ölçeklenme.</p>
            </div>

            <div class="card">
              <div class="card-kicker">2 · TEDARİKÇİLER</div>
              <div class="card-title">Çelik, Kapak &amp; Asya Bağımlılığı</div>
              <p>%90 geri dönüştürülmüş 18/8 paslanmaz çelik, BPA-free reçine ve silikon conta tedarikçileri. Üretimin ağırlıkla Çin’de yoğunlaşması <strong>tedarik kesintisi ve gümrük vergisi</strong> riski yaratır.</p>
            </div>

            <div class="card">
              <div class="card-kicker">3 · PAZARLAMA ARACILARI</div>
              <div class="card-title">Distribütör, Perakende &amp; Lojistik</div>
              <p>Küreselde Target, REI, Starbucks; Türkiye’de <strong>Kutupayısı</strong>, Boyner, Beymen, D&amp;R, e-ticaret pazaryerleri, denizyolu lojistiği ve taksit sağlayan bankalar.</p>
            </div>

            <div class="card card-pine">
              <div class="card-kicker">4 · MÜŞTERİLER ★ NASIL ETKİLER?</div>
              <div class="card-title" style="color:#fff;">Hem Satış Motoru Hem Kriz Tetikleyicisi</div>
              <p>B2C, bayi (B2B) ve uluslararası pazarlar. <strong>Nasıl etkiler?</strong> TikTok #WaterTok ve yanan araba videosuyla ciroyu 10’a katlarken; evde yapılan XRF kurşun testi videoları ve Şikayetvar yorumlarıyla <strong>anında itibar baskısı ve ürün değişikliği</strong> zorunlu kılar.</p>
            </div>

            <div class="card card-copper">
              <div class="card-kicker">5 · RAKİPLER ★ NASIL ETKİLER?</div>
              <div class="card-title">İnovasyon, Fiyat &amp; Güven Baskısı</div>
              <p><strong>Owala</strong> (“kurşunsuz ve tamamen sızdırmaz” FreeSip atağıyla Z kuşağını çekti), <strong>YETI</strong> (dayanıklılık lideri), <strong>Hydro Flask</strong>, <strong>Thermos</strong> ve sahte üreticiler. <strong>Nasıl etkiler?</strong> Stanley’yi sızdırmaz ProTour çıkarmaya ve fiyat/orijinallik savunmasına zorlar.</p>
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
       SLIDE 15 · MAKRO ÇEVRE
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
              <p>Türkiye’de yüksek enflasyon ve kur artışı ithal Stanley fiyatlarını 2.000–3.500 TL bandına taşıyor; alım gücü daralan tüketicinin bir kısmı ucuz taklit ürünlere yöneliyor.</p>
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
              <p>AeroLight ince duvarlı bükülmüş çelik teknolojisi, sızdırmaz kapak mekaniği, TikTok algoritması ve NFC/QR orijinallik doğrulama teknolojileri.</p>
            </div>

            <div class="card">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker">5 · POLİTİK – YASAL</span>
                <span class="badge badge-copper">KARMA</span>
              </div>
              <div class="card-title">Plastik Yasakları, Gümrük &amp; CPSC</div>
              <p><strong>Fırsat:</strong> AB/ABD tek kullanımlık plastik kısıtlamaları. <strong>Tehdit:</strong> ABD–Çin gümrük tarifeleri, CPSC güvenlik geri çağırma yükümlülükleri ve Türkiye’de fikri mülkiyet/sahte ürün denetim zorluğu.</p>
            </div>

            <div class="card card-pine">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="card-kicker">6 · KÜLTÜREL ★ NASIL ETKİLER?</span>
                <span class="badge badge-copper">BELİRLEYİCİ</span>
              </div>
              <div class="card-title" style="color:#fff;">İnançlar, Alışkanlıklar &amp; Statü</div>
              <p><strong>Talep yaratan kültür:</strong> Küresel <em>hidrasyon/wellness</em> kültürü, estetik statü aksesuarı algısı ve Türkiye’de köklü <em>piknik/kamp ve çay</em> geleneği. <strong>Direnç yaratan kültür:</strong> <em>“Aşırı tüketim”</em> eleştirisi ve <em>“kurşun/sağlık”</em> hassasiyeti tüketiciyi hızla rakibe çevirebilir.</p>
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
       SLIDE 16 · SWOT ANALİZİ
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
            <h2 class="slide-title">SWOT Analizi ve Stratejik Eşleştirme</h2>
            <p class="slide-subtitle"><strong>İç çevre (S, W)</strong> firmanın kontrolündedir; <strong>Dış çevre (O, T)</strong> pazardan gelir. Alttaki butonlarla stratejik eşleştirmeleri inceleyin.</p>
          </div>
          <div class="head-badges">
            <span class="badge badge-redline">Enflasyon/Rakip = W değil, T’dir!</span>
          </div>
        </div>

        <div class="slide-body">
          <div class="grid-2 flex-1 anim d2">
            <div class="card" style="border-top:4px solid var(--pine-700);">
              <div class="card-kicker" style="color:var(--pine-700);">S · GÜÇLÜ YÖNLER (İÇSEL · OLUMLU)</div>
              <ul class="clean-list mt-4">
                <li><strong>113 yıllık marka mirası</strong> ve “kırılmaz/yanmaz” üstün dayanıklılık algısı.</li>
                <li><strong>Built for Life®</strong> ömür boyu garanti ve %90 geri dönüştürülmüş çelik standardı.</li>
                <li>Güçlü topluluk etkileşimi (#WaterTok), ikonik tasarım ve Messi/Starbucks iş birlikleri.</li>
                <li>PMI Worldwide / HAVI küresel tedarik gücü ve Türkiye’de güvenilir Kutupayısı distribütörlüğü.</li>
              </ul>
            </div>

            <div class="card" style="border-top:4px solid var(--copper-500);">
              <div class="card-kicker">W · ZAYIF YÖNLER (İÇSEL · OLUMSUZ)</div>
              <ul class="clean-list mt-4">
                <li><strong>Yüksek fiyat</strong> ve klasik Quencher H2.0 modelinde tam sızdırmazlık eksikliği.</li>
                <li>Cironun büyük bölümünde <strong>tek ürün ailesine (Quencher)</strong> yüksek bağımlılık.</li>
                <li>Üretimin Çin/Asya tedarikçilerine yoğunlaşması ve kurşun lehim geçmişinin algı maliyeti.</li>
                <li>Aralık 2024’teki 2,6M kapak geri çağırma ve aşırı renk drop’u nedeniyle sürdürülebilirlik çelişkisi.</li>
              </ul>
            </div>

            <div class="card" style="border-top:4px solid var(--slate-700);">
              <div class="card-kicker" style="color:var(--slate-700);">O · FIRSATLAR (DIŞSAL · OLUMLU)</div>
              <ul class="clean-list mt-4">
                <li>Avrupa, Asya, Latin Amerika ve Türkiye’de büyüyen yeniden kullanılabilir içecek pazarı.</li>
                <li>Tek kullanımlık plastik yasakları ve küresel sağlıklı yaşam / outdoor kamp trendi.</li>
                <li><strong>Kurumsal B2B hediye</strong> ve kişiselleştirme (Stanley Create) talebinin yükselmesi.</li>
                <li>Sızdırmaz ProTour ve hafif AeroLight ile spor/ulaşım (commuter) kullanımının büyümesi.</li>
              </ul>
            </div>

            <div class="card" style="border-top:4px solid var(--rose-600);">
              <div class="card-kicker" style="color:var(--rose-600);">T · TEHDİTLER (DIŞSAL · OLUMSUZ)</div>
              <ul class="clean-list mt-4">
                <li><strong>Owala</strong> (sızdırmaz &amp; kurşunsuz), <strong>YETI</strong> ve <strong>Hydro Flask</strong>’ın sert rekabeti.</li>
                <li>Türkiye’de yüksek enflasyon, kur artışı ve pazaryerlerinde yaygın <strong>sahte/imitasyon ürünler</strong>.</li>
                <li>ABD pazarında “tumbler yorgunluğu” ve sosyal medyada hızlı trend değişimi.</li>
                <li>ABD–Çin ticaret tarifeleri ve sıkılaşan ürün güvenliği / çevre mevzuatları.</li>
              </ul>
            </div>
          </div>

          <div class="card card-pine anim d3" data-tab-group style="padding:12px 16px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
              <span class="card-kicker" style="margin:0;">STRATEJİK EŞLEŞTİRME (SWOT → AKSİYON)</span>
              <div class="tab-bar">
                <button class="tab-btn active" data-tab-target="sw-so" style="padding:4px 10px; font-size:11px;">S + O (Saldırı)</button>
                <button class="tab-btn" data-tab-target="sw-wt" style="padding:4px 10px; font-size:11px;">W + T (Savunma)</button>
                <button class="tab-btn" data-tab-target="sw-st" style="padding:4px 10px; font-size:11px;">S + T (Koruma)</button>
              </div>
            </div>
            <div class="tab-panel active mt-4" data-tab-panel="sw-so">
              <p><strong>S + O Stratejisi:</strong> 113 yıllık marka güveni ve Messi/global iş birlikleri (S) kullanılarak, hızla büyüyen Avrupa/Türkiye pazarı ve kurumsal B2B hediye segmenti (O) sızdırmaz ProTour serisiyle fethedilmelidir.</p>
            </div>
            <div class="tab-panel mt-4" data-tab-panel="sw-wt">
              <p><strong>W + T Stratejisi:</strong> Tek ürün bağımlılığı ile kurşun/sızdırma zayıflığını (W) ve Owala/sahte ürün tehdidini (T) kırmak için tam kurşunsuz vakum sertifikası, ProTour standartlaşması ve dinamik QR doğrulama devreye alınmalıdır.</p>
            </div>
            <div class="tab-panel mt-4" data-tab-panel="sw-st">
              <p><strong>S + T Stratejisi:</strong> Enflasyon ve taklit tehdidine (T) karşı ömür boyu garanti ve Kutupayısı yetkili servis güvencesi (S) <em>“10 yıllık toplam sahip olma maliyeti”</em> hesabıyla iletişime taşınmalıdır.</p>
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
       SLIDE 17 · ÇEVRESEL DEĞİŞİMLERE STRATEJİK YANIT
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
                <li><strong>Owala Rekabeti Sonrası ProTour:</strong> Tüketicilerin “Quencher çantada sızdırıyor” şikâyetleri ve Owala’nın pay kapması üzerine sızdırmaz flip-straw versiyonun geliştirilmesi.</li>
                <li><strong>Türkiye Fiyat Uyarlamaları:</strong> Döviz kuru arttıktan sonra liste fiyatlarının güncellenmesi.</li>
              </ul>
            </div>

            <div class="card card-pine" style="border-left:5px solid var(--copper-400);">
              <div class="card-kicker">PROAKTİF YANITLAR (ÇEVREYİ ÖNCEDEN ŞEKİLLENDİRME)</div>
              <div class="card-title" style="color:#fff;">Kural veya Trend Zorunlu Olmadan Öncülük</div>
              <ul class="clean-list mt-4">
                <li><strong>%90+ Geri Dönüştürülmüş Çelik &amp; Take Back:</strong> Yasal zorunluluk gelmeden hurda kaynaklı çelik standardına geçerek döngüsel ekonomi çıtasını yükseltmek.</li>
                <li><strong>Kültürel Dönüşüm Yaratmak (2020):</strong> Hidrasyonu sıradan bir ihtiyaçtan moda ve yaşam tarzı trendine (#WaterTok) dönüştürerek pazarı bizzat büyütmek.</li>
                <li><strong>Önerilen Proaktif Hamle (Türkiye &amp; Güven):</strong> Şikâyet beklemeden tüm ürünlerde <strong>bağımsız laboratuvar kurşunsuz sertifikası</strong> yayımlamak ve kutu/taban <strong>dinamik NFC-QR orijinallik</strong> sistemiyle sahte pazarını kaynağında daraltmak.</li>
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
