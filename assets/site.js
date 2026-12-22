// A régie não tem conteúdo próprio: lê os projetos da lista (<details class="proj">) que está mais abaixo na página.
(() => {
  const $ = (id) => document.getElementById(id), root = document.documentElement;
  const regie = $('regie'), scr = $('scr'), oc = $('oc'), txt = $('txt'), cams = $('cams'), bus = $('bus'), mon = $('mon');
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const en = () => root.classList.contains('en');
  const say = (pt, eng) => (en() ? eng : pt);
  const projects = [...document.querySelectorAll('.proj')];
  const home = { shots: [scr.firstElementChild], text: [...txt.childNodes], c: '#2340c8', t: '#fff' };
  let cur = 0, timer = [];

  const copy = (el) => {
    const c = el.cloneNode(true);
    c.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
    return c;
  };

  // Mesa de botões
  const key = (label, thumb, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'k';
    const pic = document.createElement('i'); pic.style.background = `${thumb} center/cover`;
    if (!thumb.startsWith('url(')) pic.style.background = thumb;
    b.append(pic, Object.assign(document.createElement('span'), { innerHTML: label }));
    b.setAttribute('aria-pressed', i === 0);
    b.onclick = () => cut(i);
    const warm = () => i && projects[i - 1].querySelectorAll('.shot img').forEach((im) => { new Image().src = im.src; });
    b.onpointerenter = warm; b.onfocus = warm;
    return b;
  };
  const two = (pt, eng) => `<span data-l="pt">${pt}</span><span data-l="en">${eng}</span>`;
  bus.append(key(two('Início', 'Home'), 'url(assets/img/retrato-t.webp)', 0), ...projects.map((p, i) => {
    const h = p.querySelector('h3');
    return key(h.dataset.short ? two(h.dataset.short, h.dataset.shortEn) : h.textContent, p.dataset.thumb, i + 1);
  }));
  const keys = [...bus.children];

  function shot(list, n) {
    const s = copy(list[n]); s.classList.add('in'); scr.replaceChildren(s);
    [...cams.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n));
  }

  function put(i) {
    const p = projects[i - 1], css = p && p.style;
    regie.style.setProperty('--c', p ? css.getPropertyValue('--c') : home.c);
    regie.style.setProperty('--t', p ? css.getPropertyValue('--t') : home.t);
    const list = p ? [...p.querySelectorAll('.shot')] : home.shots;
    cams.hidden = list.length < 2;
    cams.replaceChildren(...(list.length < 2 ? [] : list.map((_, n) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = `Cam ${n + 1}`; b.onclick = () => shot(list, n);
      return b;
    })));
    shot(list, 0);
    txt.classList.remove('in'); oc.classList.remove('in'); oc.hidden = !p;
    if (p) {
      const h = document.createElement('h2'), b = document.createElement('b'), k = document.createElement('span');
      h.textContent = b.textContent = p.querySelector('h3').textContent;
      k.append(...[...p.querySelector('.kind').childNodes].map((x) => x.cloneNode(true)));
      oc.replaceChildren(b, k);
      const lead = document.createElement('p'); lead.innerHTML = p.querySelector('.lead').innerHTML;
      const links = document.createElement('p'); links.className = 'links';
      const story = p.querySelector('.story > div:not(.tech)'), ext = p.querySelector('.links .btn');
      if (story) links.innerHTML = `<a class="btn" href="#${p.id}">${two('Ver como foi feito', 'See how it was made')}</a>`;
      if (ext) { const a = ext.cloneNode(true); if (story) a.className = 'lk'; links.append(a); }
      const note = p.querySelector('.note');
      txt.replaceChildren(h, lead, p.querySelector('.facts').cloneNode(true), ...(note ? [note.cloneNode(true)] : []), links);
    } else txt.replaceChildren(...home.text);
    void txt.offsetWidth; txt.classList.add('in'); oc.classList.add('in');
  }

  function wipe(color, mid) {
    timer.forEach(clearTimeout); mon.classList.remove('go');
    $('wipe').style.setProperty('--w', color); void mon.offsetWidth; mon.classList.add('go');
    timer = [setTimeout(mid, 350), setTimeout(() => mon.classList.remove('go'), 740)];
  }

  function cut(i) {
    if (i === cur) return;
    cur = i;
    root.classList.remove('boot');
    keys.forEach((k, j) => k.setAttribute('aria-pressed', j === i));
    const k = keys[i], desk = $('desk');
    desk.scrollTo({ left: k.offsetLeft - desk.clientWidth / 2 + k.offsetWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' });
    if (calm.matches) return put(i);
    wipe(i ? projects[i - 1].style.getPropertyValue('--c') : home.c, () => put(i));
  }
  const step = (d) => cut((cur + d + keys.length) % keys.length);

  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || regie.getBoundingClientRect().bottom < innerHeight / 2) return;
    if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); else return;
    e.preventDefault();
    if (bus.contains(document.activeElement)) keys[cur].focus({ preventScroll: true });
  });
  let x0 = null, y0 = 0;
  mon.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  mon.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  // Abertura: barras de cor, depois o corte para o início
  if (root.classList.contains('boot')) timer = [setTimeout(() => { if (cur === 0) wipe(home.c, () => root.classList.remove('boot')); }, 650)];

  // Um link para #projeto abre-o
  const reveal = () => {
    let p; try { p = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
    if (p && p.matches('.proj')) { p.open = true; requestAnimationFrame(() => p.scrollIntoView()); }
  };
  addEventListener('hashchange', reveal); reveal();
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) reveal(); });

  // Língua
  const label = () => {
    bus.setAttribute('aria-label', say('Projetos', 'Projects')); cams.setAttribute('aria-label', say('Imagens do projeto', 'Project images'));
    document.title = say('Telmo Maciel, software que vai para o ar', 'Telmo Maciel, software that goes live');
  };
  cams.setAttribute('role', 'group');
  $('lang').onclick = () => {
    const on = root.classList.toggle('en'); root.lang = on ? 'en' : 'pt-PT';
    try { localStorage.setItem('lang', on ? 'en' : 'pt'); } catch { /* sem armazenamento */ }
    label();
  };
  label();

  $('copy').onclick = async (e) => {
    const b = e.currentTarget, [a, c] = b.children;
    try { await navigator.clipboard.writeText(b.dataset.mail); } catch { location.href = `mailto:${b.dataset.mail}`; return; }
    a.hidden = true; c.hidden = false; setTimeout(() => { a.hidden = false; c.hidden = true; }, 2000);
  };
})();
