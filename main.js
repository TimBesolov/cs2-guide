/* ============================================================
   CS2 GUIDE — progressive enhancement
   Без JS страница полностью рабочая; здесь только:
   1) scroll-reveal (IntersectionObserver)
   2) rank-прогрессбар Silver → Global, синхронизированный со скроллом
   3) живой год в футере
   4) копирование адреса сервера в буфер (раздел «Практика»)
   5) хук под аналитику (Яндекс.Метрика)
   ============================================================ */
(() => {
  'use strict';

  const doc = document;
  doc.documentElement.classList.add('js');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- 1. scroll reveal ------------------------------------------------ */
  const revealEls = [...doc.querySelectorAll('.reveal')];
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    // reduced motion или старый браузер — сразу показываем всё
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* --- 2. rank progress HUD ------------------------------------------- */
  const hud = doc.querySelector('.rank-hud');
  const fill = hud && hud.querySelector('.rank-fill');
  const label = hud && hud.querySelector('.rank-label');
  const ranks = ['SILVER', 'MG', 'LE', 'GLOBAL'];

  let ticking = false;
  const updateRank = () => {
    ticking = false;
    const h = doc.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (fill) fill.style.width = (p * 100).toFixed(2) + '%';
    if (label) label.textContent = 'RANK · ' + ranks[Math.min(ranks.length - 1, Math.floor(p * ranks.length))];
    if (hud) hud.classList.toggle('on', scrollY > 60);
  };

  if (hud) {
    addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateRank);
        }
      },
      { passive: true }
    );
    updateRank();
  }

  /* --- 3. footer year --------------------------------------------------- */
  const year = new Date().getFullYear();
  doc.querySelectorAll('[data-year]').forEach((el) => (el.textContent = year));

  /* --- 4. copy server address ------------------------------------------
     Кнопки .srv-copy копируют строку «connect IP:порт» в буфер обмена,
     чтобы её можно было вставить в консоль CS2. Работает и без
     Clipboard API (fallback через textarea + execCommand).
  ------------------------------------------------------------------------ */
  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        /* переходим к fallback */
      }
    }
    const ta = doc.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    doc.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = doc.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    ta.remove();
    return ok;
  };

  doc.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.dataset.copy);
      if (!btn.dataset.orig) btn.dataset.orig = btn.textContent;
      btn.textContent = ok ? 'скопировано ✓ — вставьте в консоль (~)' : btn.dataset.copy;
      btn.classList.toggle('copied', ok);
      clearTimeout(btn._reset);
      btn._reset = setTimeout(() => {
        btn.textContent = btn.dataset.orig;
        btn.classList.remove('copied');
      }, ok ? 2200 : 1200);
    });
  });

  /* --- 5. analytics hook ------------------------------------------------
     Вставьте сюда init Яндекс.Метрики и реальную отправку целей, напр.:
     window.ya(YM_ID, 'reachGoal', event);
  ------------------------------------------------------------------------ */
  const track = (event, props) => {
    // window.ya && window.ya(YM_ID, 'reachGoal', event);
    void props;
  };

  doc.querySelectorAll('[data-track]').forEach((el) =>
    el.addEventListener('click', () => track(el.dataset.track))
  );
})();
