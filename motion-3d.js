/* =========================================================
   PS PROPERTIES & CONSTRUCTION
   ADVANCED 3D MOTION ENGINE
   ---------------------------------------------------------
   Features:
   - 3D navigation wave
   - Interactive 3D logo
   - Logo lightbox
   - 3D service/property/why cards
   - Dynamic card detection
   - Hero parallax
   - Mouse depth tracking
   - Scroll-based motion
   - Magnetic buttons
   - Glare effects
   - Page entrance motion
   - Reduced-motion support
   - No external library required
========================================================= */

(function () {
  "use strict";

  /* =======================================================
     CONFIG
  ======================================================= */

  const CONFIG = {
    cardTilt: 18,
    logoTilt: 20,
    heroTilt: 10,
    magneticStrength: 0.18,
    scrollParallax: 0.18
  };


  /* =======================================================
     GLOBAL STATE
  ======================================================= */

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  let motionStarted = false;


  /* =======================================================
     START MOTION
  ======================================================= */

  function startMotion() {

    if (motionStarted) {
      return;
    }

    motionStarted = true;


    injectMotionStyles();


    if (reducedMotion) {

      document.documentElement.classList.add(
        "motion-reduced"
      );

      return;

    }


    initPageEntrance();

    initNavigationWave();

    initLogo3D();

    init3DCards();

    initHeroParallax();

    initMagneticButtons();

    initScrollDepth();

    initDynamicCards();

    initGlobalPointerGlow();

  }


  /* =======================================================
     INJECT MOTION CSS
  ======================================================= */

  function injectMotionStyles() {

    if (
      document.getElementById(
        "ps-motion-engine-style"
      )
    ) {
      return;
    }


    const style =
      document.createElement("style");


    style.id =
      "ps-motion-engine-style";


    style.textContent = `

      /* =================================================
         GLOBAL MOTION
      ================================================= */

      html {
        scroll-behavior: smooth;
      }


      body {
        perspective: 1600px;
      }


      main {
        overflow-x: clip;
      }


      /* =================================================
         PAGE ENTRANCE
      ================================================= */

      body.ps-page-ready {
        opacity: 1;
      }


      body.ps-page-loading {
        overflow: hidden;
      }


      /* =================================================
         NAVIGATION
      ================================================= */

      .desktop-nav .nav-link,
      .mobile-nav .nav-link {

        position: relative;

        transform-origin: center center;

        transform-style: preserve-3d;

        will-change: transform;

        -webkit-tap-highlight-color: transparent;

        transition:
          transform .18s ease,
          box-shadow .18s ease,
          background-color .18s ease;

      }


      @media (hover: hover) and (pointer: fine) {

        .desktop-nav .nav-link:hover {

          transform:
            translateY(-3px)
            scale(1.025);

          z-index: 10;

        }

      }


      .nav-link.nav-wave-active {

        animation:
          psNavWave .55s cubic-bezier(
            .16,
            1,
            .3,
            1
          );

      }


      @keyframes psNavWave {

        0% {
          transform:
            translateY(0)
            rotateZ(0)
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
            translateY(-4px)
            rotateZ(3deg)
            scale(1.045);
        }

        45% {
          transform:
            translateY(-3px)
            rotateZ(-2deg)
            scale(1.035);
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
            rotateZ(0)
            scale(1);
        }

      }


      /* =================================================
         LOGO 3D
      ================================================= */

      .logo {

        position: relative;

        perspective: 1000px;

        transform-style: preserve-3d;

        cursor: pointer;

        -webkit-tap-highlight-color: transparent;

      }


      .logo-img {

        transform-style: preserve-3d;

        transform-origin: center center;

        will-change: transform;

        backface-visibility: hidden;

        transition:
          transform .35s cubic-bezier(
            .16,
            1,
            .3,
            1
          ),
          filter .35s ease,
          box-shadow .35s ease;

      }


      .logo:hover .logo-img {

        transform:
          perspective(900px)
          rotateX(8deg)
          rotateY(-12deg)
          translateZ(18px)
          scale(1.07);

        filter:
          drop-shadow(
            0 15px 22px rgba(0,0,0,.28)
          );

      }


      .logo:active .logo-img {

        transform:
          perspective(900px)
          rotateX(-5deg)
          rotateY(8deg)
          translateZ(8px)
          scale(.95);

      }


      .logo.logo-3d-active .logo-img {

        transform:
          perspective(800px)
          rotateX(0)
          rotateY(0)
          translateZ(28px)
          scale(1.12);

        filter:
          drop-shadow(
            0 20px 35px rgba(0,0,0,.4)
          );

      }


      /* =================================================
         LOGO SHINE
      ================================================= */

      .logo::after {

        content: "";

        position: absolute;

        width: 34px;

        height: 150%;

        left: -80px;

        top: -25%;

        pointer-events: none;

        opacity: 0;

        transform: skewX(-20deg);

        background:
          linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.48),
            transparent
          );

        transition:
          left .7s ease,
          opacity .2s ease;

      }


      .logo:hover::after {

        left: 120%;

        opacity: 1;

      }


      /* =================================================
         LOGO LIGHTBOX
      ================================================= */

      .logo-lightbox {

        position: fixed;

        inset: 0;

        z-index: 99999;

        display: flex;

        align-items: center;

        justify-content: center;

        padding: 20px;

        opacity: 0;

        visibility: hidden;

        background:
          rgba(5,12,30,.84);

        backdrop-filter:
          blur(12px);

        -webkit-backdrop-filter:
          blur(12px);

        transition:
          opacity .3s ease,
          visibility .3s ease;

      }


      .logo-lightbox.open {

        opacity: 1;

        visibility: visible;

      }


      .logo-lightbox-content {

        position: relative;

        width:
          min(440px, 85vw);

        padding: 24px;

        transform:
          perspective(1200px)
          rotateX(-18deg)
          rotateY(18deg)
          scale(.72);

        opacity: 0;

        transition:
          transform .6s cubic-bezier(
            .16,
            1,
            .3,
            1
          ),
          opacity .4s ease;

      }


      .logo-lightbox.open
      .logo-lightbox-content {

        transform:
          perspective(1200px)
          rotateX(0)
          rotateY(0)
          scale(1);

        opacity: 1;

      }


      .logo-lightbox-content img {

        display: block;

        width: 100%;

        max-height: 72vh;

        object-fit: contain;

        border-radius: 20px;

        background: #000;

        box-shadow:
          0 35px 100px rgba(0,0,0,.6);

        transform:
          translateZ(35px);

      }


      .logo-lightbox-close {

        position: absolute;

        top: 0;

        right: 0;

        width: 44px;

        height: 44px;

        display: flex;

        align-items: center;

        justify-content: center;

        border:
          1px solid rgba(
            255,
            255,
            255,
            .3
          );

        border-radius: 50%;

        color: #fff;

        background:
          rgba(0,0,0,.6);

        font-size: 28px;

        cursor: pointer;

        z-index: 5;

        transition:
          transform .25s ease,
          background .25s ease;

      }


      .logo-lightbox-close:hover {

        transform:
          rotate(90deg)
          scale(1.08);

        background:
          rgba(201,162,77,.95);

      }


      /* =================================================
         3D CARDS
      ================================================= */

      .m3d-card {

        position: relative;

        transform-style: preserve-3d;

        will-change: transform;

        transition:
          transform .16s ease-out,
          box-shadow .3s ease,
          border-color .3s ease;

      }


      .m3d-card.m3d-active {

        z-index: 5;

        box-shadow:
          0 30px 70px rgba(
            24,
            45,
            99,
            .22
          );

      }


      .m3d-glare {

        position: absolute;

        inset: 0;

        z-index: 4;

        border-radius: inherit;

        pointer-events: none;

        opacity: 0;

        transition:
          opacity .25s ease;

        mix-blend-mode:
          screen;

      }


      .m3d-card.m3d-active
      .m3d-glare {

        opacity: 1;

      }


      /* =================================================
         CARD DEPTH LAYER
      ================================================= */

      .m3d-card > * {

        transform-style: preserve-3d;

      }


      .m3d-card .service-icon,
      .m3d-card .why-icon {

        transform:
          translateZ(25px);

      }


      .m3d-card .property-card-img {

        transform:
          translateZ(12px);

      }


      /* =================================================
         SERVICE CTA
      ================================================= */

      .m3d-cta {

        display: inline-block;

        margin-top: 14px;

        color: #182d63;

        font-weight: 800;

        transform:
          translateZ(20px);

        transition:
          transform .3s ease;

      }


      .m3d-card.m3d-active
      .m3d-cta {

        transform:
          translateZ(30px)
          translateX(8px);

      }


      /* =================================================
         FLOATING ICONS
      ================================================= */

      .service-icon,
      .why-icon {

        transform-style: preserve-3d;

      }


      /* =================================================
         HERO
      ================================================= */

      .hero {

        transform-style:
          preserve-3d;

      }


      .hero-content {

        transform-style:
          preserve-3d;

        will-change:
          transform;

      }


      .hero-orb {

        transform-style:
          preserve-3d;

        will-change:
          transform;

      }


      /* =================================================
         BUTTONS
      ================================================= */

      .btn {

        transform-style:
          preserve-3d;

        will-change:
          transform;

        transition:
          transform .2s ease,
          box-shadow .2s ease;

      }


      .btn:hover {

        transform:
          translateY(-4px)
          translateZ(8px);

      }


      /* =================================================
         MAGNETIC BUTTON
      ================================================= */

      .ps-magnetic {

        will-change:
          transform;

      }


      /* =================================================
         GLOBAL POINTER LIGHT
      ================================================= */

      .ps-pointer-light {

        position: fixed;

        width: 420px;

        height: 420px;

        left: 0;

        top: 0;

        z-index: -1;

        pointer-events: none;

        border-radius: 50%;

        opacity: .07;

        filter: blur(70px);

        background:
          radial-gradient(
            circle,
            #d4af37 0%,
            transparent 68%
          );

        transform:
          translate3d(
            -50%,
            -50%,
            0
          );

        transition:
          opacity .4s ease;

      }


      /* =================================================
         SCROLL DEPTH
      ================================================= */

      .ps-scroll-depth {

        transform:
          translate3d(
            0,
            var(--ps-depth, 0px),
            0
          );

        will-change:
          transform;

      }


      /* =================================================
         REDUCED MOTION
      ================================================= */

      .motion-reduced *,
      .motion-reduced *::before,
      .motion-reduced *::after {

        animation-duration:
          .01ms !important;

        animation-iteration-count:
          1 !important;

        scroll-behavior:
          auto !important;

        transition-duration:
          .01ms !important;

      }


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
            min(350px, 88vw);

        }

      }

    `;


    document.head.appendChild(
      style
    );

  }


  /* =======================================================
     PAGE ENTRANCE
  ======================================================= */

  function initPageEntrance() {

    document.body.classList.add(
      "ps-page-loading"
    );


    requestAnimationFrame(
      function () {

        requestAnimationFrame(
          function () {

            document.body.classList.remove(
              "ps-page-loading"
            );

            document.body.classList.add(
              "ps-page-ready"
            );

          }
        );

      }
    );

  }


  /* =======================================================
     NAVIGATION WAVE
  ======================================================= */

  function initNavigationWave() {

    const navButtons =
      document.querySelectorAll(
        ".desktop-nav .nav-link, .mobile-nav .nav-link"
      );


    navButtons.forEach(
      function (button) {

        function triggerWave() {

          button.classList.remove(
            "nav-wave-active"
          );

          void button.offsetWidth;

          button.classList.add(
            "nav-wave-active"
          );

        }


        button.addEventListener(
          "mouseenter",
          triggerWave
        );


        button.addEventListener(
          "focus",
          triggerWave
        );


        button.addEventListener(
          "mouseleave",
          function () {

            button.classList.remove(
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


        button.addEventListener(
          "pointerdown",
          function (event) {

            if (
              event.pointerType === "touch" ||
              event.pointerType === "pen"
            ) {

              triggerWave();


              window.setTimeout(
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

      }
    );

  }


  /* =======================================================
     LOGO 3D
  ======================================================= */

  function initLogo3D() {

    const headerLogo =
      document.querySelector(
        ".site-header .logo"
      );


    const footerLogo =
      document.querySelector(
        ".footer-brand"
      );


    const logoTargets = [];


    if (headerLogo) {
      logoTargets.push(
        headerLogo
      );
    }


    if (footerLogo) {
      logoTargets.push(
        footerLogo
      );
    }


    if (!logoTargets.length) {
      return;
    }


    createLogoLightbox(
      logoTargets
    );

  }


  /* =======================================================
     CREATE LOGO LIGHTBOX
  ======================================================= */

  function createLogoLightbox(
    logoTargets
  ) {

    let lightbox =
      document.querySelector(
        ".logo-lightbox"
      );


    if (!lightbox) {

      lightbox =
        document.createElement(
          "div"
        );

      lightbox.className =
        "logo-lightbox";


      lightbox.innerHTML = `

        <div
          class="logo-lightbox-content"
        >

          <button
            type="button"
            class="logo-lightbox-close"
            aria-label="Close logo preview"
          >
            &times;
          </button>

          <img
            src="images/logo.jpeg"
            alt="PS Properties & Construction Logo"
          >

        </div>

      `;


      document.body.appendChild(
        lightbox
      );

    }


    const content =
      lightbox.querySelector(
        ".logo-lightbox-content"
      );


    const closeButton =
      lightbox.querySelector(
        ".logo-lightbox-close"
      );


    function openLogo() {

      lightbox.classList.add(
        "open"
      );

      document.body.style.overflow =
        "hidden";

    }


    function closeLogo() {

      lightbox.classList.remove(
        "open"
      );

      document.body.style.overflow =
        "";

    }


    logoTargets.forEach(
      function (logo) {

        const image =
          logo.querySelector(
            ".logo-img"
          );


        if (!image) {
          return;
        }


        /* -----------------------------------------------
           POINTER 3D TRACKING
        ----------------------------------------------- */

        logo.addEventListener(
          "pointermove",
          function (event) {

            if (
              event.pointerType !== "mouse"
            ) {
              return;
            }


            const rect =
              logo.getBoundingClientRect();


            const x =
              (
                event.clientX -
                rect.left
              ) /
              rect.width -
              .5;


            const y =
              (
                event.clientY -
                rect.top
              ) /
              rect.height -
              .5;


            image.style.transform =
              "perspective(900px)" +
              " rotateX(" +
              (-y * 14) +
              "deg)" +
              " rotateY(" +
              (x * CONFIG.logoTilt) +
              "deg)" +
              " translateZ(20px)" +
              " scale(1.07)";

          }
        );


        logo.addEventListener(
          "pointerleave",
          function () {

            image.style.transform =
              "";

          }
        );


        /* -----------------------------------------------
           CLICK
        ----------------------------------------------- */

        logo.addEventListener(
          "click",
          function (event) {

            event.preventDefault();

            openLogo();

          }
        );

      }
    );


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


    /* -----------------------------------------------
       LIGHTBOX IMAGE 3D
    ----------------------------------------------- */

    if (content) {

      content.addEventListener(
        "pointermove",
        function (event) {

          if (
            event.pointerType !== "mouse"
          ) {
            return;
          }


          const rect =
            content.getBoundingClientRect();


          const x =
            (
              event.clientX -
              rect.left
            ) /
            rect.width -
            .5;


          const y =
            (
              event.clientY -
              rect.top
            ) /
            rect.height -
            .5;


          content.style.transform =
            "perspective(1200px)" +
            " rotateX(" +
            (-y * 8) +
            "deg)" +
            " rotateY(" +
            (x * 10) +
            "deg)" +
            " scale(1.01)";

        }
      );


      content.addEventListener(
        "pointerleave",
        function () {

          content.style.transform =
            "";

        }
      );

    }

  }


  /* =======================================================
     3D CARDS
  ======================================================= */

  function init3DCards() {

    const cards =
      document.querySelectorAll(
        ".service-card, " +
        ".why-card, " +
        ".property-card, " +
        ".feature-card, " +
        ".contact-info-card, " +
        ".inquiry-card"
      );


    cards.forEach(
      setup3DCard
    );

  }


  /* =======================================================
     SETUP INDIVIDUAL CARD
  ======================================================= */

  function setup3DCard(
    card
  ) {

    if (
      card.dataset.m3dInitialized ===
      "true"
    ) {

      return;

    }


    card.dataset.m3dInitialized =
      "true";


    card.classList.add(
      "m3d-card"
    );


    const glare =
      document.createElement(
        "span"
      );


    glare.className =
      "m3d-glare";


    card.appendChild(
      glare
    );


    function tilt(event) {

      if (
        event.pointerType &&
        event.pointerType !== "mouse"
      ) {

        return;

      }


      const rect =
        card.getBoundingClientRect();


      if (
        !rect.width ||
        !rect.height
      ) {

        return;

      }


      const x =
        (
          event.clientX -
          rect.left
        ) /
        rect.width -
        .5;


      const y =
        (
          event.clientY -
          rect.top
        ) /
        rect.height -
        .5;


      const rotateX =
        -y *
        CONFIG.cardTilt;


      const rotateY =
        x *
        CONFIG.cardTilt;


      card.classList.add(
        "m3d-active"
      );


      card.style.transform =
        "perspective(900px)" +
        " translateY(-8px)" +
        " rotateX(" +
        rotateX +
        "deg)" +
        " rotateY(" +
        rotateY +
        "deg)" +
        " scale(1.025)";


      glare.style.background =
        "radial-gradient(" +
        "circle at " +
        ((x + .5) * 100) +
        "% " +
        ((y + .5) * 100) +
        "%, " +
        "rgba(212,175,55,.28), " +
        "transparent 58%)";

    }


    function reset() {

      card.classList.remove(
        "m3d-active"
      );


      card.style.transform =
        "";

    }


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

  }


  /* =======================================================
     HERO PARALLAX
  ======================================================= */

  function initHeroParallax() {

    const hero =
      document.querySelector(
        ".hero"
      );


    if (!hero) {
      return;
    }


    const content =
      hero.querySelector(
        ".hero-content"
      );


    const video =
      hero.querySelector(
        ".hero-video, video"
      );


    const orbs =
      hero.querySelectorAll(
        ".hero-orb"
      );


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
          .5;


        const y =
          event.clientY /
          window.innerHeight -
          .5;


        if (content) {

          content.style.transform =
            "perspective(1200px)" +
            " rotateX(" +
            (-y * CONFIG.heroTilt) +
            "deg)" +
            " rotateY(" +
            (x * 14) +
            "deg)" +
            " translate3d(" +
            (x * 20) +
            "px," +
            (y * 15) +
            "px,0)";

        }


        if (orbs.length) {

          orbs.forEach(
            function (orb, index) {

              const depth =
                (index + 1) *
                8;


              orb.style.transform =
                "translate3d(" +
                (x * depth) +
                "px," +
                (y * depth) +
                "px,0)";

            }
          );

        }

      }
    );


    hero.addEventListener(
      "pointerleave",
      function () {

        if (content) {

          content.style.transform =
            "";

        }


        orbs.forEach(
          function (orb) {

            orb.style.transform =
              "";

          }
        );

      }
    );


    /* -----------------------------------------------
       HERO VIDEO SCROLL DEPTH
    ----------------------------------------------- */

    if (video) {

      let ticking = false;


      function updateVideoDepth() {

        const rect =
          hero.getBoundingClientRect();


        const progress =
          Math.max(
            0,
            Math.min(
              1,
              -rect.top /
              Math.max(
                1,
                hero.offsetHeight
              )
            )
          );


        video.style.transform =
          "scale(1.08) " +
          "translate3d(0," +
          (progress * 45) +
          "px,0)";


        ticking = false;

      }


      window.addEventListener(
        "scroll",
        function () {

          if (!ticking) {

            requestAnimationFrame(
              updateVideoDepth
            );

            ticking = true;

          }

        },
        {
          passive: true
        }
      );

    }

  }


  /* =======================================================
     MAGNETIC BUTTONS
  ======================================================= */

  function initMagneticButtons() {

    const buttons =
      document.querySelectorAll(
        ".btn, " +
        ".nav-cta, " +
        ".nav-call, " +
        ".whatsapp-fab"
      );


    buttons.forEach(
      function (button) {

        button.classList.add(
          "ps-magnetic"
        );


        button.addEventListener(
          "pointermove",
          function (event) {

            if (
              event.pointerType !== "mouse"
            ) {

              return;

            }


            const rect =
              button.getBoundingClientRect();


            const x =
              event.clientX -
              (
                rect.left +
                rect.width / 2
              );


            const y =
              event.clientY -
              (
                rect.top +
                rect.height / 2
              );


            button.style.transform =
              "translate(" +
              (
                x *
                CONFIG.magneticStrength
              ) +
              "px," +
              (
                y *
                CONFIG.magneticStrength
              ) +
              "px)";

          }
        );


        button.addEventListener(
          "pointerleave",
          function () {

            button.style.transform =
              "";

          }
        );

      }
    );

  }


  /* =======================================================
     SCROLL DEPTH
  ======================================================= */

  function initScrollDepth() {

    const elements =
      document.querySelectorAll(
        ".section, " +
        ".page-hero, " +
        ".about-image, " +
        ".cta-section"
      );


    elements.forEach(
      function (element) {

        element.classList.add(
          "ps-scroll-depth"
        );

      }
    );


    let ticking =
      false;


    function updateDepth() {

      const viewportHeight =
        window.innerHeight;


      elements.forEach(
        function (element) {

          const rect =
            element.getBoundingClientRect();


          const center =
            rect.top +
            rect.height / 2;


          const distance =
            center -
            viewportHeight / 2;


          const depth =
            Math.max(
              -25,
              Math.min(
                25,
                distance *
                CONFIG.scrollParallax
              )
            );


          element.style.setProperty(
            "--ps-depth",
            depth + "px"
          );

        }
      );


      ticking = false;

    }


    window.addEventListener(
      "scroll",
      function () {

        if (!ticking) {

          requestAnimationFrame(
            updateDepth
          );

          ticking = true;

        }

      },
      {
        passive: true
      }
    );


    updateDepth();

  }


  /* =======================================================
     DYNAMIC PROPERTY CARDS
  ======================================================= */

  function initDynamicCards() {

    const grid =
      document.querySelector(
        "#featuredGrid, " +
        "#propertyGrid, " +
        ".properties-grid"
      );


    if (!grid) {
      return;
    }


    const observer =
      new MutationObserver(
        function (mutations) {

          mutations.forEach(
            function (mutation) {

              mutation.addedNodes.forEach(
                function (node) {

                  if (
                    node.nodeType !==
                    Node.ELEMENT_NODE
                  ) {

                    return;

                  }


                  const cards =
                    node.matches &&
                    node.matches(
                      ".property-card"
                    )
                      ? [node]
                      : node.querySelectorAll
                        ? node.querySelectorAll(
                            ".property-card"
                          )
                        : [];


                  cards.forEach(
                    setup3DCard
                  );

                }
              );

            }
          );

        }
      );


    observer.observe(
      grid,
      {
        childList: true,
        subtree: true
      }
    );

  }


  /* =======================================================
     GLOBAL POINTER LIGHT
  ======================================================= */

  function initGlobalPointerGlow() {

    const glow =
      document.createElement(
        "div"
      );


    glow.className =
      "ps-pointer-light";


    document.body.appendChild(
      glow
    );


    let x =
      window.innerWidth / 2;


    let y =
      window.innerHeight / 2;


    let targetX =
      x;


    let targetY =
      y;


    document.addEventListener(
      "pointermove",
      function (event) {

        if (
          event.pointerType !== "mouse"
        ) {

          return;

        }


        targetX =
          event.clientX;


        targetY =
          event.clientY;

      }
    );


    function animateGlow() {

      x +=
        (targetX - x) *
        .08;


      y +=
        (targetY - y) *
        .08;


      glow.style.left =
        x + "px";


      glow.style.top =
        y + "px";


      requestAnimationFrame(
        animateGlow
      );

    }


    animateGlow();

  }


  /* =======================================================
     START
  ======================================================= */

  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      startMotion
    );

  } else {

    startMotion();

  }

})();