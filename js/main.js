const C = window.CONTENT;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const gold = s => esc(s).replace(/\{(.+?)\}/g, '<span class="gold">$1</span>');
const pad = n => String(n).padStart(2, '0');
const tel = () => 'tel:' + C.phone.replace(/\s/g, '');
const paras = list => list.map(p => `<p>${esc(p)}</p>`).join('');
const eyebrow = t => `<p class="eyebrow">${esc(t)}</p>`;
const button = b => `<a class="btn" href="${b.href}">${esc(b.label)}</a>`;
const img = (i, lazy = true) => `<img src="${i.src}" alt="${esc(i.alt)}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'}>`;
const phoneIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>';
const arrows = '<div class="arrows"><button type="button" class="prev" aria-label="Previous">←</button><button type="button" class="next" aria-label="Next">→</button></div>';
const links = items => items.map(([t, h]) => `<a href="${h}">${esc(t)}</a>`).join('');

const socialIcons = {
  Facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5V7c0-.8.4-1 1.2-1H17V3h-2.6C11.6 3 10 4.6 10 7.2v1.3H7.5V12H10v9h4v-9h2.6l.5-3.5z"/></svg>',
  Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/></svg>',
};

$('#header').innerHTML = `
  ${C.notices.length ? `<div class="topbar" role="region" aria-label="Notifications"><b>Latest news</b><span class="sep" aria-hidden="true">|</span>
    <div class="ticker"><div style="--time:${22 * C.notices.length}s">${C.notices.map(x => `<a href="${x.href}" draggable="false">${esc(x.text)}</a>`).join('<span class="sep" aria-hidden="true">|</span>')}</div></div></div>` : ''}
  <a class="logo" href="#main"><img class="on-light" src="img/logo/Yu-Druk-Tours-Treks-logo.svg" alt="Yu-Druk Tours &amp; Treks"><img class="on-dark" src="img/logo/Yu-Druk-Tours-Treks-logo-dark.svg" alt="Yu-Druk Tours &amp; Treks"></a>
  <button type="button" class="burger" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main"><ul>${C.nav.map((n, i) => n.items
    ? `<li class="drop"><button type="button" aria-expanded="false" aria-controls="sub${i}">${esc(n.label)} <span aria-hidden="true">▾</span></button><div class="sub${n.items.length > 9 ? ' wide' : ''}" id="sub${i}">${links(n.items)}</div></li>`
    : `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join('')}</ul>
    <div class="nav-contact">
      <a class="btn" href="mailto:${C.email}">Email us</a><a class="ring" href="${tel()}">${phoneIcon}Call us</a>
      <p class="social">${C.footer.social.map(([name, href]) => `<a href="${href}" aria-label="${name}" title="${name}">${socialIcons[name]}</a>`).join('')}</p>
    </div></nav>`;
// marks the page you are on in the menu
$$('#nav a[href^="page.html"]').forEach(a => {
  if (a.getAttribute('href').split('?p=')[1] === new URLSearchParams(location.search).get('p')) a.setAttribute('aria-current', 'page');
});

const { hero, why, travel, testimonial: t, journeys, process: pr, approach } = C;

// page.html fills #main itself (inner.js); this is the homepage
const inner = 'inner' in $('#main').dataset;
if (!inner) $('#main').innerHTML = `
<section class="hero" aria-roledescription="carousel" aria-label="Highlights">
  <div class="slides">${hero.slides.map((s, i) => {
    const h = i ? 'h2' : 'h1';
    return `
    <div class="slide${i ? '' : ' on'}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${hero.slides.length}: ${esc(s.label)}">
      <figure>${img(s.image, !!i)}</figure>
      <div class="wrap">
        ${eyebrow(s.eyebrow)}
        <${h} class="title">${s.title.map(l => `<span class="line">${gold(l)}</span>`).join(' ')}</${h}>
        ${s.intro ? `<p class="intro">${esc(s.intro)}</p>` : ''}
        ${button(s.cta)}
      </div>
    </div>`;
  }).join('')}
  </div>
  <div class="wrap controls">
    <div class="tabs">${hero.slides.map((s, i) => `<button type="button"${i ? '' : ' aria-current="true"'}><i></i><span>${esc(s.label)}</span></button>`).join('')}</div>
  </div>
</section>

<section class="why pad" id="why">
  <img class="dragon" src="img/logo/dragon.svg" alt="" loading="lazy">
  <div class="wrap cols">
    <div class="collage reveal">
      <figure class="large">${img(why.large)}</figure>
      <figure class="small">${img(why.small)}</figure>
      <p class="seal-line"><strong>${esc(C.seal.name)}</strong>${esc(C.seal.text)}</p>
    </div>
    <div class="reveal">${eyebrow(why.eyebrow)}<h2>${gold(why.title)}</h2>${paras(why.paragraphs)}${button(why.cta)}</div>
  </div>
</section>

<section class="packs pad" id="journeys">
  <div class="wrap packs-head reveal">
    ${eyebrow('Tour packages')}<h2>${gold('Discover our most {popular tours}')}</h2>
  </div>
  <ul class="deck" aria-label="Tour packages">${journeys.list.map(j => `
    <li class="pack">
      <img src="${j.image}" alt="" loading="lazy" draggable="false" style="object-position:${j.focus}">
      <div class="info">
        <h3>${esc(j.title)}</h3>
        <p>${esc(j.summary)}</p>
        <a class="explore" href="${j.href}" draggable="false">Explore<span class="sr"> ${esc(j.title)}</span><i aria-hidden="true">→</i></a>
      </div>
    </li>`).join('')}
  </ul>
  <div class="deck-nav">
    <button type="button" data-turn="-1" aria-label="Previous tour">←</button>
    <button type="button" data-turn="1" aria-label="Next tour">→</button>
  </div>
</section>

<section class="showroom pad" id="bicycles">
  <div class="wrap reveal">
    <figure>${img(C.showroom.image)}</figure>
    <div>
      <img class="brand" src="${C.showroom.logo}" alt="Yu-Druk Bicycles" loading="lazy">
      <h2>${gold(C.showroom.title)}</h2>
      <p>${esc(C.showroom.text)}</p>
      <ul>${C.showroom.items.map(([name, href]) => `<li><a href="${href}">${esc(name)}<span aria-hidden="true">→</span></a></li>`).join('')}</ul>
      ${button(C.showroom.cta)}
    </div>
  </div>
</section>

<section class="travel pad" id="travel">
  <div class="wrap travel-grid">
    <div class="reveal">${eyebrow(travel.eyebrow)}<h2>${gold(travel.title)}</h2>${paras(travel.paragraphs)}${arrows}</div>
    <div data-slider>
      <ul class="track" tabindex="0" aria-label="Regions">${travel.regions.map((r, i) => `
        <li class="region"><img src="${r.src}" alt="" loading="lazy"><span class="num">${pad(i + 1)}</span><h3>${esc(r.name)}</h3></li>`).join('')}</ul>
      <div class="progress" aria-hidden="true"><span>01</span><i><b></b></i><span>${pad(travel.regions.length)}</span></div>
    </div>
  </div>
</section>

<section class="planner pad" id="planner">
  <div class="wrap">
    ${eyebrow(C.planner.eyebrow)}<h2>${gold(C.planner.title)}</h2>
    <div class="route">${C.planner.groups.map((g, i) => `
      <button type="button" aria-pressed="${!i}"><i>${i + 1}</i>${esc(g.stage)}</button>`).join('')}
    </div>
    <div class="guide">
      <a class="view" href="#">
        <img alt="" loading="lazy">
        <span class="caption"><strong></strong><span class="btn">Read the guide</span></span>
      </a>
      ${C.planner.groups.map((g, i) => `
      <ul class="guides"${i ? ' hidden' : ''}>${g.items.map(x => `
        <li><a href="${x.href}" data-image="${x.image}"><strong>${esc(x.title)}</strong><span>${esc(x.summary)}</span></a></li>`).join('')}
      </ul>`).join('')}
    </div>
  </div>
</section>

<section class="process pad dark" id="process" style="--texture:url(../${pr.texture})">
  <div class="wrap cols">
    <div class="reveal">${eyebrow(pr.eyebrow)}<h2>${gold(pr.title)}</h2>
      <div class="accordion">${pr.steps.map(([h, body], i) => `
        <h3><button type="button" aria-expanded="${!i}" aria-controls="step${i}" id="stepb${i}"><b>${pad(i + 1)}</b>${esc(h)}<i aria-hidden="true"></i></button></h3>
        <div class="panel" id="step${i}" role="region" aria-labelledby="stepb${i}"${i ? ' hidden' : ''}><p>${esc(body)}</p></div>`).join('')}
      </div>
    </div>
    <figure class="square reveal">${img(pr.image)}</figure>
  </div>
</section>

<section class="approach pad dark" style="--photo:url(../${approach.background})">
  <div class="wrap reveal">
    ${eyebrow(approach.eyebrow)}<h2>${gold(approach.title)}</h2><p>${esc(approach.text)}</p>${button(approach.cta)}
  </div>
</section>

<section class="blog pad" id="blog">
  <div class="wrap">
    <h2>${gold(C.blog.title)}</h2>
    <p class="all-posts"><button class="btn" type="button" aria-expanded="false">${esc(C.blog.all.label)}</button></p>
    <ul class="posts"></ul>
  </div>
</section>

<section class="partners pad" id="partners">
  <div class="wrap reveal">
    <h2>${gold(C.partners.title)}</h2>
  </div>
  <div class="strip"><ul>${[0, 1, 2, 3].map(copy => C.partners.logos.map(l => `<li class="${l.wide ? 'wide' : ''}${copy ? ' copy' : ''}"${copy ? ' aria-hidden="true"' : ''}><img src="${l.src}" alt="${copy ? '' : esc(l.alt)}" style="--size:${l.size}"></li>`).join('')).join('')}</ul></div>
</section>`;

$('#footer').innerHTML = `
  <div class="wrap call" id="contact" style="--photo:url(../${C.footer.photo})">
    <h2>${C.footer.banner.map(line => `<span>${gold(line)}</span>`).join('')}</h2>
    <p class="actions"><a class="btn" href="mailto:${C.email}">Email us</a><a class="ring" href="${tel()}">${phoneIcon}${C.phone}</a></p>
  </div>
  <div class="base">
  <div class="wrap foot">
    <div class="about"><p class="logo"><img src="img/logo/Yu-Druk-Tours-Treks-logo-dark.svg" alt="Yu-Druk Tours &amp; Treks"></p>
      <p>${esc(C.footer.tagline)}</p>
      <p><a href="mailto:${C.email}">${C.email}</a><br>${esc(C.address)}</p>
      <p class="social">${C.footer.social.map(([name, href]) => `<a href="${href}" aria-label="${name}" title="${name}">${socialIcons[name]}</a>`).join('')}</p></div>
    ${C.footer.columns.map(([h, items]) => `<nav aria-label="${h}"><h2>${h}</h2>${links(items)}</nav>`).join('')}
  </div>
  <div class="wrap legal"><p>© ${new Date().getFullYear()} ${esc(C.brand)}. All rights reserved.</p>${C.footer.credit.name
    ? `<p>${esc(C.footer.credit.label)} ${C.footer.credit.href ? `<a href="${C.footer.credit.href}">${esc(C.footer.credit.name)}</a>` : esc(C.footer.credit.name)}</p>` : ''}</div>
  </div>`;

// news bar: stops under the mouse (see style.css), and can be dragged or scrolled with the wheel
const ticker = $('.ticker');
if (ticker) {
  const strip = ticker.firstElementChild;
  const move = px => {
    const a = strip.getAnimations()[0];
    if (!a) return; // reduced motion: the bar scrolls natively
    const time = a.effect.getTiming().duration;
    const t = a.currentTime - px * time / strip.offsetWidth;
    a.currentTime = ((t % time) + time) % time + time;
  };
  let x = null, dragged = 0;
  ticker.addEventListener('pointerdown', e => { if (e.button === 0) { x = e.clientX; dragged = 0; } });
  addEventListener('pointermove', e => {
    if (x === null) return;
    dragged += Math.abs(e.clientX - x);
    move(e.clientX - x);
    x = e.clientX;
    ticker.classList.toggle('dragging', dragged > 5);
  });
  const release = () => { x = null; ticker.classList.remove('dragging'); };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  // a drag must not open the link it started on
  ticker.addEventListener('click', e => { if (dragged > 5) e.preventDefault(); dragged = 0; });
  ticker.addEventListener('wheel', e => {
    if (!strip.getAnimations().length) return;
    e.preventDefault();
    move(-(e.deltaX || e.deltaY));
  }, { passive: false });
  ticker.addEventListener('focusout', () => { ticker.scrollLeft = 0; });
}

// header: solid once scrolled
const header = $('#header');
const onScroll = () => {
  header.classList.toggle('solid', scrollY > 40);
  // the news bar scrolls away with the page; only the logo and menu stay
  header.style.top = -Math.min(scrollY, $('.topbar')?.offsetHeight ?? 0) + 'px';
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// menus
const burger = $('.burger');
const setMenu = open => {
  header.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? 'Close' : 'Menu';
  document.body.style.overflow = open ? 'hidden' : '';
  $('#main').inert = $('#footer').inert = open;
};
burger.addEventListener('click', () => setMenu(!header.classList.contains('open')));
const closeDrops = except => $$('.drop > button').forEach(b => b !== except && b.setAttribute('aria-expanded', false));
header.addEventListener('click', e => {
  const b = e.target.closest('.drop > button');
  if (b) { closeDrops(b); b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); }
  if (e.target.closest('a')) { setMenu(false); closeDrops(); }
});
document.addEventListener('click', e => { if (!e.target.closest('.drop')) closeDrops(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrops(); setMenu(false); } });
matchMedia('(min-width:1281px)').addEventListener('change', () => setMenu(false));

// sliders
$$('[data-slider]').forEach(root => {
  const track = $('.track', root);
  const section = root.closest('section');
  const prev = $('.prev', section), next = $('.next', section);
  const step = () => track.firstElementChild.offsetWidth + 20;
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  const update = () => {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
    const bar = $('.progress b', root);
    if (bar) bar.style.width = 100 * (track.scrollLeft + track.clientWidth) / track.scrollWidth + '%';
  };
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
});

// banner slider
(() => {
  const root = $('.hero'); if (!root) return;
  const slides = $$('.slide', root), tabs = $$('.tabs button', root);
  root.style.setProperty('--time', hero.seconds + 's');
  $$('.slide figure img', root).forEach((el, i) => { el.style.objectPosition = hero.slides[i].image.focus || ''; });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches; // no auto-advance then
  let at = 0, timer, held = false;
  const run = () => {
    clearTimeout(timer);
    root.classList.remove('playing');
    if (still || held) return;
    void root.offsetWidth; // restarts the progress line
    root.classList.add('playing');
    timer = setTimeout(() => go(at + 1), hero.seconds * 1000);
  };
  const go = n => {
    at = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('on', i === at));
    tabs.forEach((b, i) => b.toggleAttribute('aria-current', i === at));
    run();
  };
  tabs.forEach((b, i) => b.addEventListener('click', () => go(i)));
  // hold still while someone is reading a slide or using the keyboard inside it
  const hold = v => { held = v; run(); };
  $$('.slide .wrap', root).forEach(el => {
    el.addEventListener('mouseenter', () => hold(true));
    el.addEventListener('mouseleave', () => hold(false));
  });
  root.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) hold(true); });
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) hold(false); });
  // swipe on touch screens
  let x = null;
  root.addEventListener('touchstart', e => { x = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', e => {
    const d = e.changedTouches[0].clientX - x;
    if (Math.abs(d) > 50) go(at + (d < 0 ? 1 : -1));
  }, { passive: true });
  run();
})();

// accordion: one panel open at a time
const steps = $$('.accordion button');
steps.forEach(btn => btn.addEventListener('click', () => {
  const wasOpen = btn.getAttribute('aria-expanded') === 'true';
  steps.forEach(b => {
    const open = b === btn && !wasOpen;
    b.setAttribute('aria-expanded', open);
    $('#' + b.getAttribute('aria-controls')).hidden = !open;
  });
}));

// gentle fade-up
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries => entries.forEach(x => {
    if (x.isIntersecting) { x.target.classList.remove('wait'); io.unobserve(x.target); }
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => { el.classList.add('wait'); io.observe(el); });
}

// tour packages: the chosen card sits in the middle, the others step back on each side
(() => {
  const root = $('.packs'); if (!root) return;
  const deck = $('.deck', root), cards = $$('.pack', deck), n = cards.length;
  let at = 2, from = null, swiped = false;
  const show = i => {
    at = (i + n) % n;
    cards.forEach((card, k) => {
      let d = (k - at + n) % n;
      if (d > n / 2) d -= n;
      card.style.setProperty('--side', Math.sign(d));
      card.dataset.pos = Math.min(Math.abs(d), 3);
    });
  };
  $$('[data-turn]', root).forEach(b => b.addEventListener('click', () => show(at + Number(b.dataset.turn))));
  // a click on a side card brings it to the middle before its link can be followed
  deck.addEventListener('click', e => {
    const i = cards.indexOf(e.target.closest('.pack'));
    if (swiped || (i >= 0 && i !== at)) e.preventDefault();
    if (!swiped && i >= 0) show(i);
    swiped = false;
  });
  deck.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) show(cards.indexOf(e.target.closest('.pack'))); });
  deck.addEventListener('pointerdown', e => { from = e.clientX; swiped = false; });
  addEventListener('pointerup', e => {
    if (from !== null && Math.abs(e.clientX - from) > 40) { swiped = true; show(at + (e.clientX < from ? 1 : -1)); }
    from = null;
  });
  show(at);
})();

// blog: show the saved posts at once, then replace them with whatever is on the website now
(() => {
  const list = $('.posts'); if (!list) return;
  const day = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  let current = [], all = false;
  const show = posts => {
    current = posts;
    const newest = [...posts, ...C.blog.extra].sort((a, b) => b.date.localeCompare(a.date)).slice(0, all ? undefined : C.blog.count);
    list.innerHTML = newest.map(p => `
      <li class="post">
        ${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : ''}
        <time datetime="${esc(p.date)}">${day(p.date)}</time>
        <h3><a href="${esc(p.href)}">${esc(p.title)}</a></h3>
        <p>${esc(short(p.summary))}</p>
        <span class="btn" aria-hidden="true">Read more</span>
      </li>`).join('');
  };
  // the website sends titles and excerpts as HTML, so keep only their text
  const text = html => new DOMParser().parseFromString(html, 'text/html').body.textContent.trim();
  const short = s => { const words = s.replace(/…$/, '').split(/\s+/); return words.length > 12 ? words.slice(0, 12).join(' ') + '…' : s; };
  const more = $('.all-posts .btn');
  more.addEventListener('click', () => {
    all = !all;
    more.setAttribute('aria-expanded', all);
    more.textContent = all ? 'Show fewer' : C.blog.all.label;
    show(current);
  });
  show(C.blog.posts);
  fetch(C.blog.feed)
    .then(r => r.ok ? r.json() : Promise.reject(new Error('Blog feed ' + r.status)))
    .then(all => {
      const posts = all.filter(p => !(p._embedded?.['wp:term']?.[0] || []).some(t => t.name === C.blog.skip)).map(p => {
        const media = p._embedded?.['wp:featuredmedia']?.[0];
        return {
          title: text(p.title.rendered), date: p.date.slice(0, 10), summary: text(p.excerpt.rendered), href: PAGE === SITE ? p.link : PAGE + p.link.replace(SITE, ''),
          image: media?.media_details?.sizes?.medium_large?.source_url || media?.source_url,
        };
      });
      if (posts.length) show(posts);
    })
    .catch(e => console.warn('Showing the saved blog posts:', e.message));
})();

// trip planner: pick a stage of the journey; the large photo follows the guide you point at
(() => {
  const root = $('.planner'); if (!root) return;
  const stops = $$('.route button', root), lists = $$('.guides', root), view = $('.view', root);
  const pick = a => {
    $$('.guides a', root).forEach(x => x.classList.toggle('on', x === a));
    view.href = a.href;
    $('img', view).src = a.dataset.image;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) $('img', view).animate([{ opacity: .35 }, { opacity: 1 }], 450);
    $('strong', view).textContent = $('strong', a).textContent;
  };
  stops.forEach((b, i) => b.addEventListener('click', () => {
    stops.forEach((x, k) => x.setAttribute('aria-pressed', k === i));
    lists.forEach((l, k) => { l.hidden = k !== i; });
    pick($('a', lists[i]));
  }));
  $$('.guides a', root).forEach(a => ['mouseenter', 'focus'].forEach(type => a.addEventListener(type, () => pick(a))));
  pick($('a', lists[0]));
})();

// where we travel: drag or wheel through the valleys with a mouse; the card under it leans towards the pointer
$$('.travel .track').forEach(track => {
  const step = () => track.firstElementChild.offsetWidth + 20;
  let from = null, startLeft = 0, settle;
  track.addEventListener('dragstart', e => e.preventDefault());
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return; // touch screens already swipe
    clearTimeout(settle);
    from = e.clientX;
    startLeft = track.scrollLeft;
    track.classList.add('dragging');
  });
  addEventListener('pointermove', e => { if (from !== null) track.scrollLeft = startLeft - (e.clientX - from); });
  const release = () => {
    if (from === null) return;
    from = null;
    // glide to the nearest card before snapping is switched back on
    track.scrollTo({ left: Math.round(track.scrollLeft / step()) * step(), behavior: 'smooth' });
    settle = setTimeout(() => track.classList.remove('dragging'), 450);
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);

  // the wheel moves one card at a time, and scrolls the page again at either end
  let wait = 0;
  track.addEventListener('wheel', e => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const room = d > 0 ? track.scrollWidth - track.clientWidth - track.scrollLeft : track.scrollLeft;
    if (!d || e.ctrlKey || room < 4) return;
    e.preventDefault();
    if (Date.now() < wait) return;
    wait = Date.now() + 350;
    track.scrollBy({ left: Math.sign(d) * step(), behavior: 'smooth' });
  }, { passive: false });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('.region', track).forEach(card => {
    card.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || from !== null) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty('--x', ((e.clientX - box.left) / box.width - .5).toFixed(3));
      card.style.setProperty('--y', ((e.clientY - box.top) / box.height - .5).toFixed(3));
    });
    card.addEventListener('pointerleave', () => { card.style.removeProperty('--x'); card.style.removeProperty('--y'); });
  });
});
