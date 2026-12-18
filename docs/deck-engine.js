/* ============================================================================
   STANLEY 1913 · Interactive Web Presentation Engine
   Handles routing, keyboard/touch navigation, animated counters, charts,
   interactive tabs/matrices, speaker notes, overview grid & presenter timer.
   ============================================================================ */

(function () {
  'use strict';

  const slides = [...(window.SLIDES_PART1 || []), ...(window.SLIDES_PART2 || [])];
  let currentIndex = 0;
  let timerSeconds = 0;
  let timerInterval = null;

  const stage = document.getElementById('deckStage');
  const header = document.getElementById('deckHeader');
  const progressFill = document.getElementById('progressFill');
  const slideCurrentEl = document.getElementById('slideCurrent');
  const slideTotalEl = document.getElementById('slideTotal');
  const chapterBadgeEl = document.getElementById('currentChapterBadge');
  const chapterTitleEl = document.getElementById('currentChapterTitle');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  const notesDrawer = document.getElementById('notesDrawer');
  const notesSlideTitle = document.getElementById('notesSlideTitle');
  const notesDrawerBody = document.getElementById('notesDrawerBody');

  const gridOverlay = document.getElementById('gridOverlay');
  const gridContent = document.getElementById('gridContent');
  const backdrop = document.getElementById('backdrop');

  const timerPill = document.getElementById('timerPill');
  const timerDisplay = document.getElementById('timerDisplay');

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  /* ---------- Build Slides DOM ---------- */
  function renderDeck() {
    slideTotalEl.textContent = pad2(slides.length);
    stage.innerHTML = slides
      .map((s, idx) => {
        const themeClass = s.theme === 'dark' ? ' theme-dark' : '';
        return `<section class="slide${themeClass}" data-index="${idx}" id="slide-${idx + 1}" aria-label="${s.title}">
          <div class="slide-inner">${s.html}</div>
        </section>`;
      })
      .join('');

    renderGridOverview();
    bindSlideInteractions();
  }

  /* ---------- Navigate to Slide ---------- */
  function goTo(index, fromHash = false) {
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    const prevIdx = currentIndex;
    currentIndex = clamped;

    const slideEls = stage.querySelectorAll('.slide');
    slideEls.forEach((el, i) => {
      el.classList.remove('active', 'exit-left');
      if (i === clamped) {
        el.classList.add('active');
        el.scrollTop = 0;
      } else if (i < clamped) {
        el.classList.add('exit-left');
      }
    });

    const meta = slides[clamped];
    const pct = ((clamped + 1) / slides.length) * 100;
    progressFill.style.width = `${pct}%`;
    slideCurrentEl.textContent = pad2(clamped + 1);
    chapterBadgeEl.textContent = meta.chapterCode;
    chapterTitleEl.textContent = meta.chapter;

    prevBtn.disabled = clamped === 0;
    nextBtn.disabled = clamped === slides.length - 1;

    if (meta.theme === 'dark') {
      header.classList.add('on-dark');
    } else {
      header.classList.remove('on-dark');
    }

    if (!fromHash) {
      history.replaceState(null, '', `#slide-${clamped + 1}`);
    }

    updateSpeakerNotes(clamped + 1, meta);
    updateGridHighlight();

    const activeEl = slideEls[clamped];
    animateCounters(activeEl);
    animateBars(activeEl);

    if (prevIdx !== clamped) {
      closeDrawers();
    }
  }

  /* ---------- Animated KPI Counters ---------- */
  function animateCounters(container) {
    const counters = container.querySelectorAll('[data-count]');
    counters.forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const elapsed = Math.max(0, now - start);
        const progress = Math.max(0, Math.min(elapsed / duration, 1));
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = `${prefix}${decimals > 0 ? val.toFixed(decimals).replace('.', ',') : Math.round(val)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---------- Animated Revenue Bars ---------- */
  function animateBars(container) {
    const bars = container.querySelectorAll('[data-bar-height]');
    bars.forEach((bar) => {
      bar.style.height = '0%';
      requestAnimationFrame(() => {
        setTimeout(() => {
          bar.style.height = bar.dataset.barHeight;
        }, 120);
      });
    });
  }

  /* ---------- Interactive Controls Inside Slides ---------- */
  function bindSlideInteractions() {
    stage.addEventListener('click', (e) => {
      const jump = e.target.closest('[data-jump]');
      if (jump) {
        const targetSlide = parseInt(jump.dataset.jump, 10) - 1;
        if (!Number.isNaN(targetSlide)) goTo(targetSlide);
        return;
      }

      const tabBtn = e.target.closest('[data-tab-target]');
      if (tabBtn) {
        const group = tabBtn.closest('[data-tab-group]');
        if (!group) return;
        const targetId = tabBtn.dataset.tabTarget;
        group.querySelectorAll('[data-tab-target]').forEach((b) => b.classList.toggle('active', b === tabBtn));
        group.querySelectorAll('[data-tab-panel]').forEach((p) => {
          p.classList.toggle('active', p.dataset.tabPanel === targetId);
        });
        return;
      }

      const inspectTrigger = e.target.closest('[data-inspect-group]');
      if (inspectTrigger) {
        const groupName = inspectTrigger.dataset.inspectGroup;
        const key = inspectTrigger.dataset.inspectKey;
        const slideEl = inspectTrigger.closest('.slide');
        if (!slideEl) return;

        slideEl.querySelectorAll(`[data-inspect-group="${groupName}"]`).forEach((n) => {
          n.classList.toggle('active', n.dataset.inspectKey === key);
          n.classList.toggle('selected', n.dataset.inspectKey === key);
        });

        slideEl.querySelectorAll(`[data-inspect-output="${groupName}"] [data-inspect-pane]`).forEach((pane) => {
          pane.classList.toggle('active', pane.dataset.inspectPane === key);
        });
      }
    });
  }

  /* ---------- Speaker Notes ---------- */
  function updateSpeakerNotes(slideNum, meta) {
    notesSlideTitle.textContent = `Slayt ${pad2(slideNum)} · ${meta.title}`;
    const note = (window.SPEAKER_NOTES && window.SPEAKER_NOTES[slideNum]) || {
      talk: 'Bu slayttaki ana kavramları somut Stanley 1913 örnekleriyle özetleyin.',
      qa: 'Soru-cevap akışı: Kavram tanımı → Net karar → Alternatiflerin elenmesi → Stratejik eleştiri ve öneri.'
    };

    notesDrawerBody.innerHTML = `
      <div class="card">
        <div class="card-kicker">ANLATIM AKIŞI</div>
        <p>${note.talk}</p>
      </div>
      <div class="card card-pine">
        <div class="card-kicker">KRİTİK VURGU &amp; OLASI SORU</div>
        <p>${note.qa}</p>
      </div>
    `;
  }

  /* ---------- Grid Overview ---------- */
  function renderGridOverview() {
    gridContent.innerHTML = slides
      .map(
        (s, idx) => `
      <button class="grid-thumb" data-grid-index="${idx}">
        <div class="grid-thumb-top">
          <span>SLAYT ${pad2(idx + 1)}</span>
          <span>${s.chapterCode} · ${s.chapter}</span>
        </div>
        <div class="grid-thumb-title">${s.title}</div>
        <div class="grid-thumb-sub">${s.summary || ''}</div>
      </button>`
      )
      .join('');
  }

  function updateGridHighlight() {
    gridContent.querySelectorAll('.grid-thumb').forEach((el, i) => {
      el.classList.toggle('current', i === currentIndex);
    });
  }

  gridContent.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-grid-index]');
    if (!btn) return;
    closeGrid();
    goTo(parseInt(btn.dataset.gridIndex, 10));
  });

  /* ---------- Drawers & Overlays ---------- */
  function openDrawer(drawerEl) {
    closeDrawers();
    closeGrid();
    drawerEl.classList.add('open');
    drawerEl.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('open');
  }
  function closeDrawers() {
    notesDrawer.classList.remove('open');
    notesDrawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('open');
  }
  function openGrid() {
    closeDrawers();
    gridOverlay.classList.add('open');
    gridOverlay.setAttribute('aria-hidden', 'false');
    updateGridHighlight();
  }
  function closeGrid() {
    gridOverlay.classList.remove('open');
    gridOverlay.setAttribute('aria-hidden', 'true');
  }

  /* ---------- Presenter Timer ---------- */
  function updateTimerUI() {
    const m = Math.floor(timerSeconds / 60);
    const s = timerSeconds % 60;
    timerDisplay.textContent = `${pad2(m)}:${pad2(s)}`;
  }
  function toggleTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerPill.classList.remove('running');
    } else {
      timerPill.classList.add('running');
      timerInterval = setInterval(() => {
        timerSeconds += 1;
        updateTimerUI();
      }, 1000);
    }
  }
  function resetTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerSeconds = 0;
    timerPill.classList.remove('running');
    updateTimerUI();
  }

  /* ---------- Event Bindings ---------- */
  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));
  document.getElementById('goHomeBtn').addEventListener('click', () => goTo(0));
  document.getElementById('chapterMenuBtn').addEventListener('click', openGrid);
  document.getElementById('slideCounterBtn').addEventListener('click', openGrid);
  document.getElementById('gridToggleBtn').addEventListener('click', () => {
    gridOverlay.classList.contains('open') ? closeGrid() : openGrid();
  });
  document.getElementById('closeGridBtn').addEventListener('click', closeGrid);
  document.getElementById('notesToggleBtn').addEventListener('click', () => {
    notesDrawer.classList.contains('open') ? closeDrawers() : openDrawer(notesDrawer);
  });
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', closeDrawers);
  });
  backdrop.addEventListener('click', closeDrawers);

  document.getElementById('fullscreenBtn').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });
  document.getElementById('printModeBtn').addEventListener('click', () => {
    closeGrid();
    setTimeout(() => window.print(), 200);
  });

  timerPill.addEventListener('click', toggleTimer);
  timerPill.addEventListener('dblclick', resetTimer);

  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'Escape') {
      closeDrawers();
      closeGrid();
      return;
    }
    if (gridOverlay.classList.contains('open')) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) {
      if (e.target.tagName !== 'BUTTON') {
        e.preventDefault();
        goTo(currentIndex + 1);
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
      e.preventDefault();
      goTo(currentIndex - 1);
    } else if (e.key === 'Home') {
      goTo(0);
    } else if (e.key === 'End') {
      goTo(slides.length - 1);
    } else if (e.key.toLowerCase() === 'g') {
      openGrid();
    } else if (e.key.toLowerCase() === 'n') {
      notesDrawer.classList.contains('open') ? closeDrawers() : openDrawer(notesDrawer);
    } else if (e.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } else if (e.key.toLowerCase() === 't') {
      toggleTimer();
    }
  });

  // Touch Swipe Support
  let touchStartX = 0;
  let touchStartY = 0;
  stage.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    },
    { passive: true }
  );
  stage.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goTo(currentIndex + 1);
        else goTo(currentIndex - 1);
      }
    },
    { passive: true }
  );

  // Hash Navigation Sync
  function readHashIndex() {
    const match = window.location.hash.match(/^#slide-(\d+)$/);
    if (!match) return 0;
    const idx = parseInt(match[1], 10) - 1;
    return Number.isNaN(idx) ? 0 : Math.max(0, Math.min(slides.length - 1, idx));
  }

  window.addEventListener('hashchange', () => goTo(readHashIndex(), true));

  // Initialize
  renderDeck();
  goTo(readHashIndex(), true);
})();
