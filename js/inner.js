// inner pages: page.html?p=<path> picks a layout for the path and fills it from content.js and pages.js
(() => {
  const P = window.PAGES;
  let path = new URLSearchParams(location.search).get('p') || '';
  path = path.replace(/^\/+/, '').replace(/\/?$/, '/');
  const page = P[path];
  const parts = path.split('/').filter(Boolean);
  const guides = C.planner.groups.flatMap(g => g.items);
  const to = p => PAGE + p;
  const slugOf = href => href.replace(PAGE, '');
  const clip = (s, n) => s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '…' : s;
  const day = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const prose = p => !p[2] && p[1].length > 60;
  const teaser = p => clip((p.blocks.find(prose) || ['', ''])[1], 120);

  // consecutive list items share one <ul>
  const html = blocks => blocks.map(([tag, text, strong], i) => {
    if (tag === 'li') return (blocks[i - 1]?.[0] === 'li' ? '' : '<ul>') + `<li>${esc(text)}</li>` + (blocks[i + 1]?.[0] === 'li' ? '' : '</ul>');
    if (tag === 'h' || (strong && text.length < 90)) return `<h3>${esc(text)}</h3>`;
    return `<p>${esc(text)}</p>`;
  }).join('');
  const gallery = images => images.length ? `<ul class="gallery">${images.map(src => `<li><img src="${esc(src)}" alt="" loading="lazy"></li>`).join('')}</ul>` : '';

  const banner = (title, photo, crumbs, lead) => `
    <section class="banner" style="--photo:url(&quot;${esc(new URL(photo, location.href).href)}&quot;)">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${crumbs.map(([t, h]) => `<span aria-hidden="true">/</span><a href="${h}">${esc(t)}</a>`).join('')}</nav>
        <h1>${esc(title)}</h1>${lead ? `<p>${esc(lead)}</p>` : ''}
      </div>
    </section>`;
  const cards = list => `<ul class="cards">${list.map(x => `
      <li class="card">
        <img src="${esc(x.image)}" alt="" loading="lazy">
        ${x.tag ? `<span class="tag">${esc(x.tag)}</span>` : ''}
        <h3><a href="${x.href}">${esc(x.title)}</a></h3>
        ${x.text ? `<p>${esc(x.text)}</p>` : ''}
        <span class="more" aria-hidden="true">${x.more || 'Read more'} →</span>
      </li>`).join('')}</ul>`;
  const section = (body, cls = '') => `<section class="pad ${cls}"><div class="wrap">${body}</div></section>`;
  const enquire = (subject, heading, text) => `
    <div class="enquire">
      <h2>${esc(heading)}</h2><p>${esc(text)}</p>
      <a class="btn" href="mailto:${C.email}?subject=${encodeURIComponent(subject)}">Email us</a>
      <a class="call-line" href="${tel()}">${phoneIcon}${C.phone}</a>
    </div>`;

  // ---------- shared photo layouts
  // a name means a photo in img/, anything with a slash is used as it is
  const src = n => n.includes('/') ? n : `img/${n}.jpg`;
  const photo = (n, alt = '') => `<img src="${esc(src(n))}" alt="${esc(alt)}" loading="lazy">`;
  const full = n => new URL(src(n), location.href).href.replace(/&/g, '&amp;');
  const intro = (title, lead, photos, extra = '') => section(`<div class="about-intro">
      <div><h2>${gold(title)}</h2>${lead ? `<p>${esc(lead)}</p>` : ''}${extra}</div>
      <div class="trio">${photos.slice(0, 3).map(n => photo(n)).join('')}</div>
    </div>`);
  const figure = (number, label) => `<p class="years"><b>${esc(String(number))}</b><span>${esc(label)}</span></p>`;
  const rows = list => `<ol class="story">${list.map(r => `
      <li><figure>${photo(r.photo)}</figure>
        <div>${r.tag ? `<p class="row-tag">${esc(r.tag)}</p>` : ''}<h3>${esc(r.title)}</h3>${r.text ? `<p>${esc(r.text)}</p>` : ''}
        ${r.href ? `<p><a class="btn" href="${r.href}">${esc(r.more)}<span class="sr"> ${esc(r.title)}</span></a></p>` : ''}</div></li>`).join('')}
    </ol>`;
  const statement = x => `<section class="statement" style="--photo:url(&quot;${full(x.photo)}&quot;)">
      <div class="wrap"><h2>${esc(x.title)}</h2>${x.text ? `<p>${esc(x.text)}</p>` : ''}${x.href ? `<p><a class="btn" href="${x.href}">${esc(x.more)}</a></p>` : ''}</div>
    </section>`;
  const doors = list => `<ul class="doors">${list.map(d => `<li><a href="${d.href}">${photo(d.photo)}<span>${esc(d.title)}<i aria-hidden="true">→</i></span></a></li>`).join('')}</ul>`;
  const country = ['paro', 'courtyard', 'phobjikha', 'slide-motorbike', 'thimphu', 'j-224', 'monks', 'trongsa', 'j-220'];
  const mosaic = (title, names = country) => section(`<h2>${gold(title)}</h2><ul class="mosaic">${names.map(n => `<li>${photo(n)}</li>`).join('')}</ul>`, 'tint');
  const talk = { photo: 'j-506', title: 'Every journey is private.', text: 'Your own guide, your own vehicle and your own timing. Tell us what you would like to see.', href: to('contact-us/'), more: 'Start planning' };

  // ---------- tours
  const kinds = C.journeys.list.map(j => ({ ...j, slug: slugOf(j.href), label: j.title }));
  // photos for each kind of tour: for headers, and for tours that have no picture of their own
  const pool = {
    'cultural-tours': ['punakha', 'j-216', 'j-189', 'trongsa', 'j-120', 'monks'],
    'festival-tours': ['slide-festival', 'j-189', 'j-216', 'monk', 'courtyard'],
    'motorbike-tour': ['slide-motorbike', 'trongsa', 'j-220', 'haa'],
    'bicycle-tours': ['bicycle', 'slide-bicycles', 'j-220', 'punakha'],
    'trekking-tours': ['slide-trekking', 'j-224', 'j-195', 'j-506', 'haa', 'phobjikha', 'mountains'],
    honeymoon: ['phobjikha', 'j-492', 'trongsa', 'j-506'],
  };
  const spares = kind => pool[kind.slug.split('/')[1]] || country;
  const toursIn = kind => Object.keys(P).filter(k => k.startsWith(kind.slug) && k !== kind.slug && P[k].blocks.length).map(k => {
    const p = P[k], days = p.title.match(/(\d+)[\s-]*days?/i);
    return { href: to(k), title: p.title, image: p.images[0], tag: days ? days[1] + ' days' : '', days: days ? +days[1] : 99, text: teaser(p), more: 'See the itinerary' };
  }).sort((a, b) => a.days - b.days).map((x, i) => {
    return { ...x, image: x.image || `img/${spares(kind)[i % spares(kind).length]}.jpg` };
  });

  function tour(kind) {
    const before = [], days = [];
    page.blocks.forEach(b => {
      const m = b[1].match(/^day\s*0*(\d+(\s*[-–&]\s*0*\d+)?)\s*(of [^:]{0,30})?[:\-–.]*\s*(.*)$/i);
      if (m && b[1].length < 140) days.push({ n: m[1], name: m[4] || 'Day ' + m[1], body: [] });
      else (days.length ? days[days.length - 1].body : before).push(b);
    });
    const count = page.title.match(/(\d+)[\s-]*days?/i)?.[1] || days.length;
    const others = toursIn(kind).filter(x => x.href !== to(path)).slice(0, 3);
    const shots = [...page.images, ...spares(kind).map(n => `img/${n}.jpg`)];
    return banner(page.title, kind.image, [['Tour packages', to('tour-packages/')], [kind.label, to(kind.slug)]]) +
      section(`
      <div class="strip-photos">${shots.slice(0, 3).map(n => photo(n)).join('')}</div>
      <dl class="facts">
        ${count ? `<div><dt>Length</dt><dd>${count} days</dd></div>` : ''}
        <div><dt>Style</dt><dd>${esc(kind.label)}</dd></div>
        <div><dt>Arranged</dt><dd>Privately, for you</dd></div>
      </dl>
      <div class="split">
        <article class="text">
          ${before.length ? html(before) : ''}
          ${days.length ? `<div class="days-head"><h2>Day by day</h2><button type="button" class="open-all">Open all days</button></div>
          <div class="days">${days.map((d, i) => `
            <details${i ? '' : ' open'}><summary><b>Day ${esc(d.n)}</b><span>${esc(d.name)}</span></summary><div>${html(d.body)}</div></details>`).join('')}
          </div>` : ''}
          ${gallery(page.images.slice(3))}
        </article>
        <aside>${enquire('Enquiry: ' + page.title, 'Like this trip?', 'Send us your dates and we will adjust it to suit you.')}
          ${others.length ? `<nav class="side-list" aria-label="More ${esc(kind.label)}"><h2>More ${esc(kind.label)}</h2>${others.map(x => `<a href="${x.href}"><span>${esc(x.title)}</span></a>`).join('')}</nav>` : ''}
        </aside>
      </div>`) + statement(talk);
  }

  function category(kind) {
    const tours = toursIn(kind);
    return banner(kind.label, kind.image, [['Tour packages', to('tour-packages/')]], kind.summary) +
      intro(`${kind.label.replace(/\s+\S+$/, '')} {${kind.label.split(' ').pop()}}`, kind.summary, spares(kind),
        tours.length ? figure(tours.length, tours.length > 1 ? 'itineraries to start from, each one adjustable' : 'itinerary to start from, adjustable') : '<p>We plan these to order.</p>') +
      (tours.length ? section(`<h2>Choose your <span class="gold">route</span></h2>${cards(tours)}`, 'tint') : '') +
      statement(talk) + mosaic('Along the {way}');
  }

  const allTours = () => banner('Tour packages', C.footer.photo, [], 'Every journey is private and can be changed to suit you.') +
    intro('Six ways to see {Bhutan}', 'Pick the style that sounds like you. We then shape the route, pace and season around it.', ['slide-festival', 'slide-trekking', 'j-216']) +
    section(rows(kinds.map(k => {
      const n = toursIn(k).length;
      return { photo: k.image, tag: n ? n + (n > 1 ? ' itineraries' : ' itinerary') : 'Made to order', title: k.label, text: k.summary, href: to(k.slug), more: 'Explore' };
    })), 'tint') + statement(talk) + mosaic('Along the {way}');

  // ---------- travel guides
  const guideBanner = 'img/j-220.jpg';
  function guide() {
    const item = guides.find(g => slugOf(g.href) === path);
    const blocks = page.blocks.filter((b, i) => !(i === 0 && b[1].toLowerCase() === page.title.toLowerCase()));
    const isHeading = ([tag, t, strong]) => tag === 'h' || (tag === 'p' && t.length < 80 && (strong || !/[.!?,;]$/.test(t)) && !/^[\d•–-]/.test(t));
    const heads = [];
    const body = blocks.map(b => {
      if (!isHeading(b)) return b;
      heads.push(b[1]);
      return ['h2', b[1], heads.length - 1];
    });
    let out = '', run = [];
    body.forEach(b => {
      if (b[0] !== 'h2') return run.push(b);
      out += html(run) + `<h2 id="s${b[2]}">${esc(b[1].replace(/:$/, ''))}</h2>`;
      run = [];
    });
    out += html(run);
    const next = guides.filter(g => slugOf(g.href) !== path);
    const at = guides.findIndex(g => slugOf(g.href) === path);
    const around = ['j-220', 'courtyard', 'monks', 'paro', 'trongsa', 'thimphu'];
    const shots = [...new Set([item?.image, ...page.images, around[Math.max(at, 0) % 6], around[(Math.max(at, 0) + 2) % 6], around[(Math.max(at, 0) + 4) % 6]].filter(Boolean))];
    return banner(page.title, item?.image || guideBanner, [['Travel info', to('travel-info/')]], item?.summary) +
      section(`<div class="strip-photos">${shots.slice(0, 3).map(n => photo(n)).join('')}</div>
      <div class="split guide-split">
        <aside>${heads.length > 1 ? `<nav class="side-list toc" aria-label="On this page"><h2>On this page</h2>${heads.map((h, i) => `<a href="#s${i}">${esc(h.replace(/:$/, ''))}</a>`).join('')}</nav>` : ''}
          ${enquire('Question: ' + page.title, 'Still unsure?', 'Ask us. We answer travellers’ questions every week.')}</aside>
        <article class="text">${out}${gallery(page.images.slice(3))}</article>
      </div>`) + statement(talk) +
      section(`<h2>Read <span class="gold">next</span></h2>${doors([0, 1, 2].map(i => next[(Math.max(at, 0) + i) % next.length]).map(g => ({ href: g.href, title: g.title, photo: g.image })))}`, 'tint');
  }
  const allGuides = () => banner('Travel info', guideBanner, [], 'What to know before you book, before you fly and while you are there.') +
    intro('Know before you {go}', 'Sixteen short guides from our team, in the order you are likely to need them.'.replace('Sixteen', String(guides.length)), ['monks', 'j-220', 'courtyard'],
      figure(guides.length, 'guides to read before and during your trip')) +
    C.planner.groups.map((g, i) => section(`<h2>${esc(g.stage)}</h2>${doors(g.items.map(x => ({ href: x.href, title: x.title, photo: x.image })))}`, i % 2 ? '' : 'tint')).join('') +
    statement(talk);

  // ---------- company pages
  function about() {
    const a = C.about;
    return banner('About Yu-Druk', 'img/hero.jpg', [], C.seal.text) +
      intro(a.title, a.lead, a.photos, figure(new Date().getFullYear() - 1985, 'years of arranging journeys in Bhutan')) +
      section(`<h2>Our <span class="gold">story</span></h2>${rows(a.story.map(x => ({ photo: x.photo, tag: x.year, title: x.title, text: x.text })))}`, 'tint') +
      statement(a.statement) +
      section(`<h2>What we <span class="gold">arrange</span></h2>${doors(a.doors.map(d => ({ href: to(d.path), title: d.title, photo: d.photo })))}`) +
      mosaic('The country we {love}', a.gallery) +
      section(`<p class="official">Licensed and registered by the <a href="https://bhutan.travel/">Department of Tourism</a>, Royal Government of Bhutan. Registered member of the <a href="https://www.abto.org.bt">Association of Bhutanese Tour Operators</a>.</p>`);
  }
  const bhutan = () => banner('Bhutan', 'img/mountains.jpg', [], C.travel.paragraphs[0]) +
    intro('A kingdom of {valleys}', C.travel.paragraphs.join(' '), ['j-506', 'monk', 'phobjikha'], figure(C.travel.regions.length, 'valleys we travel to')) +
    section(`<h2>Where we <span class="gold">travel</span></h2>
      <ul class="regions">${C.travel.regions.map(r => `<li class="region"><img src="${r.src}" alt="" loading="lazy"><h3>${esc(r.name)}</h3></li>`).join('')}</ul>`, 'tint') +
    statement({ photo: 'slide-festival', title: 'Plan around a festival.', text: 'Masked dances fill the dzong courtyards at set times of the year. We can build your dates around one.', href: to('tour-packages/festival-tours/'), more: 'See festival tours' }) +
    section(`<h2>Plan your <span class="gold">visit</span></h2>${doors([guides[1], guides[2], guides.find(g => g.href.includes('cultural-etiquette'))].map(g => ({ href: g.href, title: g.title, photo: g.image })))}`) +
    mosaic('The country we {love}');

  function contact() {
    return banner('Contact us', 'img/j-506.jpg', [], 'Tell us when you would like to travel and we will plan the days around you.') +
      intro('Let’s plan your {journey}', 'Write, call or use the form below. You reach the people who plan the trips.', ['courtyard', 'monks', 'j-220'],
        `<p class="years"><a class="btn" href="mailto:${C.email}">Email us</a><a href="${tel()}">${C.phone}</a></p>`) +
      section(`<div class="split">
        <form class="enquiry">
          <h2>Send an <span class="gold">enquiry</span></h2>
          <label>Your name<input name="name" autocomplete="name" required></label>
          <label>Country<input name="country" autocomplete="country-name"></label>
          <label>When would you like to travel?<input name="dates" placeholder="For example, late March"></label>
          <label>Number of travellers<input name="people" type="number" min="1" value="2"></label>
          <label class="full">Trip style<select name="style"><option>Not sure yet</option>${kinds.map(k => `<option>${esc(k.label)}</option>`).join('')}</select></label>
          <label class="full">Your message<textarea name="message" rows="5"></textarea></label>
          <div class="full"><button class="btn" type="submit">Open in my email</button>
          <p class="hint">This opens your email program with the message filled in. Nothing is sent until you press send there.</p></div>
        </form>
        <aside><ul class="contact-list">
          <li><h3>Email</h3><a href="mailto:${C.email}">${C.email}</a></li>
          <li><h3>Phone</h3><a href="${tel()}">${C.phone}</a></li>
          <li><h3>Address</h3><p>${esc(C.address)}</p></li>
          <li><h3>Follow</h3><p>${C.footer.social.map(([n, h]) => `<a href="${h}">${n}</a>`).join(' · ')}</p></li>
        </ul></aside>
      </div>`, 'tint') + mosaic('See you in {Bhutan}');
  }

  // ---------- bicycles
  const shop = 'yu-druk-bicycle-showroom/';
  function showroom() {
    const depts = [['Bicycles', 'bicycle/', 'slide-bicycles'], ['Accessories', 'accessories/', 'bicycle'], ['E-bikes', 'e-bikes/', 'j-220']];
    const about = P[shop + 'bicycle/'].blocks.filter(prose).map(b => b[1]).join(' ');
    return banner('Yu-Druk Bicycles', C.showroom.image.src, [], C.showroom.text) +
      intro('Bhutan’s own {bicycle shop}', about, ['slide-bicycles', 'bicycle', 'punakha'], figure(2002, 'the year we opened the shop')) +
      section(rows(depts.map(([t, path, spare]) => ({ photo: P[shop + path].images[0] || spare, tag: 'Showroom', title: t, href: to(shop + path), more: 'Have a look' }))), 'tint') +
      statement({ photo: 'slide-bicycles', title: 'See the valleys from the saddle.', href: to('tour-packages/bicycle-tours/'), more: 'See bicycle tours' });
  }
  function department() {
    const long = page.blocks.filter(prose), names = page.blocks.filter(b => !prose(b));
    const shots = [...page.images, 'slide-bicycles', 'bicycle', 'punakha'];
    return banner(page.title, C.showroom.image.src, [['Bicycle showroom', to(shop)]]) +
      section(`<div class="strip-photos">${shots.slice(0, 3).map(n => photo(n)).join('')}</div>
      ${long.length ? `<div class="text narrow">${html(long)}</div>` : ''}
      ${names.length ? `<ul class="chips">${names.map(b => `<li>${esc(b[1])}</li>`).join('')}</ul>` : ''}
      ${gallery(page.images.slice(3))}
      ${enquire('Bicycle showroom: ' + page.title, 'Interested in something?', 'Ask us about stock and prices.')}`) +
      statement({ photo: 'slide-bicycles', title: 'See the valleys from the saddle.', href: to('tour-packages/bicycle-tours/'), more: 'See bicycle tours' });
  }

  function soon() {
    const x = C.comingSoon[path];
    return `<section class="soon" style="--photo:url(&quot;${full(x.photo)}&quot;)">
      <div class="soon-card">
        <img src="${x.logo}" alt="${esc(x.title)}">
        <h1>Coming <span class="gold">soon</span></h1>
        <p>We are getting the ${esc(x.title)} page ready. Email or call us in the meantime.</p>
        <p class="actions"><a class="btn" href="mailto:${C.email}?subject=${encodeURIComponent(x.title)}">Email us</a><a class="ring" href="${tel()}">${phoneIcon}${C.phone}</a></p>
        <a class="home" href="index.html">← Back to the homepage</a>
      </div>
    </section>`;
  }

  // ---------- blog
  const posts = () => Object.keys(P).filter(k => P[k].date).sort((a, b) => P[b].date.localeCompare(P[a].date));
  const postCard = k => ({ href: to(k), title: P[k].title, image: P[k].images[0] || 'img/paro.jpg', tag: day(P[k].date), text: teaser(P[k]) });
  const blog = () => {
    const extra = C.blog.extra.map(p => ({ href: p.href, title: p.title, image: p.image, tag: day(p.date), text: p.summary }));
    const [first, ...rest] = [...posts().map(postCard), ...extra];
    return banner('Blog', 'img/j-189.jpg', [], 'News and notes from Yu-Druk.') +
      section(rows([{ photo: first.image, tag: first.tag, title: first.title, text: first.text, href: first.href, more: 'Read more' }])) +
      (rest.length ? section(`<h2>More <span class="gold">stories</span></h2>${cards(rest)}`, 'tint') : '') +
      statement(talk) + mosaic('The country we {love}');
  };
  const post = () => banner(page.title, page.images[0] || 'img/j-189.jpg', [['Blog', to('category/latest-news/')]], day(page.date)) +
    section(`<div class="strip-photos">${[...page.images.slice(1), 'j-216', 'monks', 'paro'].slice(0, 3).map(n => photo(n)).join('')}</div>
      <article class="text narrow">${html(page.blocks)}${gallery(page.images.slice(4))}</article>`) + statement(talk);

  // ---------- which page is this?
  const kind = parts[0] === 'tour-packages' && kinds.find(k => k.slug === `tour-packages/${parts[1]}/`);
  let view, title = page?.title;
  if (C.comingSoon[path]) [view, title] = [soon, C.comingSoon[path].title + ' – coming soon'];
  else if (path === 'about-us/') view = about;
  else if (path === 'contact-us/') view = contact;
  else if (path === 'bhutan/') [view, title] = [bhutan, 'Bhutan'];
  else if (path === 'tour-packages/') [view, title] = [allTours, 'Tour packages'];
  else if (kind && parts.length === 2) [view, title] = [() => category(kind), kind.label];
  else if (kind && page) view = () => tour(kind);
  else if (path === 'travel-info/') [view, title] = [allGuides, 'Travel info'];
  else if (parts[0] === 'travel-info' && page) view = guide;
  else if (path === shop) [view, title] = [showroom, 'Yu-Druk Bicycles'];
  else if (parts[0] === 'yu-druk-bicycle-showroom' && page?.blocks.length) view = department;
  else if (path === 'category/latest-news/') [view, title] = [blog, 'Blog'];
  else if (page?.date) view = post;
  else [view, title] = [() => banner('Page not found', C.footer.photo, [], 'There is no page at this address.') +
    section(`<p><a class="btn" href="index.html">Back to the homepage</a></p>`), 'Page not found'];

  const main = $('#main');
  main.innerHTML = view();
  document.title = `${title} | ${C.brand}`;

  // links to homepage sections have to lead back to the homepage (the banner above the footer is on every page)
  $$('#header a[href^="#"], #footer a[href^="#"]').forEach(a => {
    const h = a.getAttribute('href');
    if (h === '#main') a.href = 'index.html';
    else if (h !== '#contact') a.href = 'index.html' + h;
  });
  $('#header .logo').href = 'index.html';

  // a picture the old website no longer has is left out rather than shown broken
  main.addEventListener('error', e => { if (e.target.tagName === 'IMG') (e.target.closest('.gallery li') || e.target).remove(); }, true);

  const all = $('.open-all');
  all?.addEventListener('click', () => {
    const open = $$('.days details').some(d => !d.open);
    $$('.days details').forEach(d => { d.open = open; });
    all.textContent = open ? 'Close all days' : 'Open all days';
  });

  $('form.enquiry')?.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const body = `Name: ${f.name}\nCountry: ${f.country}\nTravel dates: ${f.dates}\nTravellers: ${f.people}\nTrip style: ${f.style}\n\n${f.message}`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent('Trip enquiry from ' + f.name)}&body=${encodeURIComponent(body)}`;
  });
})();
