(() => {
  const style = document.createElement('style');
  style.textContent = `
    .burger {
      display: none;
      width: 40px;
      height: 40px;
      flex-shrink: 0;
      border-radius: 9px;
      border: 1px solid rgba(20, 22, 26, 0.14);
      background: #fff;
      color: #14161A;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 6px;
      cursor: pointer;
      transition: border-color 0.15s, background 0.15s;
    }
    .burger span {
      display: block;
      width: 18px;
      height: 2px;
      border-radius: 2px;
      background: currentColor;
      transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), background 0.15s;
    }
    .burger.is-open { background: #13151A; border-color: #13151A; color: #fff; }
    .burger.is-open span:first-child { transform: translateY(4px) rotate(45deg); }
    .burger.is-open span:last-child { transform: translateY(-4px) rotate(-45deg); }
    .mob-nav-backdrop {
      position: fixed; inset: 0; z-index: 998;
      background: rgba(14, 17, 23, 0.56);
      backdrop-filter: blur(4px);
      opacity: 0; pointer-events: none;
      transition: opacity 0.24s ease;
    }
    .mob-nav-backdrop.is-open { opacity: 1; pointer-events: auto; }
    .mob-nav {
      position: fixed; top: 0; right: 0; bottom: 0; z-index: 999;
      width: min(320px, 86vw);
      background: #13151A; color: #fff;
      padding: 20px 22px 28px;
      display: flex; flex-direction: column; justify-content: space-between; gap: 24px;
      overflow-y: auto;
      visibility: hidden;
      transform: translateX(100%);
      transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), visibility 0s linear 0.28s;
      box-shadow: -16px 0 40px rgba(0, 0, 0, 0.32);
    }
    .mob-nav.is-open { visibility: visible; transform: translateX(0); transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), visibility 0s; }
    .mob-nav__top { display: flex; justify-content: space-between; align-items: center; }
    .mob-nav__brand { font-family: var(--f-meta, inherit); font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.5); }
    .mob-nav__close {
      width: 40px; height: 40px; border-radius: 9px;
      border: 1px solid rgba(255,255,255,0.16); background: transparent; color: #fff;
      font-size: 20px; line-height: 1; display: grid; place-items: center; cursor: pointer;
    }
    .mob-nav__links { display: flex; flex-direction: column; border-top: 1px solid rgba(255,255,255,0.1); margin-top: 18px; }
    .mob-nav__links a {
      min-height: 52px; display: flex; align-items: center; justify-content: space-between;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      font-size: 17px; font-weight: 700; color: rgba(255,255,255,0.9);
      text-decoration: none; transition: color 0.15s;
    }
    .mob-nav__links a.is-active, .mob-nav__links a:hover { color: #EE7012; }
    .mob-nav__links a span { color: #F59F37; font-size: 15px; }
    .mob-nav__foot { display: grid; gap: 14px; }
    .mob-nav__tel { font-family: var(--f-num, inherit); font-size: 20px; font-weight: 700; color: #fff; text-decoration: none; }
    .mob-nav__icons { display: flex; gap: 10px; align-items: center; }
    .mob-nav__icons .ico { width: 32px; height: 32px; }
    .mob-nav__icons .ico svg { width: 16px; height: 16px; }
    .mob-nav__icons .ico--max img { width: 32px; height: 32px; border-radius: 7px; }
    .mob-nav__addr { font-size: 12.5px; color: rgba(255,255,255,0.52); line-height: 1.45; }
    @media (max-width: 1024px) {
      body { padding-top: 70px; }
      .header {
        position: fixed; top: 0; left: 0; right: 0; z-index: 60;
        background: #FFFFFF;
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease;
      }
      .header .header__in { height: 70px; }
      .header .logo img { height: 38px; }
      .header.is-hidden { transform: translateY(-105%); box-shadow: none; }
      .mob-filter { transition: top 0.28s cubic-bezier(0.16, 1, 0.3, 1); }
      body.hdr-hidden .mob-filter { top: 0; }
      .burger { display: inline-flex; }
      .header .tel-stack { margin-left: auto; }
    }
    @media (max-width: 480px) {
      body { padding-top: 66px; }
      .header .header__in { gap: 10px; height: 66px; }
      .header.is-scrolled .header__in { height: 62px; }
      .header .logo img { height: 32px; }
      .header.is-scrolled .logo img { height: 30px; }
      .header .tel-link { font-size: 14px; }
      .header .icons { gap: 5px; }
    }
  `;
  document.head.appendChild(style);

  const burger = document.querySelector('.burger');
  if (!burger) return;

  const rawPage = (location.pathname.replace(/\/+$/, '').split('/').pop() || 'index.html').toLowerCase();
  const page = rawPage === '' || rawPage.endsWith('.html') ? rawPage : `${rawPage}.html`;
  const isHome = page === 'index.html' || page === '';
  const links = [
    { href: 'index.html', label: 'Главная', active: isHome },
    { href: 'uslugi.html', label: 'Услуги', active: page === 'uslugi.html' || page === 'usluga.html' },
    { href: 'raboty.html', label: 'Наши работы', active: page === 'raboty.html' },
    { href: 'kontakty.html', label: 'Контакты', active: page === 'kontakty.html' }
  ];

  const backdrop = document.createElement('div');
  backdrop.className = 'mob-nav-backdrop';
  const drawer = document.createElement('aside');
  drawer.className = 'mob-nav';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-label', 'Мобильное меню');
  drawer.setAttribute('data-lenis-prevent', '');
  drawer.inert = true;
  drawer.innerHTML = `
    <div>
      <div class="mob-nav__top">
        <span class="mob-nav__brand">РПК «Колибри»</span>
        <button type="button" class="mob-nav__close" aria-label="Закрыть меню">×</button>
      </div>
      <nav class="mob-nav__links">
        ${links.map(l => `<a href="${l.href}"${l.active ? ' class="is-active"' : ''}>${l.label}<span>→</span></a>`).join('')}
      </nav>
    </div>
    <div class="mob-nav__foot">
      <a href="tel:+79128712225" class="mob-nav__tel">+7 (912) 871-22-25</a>
      <div class="mob-nav__icons">
        <a href="#" class="ico ico--max" title="MAX" aria-label="MAX"><img src="max-logo.svg" alt="MAX" /></a>
        <a href="https://vk.ru/kolibri_reklamaizh" target="_blank" rel="noopener noreferrer" class="ico ico--vk" title="ВКонтакте" aria-label="ВКонтакте"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.9 17.5c-5.9 0-9.3-4-9.4-10.7h3c.1 4.9 2.2 7 3.9 7.4V6.8h2.8v4.2c1.7-.2 3.4-2.1 4-4.2h2.8c-.5 2.6-2.4 4.5-3.8 5.3 1.4.6 3.6 2.3 4.4 5.4h-3.1c-.7-2-2.3-3.6-4.4-3.8v3.8h-.2z"/></svg></a>
      </div>
      <div class="mob-nav__addr">г. Ижевск, ул. Пойма, 75г<br />Пн–Пт 9:00–18:00</div>
    </div>
  `;
  document.body.append(backdrop, drawer);

  const closeBtn = drawer.querySelector('.mob-nav__close');
  let isOpen = false;
  let prevFocus = null;
  const setOpen = (open) => {
    if (open === isOpen) return;
    isOpen = open;
    drawer.inert = !open;
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    backdrop.classList.toggle('is-open', open);
    drawer.classList.toggle('is-open', open);
    if (open) {
      prevFocus = document.activeElement;
      document.body.style.overflow = 'hidden';
      if (window.__lenis) window.__lenis.stop();
      closeBtn.focus();
    } else {
      if (!document.querySelector('.lightbox.is-open')) {
        document.body.style.overflow = '';
        if (window.__lenis) window.__lenis.start();
      }
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
      prevFocus = null;
    }
  };

  burger.addEventListener('click', () => setOpen(!isOpen));
  backdrop.addEventListener('click', () => setOpen(false));
  closeBtn.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1024 && isOpen) setOpen(false); }, { passive: true });

  // Smart slide-away header on mobile/tablet (fixes Telegram WebView sticky quirks)
  const hdr = document.querySelector('.header');
  if (hdr) {
    let lastY = Math.max(0, window.scrollY);
    let anchorY = lastY;
    let hidden = false;
    const setHidden = (state) => {
      if (state === hidden) return;
      hidden = state;
      hdr.classList.toggle('is-hidden', state);
      document.body.classList.toggle('hdr-hidden', state);
    };
    const syncHeader = () => {
      const y = Math.max(0, window.scrollY);
      if (window.innerWidth > 1024 || drawer.classList.contains('is-open') || y < 48) {
        setHidden(false);
        anchorY = y;
      } else {
        const scrollingDown = y > lastY;
        const scrollingUp = y < lastY;
        if (scrollingDown && !hidden) {
          if (y - anchorY > 14) { setHidden(true); anchorY = y; }
        } else if (scrollingUp && hidden) {
          if (anchorY - y > 8) { setHidden(false); anchorY = y; }
        } else if ((scrollingDown && hidden) || (scrollingUp && !hidden)) {
          anchorY = y;
        }
      }
      lastY = y;
    };
    window.addEventListener('scroll', syncHeader, { passive: true });
    window.addEventListener('resize', syncHeader, { passive: true });
  }
})();
