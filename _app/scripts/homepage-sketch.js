(() => {
  const view = document.querySelector('#view-frontpage');
  if (!view?.querySelector('.wired-firstscreen') || !window.magazinesHomeData) return;

  const intro = document.createElement('section');
  intro.className = 'sketch-home-intro';
  intro.innerHTML = `
    <div class="sketch-search cs-page">
      <header class="cs-heading">
        <p class="sketch-tagline">让阅读，成为日常里的好时光。</p>
        <h1><span>翻开世界，</span><span>读见新知。</span></h1>
      </header>
      <form class="cf-search-form" role="search">
        <div class="cs-search-surface">
          <div class="cf-search-input">
            <input name="q" type="search" autocomplete="off" maxlength="100" aria-label="搜索关键词" placeholder="输入书名、刊名、作者或文章标题">
            <button type="button" class="cs-clear-input" aria-label="清空关键词" hidden>
              <span class="cs-clear-glyph"><i class="iconfont icon-Close1" aria-hidden="true"></i></span>
            </button>
            <div class="cs-types" role="group" aria-label="资源类型">
              <button type="button" aria-pressed="true">全部</button>
              <button type="button" aria-pressed="false">杂志</button>
              <button type="button" aria-pressed="false">图书</button>
              <button type="button" aria-pressed="false">文章</button>
            </div>
          </div>
        </div>
      </form>
    </div>
    <div class="sketch-cover-strip magazines-home" role="region" aria-label="馆藏期刊封面"></div>`;
  const stage = document.createElement('div');
  stage.className = 'sketch-home-stage';
  stage.append(intro);
  view.classList.add('sketch-home');
  view.prepend(stage);
  view.querySelector('.frontpage-sr-only')?.remove();

  const form = intro.querySelector('form');
  const types = form.querySelector('.cs-types');
  const input = form.elements.q;
  const clear = form.querySelector('.cs-clear-input');
  input.addEventListener('input', () => { clear.hidden = !input.value; });
  clear.addEventListener('click', () => {
    input.value = '';
    clear.hidden = true;
    input.focus();
  });
  types.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    types.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    input.focus();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const params = new URLSearchParams();
    const query = input.value.trim();
    const type = types.querySelector('[aria-pressed="true"]').textContent;
    if (query) params.set('q', query);
    if (type !== '全部') params.set('type', type);
    location.hash = '#/find' + (params.size ? '?' + params : '');
  });

  const strip = intro.querySelector('.sketch-cover-strip');
  const titles = [
    '读者', '第一财经', '译林', '瞭望东方周刊', '北京文学', '科学24小时', '环球人文地理', '财经',
    '当代', '南都周刊', '知识就是力量', '摄影世界'
  ];
  const magazines = titles.map(title => window.magazinesHomeData.magazines.find(item => item.title === title));
  strip.innerHTML = magazines.filter(Boolean).map(window.renderMagazineCard).join('');

  const linkedScroll = matchMedia('(min-width:761px) and (prefers-reduced-motion:no-preference)');
  let scrollDistance = 0;
  let stickyTop = 0;
  let previousProgress;
  let scrollFrame = 0;

  function syncCoverScroll() {
    scrollFrame = 0;
    if (!scrollDistance || !view.classList.contains('active')) return;
    const progress = Math.max(0, Math.min(scrollDistance, stickyTop - stage.getBoundingClientRect().top));
    if (progress === previousProgress) return;
    previousProgress = progress;
    strip.scrollLeft = progress;
  }

  function measureCoverScroll() {
    const first = strip.firstElementChild;
    const last = strip.lastElementChild;
    if (!strip.clientWidth || !first) return;
    const endPadding = parseFloat(getComputedStyle(strip).paddingInlineEnd);
    const coverWidth = last.offsetLeft - first.offsetLeft + last.offsetWidth + endPadding;
    scrollDistance = linkedScroll.matches ? Math.max(0, coverWidth - strip.clientWidth) : 0;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    stickyTop = Math.min(stageTop, window.innerHeight - intro.offsetHeight - 24);
    stage.classList.toggle('sketch-cover-linked', scrollDistance > 0);
    stage.style.setProperty('--sketch-cover-travel', `${scrollDistance}px`);
    stage.style.setProperty('--sketch-cover-top', `${stickyTop}px`);
    previousProgress = undefined;
    syncCoverScroll();
  }

  window.addEventListener('scroll', () => {
    if (scrollDistance && !scrollFrame) scrollFrame = requestAnimationFrame(syncCoverScroll);
  }, {passive:true});
  window.addEventListener('resize', measureCoverScroll);
  linkedScroll.addEventListener('change', measureCoverScroll);
  const coverSizeObserver = new ResizeObserver(measureCoverScroll);
  coverSizeObserver.observe(intro);
  measureCoverScroll();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const stripRight = strip.getBoundingClientRect().right;
  const visibleCovers = Array.from(strip.children)
    .map(card => ({card, left: card.getBoundingClientRect().left}))
    .filter(({left}) => left < stripRight);
  strip.classList.add('sketch-cover-flying');
  visibleCovers.forEach(({card, left}, index) => {
    card.style.setProperty('--sketch-cover-start', `${Math.ceil(stripRight - left) + 16}px`);
    card.style.setProperty('--sketch-cover-delay', `${510 + index * 115}ms`);
    card.classList.add('sketch-cover-enter');
  });

  const flights = strip.getAnimations({subtree:true})
    .filter(animation => animation.animationName === 'sketch-cover-fly-in');
  Promise.allSettled(flights.map(animation => animation.finished)).then(() => {
    strip.classList.remove('sketch-cover-flying');
  });

  if (!('IntersectionObserver' in window)) return;

  const revealInset = Math.min(200, Math.round(window.innerHeight * 0.24));
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      target.classList.replace('sketch-reveal-pending', 'sketch-reveal-in');
      revealObserver.unobserve(target);
    });
  }, {rootMargin: `0px 0px -${revealInset}px 0px`});

  const articleModules = view.querySelectorAll('.frontpage-wired > section');
  articleModules.forEach(module => {
    module.classList.add('sketch-reveal-pending');
    revealObserver.observe(module);
  });
})();
