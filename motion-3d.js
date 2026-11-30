/* 3D motion for PS Properties & Construction. No libraries needed. */
(function () {
  function start() {
    // Respect visitors who have turned animations off
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var style = document.createElement('style');
    style.textContent = [
      'main{overflow-x:clip}',
      '.m3d-card{position:relative;transform-style:preserve-3d;will-change:transform;transition:transform .18s ease-out,box-shadow .25s,opacity .8s,translate .8s,rotate .8s!important}',
      '.m3d-card.m3d-active{box-shadow:0 30px 55px rgba(24,45,99,.30);border-color:#d4af37;z-index:2}',
      '.m3d-hidden{opacity:0;translate:0 90px;rotate:1 0 0 40deg}',
      '.m3d-glare{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .25s}',
      '.m3d-active>.m3d-glare{opacity:1}',
      '.m3d-cta{display:inline-block;margin-top:14px;font-weight:700;color:#182d63;transition:translate .25s}',
      '.m3d-active .m3d-cta{translate:8px 0}',
      '.service-icon,.why-icon{animation:m3d-spin 5s ease-in-out infinite}',
      '@keyframes m3d-spin{0%,60%{transform:perspective(300px) rotateY(0)}100%{transform:perspective(300px) rotateY(360deg)}}',
      '.hero-content{transition:transform .2s ease-out}',
      '.btn{transition:translate .2s,box-shadow .2s}',
      '.btn:hover,.btn:active{translate:0 -5px;box-shadow:0 12px 22px rgba(0,0,0,.28)}',
      '.hero .btn-gold{animation:m3d-float 2.4s ease-in-out infinite}',
      '@keyframes m3d-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}',
      '.whatsapp-fab{animation:m3d-pulse 1.8s infinite}',
      '@keyframes m3d-pulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,.7)}100%{box-shadow:0 0 0 20px rgba(37,211,102,0)}}'
    ].join('');
    document.head.appendChild(style);

    var cards = document.querySelectorAll('.service-card, .why-card, .property-card');

    // 1. Cards swing up into view while scrolling
    var observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(function (entries) {
          var order = 0;
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var card = entry.target;
            observer.unobserve(card);
            setTimeout(function () { card.classList.remove('m3d-hidden'); }, 150 * order++);
          });
        }, { threshold: 0.15 })
      : null;

    cards.forEach(function (card) {
      card.parentElement.style.perspective = '1000px';
      card.classList.add('m3d-card');
      if (observer) {
        card.classList.add('m3d-hidden');
        observer.observe(card);
      }

      var glare = document.createElement('span');
      glare.className = 'm3d-glare';
      card.appendChild(glare);

      // 2. Strong 3D tilt with a light shine (mouse and touch)
      function tilt(e) {
        var box = card.getBoundingClientRect();
        var x = (e.clientX - box.left) / box.width - 0.5;
        var y = (e.clientY - box.top) / box.height - 0.5;
        card.classList.add('m3d-active');
        card.style.transform = 'perspective(700px) translateY(-10px) rotateX(' +
          (-y * 24) + 'deg) rotateY(' + (x * 24) + 'deg) scale(1.06)';
        glare.style.background = 'radial-gradient(circle at ' + (x + 0.5) * 100 + '% ' +
          (y + 0.5) * 100 + '%,rgba(212,175,55,.35),transparent 60%)';
      }
      function reset() {
        card.classList.remove('m3d-active');
        card.style.transform = '';
      }
      card.addEventListener('pointerdown', tilt);
      card.addEventListener('pointermove', tilt);
      card.addEventListener('pointerleave', reset);
      card.addEventListener('pointercancel', reset);

      // 3. Service cards open the inquiry form when tapped
      if (card.classList.contains('service-card')) {
        var cta = document.createElement('span');
        cta.className = 'm3d-cta';
        cta.textContent = 'Enquire now →';
        card.appendChild(cta);
        card.style.cursor = 'pointer';
        card.tabIndex = 0;
        card.setAttribute('role', 'link');
        card.addEventListener('click', function () { window.location.href = 'inquiry.html'; });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') window.location.href = 'inquiry.html';
        });
      }
    });

    // 4. Top section: text follows the mouse, video moves slower on scroll
    var hero = document.querySelector('.hero');
    var content = document.querySelector('.hero-content');
    if (hero && content) {
      hero.style.overflow = 'hidden';
      hero.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var x = e.clientX / window.innerWidth - 0.5;
        var y = e.clientY / window.innerHeight - 0.5;
        content.style.transform = 'perspective(900px) rotateX(' + (-y * 10) +
          'deg) rotateY(' + (x * 16) + 'deg) translate(' + (x * 30) + 'px,' + (y * 20) + 'px)';
      });
      hero.addEventListener('pointerleave', function () { content.style.transform = ''; });

      var video = hero.querySelector('video');
      if (video) {
        window.addEventListener('scroll', function () {
          if (window.scrollY < hero.offsetHeight * 1.5) {
            video.style.translate = '0 ' + window.scrollY * 0.3 + 'px';
          }
        }, { passive: true });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();