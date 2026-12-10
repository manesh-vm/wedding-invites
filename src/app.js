(function () {
  const W = window.WEDDING, $ = (id) => document.getElementById(id);
  const set = (id, v) => { const e = $(id); if (e) e.textContent = v; };
  document.title = W.pageTitle;

  /* ---- content ---- */
  set('introBlessing', W.blessing); set('blessing', W.blessing);
  set('heroEyebrow', W.hero.eyebrow); set('heroKicker', W.hero.kicker);
  set('nameBride', W.bride.name); set('nameGroom', W.groom.name);
  const first = W.events[0];
  set('heroDay', first.day); set('heroDate', first.date);
  set('msgTitle', W.message.title);
  $('msgBody').innerHTML = W.message.body.map((p) => `<p>${p}</p>`).join('');
  ['bride', 'groom'].forEach((k) => {
    const p = W[k];
    $(k + 'Photo').src = p.photo; $(k + 'Photo').alt = p.fullName;
    set(k + 'Name', p.fullName); set(k + 'Parents', p.parents); set(k + 'Place', p.place);
  });
  const venues = W.venues;
  const single = W.events.length === 1;
  set('eventsTitle', single ? (first.name === 'Muhurtham' ? 'The Ceremony' : 'The ' + first.name) : 'The Celebrations');
  const icons = {
    lamp: '<path d="M12 3c2 3 3 4.5 3 6a3 3 0 0 1-6 0c0-1.5 1-3 3-6z"/><path d="M6 15h12M8 15c0 2 1.5 3 4 3s4-1 4-3M12 18v3M9 21h6"/>',
    leaf: '<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16zM4 20 14 10"/>',
    star: '<path d="M12 3l2.6 5.600 6.1.7-4.5 4.2 1.200 6L12 16.600 6.600 19.500l1.200-6L3.300 9.300l6.1-.7z"/>',
  };
  $('cards').classList.toggle('single', single);
  $('cards').innerHTML = W.events.map((e, i) => `
    <article class="card reveal" style="--d:${i * 0.15}s">
      <svg class="card__icon" viewBox="0 0 24 24">${icons[e.icon] || icons.star}</svg>
      <h3>${e.name}</h3><div class="when">${e.date}</div>
      <div class="time">${e.time}</div><p class="note">${e.note}</p>
      <a class="where" href="#venue" data-venue="${venues.findIndex((v) => v.label === e.venue)}">${venues.find((v) => v.label === e.venue).name}</a>
    </article>`).join('');
  function showVenue(i) {
    const v = venues[i];
    set('venueName', v.name);
    $('venueAddr').innerHTML = v.address.join('<br>');
    $('mapFrame').src = 'https://www.google.com/maps?q=' + encodeURIComponent(v.mapQuery) + '&z=16&output=embed';
    $('mapBtn').href = v.mapLink;
    $('mapBtn').textContent = venues.length > 1 ? 'Open ' + v.label + ' in Google Maps' : 'Open in Google Maps';
    document.querySelectorAll('#venueTabs button').forEach((b, k) => {
      b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i);
    });
  }
  if (venues.length < 2) { $('venueTabs').style.display = 'none'; document.getElementById('venueEyebrow').textContent = 'Venue'; document.getElementById('venueTitle').textContent = 'Find your way to us'; }
  $('venueTabs').innerHTML = venues.map((v, i) => `<button type="button" role="tab">${v.label}</button>`).join('');
  document.querySelectorAll('#venueTabs button').forEach((b, i) => b.addEventListener('click', () => showVenue(i)));
  showVenue(0);
  set('closingLine', W.closing.line); set('closingNote', W.closing.note);
  $('contacts').innerHTML = W.closing.contacts.map((c) =>
    `<div><small>${c.label}</small><a href="tel:${c.value.replace(/[^+\d]/g, '')}">${c.value}</a></div>`).join('');

  document.querySelectorAll('.where').forEach((a) => a.addEventListener('click', () => showVenue(+a.dataset.venue)));

  /* ---- intro ---- */
  const intro = $('intro');
  $('openBtn').addEventListener('click', () => {
    intro.classList.add('is-open'); document.body.classList.remove('is-locked');
    setTimeout(() => { intro.style.display = 'none'; heroIn(); }, 1700);
  });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { intro.style.display = 'none'; document.body.classList.remove('is-locked'); }

  /* ---- scroll reveal ---- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.18 });
  const watch = () => document.querySelectorAll('.reveal,.person,.rule').forEach((el, i) => {
    if (el.closest('.hero')) el.style.setProperty('--d', (i * 0.12) + 's');
    io.observe(el);
  });
  function heroIn() { document.querySelectorAll('.hero .reveal').forEach((e) => e.classList.add('in')); }
  watch();
  if (reduced) heroIn();

  /* ---- card glow follow ---- */
  document.querySelectorAll('.card').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
    c.style.transform = `perspective(700px) rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg) translateY(-4px)`;
  }));
  document.querySelectorAll('.card').forEach((c) => c.addEventListener('pointerleave', () => (c.style.transform = '')));

  /* ---- countdown ---- */
  const target = new Date(first.iso).getTime();
  const pad = (n) => String(n).padStart(2, '0');
  function tick() {
    let d = Math.max(0, target - Date.now()) / 1000;
    set('cdD', Math.floor(d / 86400)); set('cdH', pad(Math.floor(d % 86400 / 3600)));
    set('cdM', pad(Math.floor(d % 3600 / 60))); set('cdS', pad(Math.floor(d % 60)));
  }
  if (!isNaN(target)) { tick(); setInterval(tick, 1000); }

  /* ---- petals ---- */
  if (!reduced) {
    const cv = $('petals'), ctx = cv.getContext('2d');
    let w, h, dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => { w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize(); addEventListener('resize', resize);
    const cols = ['#ffffff', '#fff3d6', '#f6d9c9', '#f2c9d0', '#f3dc92'];
    const n = innerWidth < 600 ? 14 : 26;
    const mk = (top) => ({ x: Math.random() * w, y: top ? -20 : Math.random() * h, s: 5 + Math.random() * 7, v: .35 + Math.random() * .7,
      sw: Math.random() * 6, sp: .01 + Math.random() * .02, r: Math.random() * 6, rv: (Math.random() - .5) * .03, c: cols[Math.random() * cols.length | 0] });
    const ps = Array.from({ length: n }, () => mk(false));
    (function loop() {
      ctx.clearRect(0, 0, w, h);
      ps.forEach((p, i) => {
        p.y += p.v; p.sw += p.sp; p.r += p.rv; p.x += Math.sin(p.sw) * .6;
        if (p.y > h + 20) ps[i] = mk(true);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = .85;
        ctx.fillStyle = p.c; ctx.strokeStyle = '#d9b86a66'; ctx.lineWidth = .6;
        ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.bezierCurveTo(p.s * .9, -p.s * .4, p.s * .6, p.s, 0, p.s);
        ctx.bezierCurveTo(-p.s * .6, p.s, -p.s * .9, -p.s * .4, 0, -p.s); ctx.fill(); ctx.stroke(); ctx.restore();
      });
      requestAnimationFrame(loop);
    })();
  }
})();
