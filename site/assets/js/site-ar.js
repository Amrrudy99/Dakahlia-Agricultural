(function(){
  "use strict";
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- sticky header ---------- */
  var hdr = document.getElementById('hdr');
  var hasHero = document.body.classList.contains('has-hero');
  if(hdr){
    if(hasHero){
      function onScroll(){
        hdr.dataset.solid = (window.scrollY > window.innerHeight * 0.72) ? 'true' : 'false';
      }
      onScroll();
      addEventListener('scroll', onScroll, {passive:true});
    } else {
      hdr.dataset.solid = 'true';
    }
  }

  /* ---------- language-switch override (per-page exact English counterpart) ---------- */
  var enHref = document.body.getAttribute('data-en-href');
  if(enHref){
    document.querySelectorAll('.lang-switch').forEach(function(a){ a.setAttribute('href', enHref); });
  }

  /* ---------- nav active state ---------- */
  var here = location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav a[href], .mobmenu a[href]').forEach(function(a){
    var target = a.getAttribute('href').split('#')[0].replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/';
    if(target && target === here) a.setAttribute('aria-current', 'page');
  });

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  if(burger){
    burger.addEventListener('click', function(){
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'افتح القائمة');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('#mobmenu a').forEach(function(a){
      a.addEventListener('click', function(){
        document.body.classList.remove('menu-open');
        document.body.style.overflow = '';
        burger.setAttribute('aria-expanded','false');
      });
    });
    addEventListener('keydown', function(e){
      if(e.key === 'Escape' && document.body.classList.contains('menu-open')) burger.click();
    });
  }

  /* ---------- hero parallax ---------- */
  var heroImg = document.getElementById('heroImg'), ticking = false;
  if(heroImg && !reduce){
    addEventListener('scroll', function(){
      if(ticking) return;
      ticking = true;
      requestAnimationFrame(function(){
        var y = Math.min(window.scrollY, innerHeight);
        heroImg.style.transform = 'translate3d(0,' + (y * 0.22) + 'px,0)';
        ticking = false;
      });
    }, {passive:true});
  }

  /* ---------- scroll reveal + counters + bars ---------- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting) return;
      en.target.classList.add('is-in');
      en.target.querySelectorAll('.count').forEach(runCount);
      io.unobserve(en.target);
    });
  }, {threshold: 0.16, rootMargin: '0px 0px -8% 0px'});
  document.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });

  function runCount(el){
    if(el.dataset.done) return;
    el.dataset.done = '1';
    var to = +el.dataset.to, pre = el.dataset.prefix || '', dur = reduce ? 0 : 1600, t0 = null;
    function fmt(n){ return pre + n.toLocaleString('ar-EG'); }
    if(!dur){ el.textContent = fmt(to); return; }
    function step(ts){
      if(!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(to * e));
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- portfolio tabs (RTL: arrows reversed) ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  if(tabs.length){
    function selectTab(tab, focus){
      tabs.forEach(function(t){
        var on = t === tab;
        t.setAttribute('aria-selected', on);
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if(focus) tab.focus();
    }
    tabs.forEach(function(tab, i){
      tab.addEventListener('click', function(){ selectTab(tab); });
      tab.addEventListener('keydown', function(e){
        var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0;
        if(!d) return;
        e.preventDefault();
        selectTab(tabs[(i + d + tabs.length) % tabs.length], true);
      });
    });
  }

  /* ---------- contact form (only present on contact.html) ---------- */
  var form = document.getElementById('contactForm'), note = document.getElementById('formNote');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var d = new FormData(form);
      if(!d.get('name') || !d.get('email')){
        note.textContent = 'برجاء كتابة الاسم والبريد الإلكتروني للرد على استفسارك.';
        return;
      }
      var body = ['الاسم: ' + d.get('name'), 'الشركة: ' + d.get('company'),
                  'البلد: ' + d.get('country'), 'المنتج: ' + d.get('product'),
                  '', d.get('message')].join('\n');
      location.href = 'mailto:export.sales@dakahlia.com'
        + '?subject=' + encodeURIComponent('استفسار تصدير — ' + (d.get('company') || d.get('name')))
        + '&body=' + encodeURIComponent(body);
      note.textContent = 'جاري فتح برنامج البريد الإلكتروني… إذا لم يحدث شيء، يرجى مراسلتنا على export.sales@dakahlia.com';
    });
  }

  var yr = document.getElementById('yr');
  if(yr) yr.textContent = new Date().getFullYear();
})();
