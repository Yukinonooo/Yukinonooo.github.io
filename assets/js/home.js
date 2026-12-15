// Personal homepage interactions. All research entries and links are rendered by Jekyll.
(() => {
  const root = document.documentElement;
  const one = (selector) => document.querySelector(selector);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const zh = () => root.lang === 'zh-CN';
  const remember = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) { /* Session-only preference */ }
  };
  const icon = (element, id) => element.querySelector('use').setAttribute('href', '#' + id);

  const theme = one('.theme-toggle');
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', dark);
    remember('gl-theme', root.dataset.theme);
  });
  one('.lang-toggle').addEventListener('click', () => {
    root.lang = zh() ? 'en' : 'zh-CN';
    remember('gl-language', zh() ? 'zh' : 'en');
    markSection();
  });

  const navigation = one('#navigation');
  const menu = one('.menu-toggle');
  function toggleMenu(open) {
    navigation.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    icon(menu, open ? 'close' : 'menu');
  }
  menu.addEventListener('click', () => toggleMenu(!navigation.classList.contains('open')));
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && navigation.classList.contains('open')) toggleMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });

  const links = all('nav a');
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let active;
  function markSection() {
    const atEnd = window.scrollY + innerHeight >= root.scrollHeight - 4;
    const index = sections.reduce((current, section, i) =>
      section.getBoundingClientRect().top <= 118 ? i : current, 0);
    const next = atEnd ? links[links.length - 1] : links[index];
    if (active === next) return;
    if (active) active.removeAttribute('aria-current');
    next.setAttribute('aria-current', 'location');
    active = next;
  }
  window.addEventListener('scroll', markSection, {passive: true});
  window.addEventListener('resize', markSection);

  const copy = one('.copy');
  const status = one('.copy-status');
  let copyTimer;
  if (!navigator.clipboard) copy.hidden = true;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      status.textContent = zh() ? '已复制' : 'Copied';
      icon(copy, 'check');
    } catch (_) {
      const range = document.createRange();
      range.selectNodeContents(one('.mail a'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = zh() ? '请手动复制' : 'Select and copy';
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { status.textContent = ''; icon(copy, 'copy'); }, 1900);
  });

  const filters = all('[data-filter]');
  function filterWorks(type) {
    for (const button of filters) button.setAttribute('aria-pressed', button.dataset.filter === type);
    for (const work of all('.work')) work.hidden = type !== 'all' && type !== work.dataset.type;
    one('.credit').hidden = one('#render-in-the-loop').hidden;
    markSection();
  }
  filters.forEach(button => button.addEventListener('click', () => filterWorks(button.dataset.filter)));
  // Legacy URLs and links within news must also work when a filter hides their target.
  function reveal(hash) {
    const target = document.getElementById(hash.slice(1));
    if (target && target.closest('.work[hidden]')) filterWorks('all');
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) reveal(link.hash);
  });
  window.addEventListener('hashchange', () => {
    reveal(location.hash);
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.closest('.work')) target.scrollIntoView();
  });

  const older = one('.older');
  function showAllNews(expanded) {
    older.setAttribute('aria-expanded', expanded);
    all('#news-items li').forEach((item, i) => { item.hidden = !expanded && i >= 3; });
  }
  showAllNews(false);
  older.addEventListener('click', () => showAllNews(older.getAttribute('aria-expanded') !== 'true'));
  markSection();

  const dialog = one('#figure-viewer');
  if (dialog.showModal) {
    const image = dialog.querySelector('img');
    all('.zoom').forEach(link => link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.getAttribute('aria-label');
      one('#figure-name').textContent = link.closest('.work').querySelector('h3').textContent;
      dialog.showModal();
    }));
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }

  const videos = all('.animations video');
  const pause = one('.pause');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  let onScreen = !window.IntersectionObserver;
  function updateControl() {
    // An unavailable clip keeps its poster without stopping the other clips.
    pause.hidden = videos.every(video => video.error);
    const playing = videos.some(video => !video.error && !video.paused);
    const showPlay = paused || (onScreen && !document.hidden && !dialog.open && !playing);
    pause.setAttribute('aria-pressed', showPlay);
    icon(pause, showPlay ? 'play' : 'pause');
  }
  function syncPlayback() {
    for (const video of videos) {
      if (video.error) continue;
      if (paused || !onScreen || document.hidden || dialog.open) video.pause();
      else video.play().catch(updateControl);
    }
    updateControl();
  }
  for (const video of videos) video.addEventListener('error', updateControl);
  pause.addEventListener('click', () => {
    paused = pause.getAttribute('aria-pressed') !== 'true';
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  dialog.addEventListener('close', syncPlayback);
  dialog.addEventListener('toggle', syncPlayback);
  if (reduced.addEventListener) reduced.addEventListener('change', e => { paused = e.matches; syncPlayback(); });
  if (window.IntersectionObserver) {
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncPlayback();
    }).observe(one('.animations'));
  }
  syncPlayback();

  // The control handles edit the cubic at the leading edge of the wing.
  const wing = one('.wing');
  const svg = one('.bird');
  const handles = all('.handle');
  const original = handles.map(handle => {
    const pos = handle.transform.baseVal.getItem(0).matrix;
    return [pos.e, pos.f];
  });
  const shape = one('#wing-shape');
  const feathers = shape.getAttribute('d').slice(shape.getAttribute('d').indexOf('Q'));
  const reset = one('.reset');
  let points = original.slice();
  function draw() {
    const a = points[0].join(' ');
    const b = points[1].join(' ');
    const d = 'M209 182 C' + a + ' ' + b + ' 408 33';
    shape.setAttribute('d', d + ' ' + feathers);
    one('#bezier').setAttribute('d', d);
    one('#tangents').setAttribute('d', 'M209 182L' + a + 'M408 33L' + b);
    handles.forEach((h, i) => h.setAttribute('transform', 'translate(' + points[i].join(' ') + ')'));
    const changed = points.some(([x,y], i) => x !== original[i][0] || y !== original[i][1]);
    wing.classList.toggle('edited', changed);
    reset.hidden = !changed;
  }
  function move(i, x, y) {
    const clamp = (v, min, max) => Math.min(max, Math.max(min, Math.round(v)));
    points[i] = [i ? clamp(x, 310, 471) : clamp(x, 156, 283), clamp(y, 10, 159)];
    draw();
  }
  handles.forEach((handle, i) => {
    let pointer;
    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || pointer != null) return;
      pointer = event.pointerId;
      handle.setPointerCapture(pointer);
    });
    handle.addEventListener('pointermove', event => {
      if (pointer !== event.pointerId) return;
      const pos = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      move(i, pos.x, pos.y);
    });
    handle.addEventListener('lostpointercapture', () => { pointer = null; });
    handle.addEventListener('keydown', e => {
      const [x, y] = points[i];
      const step = e.shiftKey ? 16 : 4;
      const offsets = {ArrowLeft: [-step,0], ArrowRight: [step,0], ArrowUp: [0,-step], ArrowDown: [0,step]};
      if (offsets[e.key]) {
        e.preventDefault();
        move(i, x + offsets[e.key][0], y + offsets[e.key][1]);
      } else if (['Enter',' '].includes(e.key)) {
        e.preventDefault();
        move(i, x, y < 95 ? 136 : 38);
      }
    });
  });
  reset.addEventListener('click', () => { points = original.slice(); draw(); handles[0].focus(); });
  one('.outline').addEventListener('click', event => {
    event.currentTarget.setAttribute('aria-pressed', wing.classList.toggle('paths'));
  });
})();
