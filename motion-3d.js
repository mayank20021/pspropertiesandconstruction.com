/* =========================================================
   PS PROPERTIES & CONSTRUCTION
   3D MOTION + LOGO INTERACTION + NAV BUTTON WAVE
   No external library required
========================================================= */

(function () {
  "use strict";

  function startMotion() {

    /* =====================================================
       REDUCED MOTION
    ===================================================== */

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================================
       INJECT MOTION CSS
    ===================================================== */

    const style = document.createElement("style");

    style.textContent = `

      /* ===================================================
         GLOBAL
      =================================================== */

      main {
        overflow-x: clip;
      }


      /* ===================================================
         HEADER NAV BUTTON WAVE
      =================================================== */

      .desktop-nav .nav-link,
      .mobile-nav .nav-link {

        position: relative;

        transform-origin: center center;

        will-change: transform;

        -webkit-tap-highlight-color: transparent;

        transition:
          transform 0.18s ease,
          box-shadow 0.18s ease,
          background-color 0.18s ease;

      }


      /* -----------------------------------------------
         DESKTOP HOVER WAVE
      ----------------------------------------------- */

      @media (hover: hover) and (pointer: fine) {

        .desktop-nav .nav-link:hover {

          animation:
            navButtonWave 0.55s ease-in-out;

          transform:
            translateY(-3px)
            scale(1.03);

          z-index: 5;

        }

      }


      /* -----------------------------------------------
         TOUCH / ACTIVE WAVE
      ----------------------------------------------- */

      .desktop-nav .nav-link.nav-wave-active,
      .mobile-nav .nav-link.nav-wave-active {

        animation:
          navButtonWave 0.55s ease-in-out;

        transform:
          translateY(-3px)
          scale(1.03);

        z-index: 5;

      }


      /* -----------------------------------------------
         GOLD SEND INQUIRY / CALL BUTTON
      ----------------------------------------------- */

      .desktop-nav .nav-call:hover,
      .desktop-nav .nav-cta:hover,
      .desktop-nav .nav-call.nav-wave-active,
      .desktop-nav .nav-cta.nav-wave-active {

        box-shadow:
          0 10px 24px rgba(212, 175, 55, 0.28);

      }


      /* -----------------------------------------------
         WAVE KEYFRAME
      ----------------------------------------------- */

      @keyframes navButtonWave {

        0% {
          transform:
            translateY(0)
            rotateZ(0deg)
            scale(1);
        }

        15% {
          transform:
            translateY(-2px)
            rotateZ(-3deg)
            scale(1.02);
        }

        30% {
          transform:
            translateY(-3px)
            rotateZ(3deg)
            scale(1.04);
        }

        45% {
          transform:
            translateY(-2px)
            rotateZ(-2.5deg)
            scale(1.03);
        }

        60% {
          transform:
            translateY(-2px)
            rotateZ(2deg)
            scale(1.02);
        }

        75% {
          transform:
            translateY(-1px)
            rotateZ(-1deg)
            scale(1.01);
        }

        100% {
          transform:
            translateY(0)
            rotateZ(0deg)
            scale(1);
        }

      }


      /* ===================================================
         LOGO 3D CONTAINER
      =================================================== */

      .logo {

        perspective: 1000px;

        transform-style: preserve-3d;

        display: flex;

        align-items: center;

        cursor: pointer;

        position: relative;

        -webkit-tap-highlight-color: transparent;

      }


      .logo-img {

        transform-style: preserve-3d;

        will-change: transform;

        transform-origin: center center;

        transition:
          transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
          filter 0.35s ease,
          box-shadow 0.35s ease;

        backface-visibility: hidden;

      }


      /* Desktop logo hover */

      .logo:hover .logo-img {

        transform:
          perspective(900px)
          rotateX(8deg)
          rotateY(-12deg)
          translateZ(18px)
          scale(1.08);

        filter:
          drop-shadow(
            0 12px 14px rgba(0, 0, 0, 0.30)
          );

        box-shadow:
          0 12px 28px rgba(0, 0, 0, 0.28);

      }


      /* Logo press */

      .logo:active .logo-img {

        transform:
          perspective(900px)
          rotateX(-5deg)
          rotateY(8deg)
          translateZ(8px)
          scale(0.94);

      }


      /* ===================================================
         LOGO ACTIVE 3D STATE
      =================================================== */

      .logo.logo-3d-active .logo-img {

        transform:
          perspective(800px)
          rotateX(0deg)
          rotateY(0deg)
          translateZ(25px)
          scale(1.12);

        filter:
          drop-shadow(
            0 18px 30px rgba(0, 0, 0, 0.38)
          );

      }


      /* ===================================================
         LOGO SHINE
      =================================================== */

      .logo::after {

        content: "";

        position: absolute;

        width: 35px;

        height: 140%;

        top: -20%;

        left: -80px;

        pointer-events: none;

        background:
          linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,0.45),
            transparent
          );

        transform:
          skewX(-20deg);

        opacity: 0;

        transition:
          left 0.6s ease,
          opacity 0.2s ease;

      }


      .logo:hover::after {

        left: 120%;

        opacity: 1;

      }


      /* ===================================================
         LOGO LIGHTBOX
      =================================================== */

      .logo-lightbox {

        position: fixed;

        inset: 0;

        display: flex;

        align-items: center;

        justify-content: center;

        background:
          rgba(5, 12, 30, 0.82);

        backdrop-filter: blur(8px);

        -webkit-backdrop-filter: blur(8px);

        z-index: 99999;

        opacity: 0;

        visibility: hidden;

        transition:
          opacity 0.3s ease,
          visibility 0.3s ease;

      }


      .logo-lightbox.open {

        opacity: 1;

        visibility: visible;

      }


      .logo-lightbox-content {

        position: relative;

        width: min(420px, 82vw);

        padding: 25px;

        display: flex;

        align-items: center;

        justify-content: center;

        transform:
          perspective(1000px)
          rotateX(-15deg)
          rotateY(15deg)
          scale(0.7);

        opacity: 0;

        transition:
          transform 0.55s cubic-bezier(0.16, 1, 0.3, 1),
          opacity 0.4s ease;

      }


      .logo-lightbox.open .logo-lightbox-content {

        transform:
          perspective(1000px)
          rotateX(0deg)
          rotateY(0deg)
          scale(1);

        opacity: 1;

      }


      .logo-lightbox-content img {

        display: block;

        width: 100%;

        height: auto;

        max-height: 70vh;

        object-fit: contain;

        border-radius: 18px;

        box-shadow:
          0 30px 80px rgba(0, 0, 0, 0.55);

        transform:
          translateZ(30px);

        background: #000;

      }


      .logo-lightbox-close {

        position: absolute;

        top: 0;

        right: 0;

        width: 42px;

        height: 42px;

        border:
          1px solid rgba(255,255,255,0.35);

        border-radius: 50%;

        background:
          rgba(0,0,0,0.55);

        color: white;

        font-size: 28px;

        line-height: 1;

        cursor: pointer;

        z-index: 2;

        display: flex;

        align-items: center;

        justify-content: center;

        transition:
          transform 0.2s ease,
          background 0.2s ease;

      }


      .logo-lightbox-close:hover {

        transform:
          rotate(90deg)
          scale(1.08);

        background:
          rgba(212,175,55,0.9);

      }


      /* ===================================================
         OTHER 3D CARDS
      =================================================== */

      .m3d-card {

        position: relative;

        transform-style: preserve-3d;

        will-change: transform;

        transition:
          transform 0.18s ease-out,
          box-shadow 0.25s ease,
          opacity 0.8s ease,
          translate 0.8s ease,
          rotate 0.8s ease !important;

      }


      .m3d-card.m3d-active {

        box-shadow:
          0 30px 55px rgba(24, 45, 99, 0.30);

        border-color:
          #d4af37;

        z-index: 2;

      }


      .m3d-hidden {

        opacity: 0;

        translate:
          0 90px;

        rotate:
          1 0 0 40deg;

      }


      .m3d-glare {

        position: absolute;

        inset: 0;

        border-radius: inherit;

        pointer-events: none;

        opacity: 0;

        transition:
          opacity 0.25s ease;

      }


      .m3d-active > .m3d-glare {

        opacity: 1;

      }


      /* ===================================================
         SERVICE CTA
      =================================================== */

      .m3d-cta {

        display: inline-block;

        margin-top: 14px;

        font-weight: 700;

        color: #182d63;

        transition:
          translate 0.25s ease;

      }


      .m3d-active .m3d-cta {

        translate:
          8px 0;

      }


      /* ===================================================
         ICON MOTION
      =================================================== */

      .service-icon,
      .why-icon {

        animation:
          m3d-spin 5s ease-in-out infinite;

      }


      @keyframes m3d-spin {

        0%,
        60% {

          transform:
            perspective(300px)
            rotateY(0deg);

        }

        100% {

          transform:
            perspective(300px)
            rotateY(360deg);

        }

      }


      /* ===================================================
         HERO
      =================================================== */

      .hero-content {

        transition:
          transform 0.2s ease-out;

      }


      /* ===================================================
         NORMAL BUTTONS
      =================================================== */

      .btn {

        transition:
          translate 0.2s ease,
          box-shadow 0.2s ease;

      }


      .btn:hover,
      .btn:active {

        translate:
          0 -5px;

        box-shadow:
          0 12px 22px rgba(0,0,0,0.28);

      }


      .hero .btn-gold {

        animation:
          m3d-float 2.4s ease-in-out infinite;

      }


      @keyframes m3d-float {

        0%,
        100% {

          transform:
            translateY(0);

        }

        50% {

          transform:
            translateY(-8px);

        }

      }


      /* ===================================================
         WHATSAPP
      =================================================== */

      .whatsapp-fab {

        animation:
          m3d-pulse 1.8s infinite;

      }


      @keyframes m3d-pulse {

        0% {

          box-shadow:
            0 0 0 0
            rgba(37,211,102,0.7);

        }

        100% {

          box-shadow:
            0 0 0 20px
            rgba(37,211,102,0);

        }

      }


      /* ===================================================
         MOBILE
      =================================================== */

      @media (max-width: 768px) {

        .logo:hover .logo-img {

          transform:
            perspective(700px)
            rotateX(5deg)
            rotateY(-7deg)
            translateZ(10px)
            scale(1.04);

        }


        .logo-lightbox-content {

          width:
            min(340px, 82vw);

        }


        /* Mobile navigation wave */

        .mobile-nav .nav-link {

          transform-origin:
            center center;

        }


        .mobile-nav .nav-link.nav-wave-active {

          animation:
            navButtonWave 0.55s ease-in-out;

        }

      }


      /* ===================================================
         REDUCED MOTION
      =================================================== */

      @media (prefers-reduced-motion: reduce) {

        .logo-img,
        .logo-lightbox-content,
        .m3d-card,
        .desktop-nav .nav-link,
        .mobile-nav .nav-link {

          transition: none !important;

          animation: none !important;

        }


        .logo::after {

          display: none;

        }

      }

    `;

    document.head.appendChild(style);


    /* =====================================================
       NAVIGATION BUTTON WAVE
    ===================================================== */

    const navButtons = document.querySelectorAll(
      ".desktop-nav .nav-link, .mobile-nav .nav-link"
    );


    navButtons.forEach(function (button) {

      /* -----------------------------------------------
         MOUSE ENTER
      ----------------------------------------------- */

      button.addEventListener(
        "mouseenter",
        function () {

          if (reducedMotion) {
            return;
          }

          button.classList.remove(
            "nav-wave-active"
          );

          /*
            Force browser to restart animation
            every time the mouse enters.
          */

          void button.offsetWidth;

          button.classList.add(
            "nav-wave-active"
          );

        }
      );


      /* -----------------------------------------------
         MOUSE LEAVE
      ----------------------------------------------- */

      button.addEventListener(
        "mouseleave",
        function () {

          button.classList.remove(
            "nav-wave-active"
          );

        }
      );


      /* -----------------------------------------------
         TOUCH / POINTER DOWN
      ----------------------------------------------- */

      button.addEventListener(
        "pointerdown",
        function (event) {

          if (reducedMotion) {
            return;
          }

          /*
            Only trigger the special touch
            effect for touch/pen.
          */

          if (
            event.pointerType === "touch" ||
            event.pointerType === "pen"
          ) {

            button.classList.remove(
              "nav-wave-active"
            );

            void button.offsetWidth;

            button.classList.add(
              "nav-wave-active"
            );


            /*
              Remove after animation finishes.
            */

            setTimeout(
              function () {

                button.classList.remove(
                  "nav-wave-active"
                );

              },
              600
            );

          }

        }
      );


      /* -----------------------------------------------
         KEYBOARD ACCESSIBILITY
      ----------------------------------------------- */

      button.addEventListener(
        "focus",
        function () {

          if (reducedMotion) {
            return;
          }

          button.classList.remove(
            "nav-wave-active"
          );

          void button.offsetWidth;

          button.classList.add(
            "nav-wave-active"
          );

        }
      );


      button.addEventListener(
        "blur",
        function () {

          button.classList.remove(
            "nav-wave-active"
          );

        }
      );

    });


    /* =====================================================
       LOGO 3D + CLICK TO OPEN
    ===================================================== */

    const headerLogo =
      document.querySelector(
        ".site-header .logo"
      );

    const footerLogo =
      document.querySelector(
        ".footer-brand"
      );

    const logoContainers = [];

    if (headerLogo) {
      logoContainers.push(headerLogo);
    }

    if (footerLogo) {
      logoContainers.push(footerLogo);
    }


    /* =====================================================
       CREATE LOGO LIGHTBOX
    ===================================================== */

    let lightbox =
      document.querySelector(
        ".logo-lightbox"
      );


    if (!lightbox) {

      lightbox =
        document.createElement("div");

      lightbox.className =
        "logo-lightbox";

      lightbox.innerHTML = `

        <div class="logo-lightbox-content">

          <button
            class="logo-lightbox-close"
            type="button"
            aria-label="Close logo preview"
          >
            &times;
          </button>

          <img
            src="images/logo.jpeg"
            alt="PS Properties & Construction Logo"
          />

        </div>

      `;

      document.body.appendChild(
        lightbox
      );

    }


    const lightboxContent =
      lightbox.querySelector(
        ".logo-lightbox-content"
      );


    const closeButton =
      lightbox.querySelector(
        ".logo-lightbox-close"
      );


    /* =====================================================
       OPEN LOGO LIGHTBOX
    ===================================================== */

    function openLogo() {

      lightbox.classList.add(
        "open"
      );

      document.body.style.overflow =
        "hidden";


      if (!reducedMotion) {

        lightboxContent.style.transform =
          "perspective(1000px) " +
          "rotateX(-12deg) " +
          "rotateY(12deg) " +
          "scale(0.7)";


        requestAnimationFrame(
          function () {

            requestAnimationFrame(
              function () {

                lightboxContent.style.transform =
                  "perspective(1000px) " +
                  "rotateX(0deg) " +
                  "rotateY(0deg) " +
                  "scale(1)";

              }
            );

          }
        );

      }

    }


    /* =====================================================
       CLOSE LOGO LIGHTBOX
    ===================================================== */

    function closeLogo() {

      lightbox.classList.remove(
        "open"
      );

      document.body.style.overflow =
        "";

    }


    /* =====================================================
       HEADER LOGO
    ===================================================== */

    if (headerLogo) {

      const logoImage =
        headerLogo.querySelector(
          ".logo-img"
        );


      if (logoImage) {

        /* -----------------------------------------------
           MOUSE 3D TRACKING
        ----------------------------------------------- */

        headerLogo.addEventListener(
          "pointermove",
          function (event) {

            if (
              event.pointerType !== "mouse"
            ) {
              return;
            }


            const rect =
              headerLogo.getBoundingClientRect();


            const x =
              (event.clientX - rect.left) /
              rect.width -
              0.5;


            const y =
              (event.clientY - rect.top) /
              rect.height -
              0.5;


            logoImage.style.transform =
              "perspective(900px)" +
              " rotateX(" +
              (-y * 16) +
              "deg)" +
              " rotateY(" +
              (x * 20) +
              "deg)" +
              " translateZ(20px)" +
              " scale(1.08)";

          }
        );


        /* -----------------------------------------------
           RESET
        ----------------------------------------------- */

        headerLogo.addEventListener(
          "pointerleave",
          function () {

            logoImage.style.transform =
              "";

          }
        );


        /* -----------------------------------------------
           CLICK / TAP
        ----------------------------------------------- */

        headerLogo.addEventListener(
          "click",
          function (event) {

            event.preventDefault();

            openLogo();

          }
        );

      }

    }


    /* =====================================================
       FOOTER LOGO
    ===================================================== */

    if (footerLogo) {

      const footerImage =
        footerLogo.querySelector(
          ".logo-img"
        );


      if (footerImage) {

        footerLogo.style.cursor =
          "pointer";


        footerLogo.addEventListener(
          "pointermove",
          function (event) {

            if (
              event.pointerType !== "mouse"
            ) {
              return;
            }


            const rect =
              footerLogo.getBoundingClientRect();


            const x =
              (event.clientX - rect.left) /
              rect.width -
              0.5;


            const y =
              (event.clientY - rect.top) /
              rect.height -
              0.5;


            footerImage.style.transform =
              "perspective(900px)" +
              " rotateX(" +
              (-y * 14) +
              "deg)" +
              " rotateY(" +
              (x * 18) +
              "deg)" +
              " translateZ(15px)" +
              " scale(1.06)";

          }
        );


        footerLogo.addEventListener(
          "pointerleave",
          function () {

            footerImage.style.transform =
              "";

          }
        );


        footerLogo.addEventListener(
          "click",
          function (event) {

            event.preventDefault();

            openLogo();

          }
        );

      }

    }


    /* =====================================================
       CLOSE EVENTS
    ===================================================== */

    closeButton.addEventListener(
      "click",
      function (event) {

        event.stopPropagation();

        closeLogo();

      }
    );


    lightbox.addEventListener(
      "click",
      function (event) {

        if (
          event.target === lightbox
        ) {

          closeLogo();

        }

      }
    );


    document.addEventListener(
      "keydown",
      function (event) {

        if (
          event.key === "Escape"
        ) {

          closeLogo();

        }

      }
    );


    /* =====================================================
       PROPERTY / SERVICE / WHY CARDS
    ===================================================== */

    const cards =
      document.querySelectorAll(
        ".service-card, .why-card, .property-card"
      );


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    let observer = null;


    if (
      !reducedMotion &&
      "IntersectionObserver" in window
    ) {

      observer =
        new IntersectionObserver(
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
                      "m3d-hidden"
                    );

                  },
                  150 * order++
                );

              }
            );

          },
          {
            threshold: 0.15
          }
        );

    }


    cards.forEach(
      function (card) {

        if (
          card.parentElement
        ) {

          card.parentElement.style.perspective =
            "1000px";

        }


        card.classList.add(
          "m3d-card"
        );


        if (observer) {

          card.classList.add(
            "m3d-hidden"
          );

          observer.observe(
            card
          );

        }


        /* -----------------------------------------------
           GLARE
        ----------------------------------------------- */

        const glare =
          document.createElement(
            "span"
          );


        glare.className =
          "m3d-glare";


        card.appendChild(
          glare
        );


        /* -----------------------------------------------
           3D TILT
        ----------------------------------------------- */

        function tilt(event) {

          const box =
            card.getBoundingClientRect();


          const x =
            (event.clientX - box.left) /
            box.width -
            0.5;


          const y =
            (event.clientY - box.top) /
            box.height -
            0.5;


          card.classList.add(
            "m3d-active"
          );


          card.style.transform =
            "perspective(700px)" +
            " translateY(-10px)" +
            " rotateX(" +
            (-y * 24) +
            "deg)" +
            " rotateY(" +
            (x * 24) +
            "deg)" +
            " scale(1.06)";


          glare.style.background =
            "radial-gradient(" +
            "circle at " +
            ((x + 0.5) * 100) +
            "% " +
            ((y + 0.5) * 100) +
            "%," +
            "rgba(212,175,55,.35)," +
            "transparent 60%)";

        }


        function reset() {

          card.classList.remove(
            "m3d-active"
          );

          card.style.transform =
            "";

        }


        card.addEventListener(
          "pointerdown",
          tilt
        );


        card.addEventListener(
          "pointermove",
          tilt
        );


        card.addEventListener(
          "pointerleave",
          reset
        );


        card.addEventListener(
          "pointercancel",
          reset
        );


        /* -----------------------------------------------
           SERVICE CARD CTA
        ----------------------------------------------- */

        if (
          card.classList.contains(
            "service-card"
          )
        ) {

          const cta =
            document.createElement(
              "span"
            );


          cta.className =
            "m3d-cta";


          cta.textContent =
            "Enquire now →";


          card.appendChild(
            cta
          );


          card.style.cursor =
            "pointer";


          card.tabIndex =
            0;


          card.setAttribute(
            "role",
            "link"
          );


          card.addEventListener(
            "click",
            function () {

              window.location.href =
                "inquiry.html";

            }
          );


          card.addEventListener(
            "keydown",
            function (event) {

              if (
                event.key === "Enter"
              ) {

                window.location.href =
                  "inquiry.html";

              }

            }
          );

        }

      }
    );


    /* =====================================================
       HERO 3D PARALLAX
    ===================================================== */

    const hero =
      document.querySelector(
        ".hero"
      );


    const content =
      document.querySelector(
        ".hero-content"
      );


    if (
      hero &&
      content &&
      !reducedMotion
    ) {

      hero.style.overflow =
        "hidden";


      hero.addEventListener(
        "pointermove",
        function (event) {

          if (
            event.pointerType !== "mouse"
          ) {
            return;
          }


          const x =
            event.clientX /
            window.innerWidth -
            0.5;


          const y =
            event.clientY /
            window.innerHeight -
            0.5;


          content.style.transform =
            "perspective(900px)" +
            " rotateX(" +
            (-y * 10) +
            "deg)" +
            " rotateY(" +
            (x * 16) +
            "deg)" +
            " translate(" +
            (x * 30) +
            "px," +
            (y * 20) +
            "px)";

        }
      );


      hero.addEventListener(
        "pointerleave",
        function () {

          content.style.transform =
            "";

        }
      );


      /* -----------------------------------------------
         HERO VIDEO PARALLAX
      ----------------------------------------------- */

      const video =
        hero.querySelector(
          "video"
        );


      if (video) {

        window.addEventListener(
          "scroll",
          function () {

            if (
              window.scrollY <
              hero.offsetHeight * 1.5
            ) {

              video.style.translate =
                "0 " +
                window.scrollY * 0.3 +
                "px";

            }

          },
          {
            passive: true
          }
        );

      }

    }

  }


  /* =======================================================
     START AFTER DOM LOAD
  ======================================================= */

  if (
    document.readyState === "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      startMotion
    );

  } else {

    startMotion();

  }

})();