/* 3D motion for PS Properties & Construction. No libraries needed. */
(function () {
  function start() {
    // Respect visitors who have turned animations off
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var style = document.createElement('style');
    style.textContent =
      '.m3d-card{transform-style:preserve-3d;transition:transform .2s ease-out,box-shadow .2s,opacity .7s,translate .7s;will-change:transform}' +
      '.m3d-card:hover{box-shadow:0 22px 40px rgba(0,0,0,.18)}' +
      '.m3d-card>*{transform:translateZ(24px)}' +
      '.m3d-hidden{opacity:0;translate:0 50px}' +
      '.m3d-title{transition:transform .2s ease-out}';
    document.head.appendChild(style);

    // Cards = the boxes around each h3/h4 heading (footer excluded)
    var cards = [];
    document.querySelectorAll('h3, h4').forEach(function (heading) {
      var card = heading.closest('article, .why-card') || heading.parentElement;
      if (!card || card.closest('footer, nav, header, form')) return;
      if (card.tagName === 'SECTION' || card === document.body) return;
      if (card.querySelectorAll('h3, h4').length > 1) return;
      if (cards.indexOf(card) === -1) cards.push(card);
    });

    // 1. Cards rise into view while scrolling
    var observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('m3d-hidden');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15 })
      : null;

    cards.forEach(function (card) {
      card.classList.add('m3d-card');
      if (observer) {
        card.classList.add('m3d-hidden');
        observer.observe(card);
      }

      // 2. Cards tilt in 3D towards the mouse
      card.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var box = card.getBoundingClientRect();
        var x = (e.clientX - box.left) / box.width - 0.5;
        var y = (e.clientY - box.top) / box.height - 0.5;
        card.style.transform =
          'perspective(800px) rotateX(' + (-y * 12) + 'deg) rotateY(' + (x * 12) + 'deg) scale(1.03)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });

    // 3. Main headline moves with depth
    var title = document.querySelector('h1');
    if (title) {
      title.classList.add('m3d-title');
      window.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var x = e.clientX / window.innerWidth - 0.5;
        var y = e.clientY / window.innerHeight - 0.5;
        title.style.transform =
          'perspective(900px) rotateX(' + (-y * 8) + 'deg) rotateY(' + (x * 10) + 'deg)';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();