/* ============================================================
   PS PROPERTIES & CONSTRUCTION
   MAIN WEBSITE SCRIPT
   Features:
   - 3D page entrance
   - 3D property card tilt
   - 3D mouse-follow depth
   - Scroll reveal animations
   - Sticky header
   - Mobile navigation
   - Property search and filters
   - Quick search buttons
   - Property detail modal
   - WhatsApp inquiry form
   - Animated property counter
   - 3D logo interaction
   - Magnetic buttons
   - Hero parallax
   - Smooth micro-interactions
   - Accessibility / reduced-motion support
============================================================ */

(() => {
  "use strict";

  /* ============================================================
     1. WEBSITE SETTINGS
  ============================================================ */

  const SITE = {
    brand: "PS Properties & Construction",
    whatsapp: "919520955695",
    fallbackImage: "images/placeholder.jpg"
  };

  const properties = Array.isArray(window.PROPERTIES)
    ? window.PROPERTIES
    : [];

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;


  /* ============================================================
     2. BASIC HELPERS
  ============================================================ */

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return entities[character];
    });
  }


  function normalise(value) {
    return String(value ?? "")
      .trim()
      .toLowerCase();
  }


  function safeImage(image) {
    return escapeHTML(
      image || SITE.fallbackImage
    );
  }


  function getWhatsAppURL(message = "") {
    const base =
      `https://wa.me/${SITE.whatsapp}`;

    return message
      ? `${base}?text=${encodeURIComponent(message)}`
      : base;
  }


  function openWhatsApp(message) {
    window.open(
      getWhatsAppURL(message),
      "_blank",
      "noopener,noreferrer"
    );
  }


  /* ============================================================
     3. PAGE LOADER — 3D ENTRANCE
  ============================================================ */

  function initPageLoader() {

    const loader =
      $("#pageLoader");

    if (!loader) return;


    document.body.classList.add(
      "page-loading"
    );


    let removed = false;


    const removeLoader = () => {

      if (removed) return;

      removed = true;

      loader.classList.add(
        "loader-hidden"
      );

      loader.setAttribute(
        "aria-hidden",
        "true"
      );

      document.body.classList.remove(
        "page-loading"
      );


      window.setTimeout(() => {

        if (loader.parentNode) {
          loader.remove();
        }

      }, reducedMotion ? 0 : 800);
    };


    if (document.readyState === "complete") {

      window.setTimeout(
        removeLoader,
        reducedMotion ? 0 : 500
      );

    } else {

      window.addEventListener(
        "load",
        () => {

          window.setTimeout(
            removeLoader,
            reducedMotion ? 0 : 500
          );

        },
        { once: true }
      );

    }


    /*
      Safety fallback.
      The loader can never remain on screen forever.
    */

    window.setTimeout(
      removeLoader,
      3500
    );
  }


  /* ============================================================
     4. STICKY HEADER
  ============================================================ */

  function initHeader() {

    const header =
      $("#siteHeader") ||
      $(".site-header");

    if (!header) return;


    const updateHeader = () => {

      header.classList.toggle(
        "scrolled",
        window.scrollY > 40
      );

    };


    updateHeader();


    window.addEventListener(
      "scroll",
      updateHeader,
      {
        passive: true
      }
    );
  }


  /* ============================================================
     5. MOBILE NAVIGATION
  ============================================================ */

  function initMobileNavigation() {

    const hamburger =
      $("#hamburger");

    const mobileNav =
      $("#mobileNav");


    if (!hamburger || !mobileNav) {
      return;
    }


    function closeMenu() {

      hamburger.classList.remove(
        "active"
      );

      hamburger.setAttribute(
        "aria-expanded",
        "false"
      );

      mobileNav.classList.remove(
        "open"
      );

      mobileNav.hidden = true;
    }


    function toggleMenu() {

      const isOpen =
        hamburger.getAttribute(
          "aria-expanded"
        ) === "true";


      if (isOpen) {

        closeMenu();

        return;

      }


      hamburger.classList.add(
        "active"
      );

      hamburger.setAttribute(
        "aria-expanded",
        "true"
      );

      mobileNav.hidden = false;


      requestAnimationFrame(() => {

        mobileNav.classList.add(
          "open"
        );

      });

    }


    hamburger.addEventListener(
      "click",
      toggleMenu
    );


    $$(".nav-link", mobileNav)
      .forEach(link => {

        link.addEventListener(
          "click",
          closeMenu
        );

      });


    document.addEventListener(
      "click",
      event => {

        if (
          !mobileNav.hidden &&
          !mobileNav.contains(event.target) &&
          !hamburger.contains(event.target)
        ) {

          closeMenu();

        }

      }
    );


    document.addEventListener(
      "keydown",
      event => {

        if (
          event.key === "Escape"
        ) {

          closeMenu();

        }

      }
    );


    window.addEventListener(
      "resize",
      () => {

        if (
          window.innerWidth > 1200
        ) {

          closeMenu();

        }

      }
    );
  }


  /* ============================================================
     6. SCROLL REVEAL ANIMATIONS
  ============================================================ */

  function initScrollReveal() {

    const revealElements =
      $$(".reveal");


    if (!revealElements.length) {
      return;
    }


    /*
      Respect the user's system accessibility
      preference.
    */

    if (
      !("IntersectionObserver" in window) ||
      reducedMotion
    ) {

      revealElements.forEach(
        element => {

          element.classList.add(
            "is-visible"
          );

        }
      );

      return;
    }


    const observer =
      new IntersectionObserver(
        (entries, currentObserver) => {

          entries.forEach(entry => {

            if (
              !entry.isIntersecting
            ) {
              return;
            }


            entry.target.classList.add(
              "is-visible"
            );


            currentObserver.unobserve(
              entry.target
            );

          });

        },
        {
          threshold: 0.12,
          rootMargin:
            "0px 0px -45px 0px"
        }
      );


    revealElements.forEach(
      element => {

        observer.observe(
          element
        );

      }
    );
  }


  /* ============================================================
     7. 3D PROPERTY CARD MOTION
  ============================================================ */

  function initPropertyCardMotion() {

    if (
      !finePointer ||
      reducedMotion
    ) {
      return;
    }


    const maxRotate = 6;


    document.addEventListener(
      "pointermove",
      event => {

        const card =
          event.target.closest(
            ".property-card"
          );


        if (!card) return;


        const bounds =
          card.getBoundingClientRect();


        /*
          Ignore cards which are completely
          outside the viewport.
        */

        if (
          bounds.bottom < 0 ||
          bounds.top > window.innerHeight
        ) {
          return;
        }


        const x =
          event.clientX -
          bounds.left;


        const y =
          event.clientY -
          bounds.top;


        const centerX =
          bounds.width / 2;


        const centerY =
          bounds.height / 2;


        let rotateY =
          ((x - centerX) /
            centerX) *
          maxRotate;


        let rotateX =
          ((centerY - y) /
            centerY) *
          maxRotate;


        /*
          Prevent extreme values.
        */

        rotateX =
          Math.max(
            -maxRotate,
            Math.min(
              maxRotate,
              rotateX
            )
          );


        rotateY =
          Math.max(
            -maxRotate,
            Math.min(
              maxRotate,
              rotateY
            )
          );


        card.style.transform = `
          perspective(1000px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          translateY(-7px)
          scale3d(1.015, 1.015, 1.015)
        `;


        /*
          Dynamic light position.
          CSS can use these variables for a shine.
        */

        card.style.setProperty(
          "--mouse-x",
          `${x}px`
        );

        card.style.setProperty(
          "--mouse-y",
          `${y}px`
        );


        card.style.boxShadow =
          "0 25px 55px rgba(0,0,0,.16)";

      }
    );


    document.addEventListener(
      "pointerout",
      event => {

        const card =
          event.target.closest(
            ".property-card"
          );


        if (!card) return;


        if (
          event.relatedTarget &&
          card.contains(
            event.relatedTarget
          )
        ) {
          return;
        }


        card.style.transform =
          "";


        card.style.boxShadow =
          "";

      }
    );
  }


  /* ============================================================
     8. HOMEPAGE PROPERTY SEARCH
  ============================================================ */

  function initHomepageSearch() {

    const searchForm =
      $("#searchForm") ||
      $("form[data-property-search]");


    if (!searchForm) {
      return;
    }


    searchForm.addEventListener(
      "submit",
      event => {

        event.preventDefault();


        const purpose =
          $('[name="purpose"]',
            searchForm)?.value ||
          $("#search-purpose")?.value ||
          "";


        const type =
          $('[name="type"]',
            searchForm)?.value ||
          $("#search-type")?.value ||
          "";


        const budget =
          $('[name="budget"]',
            searchForm)?.value ||
          $("#search-budget")?.value ||
          "";


        const params =
          new URLSearchParams();


        if (
          purpose &&
          purpose !== "all"
        ) {

          params.set(
            "purpose",
            purpose
          );

        }


        if (
          type &&
          type !== "all"
        ) {

          params.set(
            "type",
            type
          );

        }


        if (
          budget &&
          budget !== "all"
        ) {

          params.set(
            "budget",
            budget
          );

        }


        const query =
          params.toString();


        window.location.href =
          query
            ? `properties.html?${query}`
            : "properties.html";

      }
    );
  }


  /* ============================================================
     9. PROPERTY PRICE CONVERSION
  ============================================================ */

  function priceNumber(price) {

    if (
      typeof price === "number"
    ) {

      return price;

    }


    const value =
      normalise(price)
        .replace(/,/g, "")
        .replace(/₹/g, "")
        .replace(
          /\/month|per month|monthly/g,
          ""
        )
        .trim();


    const number =
      parseFloat(
        value.replace(
          /[^\d.]/g,
          ""
        )
      );


    if (
      !Number.isFinite(number)
    ) {

      return 0;

    }


    if (
      /\b(cr|crore|crores)\b/
        .test(value)
    ) {

      return number *
        10000000;

    }


    if (
      /\b(l|lac|lakh|lakhs)\b/
        .test(value)
    ) {

      return number *
        100000;

    }


    if (
      /\bk\b/.test(value)
    ) {

      return number *
        1000;

    }


    return number;
  }


  /* ============================================================
     10. PROPERTY CARD DESIGN
  ============================================================ */

  function buildCard(property) {

    const id =
      escapeHTML(
        property.id
      );


    const title =
      escapeHTML(
        property.title
      );


    const location =
      escapeHTML(
        property.location
      );


    const price =
      escapeHTML(
        property.price
      );


    const area =
      escapeHTML(
        property.area
      );


    const type =
      escapeHTML(
        property.type
      );


    const status =
      normalise(
        property.status
      );


    const image =
      safeImage(
        property.image
      );


    const statusLabel =
      status === "rent"
        ? "For Rent"
        : "For Sale";


    const isSample =
      property.isSample
        ? `<span class="sample-badge">
             Sample Listing
           </span>`
        : "";


    const specifications =
      [];


    if (
      property.bedrooms !== null &&
      property.bedrooms !== undefined
    ) {

      specifications.push(`
        <span class="property-spec">
          <i class="fa-solid fa-bed"></i>
          ${escapeHTML(
            property.bedrooms
          )} Beds
        </span>
      `);

    }


    if (
      property.bathrooms !== null &&
      property.bathrooms !== undefined
    ) {

      specifications.push(`
        <span class="property-spec">
          <i class="fa-solid fa-bath"></i>
          ${escapeHTML(
            property.bathrooms
          )} Baths
        </span>
      `);

    }


    if (area) {

      specifications.push(`
        <span class="property-spec">
          <i class="fa-solid fa-ruler-combined"></i>
          ${area}
        </span>
      `);

    }


    return `

      <article
        class="property-card reveal"
        data-property-id="${id}"
        tabindex="0"
        aria-label="View details for ${title}"
      >

        <div class="property-card-img">

          <img
            src="${image}"
            alt="${title}"
            loading="lazy"
            onerror="
              this.onerror=null;
              this.src='${SITE.fallbackImage}'
            "
          >


          <div class="property-card-shine"></div>


          <div class="property-card-badges">

            <span class="property-badge ${status}">
              ${statusLabel}
            </span>

            ${isSample}

          </div>

        </div>


        <div class="property-card-body">

          <div class="property-card-top">

            <span class="property-type">
              ${type}
            </span>

          </div>


          <h3 class="property-card-title">
            ${title}
          </h3>


          <p class="property-card-location">

            <i class="fa-solid fa-location-dot"></i>

            ${location}

          </p>


          <div class="property-card-price">
            ${price}
          </div>


          <div class="property-card-meta">
            ${specifications.join("")}
          </div>


          <button
            type="button"
            class="btn btn-gold view-btn"
            data-id="${id}"
            aria-label="View details for ${title}"
          >

            View Details

            <i class="fa-solid fa-arrow-right"></i>

          </button>

        </div>

      </article>

    `;
  }


  /* ============================================================
     11. RENDER PROPERTY GRIDS
  ============================================================ */

  function renderPropertyGrid(
    container,
    items
  ) {

    if (!container) {
      return;
    }


    container.innerHTML =
      items
        .map(buildCard)
        .join("");


    /*
      Give the browser one frame to paint
      before revealing cards.
    */

    requestAnimationFrame(() => {

      $$(".reveal", container)
        .forEach(
          (element, index) => {

            if (reducedMotion) {

              element.classList.add(
                "is-visible"
              );

              return;

            }


            window.setTimeout(
              () => {

                element.classList.add(
                  "is-visible"
                );

              },
              Math.min(
                index * 65,
                450
              )
            );

          }
        );

    });

  }


  function renderFeaturedProperties() {

    const featuredGrid =
      $("#featuredGrid") ||
      $("#featuredProperties");


    if (!featuredGrid) {
      return;
    }


    renderPropertyGrid(
      featuredGrid,
      properties.slice(0, 4)
    );
  }


  /* ============================================================
     12. PROPERTY FILTERS
  ============================================================ */

  const BUDGETS = {

    "under-10l": {
      min: 0,
      max: 1000000,
      purpose: "sale"
    },


    "10l-25l": {
      min: 1000000,
      max: 2500000,
      purpose: "sale"
    },


    "25l-50l": {
      min: 2500000,
      max: 5000000,
      purpose: "sale"
    },


    "50l-1cr": {
      min: 5000000,
      max: 10000000,
      purpose: "sale"
    },


    "above-1cr": {
      min: 10000000,
      max: Infinity,
      purpose: "sale"
    },


    "under-10k": {
      min: 0,
      max: 10000,
      purpose: "rent"
    },


    "10k-20k": {
      min: 10000,
      max: 20000,
      purpose: "rent"
    },


    "above-20k": {
      min: 20000,
      max: Infinity,
      purpose: "rent"
    }

  };


  function initPropertyFilters() {

    const grid =
      $("#propertiesGrid");


    if (!grid) {
      return;
    }


    const purposeSelect =
      $("#f-purpose");


    const typeSelect =
      $("#f-type");


    const budgetSelect =
      $("#f-budget");


    const applyButton =
      $("#applyFilters");


    const clearButton =
      $("#clearFilters");


    const noResults =
      $("#noResults");


    const propertyCount =
      $("#propertyCount");


    function updateCount(count) {

      if (!propertyCount) {
        return;
      }


      propertyCount.innerHTML = `
        <strong>${count}</strong>
        ${count === 1
          ? "Property"
          : "Properties"}
        Available
      `;

    }


    function getFilters() {

      return {

        purpose:
          normalise(
            purposeSelect?.value
          ),

        type:
          normalise(
            typeSelect?.value
          ),

        budget:
          normalise(
            budgetSelect?.value
          )

      };

    }


    function matchesBudget(
      property,
      budgetKey
    ) {

      if (!budgetKey) {
        return true;
      }


      const range =
        BUDGETS[budgetKey];


      if (!range) {
        return true;
      }


      const price =
        priceNumber(
          property.price
        );


      if (!price) {
        return false;
      }


      const propertyPurpose =
        normalise(
          property.status
        );


      /*
        If the user chooses a sale budget,
        rental properties should not appear,
        and vice versa.
      */

      if (
        range.purpose !==
        propertyPurpose
      ) {

        return false;

      }


      return (
        price >= range.min &&
        price <= range.max
      );

    }


    function applyFilters() {

      const filters =
        getFilters();


      const filtered =
        properties.filter(
          property => {

            const propertyPurpose =
              normalise(
                property.status
              );


            const propertyType =
              normalise(
                property.type
              );


            const matchesPurpose =
              !filters.purpose ||
              filters.purpose === "all" ||
              propertyPurpose ===
                filters.purpose;


            const matchesType =
              !filters.type ||
              filters.type === "all" ||
              propertyType ===
                filters.type;


            const budgetMatch =
              matchesBudget(
                property,
                filters.budget
              );


            return (
              matchesPurpose &&
              matchesType &&
              budgetMatch
            );

          }
        );


      renderPropertyGrid(
        grid,
        filtered
      );


      updateCount(
        filtered.length
      );


      if (noResults) {

        noResults.hidden =
          filtered.length !== 0;

      }


      /*
        Keep URL synchronized
        with current filters.
      */

      const params =
        new URLSearchParams();


      if (
        filters.purpose &&
        filters.purpose !== "all"
      ) {

        params.set(
          "purpose",
          filters.purpose
        );

      }


      if (
        filters.type &&
        filters.type !== "all"
      ) {

        params.set(
          "type",
          filters.type
        );

      }


      if (filters.budget) {

        params.set(
          "budget",
          filters.budget
        );

      }


      const query =
        params.toString();


      const newURL =
        query
          ? `${window.location.pathname}?${query}`
          : window.location.pathname;


      window.history.replaceState(
        {},
        "",
        newURL
      );

    }


    function clearFilters() {

      if (purposeSelect) {
        purposeSelect.value = "";
      }


      if (typeSelect) {
        typeSelect.value = "";
      }


      if (budgetSelect) {
        budgetSelect.value = "";
      }


      $$(".quick-filter")
        .forEach(button => {
          button.classList.remove(
            "active"
          );
        });


      applyFilters();

    }


    /*
      Read filters from URL.
    */

    const params =
      new URLSearchParams(
        window.location.search
      );


    const urlPurpose =
      params.get("purpose");


    const urlType =
      params.get("type");


    const urlBudget =
      params.get("budget");


    if (
      purposeSelect &&
      urlPurpose &&
      [...purposeSelect.options]
        .some(
          option =>
            option.value ===
            urlPurpose
        )
    ) {

      purposeSelect.value =
        urlPurpose;

    }


    if (
      typeSelect &&
      urlType &&
      [...typeSelect.options]
        .some(
          option =>
            option.value ===
            urlType
        )
    ) {

      typeSelect.value =
        urlType;

    }


    if (
      budgetSelect &&
      urlBudget &&
      [...budgetSelect.options]
        .some(
          option =>
            option.value ===
            urlBudget
        )
    ) {

      budgetSelect.value =
        urlBudget;

    }


    applyButton?.addEventListener(
      "click",
      applyFilters
    );


    clearButton?.addEventListener(
      "click",
      clearFilters
    );


    /*
      Live filtering when dropdown changes.
    */

    [
      purposeSelect,
      typeSelect,
      budgetSelect
    ].forEach(select => {

      select?.addEventListener(
        "change",
        applyFilters
      );

    });


    /*
      Quick search buttons.
    */

    $$(".quick-filter")
      .forEach(button => {

        button.addEventListener(
          "click",
          () => {

            const purpose =
              button.dataset.purpose;


            const type =
              button.dataset.type;


            if (
              purposeSelect &&
              purpose
            ) {

              purposeSelect.value =
                purpose;

            }


            if (
              typeSelect &&
              type
            ) {

              typeSelect.value =
                type;

            }


            if (
              budgetSelect &&
              purpose
            ) {

              budgetSelect.value =
                "";

            }


            $$(".quick-filter")
              .forEach(
                item => {

                  item.classList.remove(
                    "active"
                  );

                }
              );


            button.classList.add(
              "active"
            );


            applyFilters();


            /*
              Smoothly move to results.
            */

            grid.scrollIntoView({
              behavior:
                reducedMotion
                  ? "auto"
                  : "smooth",
              block: "start"
            });

          }
        );

      });


    /*
      Initial render.
    */

    applyFilters();

  }


  /* ============================================================
     13. PROPERTY DETAILS MODAL
  ============================================================ */

  function initPropertyModal() {

    const overlay =
      $("#modalOverlay");


    if (!overlay) {
      return;
    }


    const modal =
      $(".modal", overlay);


    const closeButton =
      $("#modalClose");


    const modalImage =
      $("#modalImg");


    const modalTitle =
      $("#modalTitle");


    const modalLocation =
      $("#modalLocation");


    const modalPrice =
      $("#modalPrice");


    const modalSpecs =
      $("#modalSpecs");


    const modalDescription =
      $("#modalDesc");


    const modalBadges =
      $("#modalBadges");


    let previousFocus =
      null;


    function openModal(id) {

      const property =
        properties.find(
          item =>
            String(item.id) ===
            String(id)
        );


      if (!property) {
        return;
      }


      previousFocus =
        document.activeElement;


      if (modalImage) {

        modalImage.src =
          property.image ||
          SITE.fallbackImage;


        modalImage.alt =
          property.title ||
          "Property image";


        modalImage.onerror =
          () => {

            modalImage.onerror =
              null;

            modalImage.src =
              SITE.fallbackImage;

          };

      }


      if (modalTitle) {

        modalTitle.textContent =
          property.title ||
          "";

      }


      if (modalLocation) {

        modalLocation.innerHTML = `
          <i class="fa-solid fa-location-dot"></i>
          ${escapeHTML(
            property.location ||
            ""
          )}
        `;

      }


      if (modalPrice) {

        modalPrice.textContent =
          property.price ||
          "";

      }


      if (modalDescription) {

        modalDescription.textContent =
          property.description ||
          "";

      }


      if (modalBadges) {

        const status =
          normalise(
            property.status
          );


        modalBadges.innerHTML = `

          <span class="property-badge ${status}">
            ${
              status === "rent"
                ? "For Rent"
                : "For Sale"
            }
          </span>

          ${
            property.isSample
              ? `
                <span class="sample-badge">
                  Sample Listing
                </span>
              `
              : ""
          }

        `;

      }


      if (modalSpecs) {

        const specs =
          [];


        if (
          property.bedrooms !== null &&
          property.bedrooms !== undefined
        ) {

          specs.push(`
            <span>
              <i class="fa-solid fa-bed"></i>
              ${escapeHTML(
                property.bedrooms
              )} Beds
            </span>
          `);

        }


        if (
          property.bathrooms !== null &&
          property.bathrooms !== undefined
        ) {

          specs.push(`
            <span>
              <i class="fa-solid fa-bath"></i>
              ${escapeHTML(
                property.bathrooms
              )} Baths
            </span>
          `);

        }


        if (property.area) {

          specs.push(`
            <span>
              <i class="fa-solid fa-ruler-combined"></i>
              ${escapeHTML(
                property.area
              )}
            </span>
          `);

        }


        modalSpecs.innerHTML =
          specs.join("");

      }


      overlay.hidden = false;

      document.body.style.overflow =
        "hidden";


      requestAnimationFrame(() => {

        overlay.classList.add(
          "show"
        );

        overlay.classList.add(
          "modal-open"
        );


        closeButton?.focus();

      });

    }


    function closeModal() {

      overlay.classList.remove(
        "show"
      );

      overlay.classList.remove(
        "modal-open"
      );


      document.body.style.overflow =
        "";


      window.setTimeout(
        () => {

          overlay.hidden = true;

          if (
            previousFocus &&
            typeof previousFocus.focus ===
              "function"
          ) {

            previousFocus.focus();

          }

        },
        reducedMotion
          ? 0
          : 280
      );

    }


    /*
      Event delegation.
      This works for dynamically
      generated property cards.
    */

    document.addEventListener(
      "click",
      event => {

        const viewButton =
          event.target.closest(
            ".view-btn"
          );


        if (viewButton) {

          event.preventDefault();

          event.stopPropagation();


          openModal(
            viewButton.dataset.id
          );


          return;

        }


        const card =
          event.target.closest(
            ".property-card"
          );


        if (
          card &&
          !event.target.closest(
            "a"
          ) &&
          !event.target.closest(
            "button"
          )
        ) {

          openModal(
            card.dataset.propertyId
          );

        }

      }
    );


    /*
      Keyboard support.
    */

    document.addEventListener(
      "keydown",
      event => {

        if (
          event.key !== "Enter" &&
          event.key !== " "
        ) {

          return;

        }


        const card =
          event.target.closest(
            ".property-card"
          );


        if (
          !card ||
          event.target.closest(
            "button"
          )
        ) {

          return;

        }


        event.preventDefault();


        openModal(
          card.dataset.propertyId
        );

      }
    );


    closeButton?.addEventListener(
      "click",
      closeModal
    );


    overlay.addEventListener(
      "click",
      event => {

        if (
          event.target ===
          overlay
        ) {

          closeModal();

        }

      }
    );


    document.addEventListener(
      "keydown",
      event => {

        if (
          event.key === "Escape" &&
          !overlay.hidden
        ) {

          closeModal();

        }

      }
    );


    /*
      Focus trap for accessibility.
    */

    document.addEventListener(
      "keydown",
      event => {

        if (
          event.key !== "Tab" ||
          overlay.hidden ||
          !modal
        ) {

          return;

        }


        const focusable =
          $$(
            `
            a[href],
            button:not([disabled]),
            input:not([disabled]),
            select:not([disabled]),
            textarea:not([disabled]),
            [tabindex]:not([tabindex="-1"])
            `,
            modal
          ).filter(
            element =>
              element.offsetParent !== null
          );


        if (!focusable.length) {
          return;
        }


        const first =
          focusable[0];


        const last =
          focusable[
            focusable.length - 1
          ];


        if (
          event.shiftKey &&
          document.activeElement ===
            first
        ) {

          event.preventDefault();

          last.focus();

        } else if (
          !event.shiftKey &&
          document.activeElement ===
            last
        ) {

          event.preventDefault();

          first.focus();

        }

      }
    );

  }


  /* ============================================================
     14. WHATSAPP INQUIRY FORM
  ============================================================ */

  function initInquiryForm() {

    const form =
      $("#inquiryForm") ||
      $("#contactForm") ||
      $(".inquiry-form") ||
      $("form[data-inquiry-form]");


    if (!form) {
      return;
    }


    form.addEventListener(
      "submit",
      event => {

        event.preventDefault();


        const nameInput =
          $('[name="name"]',
            form) ||
          $("#name");


        const phoneInput =
          $('[name="phone"]',
            form) ||
          $('[name="mobile"]',
            form) ||
          $("#phone");


        const emailInput =
          $('[name="email"]',
            form);


        const propertyInput =
          $('[name="propertyType"]',
            form) ||
          $('[name="property"]',
            form);


        const purposeInput =
          $('[name="purpose"]',
            form);


        const budgetInput =
          $('[name="budget"]',
            form);


        const messageInput =
          $('[name="message"]',
            form) ||
          $("textarea",
            form);


        const name =
          nameInput?.value.trim() ||
          "";


        const phone =
          phoneInput?.value.trim() ||
          "";


        const email =
          emailInput?.value.trim() ||
          "";


        const property =
          propertyInput?.value.trim() ||
          "";


        const purpose =
          purposeInput?.value.trim() ||
          "";


        const budget =
          budgetInput?.value.trim() ||
          "";


        const message =
          messageInput?.value.trim() ||
          "";


        if (!name) {

          alert(
            "Please enter your name."
          );

          nameInput?.focus();

          return;

        }


        const phoneDigits =
          phone.replace(
            /\D/g,
            ""
          );


        if (
          !/^[6-9]\d{9}$/
            .test(phoneDigits)
        ) {

          alert(
            "Please enter a valid 10-digit Indian mobile number."
          );

          phoneInput?.focus();

          return;

        }


        const whatsappMessage = [

          `Hello ${SITE.brand},`,

          "",

          "I would like to make a property inquiry.",

          "",

          `Name: ${name}`,

          `Mobile: ${phoneDigits}`,

          email
            ? `Email: ${email}`
            : "",

          property
            ? `Property Type: ${property}`
            : "",

          purpose
            ? `Purpose: ${purpose}`
            : "",

          budget
            ? `Budget: ${budget}`
            : "",

          message
            ? `Requirements: ${message}`
            : "",

          "",

          "Please contact me with the details."

        ]
          .filter(Boolean)
          .join("\n");


        openWhatsApp(
          whatsappMessage
        );

      }
    );
  }


  /* ============================================================
     15. 3D LOGO INTERACTION
  ============================================================ */

  function initLogo3D() {

    if (
      !finePointer ||
      reducedMotion
    ) {
      return;
    }


    $$(".logo-img")
      .forEach(logo => {

        logo.addEventListener(
          "pointermove",
          event => {

            const bounds =
              logo.getBoundingClientRect();


            const x =
              event.clientX -
              bounds.left;


            const y =
              event.clientY -
              bounds.top;


            const rotateY =
              ((x /
                bounds.width) -
                0.5) *
              18;


            const rotateX =
              -(
                (y /
                  bounds.height) -
                0.5
              ) *
              18;


            logo.style.transform = `
              perspective(650px)
              rotateX(${rotateX}deg)
              rotateY(${rotateY}deg)
              translateZ(12px)
              scale(1.08)
            `;

          }
        );


        logo.addEventListener(
          "pointerleave",
          () => {

            logo.style.transform =
              "";

          }
        );

      });

  }


  /* ============================================================
     16. MAGNETIC BUTTON EFFECT
  ============================================================ */

  function initMagneticButtons() {

    if (
      !finePointer ||
      reducedMotion
    ) {
      return;
    }


    /*
      Keep the effect subtle.
      Strong magnetic movement can
      feel uncomfortable.
    */

    $$(".btn, .nav-cta, .nav-call")
      .forEach(button => {

        button.addEventListener(
          "pointermove",
          event => {

            const bounds =
              button.getBoundingClientRect();


            const x =
              event.clientX -
              bounds.left -
              bounds.width /
                2;


            const y =
              event.clientY -
              bounds.top -
              bounds.height /
                2;


            button.style.transform = `
              translate3d(
                ${x * 0.08}px,
                ${y * 0.08}px,
                0
              )
            `;

          }
        );


        button.addEventListener(
          "pointerleave",
          () => {

            button.style.transform =
              "";

          }
        );

      });

  }


  /* ============================================================
     17. HERO 3D PARALLAX
  ============================================================ */

  function initHeroParallax() {

    if (
      !finePointer ||
      reducedMotion
    ) {
      return;
    }


    const heroes =
      $$(".properties-hero, .hero");


    heroes.forEach(hero => {

      const content =
        $(".page-hero-content",
          hero) ||
        $(".hero-content",
          hero);


      if (!content) {
        return;
      }


      hero.addEventListener(
        "pointermove",
        event => {

          const bounds =
            hero.getBoundingClientRect();


          const x =
            (
              event.clientX -
              bounds.left
            ) /
              bounds.width -
            0.5;


          const y =
            (
              event.clientY -
              bounds.top
            ) /
              bounds.height -
            0.5;


          content.style.transform = `
            perspective(1200px)
            rotateX(${y * -2}deg)
            rotateY(${x * 3}deg)
            translate3d(
              ${x * 5}px,
              ${y * 5}px,
              0
            )
          `;

        }
      );


      hero.addEventListener(
        "pointerleave",
        () => {

          content.style.transform =
            "";

        }
      );

    });

  }


  /* ============================================================
     18. WHATSAPP 3D BUTTON
  ============================================================ */

  function initWhatsAppButton() {

    const buttons =
      $$(".whatsapp-fab");


    buttons.forEach(button => {

      button.href =
        getWhatsAppURL();


      button.target =
        "_blank";


      button.rel =
        "noopener noreferrer";


      if (
        !finePointer ||
        reducedMotion
      ) {
        return;
      }


      button.addEventListener(
        "pointermove",
        event => {

          const bounds =
            button.getBoundingClientRect();


          const x =
            event.clientX -
            bounds.left -
            bounds.width /
              2;


          const y =
            event.clientY -
            bounds.top -
            bounds.height /
              2;


          button.style.transform = `
            perspective(600px)
            translate3d(
              ${x * 0.12}px,
              ${y * 0.12}px,
              0
            )
            rotateX(${y * -0.12}deg)
            rotateY(${x * 0.12}deg)
            scale(1.08)
          `;

        }
      );


      button.addEventListener(
        "pointerleave",
        () => {

          button.style.transform =
            "";

        }
      );

    });

  }


  /* ============================================================
     19. SMOOTH SCROLLING
  ============================================================ */

  function initSmoothScrolling() {

    $$('a[href^="#"]')
      .forEach(link => {

        link.addEventListener(
          "click",
          event => {

            const targetId =
              link.getAttribute(
                "href"
              );


            if (
              !targetId ||
              targetId === "#"
            ) {
              return;
            }


            const target =
              $(targetId);


            if (!target) {
              return;
            }


            event.preventDefault();


            target.scrollIntoView({
              behavior:
                reducedMotion
                  ? "auto"
                  : "smooth",
              block: "start"
            });


            /*
              Update URL without
              causing a page jump.
            */

            try {

              history.replaceState(
                null,
                "",
                targetId
              );

            } catch (error) {
              // Ignore history errors.
            }

          }
        );

      });

  }


  /* ============================================================
     20. COPYRIGHT YEAR
  ============================================================ */

  function initCopyrightYear() {

    const year =
      new Date().getFullYear();


    $$("#year")
      .forEach(element => {

        element.textContent =
          year;

      });

  }


  /* ============================================================
     21. IMAGE ERROR FALLBACK
  ============================================================ */

  function initImageFallback() {

    document.addEventListener(
      "error",
      event => {

        const target =
          event.target;


        if (
          target.tagName !==
          "IMG"
        ) {
          return;
        }


        if (
          target.dataset
            .fallbackApplied
        ) {
          return;
        }


        target.dataset
          .fallbackApplied =
          "true";


        target.src =
          SITE.fallbackImage;

      },
      true
    );

  }


  /* ============================================================
     22. INITIALISE WEBSITE
  ============================================================ */

  function initWebsite() {

    initPageLoader();

    initHeader();

    initMobileNavigation();

    initScrollReveal();

    initPropertyCardMotion();

    initHomepageSearch();

    renderFeaturedProperties();

    initPropertyFilters();

    initPropertyModal();

    initInquiryForm();

    initLogo3D();

    initMagneticButtons();

    initHeroParallax();

    initWhatsAppButton();

    initSmoothScrolling();

    initCopyrightYear();

    initImageFallback();


    console.log(
      `${SITE.brand} website loaded successfully.`
    );

  }


  /* ============================================================
     23. START
  ============================================================ */

  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      initWebsite,
      { once: true }
    );

  } else {

    initWebsite();

  }

})();