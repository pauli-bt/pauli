// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
if (cursor && ring) {
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });
  (function tick() {
    rx += (mx - rx) * .1;
    ry += (my - ry) * .1;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(tick);
  })();
}

// ===== NAV =====
const nav = document.getElementById('nav');
if (nav) window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 50));

// ===== MOBILE NAV =====
const hbg = document.getElementById('hamburger');
const mn  = document.getElementById('mobileNav');
const mc  = document.getElementById('mobileClose');
if (hbg && mn) {
  hbg.addEventListener('click', () => mn.classList.add('open'));
  mc?.addEventListener('click',  () => mn.classList.remove('open'));
  mn.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mn.classList.remove('open')));
}

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  const ro = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        ro.unobserve(e.target);
      }
    });
  }, { threshold: .12 });
  reveals.forEach(el => ro.observe(el));
}

// ===== COUNT UP =====
document.querySelectorAll('.stat-num').forEach(el => {
  const ro = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    const target = parseInt(el.dataset.count);
    const step   = target / 90;
    let cur = 0;
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { el.textContent = target; clearInterval(t); }
      else el.textContent = Math.floor(cur);
    }, 16);
    ro.unobserve(el);
  }, { threshold: .5 });
  ro.observe(el);
});

// ===== GALLERY FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.style.display = (f === 'all' || item.dataset.category === f) ? '' : 'none';
    });
  });
});
