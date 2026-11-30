/* =========================================================
   PS PROPERTIES & CONSTRUCTION
   3D MOTION SYSTEM
   No external libraries required.
========================================================= */

(function () {

  function start() {

    const reducedMotion =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;


    /* =====================================================
       1. LOGO 3D VIEWER
    ===================================================== */

    const logoImg =
      document.querySelector('.logo-img');


    if (logoImg) {

      /* -----------------------------------------------
         Accessibility
      ----------------------------------------------- */

      logoImg.setAttribute(
        'tabindex',
        '0'
      );

      logoImg.setAttribute(
        'role',
        'button'
      );

      logoImg.setAttribute(
        'aria-label',
        'Open PS Properties & Construction logo'
      );


      /* -----------------------------------------------
         Create large logo viewer
      ----------------------------------------------- */

      const viewer =
        document.createElement('div');

      viewer.className =
        'logo-viewer';


      viewer.innerHTML = `

        <div
          class="logo-viewer-card"
          role="dialog"
          aria-modal="true"
          aria-label="PS Properties & Construction logo"
        >

          <button
            type="button"
            class="logo-viewer-close"
            aria-label="Close logo viewer"
          >
            ×
          </button>

          <img
            class="logo-viewer-image"
            src="${logoImg.currentSrc || logoImg.src}"
            alt="PS Properties & Construction logo"
          >

        </div>

      `;


      document.body.appendChild(viewer);


      const viewerCard =
        viewer.querySelector(
          '.logo-viewer-card'
        );


      const closeButton =
        viewer.querySelector(
          '.logo-viewer-close'
        );


      /* =================================================
         OPEN LOGO
      ================================================= */

      function openLogo() {

        viewer.classList.add(
          'open'
        );

        logoImg.classList.add(
          'logo-3d-active'
        );

        document.body.style.overflow =
          'hidden';

        setTimeout(
          function () {

            closeButton.focus();

          },
          100
        );

      }


      /* =================================================
         CLOSE LOGO
      ================================================= */

      function closeLogo() {

        viewer.classList.remove(
          'open'
        );

        logoImg.classList.remove(
          'logo-3d-active'
        );

        document.body.style.overflow =
          '';

        logoImg.focus();

      }


      /* =================================================
         CLICK LOGO
      ================================================= */

      logoImg.addEventListener(
        'click',
        function (e) {

          e.preventDefault();

          openLogo();

        }
      );


      /* =================================================
         KEYBOARD SUPPORT
      ================================================= */

      logoImg.addEventListener(
        'keydown',
        function (e) {

          if (
            e.key === 'Enter' ||
            e.key === ' '
          ) {

            e.preventDefault();

            openLogo();

          }

        }
      );


      /* =================================================
         CLOSE BUTTON
      ================================================= */

      closeButton.addEventListener(
        'click',
        function () {

          closeLogo();

        }
      );


      /* =================================================
         CLICK OUTSIDE
      ================================================= */

      viewer.addEventListener(
        'click',
        function (e) {

          if (
            e.target === viewer
          ) {

            closeLogo();

          }

        }
      );


      /* =================================================
         ESCAPE KEY
      ================================================= */

      document.addEventListener(
        'keydown',
        function (e) {

          if (
            e.key === 'Escape' &&
            viewer.classList.contains('open')
          ) {

            closeLogo();

          }

        }
      );


      /* =================================================
         LOGO HOVER 3D
      ================================================= */

      if (!reducedMotion) {

        logoImg.addEventListener(
          'pointermove',
          function (e) {

            /*
             * Only apply mouse movement
             * on desktop.
             */
            if (
              e.pointerType &&
              e.pointerType !== 'mouse'
            ) {
              return;
            }


            const box =
              logoImg.getBoundingClientRect();


            const x =
              (e.clientX - box.left) /
              box.width -
              0.5;


            const y =
              (e.clientY - box.top) /
              box.height -
              0.5;


            logoImg.style.transform =

              'perspective(700px) ' +

              'translateY(-4px) ' +

              'rotateX(' +
              (-y * 10) +
              'deg) ' +

              'rotateY(' +
              (x * 14) +
              'deg) ' +

              'scale(1.10)';

          }
        );


        logoImg.addEventListener(
          'pointerleave',
          function () {

            if (
              !viewer.classList.contains(
                'open'
              )
            ) {

              logoImg.style.transform =
                '';

            }

          }
        );

      }


      /* =================================================
         LARGE LOGO 3D TILT
      ================================================= */

      if (!reducedMotion) {

        viewerCard.addEventListener(
          'pointermove',
          function (e) {

            if (
              e.pointerType &&
              e.pointerType !== 'mouse'
            ) {
              return;
            }


            const box =
              viewerCard.getBoundingClientRect();


            const x =
              (e.clientX - box.left) /
              box.width -
              0.5;


            const y =
              (e.clientY - box.top) /
              box.height -
              0.5;


            viewerCard.style.transform =

              'perspective(1000px) ' +

              'rotateX(' +
              (-y * 5) +
              'deg) ' +

              'rotateY(' +
              (x * 7) +
              'deg) ' +

              'scale(1.015)';

          }
        );


        viewerCard.addEventListener(
          'pointerleave',
          function () {

            viewerCard.style.transform =
              '';

          }
        );

      }

    }


    /* =====================================================
       2. 3D CARDS
    ===================================================== */

    const cards =
      document.querySelectorAll(
        '.service-card, .why-card, .property-card'
      );


    /* =====================================================
       CARD SCROLL ANIMATION
    ===================================================== */

    const observer =
      'IntersectionObserver' in window

        ? new IntersectionObserver(
            function (entries) {

              let order = 0;

              entries.forEach(
                function (entry) {

                  if (
                    !entry.isIntersecting
                  ) {
                    return;
                  }


                  const card =
                    entry.target;


                  observer.unobserve(
                    card
                  );


                  setTimeout(
                    function () {

                      card.classList.remove(
                        'm3d-hidden'
                      );

                    },
                    150 * order++
                  );

                }
              );

            },
            {
              threshold:0.15
            }
          )

        : null;


    cards.forEach(
      function (card) {

        if (
          card.parentElement
        ) {

          card.parentElement.style.perspective =
            '1000px';

        }


        card.classList.add(
          'm3d-card'
        );


        if (observer) {

          card.classList.add(
            'm3d-hidden'
          );

          observer.observe(
            card
          );

        }


        /* ---------------------------------------------
           GLARE
        --------------------------------------------- */

        const glare =
          document.createElement(
            'span'
          );

        glare.className =
          'm3d-glare';

        card.appendChild(
          glare
        );


        /* ---------------------------------------------
           CARD TILT
        --------------------------------------------- */

        function tilt(e) {

          const box =
            card.getBoundingClientRect();


          const x =
            (e.clientX - box.left) /
            box.width -
            0.5;


          const y =
            (e.clientY - box.top) /
            box.height -
            0.5;


          card.classList.add(
            'm3d-active'
          );


          card.style.transform =

            'perspective(700px) ' +

            'translateY(-10px) ' +

            'rotateX(' +
            (-y * 24) +
            'deg) ' +

            'rotateY(' +
            (x * 24) +
            'deg) ' +

            'scale(1.06)';


          glare.style.background =

            'radial-gradient(' +

            'circle at ' +

            ((x + 0.5) * 100) +

            '% ' +

            ((y + 0.5) * 100) +

            '%, ' +

            'rgba(212,175,55,.35), ' +

            'transparent 60%)';

        }


        function reset() {

          card.classList.remove(
            'm3d-active'
          );

          card.style.transform =
            '';

        }


        card.addEventListener(
          'pointerdown',
          tilt
        );

        card.addEventListener(
          'pointermove',
          tilt
        );

        card.addEventListener(
          'pointerleave',
          reset
        );

        card.addEventListener(
          'pointercancel',
          reset
        );


        /* ---------------------------------------------
           SERVICE CARD → INQUIRY
        --------------------------------------------- */

        if (
          card.classList.contains(
            'service-card'
          )
        ) {

          const cta =
            document.createElement(
              'span'
            );


          cta.className =
            'm3d-cta';


          cta.textContent =
            'Enquire now →';


          card.appendChild(
            cta
          );


          card.style.cursor =
            'pointer';


          card.tabIndex =
            0;


          card.setAttribute(
            'role',
            'link'
          );


          card.addEventListener(
            'click',
            function () {

              window.location.href =
                'inquiry.html';

            }
          );


          card.addEventListener(
            'keydown',
            function (e) {

              if (
                e.key === 'Enter'
              ) {

                window.location.href =
                  'inquiry.html';

              }

            }
          );

        }

      }
    );


    /* =====================================================
       3. HERO 3D PARALLAX
    ===================================================== */

    const hero =
      document.querySelector(
        '.hero'
      );


    const content =
      document.querySelector(
        '.hero-content'
      );


    if (
      hero &&
      content
    ) {

      hero.style.overflow =
        'hidden';


      if (!reducedMotion) {

        hero.addEventListener(
          'pointermove',
          function (e) {

            if (
              e.pointerType !== 'mouse'
            ) {
              return;
            }


            const x =
              e.clientX /
              window.innerWidth -
              0.5;


            const y =
              e.clientY /
              window.innerHeight -
              0.5;


            content.style.transform =

              'perspective(900px) ' +

              'rotateX(' +
              (-y * 10) +
              'deg) ' +

              'rotateY(' +
              (x * 16) +
              'deg) ' +

              'translate(' +
              (x * 30) +
              'px,' +
              (y * 20) +
              'px)';

          }
        );


        hero.addEventListener(
          'pointerleave',
          function () {

            content.style.transform =
              '';

          }
        );

      }


      /* ---------------------------------------------
         HERO VIDEO PARALLAX
      --------------------------------------------- */

      const video =
        hero.querySelector(
          'video'
        );


      if (
        video &&
        !reducedMotion
      ) {

        window.addEventListener(
          'scroll',
          function () {

            if (
              window.scrollY <
              hero.offsetHeight * 1.5
            ) {

              video.style.translate =
                '0 ' +
                (
                  window.scrollY *
                  0.3
                ) +
                'px';

            }

          },
          {
            passive:true
          }
        );

      }

    }

  }


  /* =====================================================
     START
  ===================================================== */

  if (
    document.readyState ===
    'loading'
  ) {

    document.addEventListener(
      'DOMContentLoaded',
      start
    );

  } else {

    start();

  }

})();