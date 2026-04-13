// Theme toggle
(function(){
  const btn = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let cur = root.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', cur);
  updateIcon();
  btn && btn.addEventListener('click', () => {
    cur = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', cur);
    updateIcon();
  });
  function updateIcon(){
    if(!btn) return;
    btn.innerHTML = cur === 'dark'
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
})();

// Header scroll
(function(){
  const h = document.getElementById('header');
  if(!h) return;
  window.addEventListener('scroll', ()=>{
    h.classList.toggle('header--scrolled', window.scrollY > 20);
  }, {passive:true});
})();

// Mobile nav
(function(){
  const btn = document.getElementById('burger');
  const nav = document.getElementById('mainNav');
  if(!btn||!nav) return;
  btn.addEventListener('click', ()=>{
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', ()=>{
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded','false');
  }));
})();

// Scroll reveal
(function(){
  const sel = '.vision-card,.role-card,.metric-card,.problem-card,.rc-card,.v1-node,.outcome__item,.reflection-card,.ai-tool,.pillar';
  const els = document.querySelectorAll(sel);
  els.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 5) * 55}ms`;
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, {threshold: .1});
  els.forEach(el => io.observe(el));
})();

// Active nav highlight on scroll
(function(){
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav__link');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){
        links.forEach(l => l.classList.remove('nav__link--active'));
        const active = document.querySelector(`.nav__link[href="#${e.target.id}"]`);
        active && active.classList.add('nav__link--active');
      }
    });
  }, {rootMargin:'-40% 0px -55% 0px'});
  sections.forEach(s => io.observe(s));
})();
