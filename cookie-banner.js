(() => {
  const KEY = 'kolibri_cookie_consent';
  try { if (localStorage.getItem(KEY)) return; } catch {}

  const style = document.createElement('style');
  style.textContent = `
    .cookie-banner {
      position: fixed; right: 20px; bottom: 20px; z-index: 950;
      width: min(400px, calc(100vw - 24px));
      background: #13151A; color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 14px; padding: 16px 18px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.36);
      display: grid; gap: 12px;
      font-family: var(--f-main, 'Golos Text', sans-serif);
    }
    .cookie-banner strong { display: block; font-size: 13.5px; font-weight: 700; margin-bottom: 3px; color: #fff; }
    .cookie-banner p { font-size: 12.5px; line-height: 1.45; color: rgba(255, 255, 255, 0.72); margin: 0; }
    .cookie-banner__actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .cookie-banner__btn {
      flex: 1; min-width: 120px; height: 38px; padding: 0 12px;
      border-radius: 8px; font-size: 12.5px; font-weight: 700;
      cursor: pointer; transition: background 0.15s, border-color 0.15s, color 0.15s;
    }
    .cookie-banner__btn--ghost {
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: transparent; color: rgba(255, 255, 255, 0.88);
    }
    .cookie-banner__btn--ghost:hover { border-color: #F59F37; color: #F59F37; }
    .cookie-banner__btn--accept { border: none; background: #EE7012; color: #fff; }
    .cookie-banner__btn--accept:hover { background: #D96008; }
    @media (max-width: 640px) {
      .cookie-banner { left: 12px; right: 12px; bottom: 12px; width: auto; padding: 16px; gap: 12px; }
      .cookie-banner__actions { flex-direction: column-reverse; gap: 8px; }
      .cookie-banner__btn { flex: 0 0 auto; width: 100%; height: 44px; min-height: 44px; font-size: 13.5px; }
    }
  `;
  document.head.appendChild(style);

  const el = document.createElement('div');
  el.className = 'cookie-banner';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Уведомление о файлах cookie');
  el.innerHTML = `
    <div>
      <strong>Файлы cookie</strong>
      <p>Мы используем cookie для стабильной работы сайта, Яндекс.Метрики и Яндекс.Карт.</p>
    </div>
    <div class="cookie-banner__actions">
      <button type="button" class="cookie-banner__btn cookie-banner__btn--ghost" data-cookie="necessary">Только необходимые</button>
      <button type="button" class="cookie-banner__btn cookie-banner__btn--accept" data-cookie="all">Принять</button>
    </div>
  `;
  document.body.appendChild(el);

  el.querySelectorAll('[data-cookie]').forEach(btn => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.cookie;
      if (value !== 'all' && value !== 'necessary') return;
      try { localStorage.setItem(KEY, value); } catch {}
      window.dispatchEvent(new CustomEvent('kolibri:consent', { detail: { value } }));
      el.remove();
    });
  });
})();
