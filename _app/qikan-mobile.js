(() => {
  const header = document.querySelector('body > :is(.topbar,.site-header)');
  const source = header?.querySelector('.qikan-nav nav');
  if (!source) return;

  const mobile = matchMedia('(max-width:760px)');
  const back = header.querySelector('.portal-back,.detail-page-back');
  const account = header.querySelector('.qikan-nav-account');
  const icons = {
    frontpage: 'Home', kexin: 'Zuowenpigai',
    magazines: 'Magazine-2', academic: 'Edu', books: 'Book'
  };
  const nav = document.createElement('nav');
  nav.className = 'qikan-mobile-nav';
  nav.setAttribute('aria-label', '主导航');
  const links = [...source.querySelectorAll('a')].map(original => {
    const route = original.hash.split('?')[0].split('/')[1];
    const link = document.createElement('a');
    link.href = original.getAttribute('href');
    const icon = document.createElement('i');
    icon.className = 'iconfont icon-' + (route === 'find' ? 'Search' : icons[route]);
    icon.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = original.textContent;
    link.append(icon, label);
    if (route === 'find') {
      link.className = 'qikan-mobile-search';
      label.className = 'sr-only';
      account.prepend(link);
    } else {
      nav.append(link);
    }
    return {original, link};
  });
  document.body.append(nav);

  const chatBack = document.createElement('a');
  chatBack.className = 'qikan-chat-back';
  chatBack.href = '#/kexin';
  chatBack.setAttribute('aria-label', '返回可信首页');
  chatBack.innerHTML = '<i class="iconfont icon-Arrow_Forward-2" aria-hidden="true"></i>';
  header.prepend(chatBack);
  chatBack.addEventListener('click', event => {
    const restore = document.querySelector('#view-search [data-ai-restore]:not([hidden])');
    if (!restore) return;
    event.preventDefault();
    event.stopPropagation();
    restore.click();
  });

  const directory = document.createElement('button');
  directory.type = 'button';
  directory.className = 'qikan-header-directory';
  directory.setAttribute('aria-label', '本期目录');
  directory.setAttribute('aria-expanded', 'false');
  directory.setAttribute('aria-haspopup', 'dialog');
  directory.setAttribute('aria-controls', 'issue-preview-directory');
  directory.innerHTML = '<i class="iconfont icon-list" aria-hidden="true"></i>';
  account.prepend(directory);

  // Keep each guide inside its existing component so its form and toggle handlers still work.
  let activeGuide;
  function closeGuide() {
    if (!activeGuide) return;
    const {dialog, panel, launcher, close, label, icon, iconClass} = activeGuide;
    activeGuide = null;
    dialog.close();
    dialog.replaceWith(panel);
    close.setAttribute('aria-label', label || '收起阅读向导');
    if (icon) icon.className = iconClass;
    if (launcher.isConnected) launcher.focus({preventScroll: true});
  }

  window.addEventListener('click', event => {
    if (!mobile.matches) return;
    const toggle = event.target.closest('[data-pe-chat-toggle],[data-home-guide-toggle]');
    if (!toggle) return;
    if (activeGuide?.close === toggle) {
      queueMicrotask(closeGuide);
      return;
    }
    const guide = toggle.closest('.rd-periodical,.home-journey-guide');
    const panel = guide?.querySelector('.pe-chat');
    const close = panel?.querySelector('[data-pe-chat-toggle],[data-home-guide-toggle]');
    if (!toggle.classList.contains('pe-chat-reopen') || !panel || !close) return;
    queueMicrotask(() => {
      if (!panel.isConnected) return;
      closeGuide();
      const dialog = document.createElement('dialog');
      dialog.className = 'qikan-guide-dialog';
      dialog.setAttribute('aria-label', '阅读向导');
      const icon = close.querySelector('.iconfont');
      activeGuide = {
        dialog, panel, launcher: toggle, close,
        label: close.getAttribute('aria-label'), icon, iconClass: icon?.className
      };
      panel.before(dialog);
      dialog.append(panel);
      close.setAttribute('aria-label', '关闭阅读向导');
      if (icon) icon.className = 'iconfont icon-Close';
      dialog.addEventListener('cancel', event => {
        event.preventDefault();
        close.click();
      });
      dialog.showModal();
      close.focus({preventScroll: true});
    });
  }, true);

  function updateNavigation() {
    const chat = location.hash.split('?')[0] === '#/search';
    document.body.classList.toggle('qikan-chat-page', chat);
    const guideConversation = chat && new URLSearchParams(location.hash.split('?')[1]).get('from') === 'guide';
    chatBack.setAttribute('aria-label', guideConversation ? '返回阅读向导' : '返回可信首页');
    const show = mobile.matches && !chat && (!back || back.hidden);
    nav.hidden = !show;
    document.body.classList.toggle('qikan-mobile-browsing', show);
    for (const {original, link} of links) {
      const active = original.matches('.active,[aria-current="page"]');
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  function measureHeader() {
    if (!mobile.matches) {
      document.body.style.removeProperty('--qikan-header-offset');
      return;
    }
    const bottom = Math.ceil(header.getBoundingClientRect().bottom) + 16;
    document.body.style.setProperty('--qikan-header-offset', bottom + 'px');
  }

  const observer = new MutationObserver(updateNavigation);
  observer.observe(source, {subtree: true, attributes: true, attributeFilter: ['class', 'aria-current']});
  if (back) observer.observe(back, {attributes: true, attributeFilter: ['hidden']});
  new ResizeObserver(measureHeader).observe(header);
  mobile.addEventListener('change', () => {
    closeGuide();
    updateNavigation();
    measureHeader();
  });
  window.addEventListener('hashchange', () => { closeGuide(); updateNavigation(); });
  document.body.classList.add('qikan-mobile-ready');
  updateNavigation();
  measureHeader();
})();
